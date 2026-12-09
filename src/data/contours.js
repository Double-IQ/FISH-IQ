/**
 * Marching-squares contour extraction for a sampled raster.
 * Coordinates are raster pixel coordinates; values retain source units/sign.
 * No-data cells are skipped. No vertical-unit conversion is performed.
 */
export function extractContours(values, width, height, {
  interval = 10,
  noDataValue = null,
  maxSegments = 200000
} = {}) {
  if (!values || values.length !== width * height || !Number.isInteger(width) || !Number.isInteger(height)
    || width < 2 || height < 2) throw new TypeError("A valid raster array and dimensions are required.");
  if (!Number.isFinite(interval) || interval <= 0) throw new RangeError("Contour interval must be positive.");
  if (!Number.isInteger(maxSegments) || maxSegments < 1) throw new RangeError("maxSegments must be a positive integer.");

  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (!Number.isFinite(value) || (noDataValue !== null && value === noDataValue)) continue;
    min = Math.min(min, value);
    max = Math.max(max, value);
  }
  if (!Number.isFinite(min) || min === max) return [];
  const firstLevel = (Math.floor(min / interval) + 1) * interval;
  const lastLevel = (Math.ceil(max / interval) - 1) * interval;
  const levelCount = Math.floor((lastLevel - firstLevel) / interval) + 1;
  if (levelCount > 500) throw new RangeError("Contour interval creates too many levels; increase the interval.");

  const segments = [];
  const edges = [
    (a,b,va,vb,level) => ({x:a.x+(b.x-a.x)*(level-va)/(vb-va),y:a.y+(b.y-a.y)*(level-va)/(vb-va)}),
  ];
  const valid = value => Number.isFinite(value) && (noDataValue === null || value !== noDataValue);
  for (let row = 0; row < height - 1; row += 1) {
    for (let col = 0; col < width - 1; col += 1) {
      const i = row * width + col;
      const v = [values[i], values[i+1], values[i+width+1], values[i+width]];
      if (!v.every(valid)) continue;
      const low = Math.min(...v);
      const high = Math.max(...v);
      const start = Math.max(firstLevel, Math.ceil(low / interval) * interval);
      const end = Math.min(lastLevel, Math.floor(high / interval) * interval);
      for (let level = start; level <= end; level += interval) {
        const p = [
          {x:col+0.5,y:row+0.5},{x:col+1.5,y:row+0.5},
          {x:col+1.5,y:row+1.5},{x:col+0.5,y:row+1.5}
        ];
        const crossings = [];
        for (let edge = 0; edge < 4; edge += 1) {
          const next = (edge + 1) % 4;
          if ((v[edge] < level && v[next] >= level) || (v[edge] >= level && v[next] < level)) {
            crossings.push(edges[0](p[edge],p[next],v[edge],v[next],level));
          }
        }
        for (let n = 0; n + 1 < crossings.length; n += 2) {
          segments.push({x1:crossings[n].x,y1:crossings[n].y,x2:crossings[n+1].x,y2:crossings[n+1].y,level});
          if (segments.length >= maxSegments) return segments;
        }
      }
    }
  }
  return segments;
}
