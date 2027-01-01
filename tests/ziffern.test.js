"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES } = require(latest("engine"));
const cv = (id, t) => SCHEMES[id].convert(t);
const ZERO = { hi: 0x966, bn: 0x9E6, pa: 0xA66, gu: 0xAE6, or: 0xB66, ta: 0xBE6, te: 0xC66, kn: 0xCE6, ml: 0xD66, as: 0x9E6, mr: 0x966, ne: 0x966, sa: 0x966, mai: 0x966, doi: 0x966, hne: 0x966, anp: 0x966, new: 0x11450, th: 0xE50, lo: 0xED0 };
const ziffern = (z, n) => Array.from(n, (d) => String.fromCodePoint(z + Number(d))).join("");

test("ER-Z1: eine ASCII-Ziffer ergibt die Ziffer der Schrift (Abugida, Rota)", () => {
  for (const [id, z] of Object.entries(ZERO)) assert.equal(cv(id, "2027"), ziffern(z, "2027"), id);
});

test("ER-Z1, ER-Z3: # vor einer Ziffernfolge ergibt westliche Ziffern, das # entfaellt", () => {
  for (const [id, z] of Object.entries(ZERO)) {
    assert.equal(cv(id, "#2027"), "2027", id);
    assert.equal(cv(id, "1#23"), ziffern(z, "1") + "23", id);
  }
});

test("ER-Z3: # ohne Ziffer bleibt unveraendert", () => {
  assert.equal(cv("hi", "#"), "#");
  assert.equal(cv("hi", "#a"), "#\u0905");
});

test("ER-Z1: Persisch, Sorani, Jawi, Pegon", () => {
  assert.equal(cv("fa", "12"), "\u06F1\u06F2");
  assert.equal(cv("ckb", "12"), "\u0661\u0662");
  assert.equal(cv("jawi", "12"), "\u0661\u0662");
  assert.equal(cv("pegj", "12"), "\u0661\u0662");
  for (const id of ["fa", "ckb", "jawi", "pegj"]) assert.equal(cv(id, "#12"), "12", id);
});

test("ER-Z15, ER-Z17: Paiboon, Ziffern und # am Wortanfang", () => {
  assert.equal(cv("thp", "12"), "\u0E51\u0E52");
  assert.equal(cv("thp", "#12"), "12");
});

test("ER-Z4: Schriften ohne eigene Ziffern lassen # und Ziffern stehen", () => {
  for (const id of ["ru", "shaw", "he"]) assert.equal(cv(id, "#12"), "#12", id);
});

test("ER-Z2, ER-Z9: lep und hung bleiben wie bisher", () => {
  assert.equal(cv("lep", "#12"), "\u1C41\u1C42");
  assert.equal(cv("lep", "12"), "12");
  assert.equal(cv("hung", "12"), "12");
});

test("ER-Z10 bis ER-Z13, ER-Z18, ER-Z19: Schriftziffern von ks, kkar, ugar, shi, sw, xej und si", () => {
  const Z = { ks: 0x6F0, kkar: 0x6F0, ugar: 0x6F0, shi: 0x660, sw: 0x660, xej: 0x660, si: 0xDE6 };
  for (const [id, z] of Object.entries(Z)) {
    assert.equal(cv(id, "2027"), ziffern(z, "2027"), id);
    assert.equal(cv(id, "#2027"), "2027", id);
    assert.equal(cv(id, "1#23"), ziffern(z, "1") + "23", id);
  }
});

test("ER-Z1, ER-Z8: arabische Schemata, Ziffern und # (#1069)", () => {
  const Z = { ar: 0x660, ur: 0x6F0, ps: 0x6F0, sd: 0x6F0, pnb: 0x6F0, bsar: 0x660, bear: 0x660 };
  if (SCHEMES.arn) Z.arn = 0x660;
  for (const [id, z] of Object.entries(Z)) {
    assert.equal(cv(id, "2027"), ziffern(z, "2027"), id);
    assert.equal(cv(id, "#2027"), "2027", id);
    assert.equal(cv(id, "1#23"), ziffern(z, "1") + "23", id);
  }
});
