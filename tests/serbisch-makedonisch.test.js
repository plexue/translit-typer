"use strict";
// Serbisch, Bosnisch und Makedonisch: Regeln aus docs/urs/serbisch/serbisch.md (S6, S9) und makedonisch.md (K5 bis K8).
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES } = require(latest("engine"));

const sr = (x) => SCHEMES.sr.convert(x);
const bs = (x) => SCHEMES.bs.convert(x);
const mkc = (x) => SCHEMES.mk.convert(x);

test("sr: Trenner, tj und cj, Aliase (S8, S9)", () => {
  assert.equal(sr("nad\\\u017eiveti"), "\u043d\u0430\u0434\u0436\u0438\u0432\u0435\u0442\u0438");
  assert.equal(sr("in\\jekcija"), "\u0438\u043d\u0458\u0435\u043a\u0446\u0438\u0458\u0430");
  assert.equal(sr("c\\jelina"), "\u0446\u0458\u0435\u043b\u0438\u043d\u0430");
  assert.equal(sr("t\\jelo"), "\u0442\u0458\u0435\u043b\u043e");
  assert.equal(sr("cjelina"), "\u045b\u0435\u043b\u0438\u043d\u0430");
  assert.equal(sr("tjup"), "\u045b\u0443\u043f");
  assert.equal(sr("cjup"), "\u045b\u0443\u043f");
  assert.equal(sr("notj"), "\u043d\u043e\u045b");
  assert.equal(sr("Tjup"), "\u040b\u0443\u043f");
  assert.equal(sr("TJUP"), "\u040b\u0423\u041f");
  assert.equal(sr("djak"), "\u0452\u0430\u043a");
  assert.equal(sr("chovek"), "\u0447\u043e\u0432\u0435\u043a");
  assert.equal(sr("shuma"), "\u0448\u0443\u043c\u0430");
  assert.equal(sr("zhena"), "\u0436\u0435\u043d\u0430");
  assert.equal(sr("dzhep"), "\u045f\u0435\u043f");
  assert.equal(sr("\u0107up"), "\u045b\u0443\u043f");
  assert.equal(sr("sve\u0161\u0107u"), "\u0441\u0432\u0435\u0448\u045b\u0443");
});

test("sr: Digraphe in jeder Grossschreibung (M9)", () => {
  assert.equal(sr("Ljubav"), "\u0409\u0443\u0431\u0430\u0432");
  assert.equal(sr("LJUBAV"), "\u0409\u0423\u0411\u0410\u0412");
  assert.equal(sr("lJudi"), "\u0409\u0443\u0434\u0438");
  assert.equal(sr("nJiva"), "\u040a\u0438\u0432\u0430");
  assert.equal(sr("NJIVA"), "\u040a\u0418\u0412\u0410");
  assert.equal(sr("D\u017eep"), "\u040f\u0435\u043f");
  assert.equal(sr("D\u017dEP"), "\u040f\u0415\u041f");
  assert.equal(sr("d\u017dep"), "\u040f\u0435\u043f");
});

test("sr: q, w, x, y und Grossschreibung (S6, M11 bis M13)", () => {
  assert.equal(sr("quiz"), "\u043a\u0432\u0438\u0437");
  assert.equal(sr("qatar"), "\u043a\u0432\u0430\u0442\u0430\u0440");
  assert.equal(sr("faq"), "\u0444\u0430\u043a\u0432");
  assert.equal(sr("web"), "\u0432\u0435\u0431");
  assert.equal(sr("taxi"), "\u0442\u0430\u043a\u0441\u0438");
  assert.equal(sr("yoga"), "\u0458\u043e\u0433\u0430");
  assert.equal(sr("system"), "\u0441\u0438\u0441\u0442\u0435\u043c");
  assert.equal(sr("hobby"), "\u0445\u043e\u0431\u0431\u0438");
  assert.equal(sr("gym"), "\u0433\u0438\u043c");
  assert.equal(sr("Yemen"), "\u0408\u0435\u043c\u0435\u043d");
  assert.equal(sr("Quiz"), "\u041a\u0432\u0438\u0437");
  assert.equal(sr("QUIZ"), "\u041a\u0412\u0418\u0417");
  assert.equal(sr("Qatar"), "\u041a\u0432\u0430\u0442\u0430\u0440");
  assert.equal(sr("QATAR"), "\u041a\u0412\u0410\u0422\u0410\u0420");
  assert.equal(sr("Xerox"), "\u041a\u0441\u0435\u0440\u043e\u043a\u0441");
  assert.equal(sr("XEROX"), "\u041a\u0421\u0415\u0420\u041e\u041a\u0421");
  assert.equal(sr("Web"), "\u0412\u0435\u0431");
  assert.equal(sr("WEB"), "\u0412\u0415\u0411");
  assert.equal(sr("Yoga"), "\u0408\u043e\u0433\u0430");
  assert.equal(sr("YOGA"), "\u0408\u041e\u0413\u0410");
  assert.equal(sr("System"), "\u0421\u0438\u0441\u0442\u0435\u043c");
  assert.equal(sr("SYSTEM"), "\u0421\u0418\u0421\u0422\u0415\u041c");
});

test("bs: Trenner, tj und cj, Aliase (S8, S9)", () => {
  assert.equal(bs("nad\\\u017eiveti"), "\u043d\u0430\u0434\u0436\u0438\u0432\u0435\u0442\u0438");
  assert.equal(bs("in\\jekcija"), "\u0438\u043d\u0458\u0435\u043a\u0446\u0438\u0458\u0430");
  assert.equal(bs("c\\jelina"), "\u0446\u0458\u0435\u043b\u0438\u043d\u0430");
  assert.equal(bs("t\\jelo"), "\u0442\u0458\u0435\u043b\u043e");
  assert.equal(bs("cjelina"), "\u045b\u0435\u043b\u0438\u043d\u0430");
  assert.equal(bs("tjup"), "\u045b\u0443\u043f");
  assert.equal(bs("cjup"), "\u045b\u0443\u043f");
  assert.equal(bs("notj"), "\u043d\u043e\u045b");
  assert.equal(bs("Tjup"), "\u040b\u0443\u043f");
  assert.equal(bs("TJUP"), "\u040b\u0423\u041f");
  assert.equal(bs("djak"), "\u0452\u0430\u043a");
  assert.equal(bs("chovek"), "\u0447\u043e\u0432\u0435\u043a");
  assert.equal(bs("shuma"), "\u0448\u0443\u043c\u0430");
  assert.equal(bs("zhena"), "\u0436\u0435\u043d\u0430");
  assert.equal(bs("dzhep"), "\u045f\u0435\u043f");
  assert.equal(bs("\u0107up"), "\u045b\u0443\u043f");
  assert.equal(bs("sve\u0161\u0107u"), "\u0441\u0432\u0435\u0448\u045b\u0443");
});

test("bs: Digraphe in jeder Grossschreibung (M9)", () => {
  assert.equal(bs("Ljubav"), "\u0409\u0443\u0431\u0430\u0432");
  assert.equal(bs("LJUBAV"), "\u0409\u0423\u0411\u0410\u0412");
  assert.equal(bs("lJudi"), "\u0409\u0443\u0434\u0438");
  assert.equal(bs("nJiva"), "\u040a\u0438\u0432\u0430");
  assert.equal(bs("NJIVA"), "\u040a\u0418\u0412\u0410");
  assert.equal(bs("D\u017eep"), "\u040f\u0435\u043f");
  assert.equal(bs("D\u017dEP"), "\u040f\u0415\u041f");
  assert.equal(bs("d\u017dep"), "\u040f\u0435\u043f");
});

test("bs: q, w, x, y und Grossschreibung (S6, M11 bis M13)", () => {
  assert.equal(bs("quiz"), "\u043a\u0432\u0438\u0437");
  assert.equal(bs("qatar"), "\u043a\u0432\u0430\u0442\u0430\u0440");
  assert.equal(bs("faq"), "\u0444\u0430\u043a\u0432");
  assert.equal(bs("web"), "\u0432\u0435\u0431");
  assert.equal(bs("taxi"), "\u0442\u0430\u043a\u0441\u0438");
  assert.equal(bs("yoga"), "\u0458\u043e\u0433\u0430");
  assert.equal(bs("system"), "\u0441\u0438\u0441\u0442\u0435\u043c");
  assert.equal(bs("hobby"), "\u0445\u043e\u0431\u0431\u0438");
  assert.equal(bs("gym"), "\u0433\u0438\u043c");
  assert.equal(bs("Yemen"), "\u0408\u0435\u043c\u0435\u043d");
  assert.equal(bs("Quiz"), "\u041a\u0432\u0438\u0437");
  assert.equal(bs("QUIZ"), "\u041a\u0412\u0418\u0417");
  assert.equal(bs("Qatar"), "\u041a\u0432\u0430\u0442\u0430\u0440");
  assert.equal(bs("QATAR"), "\u041a\u0412\u0410\u0422\u0410\u0420");
  assert.equal(bs("Xerox"), "\u041a\u0441\u0435\u0440\u043e\u043a\u0441");
  assert.equal(bs("XEROX"), "\u041a\u0421\u0415\u0420\u041e\u041a\u0421");
  assert.equal(bs("Web"), "\u0412\u0435\u0431");
  assert.equal(bs("WEB"), "\u0412\u0415\u0411");
  assert.equal(bs("Yoga"), "\u0408\u043e\u0433\u0430");
  assert.equal(bs("YOGA"), "\u0408\u041e\u0413\u0410");
  assert.equal(bs("System"), "\u0421\u0438\u0441\u0442\u0435\u043c");
  assert.equal(bs("SYSTEM"), "\u0421\u0418\u0421\u0422\u0415\u041c");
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
