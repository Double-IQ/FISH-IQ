import test from "node:test";
import assert from "node:assert/strict";
import { normalizeViewport, zoomViewportAt, panViewport } from "../src/data/raster-viewport.js";

test("default viewport shows the full raster", () => {
  assert.deepEqual(normalizeViewport(), {x:0,y:0,width:1,height:1});
});

test("zoom keeps the chosen anchor at the same screen position", () => {
  const zoomed = zoomViewportAt({x:0,y:0,width:1,height:1},2,0.25,0.75);
  assert.deepEqual(zoomed,{x:0.125,y:0.375,width:0.5,height:0.5});
});

test("zoom is bounded and reset-sized viewport is valid", () => {
  assert.deepEqual(zoomViewportAt({x:0.4,y:0.4,width:0.2,height:0.2},100),{x:0.46,y:0.46,width:0.08,height:0.08});
  assert.deepEqual(normalizeViewport({x:4,y:-2,width:3,height:0}),{x:0,y:0,width:1,height:0.08});
});

test("drag panning moves the viewed area opposite pointer movement", () => {
  const moved = panViewport({x:0.2,y:0.2,width:0.5,height:0.5},0.1,-0.1);
  assert.ok(Math.abs(moved.x - 0.15) < 1e-12);
  assert.equal(moved.y, 0.25);
  assert.equal(moved.width, 0.5);
  assert.equal(moved.height, 0.5);
});

test("invalid zoom and pan values are rejected", () => {
  assert.throws(() => zoomViewportAt({},0),/positive/);
  assert.throws(() => panViewport({},NaN,0),/finite/);
});
