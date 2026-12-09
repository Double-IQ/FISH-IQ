import test from "node:test";
import assert from "node:assert/strict";
import { previewPositionToGeographic, samplePreviewAt } from "../src/data/geographic-inspection.js";

const coverage = { west: 24, south: -35, east: 29, north: -31 };

test("preview corners map to geographic raster edges", () => {
  assert.deepEqual(previewPositionToGeographic(coverage, 0, 0), { longitude:24, latitude:-31 });
  assert.deepEqual(previewPositionToGeographic(coverage, 1, 1), { longitude:29, latitude:-35 });
});

test("preview positions map north-up and clamp to coverage", () => {
  assert.deepEqual(previewPositionToGeographic(coverage, 0.5, 0.25), { longitude:26.5, latitude:-32 });
  assert.deepEqual(previewPositionToGeographic(coverage, -2, 3), { longitude:24, latitude:-35 });
});

test("invalid coverage and coordinates are rejected", () => {
  assert.throws(() => previewPositionToGeographic({}, 0, 0), /coverage/);
  assert.throws(() => previewPositionToGeographic(coverage, NaN, 0), /finite/);
});

test("paired preview sample returns coordinate and matching cell values", () => {
  const elevation = { coverage, noDataValue:null, preview:{width:2,height:2,values:[-10,-20,-30,-40]} };
  const tid = { noDataValue:null, preview:{width:2,height:2,values:[11,40,41,12]} };
  assert.deepEqual(samplePreviewAt(elevation,tid,0.75,0.75), {
    longitude:27.75, latitude:-34, column:1, row:1, index:3, elevation:-40, tidCode:12
  });
});

test("no-data preview samples return null", () => {
  const elevation = { coverage, noDataValue:-9999, preview:{width:1,height:1,values:[-9999]} };
  const tid = { noDataValue:null, preview:{width:1,height:1,values:[11]} };
  assert.equal(samplePreviewAt(elevation,tid,0.5,0.5), null);
});
