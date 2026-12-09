"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, REGIONS, SCRIPTGROUPS, EXAMPLES } = require(latest("engine"));
const pnt = (t) => SCHEMES.pnt.convert(t);
const cps = (s) => [...s].map((c) => c.codePointAt(0));
const nfc = (s) => s.normalize("NFC");

test("Pontisch: Haceck-Zeichen sind Buchstabe plus U+030C, tsh allein am Wortende mit \u03c2 (P2, P3, P11)", () => {
  assert.deepEqual(cps(pnt("sh")), [0x3c7, 0x30c]);
  assert.deepEqual(cps(pnt("tsh")), [0x3c4, 0x3c2, 0x30c]);
  assert.deepEqual(cps(pnt("tsha")), [0x3c4, 0x3c3, 0x30c, 0x3b1]);
  assert.deepEqual(cps(pnt("tzh")), [0x3c4, 0x3b6, 0x30c]);
  assert.deepEqual(cps(pnt("Sh")), [0x3a7, 0x30c]);
  assert.deepEqual(cps(pnt("Tsh")), [0x3a4, 0x3c2, 0x30c]);
  assert.deepEqual(cps(pnt("Tzh")), [0x3a4, 0x3b6, 0x30c]);
});

test("Pontisch: ia, io, u und ou (P4, P5, P8)", () => {
  assert.equal(pnt("ia"), "\u03b9\u03b1");
  assert.equal(pnt("io"), "\u03b9\u03bf");
  assert.equal(pnt("u"), "\u03c5");
  assert.equal(nfc(pnt("u'")), "\u03cd");
  assert.equal(pnt("ou"), "\u03bf\u03c5");
  assert.equal(pnt("y"), "\u03c5");
});

test("Pontisch: Schluss-Sigma auch vor dem Haceck, nicht vor Apostroph (P11, S1, S2, S4)", () => {
  assert.equal(pnt("kas"), "\u03ba\u03b1\u03c2");
  assert.equal(pnt("kasa"), "\u03ba\u03b1\u03c3\u03b1");
  assert.equal(pnt("s"), "\u03c3");
  assert.equal(pnt("KAS"), "\u039a\u0391\u03a3");
  assert.equal(pnt("kas'"), "\u03ba\u03b1\u03c3'");
  assert.equal(pnt("kas-kas"), "\u03ba\u03b1\u03c2-\u03ba\u03b1\u03c2");
  assert.deepEqual(cps(pnt("katsh")), [0x3ba, 0x3b1, 0x3c4, 0x3c2, 0x30c]);
  assert.deepEqual(cps(pnt("katsha")), [0x3ba, 0x3b1, 0x3c4, 0x3c3, 0x30c, 0x3b1]);
  assert.deepEqual(cps(pnt("katsh'")), [0x3ba, 0x3b1, 0x3c4, 0x3c3, 0x30c, 0x27]);
});

test("Pontisch: jeder Eintrag der Eingabetabelle ergibt allein getippt sein Zeichen, \u03c3 vor dem Haceck am Wortende als \u03c2 (P11)", () => {
  const fails = [];
  for (const [k, v] of Object.entries(SCHEMES.pnt.map)) {
    const got = pnt(k);
    const want = nfc(v).replace(/\u03c3(?=\u030c$)/, "\u03c2");
    if (nfc(got) !== want) fails.push(k + " -> " + got + " statt " + want);
  }
  assert.deepEqual(fails, []);
});

test("Pontisch: Beispiele ergeben die Schreibweise der Quelle ohne Lateinreste", () => {
  assert.equal(EXAMPLES.pnt.length, 3);
  for (const x of EXAMPLES.pnt) assert.ok(!/[A-Za-z]/.test(pnt(x)), x);
  assert.equal(nfc(pnt(EXAMPLES.pnt[1])), nfc("\u03c0\u03bf\u03bd\u03c4\u03b9\u03b1\u03ba\u03ac, \u03c1\u03c9\u03bc\u03b1\u03af\u03b9\u03ba\u03b1, \u03ba\u03b1\u03bb\u03ac\u03c4\u03c3\u030c\u03b5\u03bc\u03b1\u03bd, \u03b3\u03b1\u03bd\u03b5\u03cd\u03c9, \u03b4\u03cc\u03bd\u03c4\u03b9"));
  assert.equal(nfc(pnt(EXAMPLES.pnt[2])), nfc("\u03b8\u03ad\u03ba\u03c9, \u03bf\u03c3\u03c0\u03b9\u03c4\u03cc\u03c0\u03bf\u03bd, \u03c7\u03ac\u03c3\u03bf\u03bd, \u03ad\u03bc\u03bf\u03c1\u03c6\u03b1, \u03b5\u03b3\u03ac\u03c0\u03b5\u03c3\u03b1"));
});

test("Pontisch steht in Balkan und Suedeuropa und Griechisch", () => {
  assert.ok(REGIONS.find((r) => r.name === "Balkan und S\u00fcdeuropa").ids.includes("pnt"));
  assert.ok(SCRIPTGROUPS.find((g) => g.name === "Griechisch").ids.includes("pnt"));
  assert.equal(SCHEMES.pnt.group, "Balkan und S\u00fcdeuropa");
  assert.equal(SCHEMES.pnt.label, "Pontisch");
});
