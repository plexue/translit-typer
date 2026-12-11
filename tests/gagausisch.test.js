"use strict";
// Gagausisch (gag): Regeln aus docs/urs/gagausisch/ (F1 bis F5, Abschnitte B und C).
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES } = require(latest("engine"));

const g = (x) => SCHEMES.gag.convert(x);

test("gag: F1, j und zh ergeben denselben Buchstaben", () => {
  assert.equal(g("jurnallar"), "\u0436\u0443\u0440\u043d\u0430\u043b\u043b\u0430\u0440");
  assert.equal(g("zhurnal"), "\u0436\u0443\u0440\u043d\u0430\u043b");
});

test("gag: F2 und F3, Jotierung mit y und Unterstrich", () => {
  assert.equal(g("yaz\u0131k"), "\u0439\u0430\u0437\u044b\u043a");
  assert.equal(g("avtonomiya_n\u0131za"), "\u0430\u0432\u0442\u043e\u043d\u043e\u043c\u0438\u044f\u043d\u044b\u0437\u0430");
  assert.equal(g("yo_lka"), "\u0451\u043b\u043a\u0430");
  assert.equal(g("yu_bka"), "\u044e\u0431\u043a\u0430");
  assert.equal(g("yubka"), "\u0439\u0443\u0431\u043a\u0430");
  assert.equal(g("ekmek"), "\u0435\u043a\u043c\u0435\u043a");
  assert.equal(g("ye"), "\u0435");
  assert.equal(g("eni y\u0131l"), "\u0435\u043d\u0438 \u0439\u044b\u043b");
});

test("gag: F4, y-Regel und dotless i (Abschnitt B)", () => {
  assert.equal(g("uygun"), "\u0443\u0439\u0433\u0443\u043d");
  assert.equal(g("ak\u0131l"), "\u0430\u043a\u044b\u043b");
  assert.equal(g("k\u0131ymetind\u00e4"), "\u043a\u044b\u0439\u043c\u0435\u0442\u0438\u043d\u0434\u04d3");
  assert.equal(g("yyl"), "\u0439\u044b\u043b");
  assert.equal(g("ayy"), "\u0430\u0439\u044b");
  assert.equal(g("kyymet"), "\u043a\u044b\u0439\u043c\u0435\u0442");
  assert.equal(g("y"), "\u044b");
  assert.equal(g("kiyatlar"), "\u043a\u0438\u0439\u0430\u0442\u043b\u0430\u0440");
  assert.equal(g("Yaz\u0131k"), "\u0419\u0430\u0437\u044b\u043a");
  assert.equal(g("Yy"), "\u0419\u044b");
});

test("gag: F5, c, dj, dzh, tz und ts", () => {
  assert.equal(g("Cana yak\u0131n"), "\u04c1\u0430\u043d\u0430 \u0439\u0430\u043a\u044b\u043d");
  assert.equal(g("dj"), "\u04c2");
  assert.equal(g("dzh"), "\u04c2");
  assert.equal(g("\u0163\u0131gara"), "\u0446\u044b\u0433\u0430\u0440\u0430");
  assert.equal(g("\u0162\u0131gara"), "\u0426\u044b\u0433\u0430\u0440\u0430");
  assert.equal(g("\u021b"), "\u0446");
  assert.equal(g("tz"), "\u0446");
  assert.equal(g("ts"), "\u0442\u0441");
});

test("gag: Digraphe, Trenner und weitere Eingaben", () => {
  assert.equal(g("\u015famata"), "\u0448\u0430\u043c\u0430\u0442\u0430");
  assert.equal(g("\u00e7\u0131k\u0131\u015f"), "\u0447\u044b\u043a\u044b\u0448");
  assert.equal(g("plashchi"), "\u043f\u043b\u0430\u0449\u0438");
  assert.equal(g("pla\u015f\u00e7i"), "\u043f\u043b\u0430\u0449\u0438");
  assert.equal(g("\u015f\\\u00e7"), "\u0448\u0447");
  assert.equal(g("kebetay\u00ears\u0131n"), "\u043a\u0435\u0431\u0435\u0442\u0430\u0439\u044d\u0440\u0441\u044b\u043d");
  assert.equal(g("e_"), "\u044d");
  assert.equal(g("s\u00f6z\u00fcn"), "\u0441\u04e7\u0437\u04f1\u043d");
  assert.equal(g("hem"), "\u0445\u0435\u043c");
  assert.equal(g("serbest"), "\u0441\u0435\u0440\u0431\u0435\u0441\u0442");
  assert.equal(g("ob\"ekt"), "\u043e\u0431\u044a\u0435\u043a\u0442");
  assert.equal(g("shinel'"), "\u0448\u0438\u043d\u0435\u043b\u044c");
});

test("gag: q, w, x und Grossschreibung (Abschnitt C)", () => {
  assert.equal(g("quiz"), "\u043a\u0432\u0438\u0437");
  assert.equal(g("qatar"), "\u043a\u0430\u0442\u0430\u0440");
  assert.equal(g("faq"), "\u0444\u0430\u043a");
  assert.equal(g("web"), "\u0432\u0435\u0431");
  assert.equal(g("kiwi"), "\u043a\u0438\u0432\u0438");
  assert.equal(g("taxi"), "\u0442\u0430\u043a\u0441\u0438");
  assert.equal(g("Quiz"), "\u041a\u0432\u0438\u0437");
  assert.equal(g("QUIZ"), "\u041a\u0412\u0418\u0417");
  assert.equal(g("Qatar"), "\u041a\u0430\u0442\u0430\u0440");
  assert.equal(g("QATAR"), "\u041a\u0410\u0422\u0410\u0420");
  assert.equal(g("Xerox"), "\u041a\u0441\u0435\u0440\u043e\u043a\u0441");
  assert.equal(g("XEROX"), "\u041a\u0421\u0415\u0420\u041e\u041a\u0421");
  assert.equal(g("Web"), "\u0412\u0435\u0431");
  assert.equal(g("WEB"), "\u0412\u0415\u0411");
});

test("gag: I und I mit Punkt ergeben denselben Buchstaben", () => {
  assert.equal(g("\u0130lk"), "\u0418\u043b\u043a");
  assert.equal(g("Ilk"), "\u0418\u043b\u043a");
  assert.equal(g("AKIL"), "\u0410\u041a\u0418\u041b");
});
