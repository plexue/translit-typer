"use strict";
// Pr\u00fcfung der neuen Schl\u00fcssel f\u00fcr cu (src/32b-cu-accents.js): E10 bis E15, E23, E24, E27, E39.
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES } = require(latest("engine"));

const cu = (s) => SCHEMES.cu.convert(s);
const A = "\u0430";
const OKSIA = "\u0301", VARIA = "\u0300", KAMORA = "\u0311", PSILI = "\u0486", TITLO = "\u0483", DASIA = "\u0485", KENDEMA = "\u030F";

test("cu: Einzelsymbole h\u00e4ngen das Zeichen an den Buchstaben davor (E10)", () => {
  const symbols = [["/", OKSIA], ["<", VARIA], [">", KAMORA], ["\u00b0", PSILI], ["=", TITLO]];
  for (const [k, v] of symbols) assert.equal(cu("a" + k), A + v, k);
});

test("cu: Pr\u00e4fix ~ und + ergeben dasselbe Zeichen (E11, E12)", () => {
  const prefix = {
    o: OKSIA, v: VARIA, k: KAMORA, p: PSILI, t: TITLO, d: DASIA,
    i: PSILI + OKSIA, a: PSILI + VARIA, g: PSILI + KAMORA, e: KENDEMA
  };
  for (const [l, v] of Object.entries(prefix)) {
    assert.equal(cu("a~" + l), A + v, "~" + l);
    assert.equal(cu("a+" + l), A + v, "+" + l);
  }
});

test("cu: Iso steht f\u00fcr Psili plus Oksia, Gro\u00df- und Kleinschreibung der K\u00fcrzel und Namen ist egal (E12)", () => {
  assert.equal(cu("a~i"), cu("a\u00b0/"));
  assert.equal(cu("a~O"), cu("a~o"));
  assert.equal(cu("a{OKSIA}"), cu("a{oksia}"));
});

test("cu: Namen der Gruppen 1 bis 3 ergeben ihr Zeichen (E23, E24, E27)", () => {
  const names = {
    "\u0301": ["oksia", "acute", "akut"],
    "\u0300": ["varia", "grave", "gravis"],
    "\u0311": ["kamora", "inverted-breve"],
    "\u0486": ["psili", "psili-pneumata"],
    "\u0485": ["dasia", "dasia-pneumata"],
    "\u030F": ["kendema", "double-grave", "doppelgravis"],
    "\u0486\u0301": ["iso"],
    "\u0486\u0300": ["apostrof", "apostrophe"],
    "\u0486\u0311": ["grosser-apostrof", "great-apostrophe"],
    "\u0483": ["titlo"],
    "\uFE2E": ["titlo-left", "titlo-links"],
    "\uFE2F": ["titlo-right", "titlo-rechts"],
    "\u0487": ["pokrytie"],
    "\uA66F": ["vzmet"],
    "\uA67C": ["kavyka"],
    "\uA67D": ["payerok"],
    "\u0484": ["palatalization", "palatalisierung"],
    "\u20DD": ["10000", "enclosing-circle", "zehntausend"],
    "\u0488": ["100000", "hundred-thousands", "hunderttausend"],
    "\u0489": ["1000000", "millions", "million"],
    "\uA670": ["10000000", "ten-millions", "zehn-millionen"],
    "\uA671": ["100000000", "hundred-millions", "hundert-millionen"],
    "\uA672": ["1000000000", "thousand-millions", "milliarde"]
  };
  for (const [v, list] of Object.entries(names)) for (const n of list) {
    assert.equal(cu("a{" + n + "}"), A + v, n);
  }
});

test("cu: 42 hochgestellte Buchstaben nur mit Unicode-Namen, Abgleich mit unicodedata 15.0.0 (E39)", () => {
  const SUP = [
    ["letter-be", 0x2DE0], ["letter-ve", 0x2DE1], ["letter-ghe", 0x2DE2],
    ["letter-de", 0x2DE3], ["letter-zhe", 0x2DE4], ["letter-ze", 0x2DE5],
    ["letter-ka", 0x2DE6], ["letter-el", 0x2DE7], ["letter-em", 0x2DE8],
    ["letter-en", 0x2DE9], ["letter-o", 0x2DEA], ["letter-pe", 0x2DEB],
    ["letter-er", 0x2DEC], ["letter-es", 0x2DED], ["letter-te", 0x2DEE],
    ["letter-ha", 0x2DEF], ["letter-tse", 0x2DF0], ["letter-che", 0x2DF1],
    ["letter-sha", 0x2DF2], ["letter-shcha", 0x2DF3], ["letter-fita", 0x2DF4],
    ["letter-es-te", 0x2DF5], ["letter-a", 0x2DF6], ["letter-ie", 0x2DF7],
    ["letter-djerv", 0x2DF8], ["letter-monograph-uk", 0x2DF9], ["letter-yat", 0x2DFA],
    ["letter-yu", 0x2DFB], ["letter-iotified-a", 0x2DFC], ["letter-little-yus", 0x2DFD],
    ["letter-big-yus", 0x2DFE], ["letter-iotified-big-yus", 0x2DFF], ["letter-ukrainian-ie", 0xA674],
    ["letter-i", 0xA675], ["letter-yi", 0xA676], ["letter-u", 0xA677],
    ["letter-hard-sign", 0xA678], ["letter-yeru", 0xA679], ["letter-soft-sign", 0xA67A],
    ["letter-omega", 0xA67B], ["letter-ef", 0xA69E], ["letter-iotified-e", 0xA69F],
  ];
  assert.equal(SUP.length, 42);
  assert.equal(new Set(SUP.map(([n]) => n)).size, 42);
  for (const [n, cp] of SUP) assert.equal(cu("a{" + n + "}"), A + String.fromCodePoint(cp), n);
  const keys = Object.keys(SCHEMES.cu.map).filter((k) => k.startsWith("{letter-"));
  assert.deepEqual(keys.sort(), SUP.map(([n]) => "{" + n + "}").sort());
});

test("cu: Der bisherige Bestand bleibt unver\u00e4ndert (E5)", () => {
  assert.equal(cu("\u011b \u0119 \u01eb"), "\u0463 \u0467 \u046b");
  assert.equal(cu("ot\u012d\u010de"), "\u043e\u0442\u044c\u0447\u0435");
});
