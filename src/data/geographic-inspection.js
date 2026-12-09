/**
 * Geographic coordinate helpers for the downsampled raster preview.
 * Preview arrays are north-up: row zero represents the northern edge.
 */

function validCoverage(coverage) {
  return coverage && [coverage.west, coverage.south, coverage.east, coverage.north].every(Number.isFinite)
    && coverage.west < coverage.east && coverage.south < coverage.north;
}

export function previewPositionToGeographic(coverage, x, y) {
  if (!validCoverage(coverage)) throw new TypeError("A valid geographic raster coverage is required.");
  if (!Number.isFinite(x) || !Number.isFinite(y)) throw new TypeError("Preview position must be finite.");
  const px = Math.max(0, Math.min(1, x));
  const py = Math.max(0, Math.min(1, y));
  return {
    longitude: coverage.west + px * (coverage.east - coverage.west),
    latitude: coverage.north - py * (coverage.north - coverage.south)
  };
}

export function samplePreviewAt(elevation, tid, x, y) {
  const width = elevation?.preview?.width;
  const height = elevation?.preview?.height;
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1
    || tid?.preview?.width !== width || tid?.preview?.height !== height
    || elevation.preview.values?.length !== width * height || tid.preview.values?.length !== width * height
    || !validCoverage(elevation.coverage)) {
    throw new TypeError("Matching geographic elevation and TID previews are required.");
  }
  const position = previewPositionToGeographic(elevation.coverage, x, y);
  const column = Math.min(width - 1, Math.floor(Math.max(0, Math.min(1, x)) * width));
  const row = Math.min(height - 1, Math.floor(Math.max(0, Math.min(1, y)) * height));
  const index = row * width + column;
  const elevationValue = elevation.preview.values[index];
  const tidCode = tid.preview.values[index];
  if (!Number.isFinite(elevationValue) || !Number.isFinite(tidCode)
    || (elevation.noDataValue !== null && elevationValue === elevation.noDataValue)
    || (tid.noDataValue !== null && tidCode === tid.noDataValue)) return null;
  return { ...position, column, row, index, elevation: elevationValue, tidCode };
}
