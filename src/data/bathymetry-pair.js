/**
 * Load and compare a paired elevation and TID GeoTIFF selection.
 * The TID raster is treated only as source classification, never as depth.
 */

import { inspectGeoTiff } from "./geotiff-reader.js";
import { validateCompanionGrids } from "./grid-pairing.js";

export async function inspectBathymetryPair(elevationFile, tidFile, options = {}) {
  if (!elevationFile || !tidFile) throw new Error("Select both elevation and TID GeoTIFF files.");
  const [elevation, tid] = await Promise.all([
    inspectGeoTiff(elevationFile, { ...options, role: "elevation" }),
    inspectGeoTiff(tidFile, { ...options, role: "tid" })
  ]);

  const pairCheck = validateCompanionGrids(elevation, tid);
  if (!pairCheck.valid) {
    throw new Error(`Elevation/TID pair rejected: ${pairCheck.errors.join(" ")}`);
  }

  return Object.freeze({
    providerId: "gebco",
    elevation,
    tid,
    pairValidation: pairCheck,
    inspectedAt: new Date().toISOString(),
    status: "metadata-and-preview-validated"
  });
}
