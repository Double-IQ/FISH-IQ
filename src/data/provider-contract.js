/**
 * Provider-neutral dataset descriptor contract.
 * Source-specific adapters translate their native metadata into this shape.
 */

export const REQUIRED_DATASET_FIELDS = Object.freeze([
  "providerId", "datasetId", "title", "dataType", "dataKind", "coverage",
  "horizontalCrs", "verticalReference", "units", "depthConvention",
  "provenance", "licence"
]);

const DATA_KINDS = new Set(["raster_grid", "point_soundings", "vector", "time_series"]);
const DEPTH_CONVENTIONS = new Set(["positive_down", "positive_up", "not_applicable"]);

export function validateDatasetDescriptor(descriptor) {
  const errors = [];
  if (!descriptor || typeof descriptor !== "object" || Array.isArray(descriptor)) {
    return { valid: false, errors: ["Dataset descriptor must be an object."] };
  }

  for (const field of REQUIRED_DATASET_FIELDS) {
    if (descriptor[field] === undefined || descriptor[field] === null || descriptor[field] === "") {
      errors.push(`Missing required field: ${field}`);
    }
  }

  if (descriptor.coverage && typeof descriptor.coverage === "object") {
    const { west, south, east, north } = descriptor.coverage;
    if (![west, south, east, north].every(Number.isFinite)) {
      errors.push("Coverage must contain finite west, south, east and north coordinates.");
    } else if (west >= east || south >= north || west < -180 || east > 180 || south < -90 || north > 90) {
      errors.push("Coverage bounds are invalid or outside geographic coordinate limits.");
    }
  }

  if (descriptor.dataKind && !DATA_KINDS.has(descriptor.dataKind)) {
    errors.push(`Unsupported dataKind: ${descriptor.dataKind}`);
  }

  if (descriptor.depthConvention && !DEPTH_CONVENTIONS.has(descriptor.depthConvention)) {
    errors.push("depthConvention must be positive_down, positive_up or not_applicable.");
  }

  if (descriptor.dataKind === "raster_grid") {
    const resolution = descriptor.resolution;
    if (!resolution || !Number.isFinite(resolution.x) || !Number.isFinite(resolution.y) || resolution.x <= 0 || resolution.y <= 0) {
      errors.push("Raster grids require positive finite x and y resolution values.");
    }
    if (descriptor.noDataValue === undefined || descriptor.noDataValue === null) {
      errors.push("Raster grids must declare a noDataValue (use null only if the format has no nodata marker).");
    }
  }

  if (descriptor.dataKind === "point_soundings" && descriptor.coordinateFields !== undefined) {
    if (!Array.isArray(descriptor.coordinateFields) || descriptor.coordinateFields.length < 3) {
      errors.push("Point soundings coordinateFields must identify at least x, y and depth fields.");
    }
  }

  return { valid: errors.length === 0, errors };
}
