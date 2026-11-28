"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES } = require(latest("engine"));
const be = (x) => SCHEMES.be.convert(x);

test("Belarussisch: ia/io/iu/ie sind Alternativen zu ja/jo/ju/je", () => {
  assert.equal(be("ia"), "я"); assert.equal(be("io"), "ё"); assert.equal(be("iu"), "ю"); assert.equal(be("ie"), "е");
  for (const [a, b] of [["ia", "ja"], ["io", "jo"], ["iu", "ju"], ["ie", "je"]]) assert.equal(be(a), be(b));
});
test("Belarussisch: Groß-/Kleinschreibung und Wörter", () => {
  assert.equal(be("Ia"), "Я"); assert.equal(be("IA"), "Я"); assert.equal(be("Iurka"), "Юрка");
  assert.equal(be("liubliu"), "люблю"); assert.equal(be("Ziamlia"), "Зямля");
});
test("Belarussisch: Backslash trennt і + а/о/у", () => {
  assert.equal(be("i\\a"), "іа"); assert.equal(be("i\\o"), "іо"); assert.equal(be("i\\u"), "іу");
});
