/**
 * Normalized viewport utilities for a raster preview.
 * x/y are the upper-left source fractions; width/height are visible fractions.
 */
const MIN_SIZE = 0.08;

export function normalizeViewport(viewport = {}) {
  const width = Number.isFinite(viewport.width) ? viewport.width : 1;
  const height = Number.isFinite(viewport.height) ? viewport.height : 1;
  const w = Math.max(MIN_SIZE, Math.min(1, width));
  const h = Math.max(MIN_SIZE, Math.min(1, height));
  const x = Math.max(0, Math.min(1 - w, Number.isFinite(viewport.x) ? viewport.x : 0));
  const y = Math.max(0, Math.min(1 - h, Number.isFinite(viewport.y) ? viewport.y : 0));
  return { x, y, width: w, height: h };
}

export function zoomViewportAt(viewport, factor, anchorX = 0.5, anchorY = 0.5) {
  if (!Number.isFinite(factor) || factor <= 0) throw new TypeError("Zoom factor must be positive.");
  const current = normalizeViewport(viewport);
  const ax = Math.max(0, Math.min(1, anchorX));
  const ay = Math.max(0, Math.min(1, anchorY));
  const width = Math.max(MIN_SIZE, Math.min(1, current.width / factor));
  const height = Math.max(MIN_SIZE, Math.min(1, current.height / factor));
  return normalizeViewport({
    x: current.x + ax * current.width - ax * width,
    y: current.y + ay * current.height - ay * height,
    width, height
  });
}

export function panViewport(viewport, deltaX, deltaY) {
  if (![deltaX, deltaY].every(Number.isFinite)) throw new TypeError("Pan offsets must be finite.");
  const current = normalizeViewport(viewport);
  return normalizeViewport({
    ...current,
    x: current.x - deltaX * current.width,
    y: current.y - deltaY * current.height
  });
}
