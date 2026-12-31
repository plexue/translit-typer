"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES } = require(latest("engine"));
const hy = (t) => SCHEMES.hy.convert(t), hyw = (t) => SCHEMES.hyw.convert(t);

test("Armenisch (A18, A19): ö und ü", () => {
  assert.equal(hy("ö ü"), "յո յու");
  assert.equal(hy("Ö Ü"), "Յո Յու");
  assert.equal(hy("ÖZ"), "ՅՈԶ");
  assert.equal(hy("ÜZ"), "ՅՈՒԶ");
  assert.equal(hy("GÖz"), "ԳՅոզ");
  assert.equal(hy("gÖz"), "գՅոզ");
});

test("Westarmenisch (W11, W12): ö und ü", () => {
  assert.equal(hyw("ö ü"), "էօ իւ");
  assert.equal(hyw("Ö Ü"), "Էօ Իւ");
  assert.equal(hyw("ÖZ"), "ԷՕԶ");
  assert.equal(hyw("ÜZ"), "ԻՒԶ");
  assert.equal(hyw("GÖz"), "ԿԷօզ");
  assert.equal(hyw("iw"), "իւ");
});
