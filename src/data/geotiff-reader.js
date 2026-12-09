/**
 * Browser-side GeoTIFF reader for single-band bathymetry rasters.
 * Reads a bounded preview window; never loads a full regional grid by default.
 */

import { fromBlob } from "geotiff";
import { validateDatasetDescriptor } from "./provider-contract.js";
import { summarizeTidPreview } from "./tid-summary.js";

function resolveEpsg(geoKeys) {
  if (!geoKeys) return null;
  const code = geoKeys.ProjectedCSTypeGeoKey || geoKeys.GeographicTypeGeoKey;
  return Number.isFinite(code) ? `EPSG:${code}` : null;
}

function toCoverage(bbox, crs) {
  if (crs !== "EPSG:4326") {
    throw new Error(`First-pass browser preview requires EPSG:4326; detected ${crs || "unknown CRS"}.`);
  }
  const [west, south, east, north] = bbox;
  if (![west, south, east, north].every(Number.isFinite)) {
    throw new Error("GeoTIFF does not contain a usable geographic bounding box.");
  }
  return { west, south, east, north };
}

export async function inspectGeoTiff(file, { previewMaxDimension = 1024, role = "elevation" } = {}) {
  if (!(file instanceof Blob)) throw new TypeError("A GeoTIFF File or Blob is required.");
  if (!Number.isInteger(previewMaxDimension) || previewMaxDimension < 64) {
    throw new RangeError("previewMaxDimension must be an integer of at least 64.");
  }

  const tiff = await fromBlob(file);
  try {
    const image = await tiff.getImage(0);
    const width = image.getWidth();
    const height = image.getHeight();
    const crs = resolveEpsg(image.getGeoKeys());
    const coverage = toCoverage(image.getBoundingBox(), crs);
    const resolutionValues = image.getResolution();
    const resolution = { x: Math.abs(resolutionValues[0]), y: Math.abs(resolutionValues[1]) };
    const samples = image.getSamplesPerPixel();
    if (samples !== 1) throw new Error(`Expected a single-band elevation/TID grid; file has ${samples} samples per pixel.`);

    const scale = Math.min(1, previewMaxDimension / Math.max(width, height));
    const previewWidth = Math.max(1, Math.floor(width * scale));
    const previewHeight = Math.max(1, Math.floor(height * scale));
    const raster = await image.readRasters({
      width: previewWidth,
      height: previewHeight,
      samples: [0],
      interleave: false
    });
    const values = raster[0];
    const noDataValue = image.getGDALNoData();
    let min = Infinity;
    let max = -Infinity;
    let validCount = 0;
    for (const value of values) {
      if (!Number.isFinite(value) || (noDataValue !== null && value === noDataValue)) continue;
      if (value < min) min = value;
      if (value > max) max = value;
      validCount += 1;
    }
    if (validCount === 0) throw new Error("Raster preview contains no valid numeric cells.");

    const descriptor = {
      providerId: "gebco",
      datasetId: `uploaded-${file.name}`,
      title: file.name,
      dataType: role === "tid" ? "bathymetry_source_identifier" : "bathymetry_elevation",
      dataKind: "raster_grid",
      coverage,
      horizontalCrs: crs,
      verticalReference: "not_declared_in_geotiff_metadata",
      units: "unknown_pending_source_metadata",
      depthConvention: role === "tid" ? "not_applicable" : "positive_up",
      provenance: { fileName: file.name, fileSizeBytes: file.size, parser: "geotiff.js" },
      licence: "pending_source_terms_review",
      resolution,
      width,
      height,
      noDataValue,
      samplesPerPixel: samples,
      preview: {
        width: previewWidth,
        height: previewHeight,
        min,
        max,
        validCount,
        values: Array.from(values),
        ...(role === "tid" ? { sourceTypes: summarizeTidPreview(values, noDataValue) } : {})
      }
    };

    const validation = validateDatasetDescriptor(descriptor);
    if (!validation.valid) throw new Error(`GeoTIFF metadata rejected: ${validation.errors.join(" ")}`);
    return descriptor;
  } finally {
    await tiff.close?.();
  }
}
