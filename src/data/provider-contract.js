/**
 * Provider-neutral contract for FishIQ data sources.
 *
 * Adapters translate provider-specific products into validated FishIQ records.
 * This contract intentionally does not assume a particular vendor, file format,
 * coordinate reference system, vertical datum, or update mechanism.
 */

export const REQUIRED_DATASET_FIELDS = Object.freeze([
  "providerId",
  "datasetId",
  "title",
  "dataType",
  "coverage",
  "horizontalCrs",
  "verticalReference",
  "units",
  "depthConvention",
  "provenance",
  "licence"
]);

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
    } else if (west >= east || south >= north) {
      errors.push("Coverage bounds are invalid: west must be less than east and south less than north.");
    }
  }

  if (descriptor.depthConvention && !["positive_down", "positive_up", "not_applicable"].includes(descriptor.depthConvention)) {
    errors.push("depthConvention must be positive_down, positive_up or not_applicable.");
  }

  return { valid: errors.length === 0, errors };
}
