"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, REGIONS, SCRIPTGROUPS, EXAMPLES } = require(latest("engine"));
const aat = (t) => SCHEMES.aat.convert(t);
const cps = (s) => [...s].map((c) => c.codePointAt(0));

test("Arvanitisch: Codepunkte von b, B, d, D, u, U, j, J (A17, A32)", () => {
  assert.deepEqual(cps(aat("b")), [0x62]);
  assert.deepEqual(cps(aat("B")), [0x42]);
  assert.deepEqual(cps(aat("d")), [0x64]);
  assert.deepEqual(cps(aat("D")), [0x44]);
  assert.deepEqual(cps(aat("u")), [0x223]);
  assert.deepEqual(cps(aat("U")), [0x222]);
  assert.deepEqual(cps(aat("j")), [0x3f3]);
  assert.deepEqual(cps(aat("J")), [0x37f]);
});

test("Arvanitisch: x und xh ergeben lateinisches d plus sigma (A28, A32)", () => {
  assert.deepEqual(cps(SCHEMES.aat.map.x), [0x64, 0x3c3]);
  assert.deepEqual(cps(SCHEMES.aat.map.xh), [0x64, 0x3c3, 0x308]);
  assert.deepEqual(cps(aat("xa")), [0x64, 0x3c3, 0x3b1]);
  assert.deepEqual(cps(aat("Xa")), [0x44, 0x3c3, 0x3b1]);
  assert.deepEqual(cps(aat("xha")), [0x64, 0x3c3, 0x308, 0x3b1]);
  assert.deepEqual(cps(aat("Xha")), [0x44, 0x3c3, 0x308, 0x3b1]);
});

test("Arvanitisch: Digraphen vor einfachen Schluesseln, Backslash trennt", () => {
  assert.equal(aat("gj"), "\u03b3\u0307");
  assert.equal(aat("g\\j"), "\u03b3\u03f3");
  assert.equal(aat("dh"), "\u03b4");
  assert.equal(aat("ll"), "\u03bb\u03bb");
  assert.equal(aat("rr"), "\u03c1\u0307");
  assert.equal(aat("e'"), aat("\u00eb"));
});

test("Arvanitisch: Grossschreibung", () => {
  assert.equal(aat("Gj"), "\u0393\u0307");
  assert.equal(aat("Sh"), "\u03a3\u0308");
  assert.equal(aat("\u00cb"), "\u0395\u0330");
  assert.equal(aat("Ca"), "\u03a4\u03c3\u03b1");
  assert.equal(aat("Ll"), "\u039b\u03bb");
  assert.equal(aat("Q"), "\u039a\u0307");
  assert.equal(aat("Th"), "\u0398");
});

test("Arvanitisch: NFC der Eingabe (A31)", () => {
  assert.equal(aat("e\u0308"), aat("\u00eb"));
  assert.equal(aat("c\u0327"), aat("\u00e7"));
  assert.equal(aat("\u00eb"), "\u03b5\u0330");
  assert.equal(aat("\u00e7"), "\u03c4\u03c2\u0308");
});

test("Arvanitisch: Schluss-Sigma (A25, A33, A34, A35)", () => {
  assert.equal(aat("kas"), "\u03ba\u03b1\u03c2");
  assert.equal(aat("kasa"), "\u03ba\u03b1\u03c3\u03b1");
  assert.equal(aat("KAS"), "\u039a\u0391\u03a3");
  assert.equal(aat("c"), "\u03c4\u03c2");
  assert.equal(aat("x"), "d\u03c2");
  assert.equal(aat("xh"), "d\u03c2\u0308");
  assert.equal(aat("kash"), "\u03ba\u03b1\u03c2\u0308");
  assert.equal(aat("kasha"), "\u03ba\u03b1\u03c3\u0308\u03b1");
  assert.equal(aat("as'"), "\u03b1\u03c2'");
});

test("Arvanitisch: einzelnes sigma bleibt sigma (A34), jeder Buchstabe setzt das Wort fort (A35)", () => {
  assert.equal(aat("s"), "\u03c3");
  assert.equal(aat("sh"), "\u03c3\u0308");
  assert.equal(aat("s'"), "\u03c3'");
  assert.equal(aat("sw"), "\u03c3w");
  assert.equal(aat("asw"), "\u03b1\u03c3w");
});

test("Arvanitisch: jeder Eintrag der Eingabetabelle ergibt allein getippt sein Zeichen", () => {
  const FINAL = { c: "\u03c4\u03c2", "\u00e7": "\u03c4\u03c2\u0308", x: "d\u03c2", xh: "d\u03c2\u0308" };
  const fails = [];
  for (const [k, v] of Object.entries(SCHEMES.aat.map)) {
    const want = FINAL[k] || v, got = aat(k);
    if (got !== want) fails.push(k + " -> " + got + " statt " + want);
  }
  assert.deepEqual(fails, []);
});

test("Arvanitisch steht in Balkan und Suedeuropa und Griechisch, Beispiele vorhanden", () => {
  assert.ok(REGIONS.find((r) => r.name === "Balkan und S\u00fcdeuropa").ids.includes("aat"));
  assert.ok(SCRIPTGROUPS.find((g) => g.name === "Griechisch").ids.includes("aat"));
  assert.equal(SCHEMES.aat.group, "Balkan und S\u00fcdeuropa");
  assert.equal(EXAMPLES.aat.length, 3);
  assert.equal(aat(EXAMPLES.aat[2]), "\u0391\u03c1b\u03b5\u0330\u03c1\u03b9, \u03b3\u0307\u03b1\u03ba, \u03b8\u03b5\u03c3\u03b1\u03c1");
});
