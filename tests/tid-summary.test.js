import test from "node:test";
import assert from "node:assert/strict";
import { summarizeTidPreview } from "../src/data/tid-summary.js";

test("summarises known TID source classes and percentages", () => {
  const result = summarizeTidPreview([11, 11, 41, 40]);
  assert.equal(result.validCount, 4);
  assert.deepEqual(result.categories.map(({ code, classification, percent }) => ({ code, classification, percent })), [
    { code: 11, classification: "multibeam", percent: 50 },
    { code: 40, classification: "satellite_gravity_prediction", percent: 25 },
    { code: 41, classification: "computer_interpolation", percent: 25 }
  ]);
});

test("separates nodata and invalid cells from valid source classes", () => {
  const result = summarizeTidPreview([10, -9999, 11.5, NaN, 71], -9999);
  assert.equal(result.sampleCount, 5);
  assert.equal(result.validCount, 2);
  assert.equal(result.noDataCount, 1);
  assert.equal(result.invalidCount, 2);
  assert.equal(result.categories[0].classification, "singlebeam");
});

test("returns an empty classification when all preview cells are nodata", () => {
  const result = summarizeTidPreview([-1, -1], -1);
  assert.equal(result.validCount, 0);
  assert.deepEqual(result.categories, []);
});
