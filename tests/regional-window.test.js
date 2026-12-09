import test from "node:test";
import assert from "node:assert/strict";
import { calculateRasterWindow } from "../src/data/regional-window.js";

const raster = { width:1000, height:500, coverage:{west:20,south:-35,east:30,north:-30} };

test("maps a geographic subregion to native raster pixel window", () => {
  const window = calculateRasterWindow(raster,{west:22,south:-34,east:24,north:-32});
  assert.deepEqual(window,{left:200,top:100,right:400,bottom:300,width:200,height:200,cells:40000});
});

test("accepts exact full coverage and calculates all cells", () => {
  const window = calculateRasterWindow(raster,raster.coverage,500000);
  assert.equal(window.cells,500000);
  assert.deepEqual([window.left,window.top,window.right,window.bottom],[0,0,1000,500]);
});

test("rejects requests outside raster coverage", () => {
  assert.throws(()=>calculateRasterWindow(raster,{west:19,south:-34,east:24,north:-32}),/outside/);
});

test("rejects invalid bounds", () => {
  assert.throws(()=>calculateRasterWindow(raster,{west:24,south:-32,east:22,north:-34}),/positive width/);
});

test("enforces a maximum native-resolution cell budget", () => {
  assert.throws(()=>calculateRasterWindow(raster,raster.coverage,1000),/safety limit/);
});
