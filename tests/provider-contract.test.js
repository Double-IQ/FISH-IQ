import test from "node:test";
import assert from "node:assert/strict";
import { validateDatasetDescriptor } from "../src/data/provider-contract.js";
import { createCanonicalSounding, createProviderAdapter, ingestWithAdapter } from "../src/data/provider-adapter.js";

const base = {
  providerId: "demo", datasetId: "sample-1", title: "Sample bathymetry",
  dataType: "bathymetry", dataKind: "raster_grid",
  coverage: { west: 24, south: -35, east: 29, north: -31 },
  horizontalCrs: "EPSG:4326", verticalReference: "unknown",
  units: "metres", depthConvention: "positive_down",
  provenance: { source: "test fixture" }, licence: "test-only",
  resolution: { x: 0.0041667, y: 0.0041667 }, noDataValue: -9999
};

test("accepts a complete raster descriptor", () => {
  assert.deepEqual(validateDatasetDescriptor(base), { valid: true, errors: [] });
});

test("rejects invalid bounds and missing raster resolution", () => {
  const result = validateDatasetDescriptor({ ...base, coverage: { west: 30, south: -35, east: 29, north: -31 }, resolution: null });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => error.includes("Coverage bounds")));
  assert.ok(result.errors.some((error) => error.includes("resolution")));
});

test("canonical sounding retains raw depth and source reference", () => {
  const sounding = createCanonicalSounding({ longitude: 25, latitude: -34, depth: -42.5, sourceRef: "NOAA:MV1112:file-1:beam-4" });
  assert.equal(sounding.depth, -42.5);
  assert.equal(sounding.sourceRef, "NOAA:MV1112:file-1:beam-4");
  assert.throws(() => createCanonicalSounding({ longitude: 200, latitude: 0, depth: 1, sourceRef: "x" }), RangeError);
});

test("adapter validates metadata before reading records", async () => {
  let readCalled = false;
  const adapter = createProviderAdapter({
    providerId: "demo",
    describe: async () => base,
    read: async () => { readCalled = true; return []; }
  });
  const result = await ingestWithAdapter(adapter, {});
  assert.equal(result.validation.valid, true);
  assert.equal(result.validation.recordCount, 0);
  assert.equal(readCalled, true);
});

test("adapter refuses mismatched provider identity", async () => {
  const adapter = createProviderAdapter({
    providerId: "demo",
    describe: async () => ({ ...base, providerId: "other" }),
    read: async () => []
  });
  await assert.rejects(() => adapter.inspect({}), /does not match/);
});
