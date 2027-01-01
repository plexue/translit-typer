"use strict";
// Serbisch, Bosnisch und Makedonisch: Regeln aus docs/urs/serbisch/serbisch.md (S6, S9) und makedonisch.md (K5 bis K8).
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES } = require(latest("engine"));

const bsc = (x) => SCHEMES.bsc.convert(x);
const mkc = (x) => SCHEMES.mk.convert(x);

test("bsc: Trenner, tj und cj, Aliase (S8, S9)", () => {
  assert.equal(bsc("nad\\\u017eiveti"), "\u043d\u0430\u0434\u0436\u0438\u0432\u0435\u0442\u0438");
  assert.equal(bsc("in\\jekcija"), "\u0438\u043d\u0458\u0435\u043a\u0446\u0438\u0458\u0430");
  assert.equal(bsc("c\\jelina"), "\u0446\u0458\u0435\u043b\u0438\u043d\u0430");
  assert.equal(bsc("t\\jelo"), "\u0442\u0458\u0435\u043b\u043e");
  assert.equal(bsc("cjelina"), "\u045b\u0435\u043b\u0438\u043d\u0430");
  assert.equal(bsc("tjup"), "\u045b\u0443\u043f");
  assert.equal(bsc("cjup"), "\u045b\u0443\u043f");
  assert.equal(bsc("notj"), "\u043d\u043e\u045b");
  assert.equal(bsc("Tjup"), "\u040b\u0443\u043f");
  assert.equal(bsc("TJUP"), "\u040b\u0423\u041f");
  assert.equal(bsc("djak"), "\u0452\u0430\u043a");
  assert.equal(bsc("chovek"), "\u0447\u043e\u0432\u0435\u043a");
  assert.equal(bsc("shuma"), "\u0448\u0443\u043c\u0430");
  assert.equal(bsc("zhena"), "\u0436\u0435\u043d\u0430");
  assert.equal(bsc("dzhep"), "\u045f\u0435\u043f");
  assert.equal(bsc("\u0107up"), "\u045b\u0443\u043f");
  assert.equal(bsc("sve\u0161\u0107u"), "\u0441\u0432\u0435\u0448\u045b\u0443");
});

test("bsc: Digraphe in jeder Grossschreibung (M9)", () => {
  assert.equal(bsc("Ljubav"), "\u0409\u0443\u0431\u0430\u0432");
  assert.equal(bsc("LJUBAV"), "\u0409\u0423\u0411\u0410\u0412");
  assert.equal(bsc("lJudi"), "\u0409\u0443\u0434\u0438");
  assert.equal(bsc("nJiva"), "\u040a\u0438\u0432\u0430");
  assert.equal(bsc("NJIVA"), "\u040a\u0418\u0412\u0410");
  assert.equal(bsc("D\u017eep"), "\u040f\u0435\u043f");
  assert.equal(bsc("D\u017dEP"), "\u040f\u0415\u041f");
  assert.equal(bsc("d\u017dep"), "\u040f\u0435\u043f");
});

test("bsc: q, w, x, y und Grossschreibung (S6, M11 bis M13)", () => {
  assert.equal(bsc("quiz"), "\u043a\u0432\u0438\u0437");
  assert.equal(bsc("qatar"), "\u043a\u0432\u0430\u0442\u0430\u0440");
  assert.equal(bsc("faq"), "\u0444\u0430\u043a\u0432");
  assert.equal(bsc("web"), "\u0432\u0435\u0431");
  assert.equal(bsc("taxi"), "\u0442\u0430\u043a\u0441\u0438");
  assert.equal(bsc("yoga"), "\u0458\u043e\u0433\u0430");
  assert.equal(bsc("system"), "\u0441\u0438\u0441\u0442\u0435\u043c");
  assert.equal(bsc("hobby"), "\u0445\u043e\u0431\u0431\u0438");
  assert.equal(bsc("gym"), "\u0433\u0438\u043c");
  assert.equal(bsc("Yemen"), "\u0408\u0435\u043c\u0435\u043d");
  assert.equal(bsc("Quiz"), "\u041a\u0432\u0438\u0437");
  assert.equal(bsc("QUIZ"), "\u041a\u0412\u0418\u0417");
  assert.equal(bsc("Qatar"), "\u041a\u0432\u0430\u0442\u0430\u0440");
  assert.equal(bsc("QATAR"), "\u041a\u0412\u0410\u0422\u0410\u0420");
  assert.equal(bsc("Xerox"), "\u041a\u0441\u0435\u0440\u043e\u043a\u0441");
  assert.equal(bsc("XEROX"), "\u041a\u0421\u0415\u0420\u041e\u041a\u0421");
  assert.equal(bsc("Web"), "\u0412\u0435\u0431");
  assert.equal(bsc("WEB"), "\u0412\u0415\u0411");
  assert.equal(bsc("Yoga"), "\u0408\u043e\u0433\u0430");
  assert.equal(bsc("YOGA"), "\u0408\u041e\u0413\u0410");
  assert.equal(bsc("System"), "\u0421\u0438\u0441\u0442\u0435\u043c");
  assert.equal(bsc("SYSTEM"), "\u0421\u0418\u0421\u0422\u0415\u041c");
});

test("mk: gj, kj, dz, Trenner, zusaetzliche Eingaben (K6, K7)", () => {
  assert.equal(mkc("ragjaat"), "\u0440\u0430\u0453\u0430\u0430\u0442");
  assert.equal(mkc("gjubre"), "\u0453\u0443\u0431\u0440\u0435");
  assert.equal(mkc("g\\jubre"), "\u0433\u0458\u0443\u0431\u0440\u0435");
  assert.equal(mkc("pol\\jak"), "\u043f\u043e\u043b\u0458\u0430\u043a");
  assert.equal(mkc("in\\jekcija"), "\u0438\u043d\u0458\u0435\u043a\u0446\u0438\u0458\u0430");
  assert.equal(mkc("\u01f5ubre"), "\u0453\u0443\u0431\u0440\u0435");
  assert.equal(mkc("\u01f4ubre"), "\u0403\u0443\u0431\u0440\u0435");
  assert.equal(mkc("\u0161e\u1e31er"), "\u0448\u0435\u045c\u0435\u0440");
  assert.equal(mkc("\u1e30erka"), "\u040c\u0435\u0440\u043a\u0430");
  assert.equal(mkc("Gjubre"), "\u0403\u0443\u0431\u0440\u0435");
  assert.equal(mkc("GJUBRE"), "\u0403\u0423\u0411\u0420\u0415");
  assert.equal(mkc("gJubre"), "\u0403\u0443\u0431\u0440\u0435");
  assert.equal(mkc("Kjerka"), "\u040c\u0435\u0440\u043a\u0430");
  assert.equal(mkc("KJERKA"), "\u040c\u0415\u0420\u041a\u0410");
  assert.equal(mkc("kJerka"), "\u040c\u0435\u0440\u043a\u0430");
  assert.equal(mkc("Dzver"), "\u0405\u0432\u0435\u0440");
  assert.equal(mkc("DZVER"), "\u0405\u0412\u0415\u0420");
  assert.equal(mkc("dZver"), "\u0405\u0432\u0435\u0440");
  assert.equal(mkc("dzvezda"), "\u0455\u0432\u0435\u0437\u0434\u0430");
  assert.equal(mkc("tjup"), "\u0442\u0458\u0443\u043f");
  assert.equal(mkc("chovek"), "\u0447\u043e\u0432\u0435\u043a");
  assert.equal(mkc("shuma"), "\u0448\u0443\u043c\u0430");
  assert.equal(mkc("zhena"), "\u0436\u0435\u043d\u0430");
  assert.equal(mkc("dzhem"), "\u045f\u0435\u043c");
});

test("mk: Digraphe in jeder Grossschreibung (K5, K8)", () => {
  assert.equal(mkc("Ljubov"), "\u0409\u0443\u0431\u043e\u0432");
  assert.equal(mkc("LJUBOV"), "\u0409\u0423\u0411\u041e\u0412");
  assert.equal(mkc("lJudi"), "\u0409\u0443\u0434\u0438");
  assert.equal(mkc("nJiva"), "\u040a\u0438\u0432\u0430");
  assert.equal(mkc("NJIVA"), "\u040a\u0418\u0412\u0410");
  assert.equal(mkc("D\u017eeb"), "\u040f\u0435\u0431");
  assert.equal(mkc("D\u017dEB"), "\u040f\u0415\u0411");
  assert.equal(mkc("d\u017deb"), "\u040f\u0435\u0431");
});

test("mk: q, w, x, y und Grossschreibung (K5)", () => {
  assert.equal(mkc("quiz"), "\u043a\u0432\u0438\u0437");
  assert.equal(mkc("qatar"), "\u043a\u0432\u0430\u0442\u0430\u0440");
  assert.equal(mkc("faq"), "\u0444\u0430\u043a\u0432");
  assert.equal(mkc("web"), "\u0432\u0435\u0431");
  assert.equal(mkc("taxi"), "\u0442\u0430\u043a\u0441\u0438");
  assert.equal(mkc("yoga"), "\u0458\u043e\u0433\u0430");
  assert.equal(mkc("system"), "\u0441\u0438\u0441\u0442\u0435\u043c");
  assert.equal(mkc("hobby"), "\u0445\u043e\u0431\u0431\u0438");
  assert.equal(mkc("gym"), "\u0433\u0438\u043c");
  assert.equal(mkc("Yemen"), "\u0408\u0435\u043c\u0435\u043d");
  assert.equal(mkc("Quiz"), "\u041a\u0432\u0438\u0437");
  assert.equal(mkc("QUIZ"), "\u041a\u0412\u0418\u0417");
  assert.equal(mkc("Qatar"), "\u041a\u0432\u0430\u0442\u0430\u0440");
  assert.equal(mkc("QATAR"), "\u041a\u0412\u0410\u0422\u0410\u0420");
  assert.equal(mkc("Xerox"), "\u041a\u0441\u0435\u0440\u043e\u043a\u0441");
  assert.equal(mkc("XEROX"), "\u041a\u0421\u0415\u0420\u041e\u041a\u0421");
  assert.equal(mkc("Web"), "\u0412\u0435\u0431");
  assert.equal(mkc("WEB"), "\u0412\u0415\u0411");
  assert.equal(mkc("Yoga"), "\u0408\u043e\u0433\u0430");
  assert.equal(mkc("YOGA"), "\u0408\u041e\u0413\u0410");
  assert.equal(mkc("System"), "\u0421\u0438\u0441\u0442\u0435\u043c");
  assert.equal(mkc("SYSTEM"), "\u0421\u0418\u0421\u0422\u0415\u041c");
});
