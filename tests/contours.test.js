import test from "node:test";
import assert from "node:assert/strict";
import { extractContours } from "../src/data/contours.js";

test("extracts a contour crossing a simple gradient", () => {
  const segments = extractContours([0, 10, 0, 10], 2, 2, { interval: 5 });
  assert.equal(segments.length, 1);
  assert.ok(segments.every(segment => segment.level === 5));
  assert.ok(segments.every(segment => [segment.x1,segment.y1,segment.x2,segment.y2].every(Number.isFinite)));
});

test("skips cells containing no-data values", () => {
  assert.deepEqual(extractContours([0, 10, -9999, 20], 2, 2, { interval: 5, noDataValue: -9999 }), []);
});

test("returns no contours for a flat raster", () => {
  assert.deepEqual(extractContours([4,4,4,4], 2, 2, { interval: 1 }), []);
});

test("rejects unsafe intervals and caps generated segments", () => {
  assert.throws(() => extractContours([0, 1000, 0, 1000], 2, 2, { interval: 0 }), /positive/);
  const segments = extractContours([0, 100, 0, 100], 2, 2, { interval: 1, maxSegments: 1 });
  assert.equal(segments.length, 1);
});
