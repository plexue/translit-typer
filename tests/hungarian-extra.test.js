"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES } = require(latest("engine"));
const h = (t) => SCHEMES.hung.convert(t);
const cp = (...a) => String.fromCodePoint(...a);
const ONE = 0x10CFA, FIVE = 0x10CFB, TEN = 0x10CFC, FIFTY = 0x10CFD, HUNDRED = 0x10CFE, THOUSAND = 0x10CFF;

test("Altungarisch: q = k, w = v, x = k + sz, y = i (klein und gro\u00DF)", () => {
  assert.equal(h("q w x y"), cp(0x10CD3) + " " + cp(0x10CEE) + " " + cp(0x10CD3, 0x10CE5) + " " + cp(0x10CD0));
  assert.equal(h("Q W X Y"), cp(0x10C93) + " " + cp(0x10CAE) + " " + cp(0x10C93, 0x10CE5) + " " + cp(0x10C90));
  assert.equal(h("gy ly ny ty"), cp(0x10CCE) + " " + cp(0x10CD7) + " " + cp(0x10CDA) + " " + cp(0x10CE8));
});

test("Altungarisch: Die neun Ligaturen sind eigene Zeichen, klein und gro\u00DF", () => {
  const lig = [["amb", 0x10C83], ["enc", 0x10C85], ["and", 0x10C88], ["ak", 0x10C94], ["unk", 0x10C95], ["emp", 0x10CA1], ["ent", 0x10CA7], ["ch", 0x10CA9], ["us", 0x10CB2]];
  for (const [k, c] of lig) {
    assert.equal(h(k), cp(c + 0x40), k);
    assert.equal(h(k[0].toUpperCase() + k.slice(1)), cp(c), k.toUpperCase());
  }
});

test("Altungarisch: Ligaturen gelten in W\u00F6rtern, die Digraphen sz, ty und cs bleiben erhalten", () => {
  assert.equal(h("csak"), h("cs") + h("ak"));
  assert.equal(h("ambrus"), h("amb") + h("r") + h("us"));
  assert.equal(h("usz"), h("u") + h("sz"));
  assert.equal(h("enty"), h("e") + h("n") + h("ty"));
  assert.equal(h("encs"), h("e") + h("n") + h("cs"));
});

test("Altungarisch: Ein Backslash verhindert die Ligatur", () => {
  assert.equal(h("a\\k"), h("a") + h("k"));
  assert.equal(h("u\\s"), h("u") + h("s"));
  assert.equal(h("c\\h"), h("c") + h("h"));
});

test("Altungarisch: Zahlzeichen mit #, Einer und Zehner additiv, Hunderter und Tausender mit Faktor", () => {
  const cases = [
    ["#1", [ONE]], ["#4", [ONE, ONE, ONE, ONE]], ["#5", [FIVE]], ["#6", [FIVE, ONE]], ["#9", [FIVE, ONE, ONE, ONE, ONE]],
    ["#10", [TEN]], ["#40", [TEN, TEN, TEN, TEN]], ["#50", [FIFTY]], ["#90", [FIFTY, TEN, TEN, TEN, TEN]],
    ["#100", [HUNDRED]], ["#200", [ONE, ONE, HUNDRED]], ["#500", [FIVE, HUNDRED]],
    ["#1000", [THOUSAND]], ["#2024", [ONE, ONE, THOUSAND, TEN, TEN, ONE, ONE, ONE, ONE]], ["#25000", [TEN, TEN, FIVE, THOUSAND]]
  ];
  for (const [input, want] of cases) assert.equal(h(input), cp(...want), input);
  assert.equal(h("12 #3 x"), "12 " + cp(ONE, ONE, ONE) + " " + cp(0x10CD3, 0x10CE5));
});

test("Altungarisch: Ohne # und bei 0 oder \u00FCber 999999 bleiben Ziffern stehen", () => {
  assert.equal(h("2024"), "2024");
  assert.equal(h("#0"), "#0");
  assert.equal(h("#1000000"), "#1000000");
  assert.equal(h("#"), "#");
});
