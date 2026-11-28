"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, REGIONS, SCRIPTGROUPS, EXAMPLES } = require(latest("engine"));
const o = (t) => SCHEMES.osge.convert(t);

test("Osage: Vokale und nasale Doppellaute", () => {
  assert.equal(o("a ai a\u012F \u0259 e e\u012F i o o\u012F u"), "\u{104D8} \u{104D9} \u{104DA} \u{104DB} \u{104DF} \u{104E0} \u{104E3} \u{104EA} \u{104EB} \u{104F6}");
});

test("Osage: Nasalvokale mit Ogonek ergeben Vokal plus Nasalpunkt U+0358", () => {
  assert.equal(o("\u0105 \u01EB \u012F \u0259\u0328"), "\u{104D8}\u0358 \u{104EA}\u0358 \u{104E3}\u0358 \u{104DB}\u0358");
});

test("Osage: L\u00E4ngen- und Tonzeichen bleiben als Kombinationszeichen stehen", () => {
  assert.equal(o("\u0101 \u00E1 a\u030B"), "\u{104D8}\u0304 \u{104D8}\u0301 \u{104D8}\u030B");
  assert.equal(o("\u0105\u0304"), "\u{104D8}\u0304\u0358");
});

test("Osage: Konsonanten und voraspirierte Buchstaben", () => {
  assert.equal(o("br \u010D h\u010D h hy k hk ky l m n p hp s \u0161 t ht c hc ch \u00F0 w x \u0263 z \u017E"), "\u{104DC} \u{104DD} \u{104DE} \u{104E1} \u{104E2} \u{104E4} \u{104E5} \u{104E6} \u{104E7} \u{104E8} \u{104E9} \u{104EC} \u{104ED} \u{104EE} \u{104EF} \u{104F0} \u{104F1} \u{104F2} \u{104F3} \u{104F4} \u{104F5} \u{104F7} \u{104F8} \u{104F9} \u{104FA} \u{104FB}");
  assert.equal(o("sh zh dh gh"), o("\u0161 \u017E \u00F0 \u0263"));
});

test("Osage: Ejektive mit Apostroph ergeben Buchstabe plus U+02BC", () => {
  assert.equal(o("k' p' c'"), "\u{104E4}\u02BC \u{104EC}\u02BC \u{104F2}\u02BC");
  assert.equal(o("k\u2019"), "\u{104E4}\u02BC");
  assert.equal(o("'"), "'");
});

test("Osage: Gro\u00DFbuchstaben und das Beispiel der Wikipedia", () => {
  assert.equal(o("Wa\u017Ea\u017Ee"), "\u{104CF}\u{104D8}\u{104FB}\u{104D8}\u{104FB}\u{104DF}");
  assert.equal(o("H\u010D"), "\u{104B6}");
  assert.equal(o("A\u012F"), "\u{104B2}");
});

test("Osage: Alle 36 Buchstaben in Klein- und Gro\u00DFform sind erreichbar", () => {
  const strip = (c) => c.replace(/\u0358/g, "");
  const small = new Set(Object.values(SCHEMES.osge.map).map(strip)), cap = new Set(Object.values(SCHEMES.osge.upper).map(strip));
  const wantS = new Set(), wantC = new Set();
  for (let c = 0x104D8; c <= 0x104FB; c++) wantS.add(String.fromCodePoint(c));
  for (let c = 0x104B0; c <= 0x104D3; c++) wantC.add(String.fromCodePoint(c));
  assert.deepEqual(small, wantS);
  assert.deepEqual(cap, wantC);
  assert.equal(wantS.size, 36);
});

test("Osage: Jeder Eingabeschl\u00FCssel ergibt allein getippt (klein und mit Gro\u00DFbuchstabe) seinen Eintrag", () => {
  const fails = [];
  for (const [k, v] of Object.entries(SCHEMES.osge.map)) if (o(k) !== v.normalize("NFC")) fails.push(k);
  for (const [k, v] of Object.entries(SCHEMES.osge.upper)) if (o(k[0].toUpperCase() + k.slice(1)) !== v.normalize("NFC")) fails.push(k.toUpperCase());
  assert.deepEqual(fails, []);
});

test("Osage: Ziffern bleiben, Beispiele, Region, Schriftsystem, Richtung", () => {
  assert.equal(o("12"), "12");
  assert.equal(o(""), "");
  assert.equal(EXAMPLES.osge.length, 3);
  for (const e of EXAMPLES.osge) assert.ok(!/\p{Script=Latin}/u.test(o(e).replace(/[^\p{L}]/gu, "")), e);
  assert.ok(REGIONS.find((r) => r.name === "Nordamerika").ids.includes("osge"));
  assert.ok(SCRIPTGROUPS.find((g) => g.name === "Weitere Schriften").ids.includes("osge"));
  assert.equal(SCHEMES.osge.rtl, false);
});
