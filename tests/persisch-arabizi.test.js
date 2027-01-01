"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES } = require(latest("engine"));
const fa = (t) => SCHEMES.fa.convert(t);
const ur = (t) => SCHEMES.ur.convert(t);

test("P1, P2: Arabizi-Ziffern im Wort sind Buchstaben", () => {
  assert.equal(fa("b2"), "\u0628\u0621");
  assert.equal(fa("3ali"), "\u0639\u0644\u06CC");
  assert.equal(fa("ba7r"), "\u0628\u062D\u0631");
  assert.equal(fa("3'arb"), "\u063A\u0631\u0628");
  assert.equal(fa("sa9r"), "\u0633\u0635\u0631");
});

test("P1: reine Zahlen und Ziffern ohne Arabizi-Bedeutung ergeben persische Ziffern", () => {
  assert.equal(fa("12"), "\u06F1\u06F2");
  assert.equal(fa("2"), "\u06F2");
  assert.equal(fa("12, 3?"), "\u06F1\u06F2\u060C \u06F3\u061F");
  assert.equal(fa("b1"), "\u0628\u06F1");
});

test("P1, ER-Z1: # vor Ziffern ergibt westliche Ziffern, auch neben Arabizi", () => {
  assert.equal(fa("#12"), "12");
  assert.equal(fa("3ali #3"), "\u0639\u0644\u06CC 3");
});

test("P2: die Eingabetabelle von fa nennt die Arabizi-Ziffern", () => {
  assert.equal(SCHEMES.fa.map["3"], "\u0639");
  assert.equal(SCHEMES.fa.map["9'"], "\u0636");
});

test("P1: Urdu bleibt unver\u00E4ndert", () => {
  assert.equal(ur("3"), "\u06F3");
  assert.equal(ur("b2"), "\u0628\u06F2");
});
