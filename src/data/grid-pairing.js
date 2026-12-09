/**
 * Validation for companion bathymetry grids such as GEBCO elevation + TID.
 * This checks metadata compatibility only; it does not read raster pixels.
 */

export const GEBCO_TID_CODES = Object.freeze({
  0: "land",
  10: "singlebeam",
  11: "multibeam",
  12: "seismic",
  13: "isolated_sounding",
  14: "enc_sounding",
  15: "bathymetric_lidar",
  16: "optical",
  17: "combined_direct_measurements",
  40: "satellite_gravity_prediction",
  41: "computer_interpolation",
  42: "chart_contours",
  43: "enc_contours",
  44: "mixed_measured_and_derived",
  45: "airborne_gravity",
  46: "grounded_iceberg_estimate",
  47: "argo_float",
  48: "animal_logger",
  70: "pregenerated_mixed_source",
  71: "unknown_source",
  72: "steering_points"
});

export function validateCompanionGrids(elevation, tid) {
  const errors = [];
  if (!elevation || !tid) return { valid: false, errors: ["Both elevation and TID descriptors are required."] };

  if (elevation.dataType !== "bathymetry_elevation") {
    errors.push("First companion must be a bathymetry elevation grid.");
  }
  if (tid.dataType !== "bathymetry_source_identifier") {
    errors.push("Second companion must be a source Type Identifier grid.");
  }

  if (elevation.horizontalCrs !== tid.horizontalCrs) {
    errors.push("Companion grids must use the same horizontal CRS.");
  }

  const a = elevation.coverage;
  const b = tid.coverage;
  if (!a || !b || ["west", "south", "east", "north"].some((key) => a[key] !== b[key])) {
    errors.push("Elevation and TID coverage bounds do not match exactly.");
  }

  const ar = elevation.resolution;
  const br = tid.resolution;
  if (!ar || !br || ar.x !== br.x || ar.y !== br.y) {
    errors.push("Elevation and TID grid resolutions do not match.");
  }

  if (elevation.width !== tid.width || elevation.height !== tid.height) {
    errors.push("Elevation and TID raster dimensions do not match.");
  }

  return { valid: errors.length === 0, errors };
}

export function describeTidCode(code) {
  return Object.prototype.hasOwnProperty.call(GEBCO_TID_CODES, code)
    ? GEBCO_TID_CODES[code]
    : "unrecognised_code";
}
