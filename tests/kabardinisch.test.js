"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES } = require(latest("engine"));
const cv = (t) => SCHEMES.kbd.convert(t);

const FAELLE = [
  ["a", "\u044d"], ["aa", "\u0430"], ["eh", "\u044d"], ["e", "\u0435"], ["je", "\u0435"], ["ja", "\u0435"],
  ["jo", "\u0451"], ["ju", "\u044e"], ["jaa", "\u044f"], ["j", "\u0439"], ["jy", "\u0438"], ["yj", "\u0438"],
  ["gh", "\u0433\u044a"], ["ghu", "\u0433\u044a\u0443"], ["dj", "\u0434\u0436"], ["zh", "\u0436"],
  ["zh`", "\u0436\u044c"], ["q", "\u043a\u044a"], ["qu", "\u043a\u044a\u0443"], ["kx", "\u043a\u0445\u044a"],
  ["k'", "\u043a\u04cf"], ["k'u", "\u043a\u04cf\u0443"], ["lh", "\u043b\u044a"], ["l'", "\u043b\u04cf"],
  ["lh'", "\u043b\u04cf"], ["w", "\u0443"], ["ua", "\u0443\u044d"], ["uaa", "\u0443\u0430"],
  ["aw", "\u044d\u0443"], ["yw", "\u044b\u0443"], ["ya", "\u044b\u044d"], ["yaa", "\u044b\u0430"],
  ["yu", "\u044b\u0443"], ["yo", "\u044b\u043e"], ["ye", "\u044b\u0435"], ["xh", "\u0445\u044a"],
  ["h", "\u0445\u044c"], ["kh", "\u0445"], ["ts", "\u0446"], ["c", "\u0446"], ["ts'", "\u0446\u04cf"],
  ["c'", "\u0446\u04cf"], ["ch'", "\u0447\u04cf"], ["sh`", "\u0449"], ["sh'", "\u0449\u04cf"],
  ["sh`'", "\u0449\u04cf"], ["g\"", "\u0433\u044a"], ["`", "\u044c"], ["'", "\u04cf"], ["|", "\u04cf"],
  ["y", "\u044b"], ["\u0131", "\u044b"], ["\u0259", "\u044b"]
];

test("kbd: Tastenzuordnung nach der Zeichentabelle (K1 bis K19)", () => {
  for (const [ein, aus] of FAELLE) assert.equal(cv(ein), aus, ein);
});

test("kbd: e ergibt auch am Wortanfang e (K19)", () => {
  assert.equal(cv("e"), "\u0435");
  assert.equal(cv("e e"), "\u0435 \u0435");
});

test("kbd: Trenner \\ loest Kuerzel auf (K10)", () => {
  assert.equal(cv("a\\a"), "\u044d\u044d");
  assert.equal(cv("k\\x"), "\u043a\u0445");
  assert.equal(cv("t\\s"), "\u0442\u0441");
  assert.equal(cv("j\\a"), "\u0439\u044d");
  assert.equal(cv("sh\\`"), "\u0448\u044c");
});

test("kbd: Palochka nach K15, Standard ohne Dropdown", () => {
  assert.equal(cv("K'al"), "\u041a\u04cf\u044d\u043b");
  assert.equal(cv("K'A"), "\u041a\u04c0\u042d");
  assert.equal(cv("AK'"), "\u042d\u041a\u04c0");
  assert.equal(cv("k'A"), "\u043a\u04c0\u042d");
  assert.equal(cv("KK'"), "\u041a\u041a\u04c0");
  assert.equal(cv("Ch'"), "\u0427\u04cf");
  assert.equal(cv("CH'"), "\u0427\u04c0");
  assert.equal(cv("'A"), "\u04c0\u042d");
  assert.equal(cv("'a"), "\u04cf\u044d");
  assert.equal(cv("k' A"), "\u043a\u04cf \u042d");
});

test("kbd: Grossschreibung bei mehrzeichiger Ausgabe (K18)", () => {
  assert.equal(cv("Ha"), "\u0425\u044c\u044d");
  assert.equal(cv("HA"), "\u0425\u042c\u042d");
  assert.equal(cv("Qa"), "\u041a\u044a\u044d");
  assert.equal(cv("QA"), "\u041a\u042a\u042d");
  assert.equal(cv("Gh"), "\u0413\u044a");
  assert.equal(cv("GH"), "\u0413\u042a");
  assert.equal(cv("Gha"), "\u0413\u044a\u044d");
  assert.equal(cv("GHA"), "\u0413\u042a\u042d");
  assert.equal(cv("H"), "\u0425\u042c");
  assert.equal(cv("Q"), "\u041a\u042a");
  assert.equal(cv("H A"), "\u0425\u042c \u042d");
});
