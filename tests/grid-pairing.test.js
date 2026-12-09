import test from "node:test";
import assert from "node:assert/strict";
import { validateCompanionGrids, describeTidCode } from "../src/data/grid-pairing.js";

const elevation = {
  dataType: "bathymetry_elevation",
  horizontalCrs: "EPSG:4326",
  verticalReference: "mean_sea_level",
  coverage: { west: 24, south: -35, east: 29, north: -31 },
  resolution: { x: 0.0041667, y: 0.0041667 },
  width: 1200,
  height: 936
};

test("accepts matching elevation and TID grid metadata", () => {
  assert.deepEqual(validateCompanionGrids(elevation, { ...elevation, dataType: "bathymetry_source_identifier" }), { valid: true, errors: [] });
});

test("rejects mismatched TID coverage, resolution and dimensions", () => {
  const tid = {
    ...elevation,
    dataType: "bathymetry_source_identifier",
    coverage: { ...elevation.coverage, east: 28.9 },
    resolution: { x: 0.01, y: 0.01 },
    width: 500
  };
  const result = validateCompanionGrids(elevation, tid);
  assert.equal(result.valid, false);
  assert.equal(result.errors.length, 3);
});

test("maps GEBCO TID codes without treating them as depth values", () => {
  assert.equal(describeTidCode(11), "multibeam");
  assert.equal(describeTidCode(40), "satellite_gravity_prediction");
  assert.equal(describeTidCode(999), "unrecognised_code");
});
