import { listProviders } from "./data/provider-registry.js";
import { inspectBathymetryPair } from "./data/bathymetry-pair.js";
import { drawRasterPreview } from "./data/raster-preview.js";
import { readRegionalBathymetryWindow } from "./data/regional-window.js";
import { samplePreviewAt } from "./data/geographic-inspection.js";
import { normalizeViewport, zoomViewportAt, panViewport } from "./data/raster-viewport.js";

const providers = listProviders();
const list = document.querySelector("#provider-list");
const count = document.querySelector("#provider-count");

if (count) count.textContent = `${providers.length} providers`;

if (list) {
  for (const provider of providers) {
    const row = document.createElement("article");
    row.className = "provider-row";
    const details = document.createElement("div");
    const name = document.createElement("div");
    name.className = "provider-name";
    name.textContent = provider.name;
    const description = document.createElement("div");
    description.className = "provider-desc";
    description.textContent = provider.description;
    details.append(name, description);
    const state = document.createElement("span");
    state.className = "provider-state";
    state.textContent = provider.statusLabel;
    row.append(details, state);
    list.append(row);
  }
}

const elevationInput = document.querySelector("#elevation-file");
const tidInput = document.querySelector("#tid-file");
const inspectButton = document.querySelector("#inspect-grids");
const status = document.querySelector("#ingestion-status");
const result = document.querySelector("#ingestion-result");
const mapCanvas = document.querySelector("#bathymetry-preview");
const mapLegend = document.querySelector("#preview-legend");
let inspectedPair = null;
let previewMode = "bathymetry";
let contoursEnabled = false;
let contourInterval = 10;
let previewViewport = normalizeViewport();
let dragStart = null;
const coordinateReadout = document.querySelector("#preview-coordinate-readout");
const readWindowButton = document.querySelector("#read-window");
const windowStatus = document.querySelector("#window-status");
const windowResult = document.querySelector("#window-result");

function drawBathymetryMode() {
  if (!inspectedPair || !mapCanvas) return;
  drawRasterPreview(mapCanvas, inspectedPair.elevation, inspectedPair.tid, previewMode, previewViewport, { showContours: contoursEnabled, contourInterval });
  const coverage = inspectedPair.elevation.coverage;
  const extent = document.querySelector("#preview-extent");
  if (extent) {
    const west = coverage.west + previewViewport.x * (coverage.east - coverage.west);
    const east = coverage.west + (previewViewport.x + previewViewport.width) * (coverage.east - coverage.west);
    const north = coverage.north - previewViewport.y * (coverage.north - coverage.south);
    const south = coverage.north - (previewViewport.y + previewViewport.height) * (coverage.north - coverage.south);
    extent.textContent = `VIEW · W ${west.toFixed(4)}° · S ${south.toFixed(4)}° · E ${east.toFixed(4)}° · N ${north.toFixed(4)}°`;
  }
  document.querySelectorAll("[data-preview-zoom]").forEach((button) => { button.disabled = previewViewport.width >= 0.999 && button.dataset.previewZoom === "out"; });
  if (mapLegend) {
    mapLegend.textContent = previewMode === "sources"
      ? "TID source-class preview · colours identify source categories, not depth or accuracy. Unknown codes are shown in red."
       : `Bathymetry preview · green indicates positive elevation/land; blue indicates negative underwater elevation. ${contoursEnabled ? `Contour lines use ${contourInterval} source units (units/datum unverified).` : "Contours are off."} Downsampled inspection only, not a navigation chart.`;
  }
  document.querySelectorAll("[data-preview-mode]").forEach((button) => {
    button.classList.toggle("active", button.dataset.previewMode === previewMode);
  });
}

document.querySelectorAll("[data-preview-mode]").forEach((button) => {
  button.addEventListener("click", () => {
    previewMode = button.dataset.previewMode === "sources" ? "sources" : "bathymetry";
    drawBathymetryMode();
  });
});


mapCanvas?.addEventListener("click", (event) => {
  if (!inspectedPair || !coordinateReadout) return;
  const rect = mapCanvas.getBoundingClientRect();
  const localX = (event.clientX - rect.left) / rect.width;
  const localY = (event.clientY - rect.top) / rect.height;
  const x = previewViewport.x + localX * previewViewport.width;
  const y = previewViewport.y + localY * previewViewport.height;
  const sample = samplePreviewAt(inspectedPair.elevation, inspectedPair.tid, x, y);
  coordinateReadout.textContent = sample
    ? `${sample.latitude.toFixed(5)}° S / ${sample.longitude.toFixed(5)}° E · Elevation: ${sample.elevation.toFixed(2)} source units · TID: ${sample.tidCode}`
    : "No valid preview sample at this location.";
});


document.querySelectorAll("[data-preview-zoom]").forEach((button) => {
  button.addEventListener("click", () => {
    const factor = button.dataset.previewZoom === "in" ? 1.7 : 1 / 1.7;
    previewViewport = zoomViewportAt(previewViewport, factor);
    drawBathymetryMode();
  });
});
document.querySelector("#preview-reset")?.addEventListener("click", () => {
  previewViewport = normalizeViewport();
  drawBathymetryMode();
});
mapCanvas?.addEventListener("pointerdown", (event) => {
  if (!inspectedPair || previewViewport.width >= 0.999) return;
  dragStart = { x: event.clientX, y: event.clientY, viewport: previewViewport };
  mapCanvas.setPointerCapture(event.pointerId);
});
mapCanvas?.addEventListener("pointermove", (event) => {
  if (!dragStart) return;
  const rect = mapCanvas.getBoundingClientRect();
  previewViewport = panViewport(dragStart.viewport,
    (event.clientX - dragStart.x) / rect.width,
    (event.clientY - dragStart.y) / rect.height);
  drawBathymetryMode();
});
mapCanvas?.addEventListener("pointerup", () => { dragStart = null; });
mapCanvas?.addEventListener("pointercancel", () => { dragStart = null; });
mapCanvas?.addEventListener("wheel", (event) => {
  if (!inspectedPair) return;
  event.preventDefault();
  const rect = mapCanvas.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;
  previewViewport = zoomViewportAt(previewViewport, event.deltaY < 0 ? 1.25 : 0.8, x, y);
  drawBathymetryMode();
}, { passive: false });

function formatBounds(bounds) {
  return `W ${bounds.west.toFixed(4)} · S ${bounds.south.toFixed(4)} · E ${bounds.east.toFixed(4)} · N ${bounds.north.toFixed(4)}`;
}

function addResultLine(parent, label, value) {
  const line = document.createElement("div");
  line.className = "result-line";
  const key = document.createElement("span");
  key.textContent = label;
  const content = document.createElement("strong");
  content.textContent = value;
  line.append(key, content);
  parent.append(line);
}

readWindowButton?.addEventListener("click", async () => {
  if (!inspectedPair) return;
  const bounds = Object.fromEntries(["west","south","east","north"].map((key) => [
    key, Number(document.querySelector(`#window-${key}`)?.value)
  ]));
  readWindowButton.disabled = true;
  windowResult.hidden = true;
  windowResult.replaceChildren();
  windowStatus.textContent = "Reading original-resolution elevation and TID cells…";
  try {
    const result = await readRegionalBathymetryWindow(
      elevationInput.files[0], tidInput.files[0], bounds, { maxCells: 1_000_000 }
    );
    windowResult.hidden = false;
    windowResult.classList.remove("result-error");
    addResultLine(windowResult, "WINDOW", `${result.elevation.width.toLocaleString()} × ${result.elevation.height.toLocaleString()} native cells`);
    addResultLine(windowResult, "CELLS PER LAYER", result.cellCount.toLocaleString());
    addResultLine(windowResult, "ELEVATION SAMPLE", `${result.elevation.values.length.toLocaleString()} original cells read`);
    addResultLine(windowResult, "TID SAMPLE", `${result.tid.values.length.toLocaleString()} original cells read`);
    addResultLine(windowResult, "ALIGNMENT", "Matching pixel window confirmed");
    windowStatus.textContent = "Native-resolution regional window read successfully.";
  } catch (error) {
    windowResult.hidden = false;
    windowResult.classList.add("result-error");
    const message = document.createElement("p");
    message.textContent = error instanceof Error ? error.message : "Regional read failed.";
    windowResult.append(message);
    windowStatus.textContent = "Regional window read failed.";
  } finally {
    readWindowButton.disabled = false;
  }
});

inspectButton?.addEventListener("click", async () => {
  const elevationFile = elevationInput?.files?.[0];
  const tidFile = tidInput?.files?.[0];
  result.hidden = true;
  result.replaceChildren();

  if (!elevationFile || !tidFile) {
    status.textContent = "Choose both elevation and TID files first.";
    return;
  }

  inspectButton.disabled = true;
  status.textContent = "Reading GeoTIFF metadata and bounded previews…";
  try {
    const pair = await inspectBathymetryPair(elevationFile, tidFile);
    const elevation = pair.elevation;
    const tid = pair.tid;
    inspectedPair = pair;
    if (readWindowButton) readWindowButton.disabled = false;
    result.hidden = false;
    result.classList.remove("result-error");
    addResultLine(result, "PAIR CHECK", "PASSED");
    addResultLine(result, "ELEVATION GRID", `${elevation.width.toLocaleString()} × ${elevation.height.toLocaleString()} cells · ${elevation.preview.min.toFixed(2)} to ${elevation.preview.max.toFixed(2)} source units`);
    addResultLine(result, "TID GRID", `${tid.width.toLocaleString()} × ${tid.height.toLocaleString()} cells · ${tid.preview.validCount.toLocaleString()} valid preview cells`);
    const sourceTypes = tid.preview.sourceTypes;
    if (sourceTypes) {
      const topTypes = sourceTypes.categories.slice(0, 4).map((item) => `${item.classification.replaceAll("_", " ")} ${item.percent}%`).join(" · ");
      addResultLine(result, "TID SOURCE MIX", topTypes || "No valid source-class samples");
      addResultLine(result, "TID SAMPLE QUALITY", `${sourceTypes.noDataCount.toLocaleString()} no-data · ${sourceTypes.invalidCount.toLocaleString()} invalid`);
    }
    addResultLine(result, "COVERAGE", formatBounds(elevation.coverage));
    addResultLine(result, "HORIZONTAL CRS", elevation.horizontalCrs);
    addResultLine(result, "CELL SIZE", `${elevation.resolution.x} × ${elevation.resolution.y} coordinate units`);
    addResultLine(result, "VERTICAL REFERENCE", "Not confirmed by GeoTIFF; source metadata still required");
    addResultLine(result, "UNITS / LICENCE", "Pending source metadata and terms review");
    const previewPanel = document.querySelector("#map-preview-panel");
    if (previewPanel) previewPanel.hidden = false;
    drawBathymetryMode();
    status.textContent = "Both grids inspected. Geographic preview rendered; source metadata review remains.";
  } catch (error) {
    result.hidden = false;
    result.classList.add("result-error");
    const message = document.createElement("p");
    message.textContent = error instanceof Error ? error.message : "Unable to inspect these files.";
    result.append(message);
    status.textContent = "Grid inspection failed.";
  } finally {
    inspectButton.disabled = false;
  }
});


document.querySelector("#show-contours")?.addEventListener("change", (event) => {
  contoursEnabled = event.target.checked;
  drawBathymetryMode();
});
document.querySelector("#contour-interval")?.addEventListener("change", (event) => {
  const value = Number(event.target.value);
  if (!Number.isFinite(value) || value <= 0) {
    event.target.value = String(contourInterval);
    return;
  }
  contourInterval = value;
  drawBathymetryMode();
});
