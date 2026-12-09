import { fromBlob } from "geotiff";
import { validateCompanionGrids } from "./grid-pairing.js";

export function calculateRasterWindow({ width, height, coverage }, bounds, maxCells = 1_000_000) {
  if (!Number.isInteger(width) || width < 1 || !Number.isInteger(height) || height < 1) {
    throw new TypeError("Raster dimensions must be positive integers.");
  }
  if (!Number.isInteger(maxCells) || maxCells < 1) throw new RangeError("maxCells must be a positive integer.");
  const { west: minX, south: minY, east: maxX, north: maxY } = coverage || {};
  const { west, south, east, north } = bounds || {};
  if (![minX,minY,maxX,maxY,west,south,east,north].every(Number.isFinite)) {
    throw new TypeError("Coverage and requested bounds must contain finite geographic coordinates.");
  }
  if (!(minX < maxX && minY < maxY && west < east && south < north)) {
    throw new RangeError("Geographic bounds must have positive width and height.");
  }
  if (west < minX || east > maxX || south < minY || north > maxY) {
    throw new RangeError("Requested regional bounds extend outside the raster coverage.");
  }
  const left = Math.max(0, Math.floor((west - minX) / (maxX - minX) * width));
  const right = Math.min(width, Math.ceil((east - minX) / (maxX - minX) * width));
  const top = Math.max(0, Math.floor((maxY - north) / (maxY - minY) * height));
  const bottom = Math.min(height, Math.ceil((maxY - south) / (maxY - minY) * height));
  const cells = (right - left) * (bottom - top);
  if (cells < 1) throw new RangeError("Requested bounds do not intersect any raster cells.");
  if (cells > maxCells) {
    throw new RangeError(`Regional window contains ${cells.toLocaleString()} cells, exceeding the safety limit of ${maxCells.toLocaleString()}. Choose a smaller area.`);
  }
  return Object.freeze({ left, top, right, bottom, width: right-left, height: bottom-top, cells });
}

async function openRegionalRaster(file, role, bounds, maxCells) {
  const tiff = await fromBlob(file);
  try {
    const image = await tiff.getImage(0);
    const keys = image.getGeoKeys() || {};
    const epsg = keys.ProjectedCSTypeGeoKey || keys.GeographicTypeGeoKey;
    if (epsg !== 4326) throw new Error(`Regional window reader requires EPSG:4326; detected EPSG:${epsg || "unknown"}.`);
    if (image.getSamplesPerPixel() !== 1) throw new Error("Regional window reader requires a single-band raster.");
    const [minX,minY,maxX,maxY] = image.getBoundingBox();
    const window = calculateRasterWindow({
      width: image.getWidth(),
      height: image.getHeight(),
      coverage: { west:minX, south:minY, east:maxX, north:maxY }
    }, bounds, maxCells);
    const raster = await image.readRasters({
      window: [window.left, window.top, window.right, window.bottom],
      samples: [0],
      interleave: false
    });
    return {
      role,
      width: window.width,
      height: window.height,
      window,
      values: raster[0],
      noDataValue: image.getGDALNoData(),
      coverage: { west:minX, south:minY, east:maxX, north:maxY },
      horizontalCrs: "EPSG:4326",
      fileName: file.name
    };
  } finally {
    await tiff.close?.();
  }
}

export async function readRegionalBathymetryWindow(elevationFile, tidFile, bounds, { maxCells = 1_000_000 } = {}) {
  if (!elevationFile || !tidFile) throw new Error("Both elevation and TID GeoTIFF files are required.");
  const [elevation, tid] = await Promise.all([
    openRegionalRaster(elevationFile, "elevation", bounds, maxCells),
    openRegionalRaster(tidFile, "tid", bounds, maxCells)
  ]);
  const sameWindow = ["left","top","right","bottom"].every((key) => elevation.window[key] === tid.window[key]);
  if (!sameWindow || elevation.width !== tid.width || elevation.height !== tid.height) {
    throw new Error("Elevation and TID regional windows do not align exactly.");
  }
  const pair = validateCompanionGrids(
    { horizontalCrs:elevation.horizontalCrs, coverage:elevation.coverage, resolution:{x:1,y:1}, width:elevation.window.width, height:elevation.window.height },
    { horizontalCrs:tid.horizontalCrs, coverage:tid.coverage, resolution:{x:1,y:1}, width:tid.window.width, height:tid.window.height }
  );
  if (!pair.valid) throw new Error(`Regional grid window rejected: ${pair.errors.join(" ")}`);
  return Object.freeze({ elevation, tid, bounds:Object.freeze({...bounds}), cellCount:elevation.window.cells, status:"native-resolution-window-read" });
}
