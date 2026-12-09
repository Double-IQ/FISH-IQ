import { listProviders } from "./data/provider-registry.js";
import { inspectBathymetryPair } from "./data/bathymetry-pair.js";
import { drawRasterPreview } from "./data/raster-preview.js";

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
    status.textContent = "Both grids inspected. Metadata pairing passed; source metadata review remains.";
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
