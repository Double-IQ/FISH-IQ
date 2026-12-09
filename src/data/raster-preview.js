import { GEBCO_TID_CODES } from "./grid-pairing.js";
import { extractContours } from "./contours.js";

const SOURCE_COLORS = Object.freeze({
  0: [16, 38, 48],
  10: [245, 177, 66],
  11: [58, 196, 151],
  12: [206, 130, 75],
  13: [246, 216, 105],
  14: [221, 168, 87],
  15: [119, 194, 221],
  16: [129, 178, 102],
  17: [80, 190, 173],
  40: [90, 125, 210],
  41: [139, 112, 192],
  42: [190, 154, 102],
  43: [178, 132, 86],
  44: [200, 117, 92],
  45: [94, 145, 181],
  46: [180, 205, 220],
  47: [106, 177, 195],
  48: [139, 192, 153],
  70: [174, 174, 174],
  71: [220, 90, 110],
  72: [235, 199, 92]
});

function elevationColor(value, min, max) {
  const t = max === min ? 0.5 : Math.max(0, Math.min(1, (value - min) / (max - min)));
  if (value >= 0) {
    const land = Math.min(1, value / Math.max(1, max));
    return [Math.round(37 + land * 105), Math.round(91 + land * 92), Math.round(68 + land * 44)];
  }
  const depth = 1 - t;
  return [Math.round(8 + depth * 22), Math.round(42 + depth * 72), Math.round(75 + depth * 105)];
}

export function drawRasterPreview(canvas, elevation, tid, mode = "bathymetry", viewport = { x: 0, y: 0, width: 1, height: 1 }, options = {}) {
  if (!canvas || !elevation?.preview?.values || !tid?.preview?.values) {
    throw new TypeError("Canvas and paired raster preview values are required.");
  }
  if (elevation.preview.width !== tid.preview.width || elevation.preview.height !== tid.preview.height) {
    throw new Error("Cannot render previews with different dimensions.");
  }

  const width = elevation.preview.width;
  const height = elevation.preview.height;
  const elevationValues = elevation.preview.values;
  const tidValues = tid.preview.values;
  const image = document.createElement("canvas");
  image.width = width;
  image.height = height;
  const context = image.getContext("2d", { willReadFrequently: true });
  const pixels = context.createImageData(width, height);

  for (let index = 0; index < elevationValues.length; index += 1) {
    const offset = index * 4;
    let color;
    if (mode === "sources") {
      const code = tidValues[index];
      color = SOURCE_COLORS[code] || [205, 76, 105];
    } else {
      const value = elevationValues[index];
      color = Number.isFinite(value) && (elevation.noDataValue === null || value !== elevation.noDataValue)
        ? elevationColor(value, elevation.preview.min, elevation.preview.max)
        : [8, 23, 34];
    }
    pixels.data[offset] = color[0];
    pixels.data[offset + 1] = color[1];
    pixels.data[offset + 2] = color[2];
    pixels.data[offset + 3] = 255;
  }

  context.putImageData(pixels, 0, 0);
  const sourceLeft = Math.max(0, Math.min(width - 1, Math.floor(viewport.x * width)));
  const sourceTop = Math.max(0, Math.min(height - 1, Math.floor(viewport.y * height)));
  const sourceWidth = Math.max(1, Math.min(width - sourceLeft, Math.ceil(viewport.width * width)));
  const sourceHeight = Math.max(1, Math.min(height - sourceTop, Math.ceil(viewport.height * height)));
  const displayWidth = Math.min(sourceWidth, 1200);
  const displayHeight = Math.max(1, Math.round(sourceHeight * displayWidth / sourceWidth));
  canvas.width = displayWidth;
  canvas.height = displayHeight;
  const displayContext = canvas.getContext("2d");
  displayContext.imageSmoothingEnabled = false;
  displayContext.drawImage(image, sourceLeft, sourceTop, sourceWidth, sourceHeight, 0, 0, displayWidth, displayHeight);

  if (mode === "bathymetry" && options.showContours) {
    const contours = extractContours(elevationValues, width, height, {
      interval: options.contourInterval ?? 10,
      noDataValue: elevation.noDataValue,
      maxSegments: 200000
    });
    displayContext.save();
    displayContext.beginPath();
    displayContext.rect(0, 0, displayWidth, displayHeight);
    displayContext.clip();
    displayContext.strokeStyle = "rgba(224, 244, 247, 0.72)";
    displayContext.lineWidth = Math.max(0.65, displayWidth / sourceWidth * 0.8);
    for (const segment of contours) {
      const x1 = (segment.x1 - sourceLeft) / sourceWidth * displayWidth;
      const y1 = (segment.y1 - sourceTop) / sourceHeight * displayHeight;
      const x2 = (segment.x2 - sourceLeft) / sourceWidth * displayWidth;
      const y2 = (segment.y2 - sourceTop) / sourceHeight * displayHeight;
      displayContext.beginPath();
      displayContext.moveTo(x1, y1);
      displayContext.lineTo(x2, y2);
      displayContext.stroke();
    }
    displayContext.restore();
  }

  return {
    width,
    height,
    mode,
    sourceClasses: mode === "sources" ? Object.keys(SOURCE_COLORS).filter((code) => GEBCO_TID_CODES[code] !== undefined) : []
  };
}

export const TID_SOURCE_COLORS = SOURCE_COLORS;
