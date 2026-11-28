"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, REGIONS, SCRIPTGROUPS, EXAMPLES } = require(latest("engine"));
const s = (t) => SCHEMES.shaw.convert(t);

test("Shavian: Konsonanten (hohe und tiefe Buchstaben, Liquide, Nasale)", () => {
  assert.equal(s("p t k f th s sh ch y ng"), "\u{10450} \u{10451} \u{10452} \u{10453} \u{10454} \u{10455} \u{10456} \u{10457} \u{10458} \u{10459}");
  assert.equal(s("b d g v dh z zh j w h"), "\u{1045A} \u{1045B} \u{1045C} \u{1045D} \u{1045E} \u{1045F} \u{10460} \u{10461} \u{10462} \u{10463}");
  assert.equal(s("l m r n"), "\u{10464} \u{10465} \u{1046E} \u{1046F}");
});

test("Shavian: Kurze Vokale und Diphthonge", () => {
  assert.equal(s("i e a ə o ü u"), "\u{10466} \u{10467} \u{10468} \u{10469} \u{1046A} \u{1046B} \u{10473}");
  assert.equal(s("ee ei ai oh oo oi aw ow ah"), "\u{10470} \u{10471} \u{10472} \u{10474} \u{10475} \u{10476} \u{10477} \u{1046C} \u{1046D}");
});

test("Shavian: Ligaturen mit r und Sonderbuchstaben", () => {
  assert.equal(s("ar or air er ər ear ia ew"), "\u{10478} \u{10479} \u{1047A} \u{1047B} \u{1047C} \u{1047D} \u{1047E} \u{1047F}");
  assert.equal(s("axr"), s("ər"));
  assert.equal(s("ax"), s("ə"));
});

test("Shavian: Backslash trennt, Groß-/Kleinschreibung ist egal", () => {
  assert.equal(s("a\\r"), "\u{10468}\u{1046E}");
  assert.equal(s("t\\h"), "\u{10451}\u{10463}");
  assert.equal(s("Th SH Ng"), s("th sh ng"));
});

test("Shavian: Alle 48 Buchstaben des Unicode-Blocks sind erreichbar", () => {
  const want = new Set();
  for (let c = 0x10450; c <= 0x1047F; c++) want.add(String.fromCodePoint(c));
  assert.deepEqual(new Set(Object.values(SCHEMES.shaw.map)), want);
  assert.equal(want.size, 48);
});

test("Shavian: Jeder Eingabeschl\u00FCssel ergibt allein getippt seinen Eintrag in der Tabelle", () => {
  const fails = [];
  for (const [k, v] of Object.entries(SCHEMES.shaw.map)) if (s(k) !== v) fails.push(k);
  assert.deepEqual(fails, []);
});

test("Shavian: Ziffern und Satzzeichen bleiben, Beispiele, Region, Schriftsystem, Richtung", () => {
  assert.equal(s("12, ."), "12, .");
  assert.equal(s(""), "");
  assert.equal(EXAMPLES.shaw.length, 3);
  for (const e of EXAMPLES.shaw) assert.ok(!/\p{Script=Latin}/u.test(s(e).replace(/[^\p{L}\p{M}]/gu, "")), e);
  assert.ok(REGIONS.find((r) => r.name === "Historisches Europa").ids.includes("shaw"));
  assert.ok(SCRIPTGROUPS.find((g) => g.name === "Weitere Schriften").ids.includes("shaw"));
  assert.equal(SCHEMES.shaw.rtl, false);
});
