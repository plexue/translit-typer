"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, REGIONS, SCRIPTGROUPS, EXAMPLES, NOTES } = require(latest("engine"));
const td = (t) => SCHEMES.todr.convert(t);
const check = (pairs) => { for (const [i, o] of pairs) assert.equal(td(i), o, i); };

test("Todhri: W\u00f6rter in modernem Albanisch", () => {
  check([
    ["shqip", "\u{105e0}\u{105dc}\u{105d2}\u{105db}"],
    ["mir\u00eb", "\u{105d7}\u{105d2}\u{105dd}\u{105ca}"],
    ["faleminderit", "\u{105cb}\u{105c0}\u{105d5}\u{105c9}\u{105d7}\u{105d2}\u{105c7}\u{105c9}\u{105dd}\u{105d2}\u{105e2}"],
    ["bukuri", "\u{105c2}\u{105e4}\u{105d4}\u{105e4}\u{105dd}\u{105d2}"],
    ["sht\u00ebpi", "\u{105e1}\u{105ca}\u{105db}\u{105d2}"],
    ["ndihm\u00eb", "\u{105c7}\u{105d2}\u{105d0}\u{105d7}\u{105ca}"],
    ["mbr\u00ebmje", "\u{105c3}\u{105dd}\u{105ca}\u{105d7}\u{105d3}\u{105c9}"],
    ["kristi", "\u{105d4}\u{105dd}\u{105d2}\u{105ef}\u{105d2}"],
    ["anglisht", "\u{105c0}\u{105cd}\u{105d5}\u{105d2}\u{105e1}"],
  ]);
});

test("Todhri: Digraphen, Vorgenasale, Cluster und Trenner", () => {
  check([
    ["dh gj ll nj rr sh th xh zh", "\u{105c8} \u{105ce} \u{105d6} \u{105d9} \u{105de} \u{105e0} \u{105e3} \u{105e8} \u{105ed}"],
    ["mb nd ng ngj nx nxh", "\u{105c3} \u{105c7} \u{105cd} \u{105cf} \u{105e7} \u{105e9}"],
    ["sht st sk ps", "\u{105e1} \u{105ef} \u{105f0} \u{105f2}"],
    ["n\\d", "\u{105d8}\u{105c6}"],
    ["s\\h", "\u{105df}\u{105d0}"],
    ["ng\\j", "\u{105cd}\u{105d3}"],
    ["n\\gj", "\u{105d8}\u{105ce}"],
  ]);
});

test("Todhri: \u00e7 und \u00eb in beiden Eingabeformen", () => {
  check([
    ["c~", "\u{105c5}"],
    ["e~", "\u{105ca}"],
    ["\u00e7", "\u{105c5}"],
    ["\u00eb", "\u{105ca}"],
    ["c~a e~", "\u{105c5}\u{105c0} \u{105ca}"],
    ["\u00c7 \u00cb", "\u{105c5} \u{105ca}"],
  ]);
});

test("Todhri: AS, HJ, JY und griechische Buchstaben", () => {
  check([
    ["as~ hj jy", "\u{105c1} \u{105d1} \u{105eb}"],
    ["as", "\u{105c0}\u{105df}"],
    ["\u03b3 \u03db \u03be \u03c7 \u03c8 \u03c9", "\u{105ee} \u{105ef} \u{105f0} \u{105f1} \u{105f2} \u{105f3}"],
    ["GJ SH", "\u{105ce} \u{105e0}"],
  ]);
});

test("Todhri: Ziffern, Satzzeichen, w und Akzente bleiben, ~ ohne Zweck bleibt", () => {
  check([
    ["123, 4.", "123, 4."],
    ["w", "w"],
    ["\u00e1", "\u00e1"],
    ["tung~", "\u{105e2}\u{105e4}\u{105cd}~"],
    ["x", "\u{105e6}"],
  ]);
});

test("Todhri: Eingabetabelle (57 Eintr\u00e4ge), jeder Eintrag allein getippt", () => {
  const map = SCHEMES.todr.map;
  assert.equal(Object.keys(map).length, 57);
  for (const [k, v] of Object.entries(map)) assert.equal(td(k), v, k);
  assert.equal(new Set(Object.values(map)).size, 52);
});

test("Todhri: Region, Schriftgruppe, Eigenschaften, Beispiele und Hinweis", () => {
  assert.ok(REGIONS.find((r) => r.name === "Historisches Europa").ids.includes("todr"));
  assert.ok(SCRIPTGROUPS.find((g) => g.name === "Weitere Schriften").ids.includes("todr"));
  assert.equal(SCHEMES.todr.group, "Historisches Europa");
  assert.equal(SCHEMES.todr.rtl, false);
  assert.equal(EXAMPLES.todr.length, 3);
  for (const e of EXAMPLES.todr) assert.ok(!/[A-Za-z]/.test(td(e)), e);
  assert.match(NOTES.todr, /Nicht von Muttersprachlern gepr\u00fcft\.$/);
  assert.ok(NOTES.todr.length <= 450);
});
