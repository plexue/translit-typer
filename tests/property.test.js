"use strict";
// Eigenschaftstests für die neueren Schriften (ab v55) und die südasiatischen Ergänzungen.
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, EXAMPLES } = require(latest("engine"));

const IDS = "cnr cu rue rsk lez dar lbe agx rut tab nog crh cjs inh abq krc kum dng evn mrj myv mdf ckt kmr mol xmf sva"
  .split(" ").filter((id) => SCHEMES[id]);
const CYR = IDS.filter((id) => !["xmf", "sva"].includes(id));
const CONTEXT = new Set(["e"]);
const CU_MARK_START = /^[\u0300\u0301\u030F\u0311\u0483-\u0489\u20DD\u2DE0-\u2DFF\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uFE2E\uFE2F]/u;

test("Jeder Eingabeschlüssel ergibt allein getippt seinen Eintrag in der Tabelle", () => {
  const fails = [];
  for (const id of IDS) for (const [k, v] of Object.entries(SCHEMES[id].map)) {
    if (CONTEXT.has(k) || !/^[\x20-\x7e\u00c0-\u02ff]+$/.test(k)) continue;
    const want = id === "cu" && CU_MARK_START.test(v) ? "\u25CC" + v : v;
    if (SCHEMES[id].convert(k) !== want) fails.push(id + ": " + k);
  }
  assert.deepEqual(fails, []);
});

test("Kyrillische Eingabe, Ziffern und Satzzeichen bleiben unverändert", () => {
  for (const id of IDS) for (const s of ["Привет, мир! 123 ӏ ҷ", "1, 2; 3. (4)! ?", ""]) assert.equal(SCHEMES[id].convert(s), s, id);
});

test("Swanisch: Doppelpunkt und Buchstabenpaare bleiben unverändert, ASCII-Ersatz greift nur mit _ und ~", () => {
  const sva = (x) => SCHEMES.sva.convert(x);
  assert.equal(sva("kveqanaa: mtebi"), "ქვეყანაა: მთები");
  assert.equal(sva("aeroporti"), "აეროფორთი");
  assert.equal(sva("a_ e_ i_ o_ u_ ə_"), "ა\u0304 ე\u0304 ი\u0304 ო\u0304 უ\u0304 ჷ\u0304");
  assert.equal(sva("a~ o~ u~"), "ა\u0308 ო\u0308 უ\u0308");
});

test("Moldauisch: häufige Wörter und angezeigte Eingabetabelle", () => {
  const m = (x) => SCHEMES.mol.convert(x);
  assert.equal(m("CHIȘINĂU"), "КИШИНЭУ");
  assert.equal(m("pâine"), "пыне");
  assert.equal(m("cinci"), "чинчь");
  for (const [k, v] of Object.entries(SCHEMES.mol.map)) assert.equal(m(k), v, k);
});

test("Beispiele der neuen kyrillischen Schriften enthalten keine Lateinreste", () => {
  for (const id of CYR) for (const x of EXAMPLES[id]) assert.ok(!/[A-Za-z]/.test(SCHEMES[id].convert(x)), id + ": " + x);
});
