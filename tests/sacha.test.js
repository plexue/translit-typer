"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES } = require(latest("engine"));
const sah = (x) => SCHEMES.sah.convert(x);

test("Sacha: Sacha-Wörter ohne Sonderzeichen (S1, S3, S8)", () => {
  assert.equal(sah("beje"), "бэйэ");
  assert.equal(sah("bejeleriger"), "бэйэлэригэр");
  assert.equal(sah("turuja"), "туруйа");
  assert.equal(sah("kyajan"), "кыайан");
});
test("Sacha: dj und nj (S2)", () => {
  assert.equal(sah("dj"), "дь"); assert.equal(sah("nj"), "нь"); assert.equal(sah("nnj"), "ннь");
  assert.equal(sah("Djon"), "Дьон"); assert.equal(sah("njymalaax"), "ньымалаах");
});
test("Sacha: ya, yu, yo, ye sind y plus Vokal (S4, S4a, S9)", () => {
  assert.equal(sah("tya"), "тыа"); assert.equal(sah("bya"), "быа"); assert.equal(sah("yal"), "ыал");
  assert.equal(sah("xahyat"), "хаһыат");
  assert.equal(sah("yu"), "ыу"); assert.equal(sah("yo"), "ыо"); assert.equal(sah("ye"), "ыэ");
});
test("Sacha: eh ist э plus һ (S5)", () => {
  assert.equal(sah("belieteehin"), "бэлиэтээһин");
});
test("Sacha: russische Buchstaben mit Unterstrich (S6, S7)", () => {
  assert.equal(sah("ja_"), "я"); assert.equal(sah("ju_"), "ю"); assert.equal(sah("jo_"), "ё"); assert.equal(sah("je_"), "е");
  assert.equal(sah("Rossija_"), "Россия"); assert.equal(sah("jo_lka"), "ёлка");
  assert.equal(sah("ju_bilje_j"), "юбилей");
});
test("Sacha: Alias und Beispieltext (S10)", () => {
  assert.equal(sah("ö"), "ө"); assert.equal(sah("ü"), "ү"); assert.equal(sah("ñ"), "ҥ"); assert.equal(sah("ı"), "ы");
  assert.equal(sah("gh ng oe ue h e"), "ҕ ҥ ө ү һ э");
  assert.equal(sah("Doroobo! Sakha tyla — Sakha Sire."), "Дорообо! Саха тыла — Саха Сирэ.");
});
