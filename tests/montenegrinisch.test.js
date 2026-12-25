"use strict";
// Montenegrinisch (cnr): Regeln aus docs/urs/montenegrinisch/montenegrinisch.md (M6, M8, M9, M11 bis M13).
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES } = require(latest("engine"));

const c = (x) => SCHEMES.cnr.convert(x);

test("cnr: Trenner und zusaetzliche Eingaben (M6, M8)", () => {
  assert.equal(c("nad\\\u017eivjeti"), "\u043d\u0430\u0434\u0436\u0438\u0432\u0458\u0435\u0442\u0438");
  assert.equal(c("sjutra"), "\u0441\u0301\u0443\u0442\u0440\u0430");
  assert.equal(c("s\\jutra"), "\u0441\u0458\u0443\u0442\u0440\u0430");
  assert.equal(c("zjenica"), "\u0437\u0301\u0435\u043d\u0438\u0446\u0430");
  assert.equal(c("z\\jenica"), "\u0437\u0458\u0435\u043d\u0438\u0446\u0430");
  assert.equal(c("tjerati"), "\u045b\u0435\u0440\u0430\u0442\u0438");
  assert.equal(c("t\\jerati"), "\u0442\u0458\u0435\u0440\u0430\u0442\u0438");
  assert.equal(c("cjelina"), "\u045b\u0435\u043b\u0438\u043d\u0430");
  assert.equal(c("c\\jelina"), "\u0446\u0458\u0435\u043b\u0438\u043d\u0430");
});

test("cnr: Digraphe in jeder Grossschreibung, auch lJ, nJ und dZ-caron (M9, F9)", () => {
  assert.equal(c("Ljubav"), "\u0409\u0443\u0431\u0430\u0432");
  assert.equal(c("LJUBAV"), "\u0409\u0423\u0411\u0410\u0412");
  assert.equal(c("ProLje\u0107e"), "\u041f\u0440\u043e\u0409\u0435\u045b\u0435");
  assert.equal(c("NJIVA"), "\u040a\u0418\u0412\u0410");
  assert.equal(c("D\u017eep"), "\u040f\u0435\u043f");
  assert.equal(c("D\u017dEP"), "\u040f\u0415\u041f");
  assert.equal(c("lJudi"), "\u0409\u0443\u0434\u0438");
  assert.equal(c("nJiva"), "\u040a\u0438\u0432\u0430");
  assert.equal(c("d\u017dep"), "\u040f\u0435\u043f");
});

test("cnr: q, w, x, y (M11, M12)", () => {
  assert.equal(c("quiz"), "\u043a\u0432\u0438\u0437");
  assert.equal(c("qatar"), "\u043a\u0432\u0430\u0442\u0430\u0440");
  assert.equal(c("faq"), "\u0444\u0430\u043a\u0432");
  assert.equal(c("web"), "\u0432\u0435\u0431");
  assert.equal(c("taxi"), "\u0442\u0430\u043a\u0441\u0438");
  assert.equal(c("yoga"), "\u0458\u043e\u0433\u0430");
  assert.equal(c("system"), "\u0441\u0438\u0441\u0442\u0435\u043c");
  assert.equal(c("hobby"), "\u0445\u043e\u0431\u0431\u0438");
  assert.equal(c("gym"), "\u0433\u0438\u043c");
});

test("cnr: Grossschreibung von Q, W, X, Y (M13)", () => {
  assert.equal(c("Quiz"), "\u041a\u0432\u0438\u0437");
  assert.equal(c("QUIZ"), "\u041a\u0412\u0418\u0417");
  assert.equal(c("Qatar"), "\u041a\u0432\u0430\u0442\u0430\u0440");
  assert.equal(c("QATAR"), "\u041a\u0412\u0410\u0422\u0410\u0420");
  assert.equal(c("Xerox"), "\u041a\u0441\u0435\u0440\u043e\u043a\u0441");
  assert.equal(c("XEROX"), "\u041a\u0421\u0415\u0420\u041e\u041a\u0421");
  assert.equal(c("Web"), "\u0412\u0435\u0431");
  assert.equal(c("WEB"), "\u0412\u0415\u0411");
  assert.equal(c("Yoga"), "\u0408\u043e\u0433\u0430");
  assert.equal(c("YOGA"), "\u0408\u041e\u0413\u0410");
  assert.equal(c("System"), "\u0421\u0438\u0441\u0442\u0435\u043c");
  assert.equal(c("SYSTEM"), "\u0421\u0418\u0421\u0422\u0415\u041c");
});
