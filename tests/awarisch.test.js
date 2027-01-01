"use strict";
// Awarisch (av): Regeln aus docs/urs/awarisch/ (AV1 bis AV9) und docs/urs-1.8.8/palochka.md (B3, Standard).
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES } = require(latest("engine"));

const a = (x) => SCHEMES.av.convert(x);
const check = (fn, rows) => { for (const [from, to] of rows) assert.equal(fn(from), to, from); };

test("av: Eingabe nach der Zeichenliste, Buchstaben und Digraphe (AV1)", () => {
  check(a, [
    [ "amru", "\u0430\u043c\u0440\u0443" ],
    [ "dahab", "\u0434\u0430\u0433\u044c\u0430\u0431" ],
    [ "henib", "\u0433\u044c\u0435\u043d\u0438\u0431" ],
    [ "ghoba", "\u0433\u044a\u043e\u0431\u0430" ],
    [ "ghvet'", "\u0433\u044a\u0432\u0435\u0442\u04cf" ],
    [ "hab", "\u0433\u044c\u0430\u0431" ],
    [ "g'in", "\u0433\u04cf\u0438\u043d" ],
    [ "zhaq'a", "\u0436\u0430\u043a\u044a\u0430" ],
    [ "lhimer", "\u043b\u044a\u0438\u043c\u0435\u0440" ],
    [ "q'val", "\u043a\u044a\u0432\u0430\u043b" ],
    [ "unq'go", "\u0443\u043d\u043a\u044a\u0433\u043e" ],
    [ "tl'alda", "\u043a\u044c\u0430\u043b\u0434\u0430" ],
    [ "matl'ilh", "\u043c\u0430\u043a\u044c\u0438\u043b\u044a" ],
    [ "k'al", "\u043a\u04cf\u0430\u043b" ],
    [ "tlar", "\u043b\u04cf\u0430\u0440" ],
    [ "nitl", "\u043d\u0438\u043b\u04cf" ],
    [ "piqx", "\u043f\u0438\u0445\u044a" ],
    [ "qxat", "\u0445\u044a\u0430\u0442" ],
    [ "x'on", "\u0445\u044c\u043e\u043d" ],
    [ "xhaparo", "\u0445\u04cf\u0430\u043f\u0430\u0440\u043e" ],
    [ "c'ar", "\u0446\u04cf\u0430\u0440" ],
    [ "ch'van", "\u0447\u04cf\u0432\u0430\u043d" ],
    [ "shchib", "\u0449\u0438\u0431" ],
    [ "shisha", "\u0448\u0438\u0448\u0430" ],
    [ "ev", "\u044d\u0432" ],
    [ "ehbel", "\u044d\u0431\u0435\u043b" ],
    [ "filosofiyab", "\u0444\u0438\u043b\u043e\u0441\u043e\u0444\u0438\u044f\u0431" ],
    [ "ya", "\u044f" ],
    [ "dica", "\u0434\u0438\u0446\u0430" ]
  ]);
});

test("av: AV8, e am Wortanfang ergibt U+044D, im Wort und am Wortende U+0435, ye ergibt U+0435", () => {
  check(a, [
    [ "e", "\u044d" ],
    [ "ev", "\u044d\u0432" ],
    [ "a e", "\u0430 \u044d" ],
    [ "ceve", "\u0446\u0435\u0432\u0435" ],
    [ "be", "\u0431\u0435" ],
    [ "ye", "\u0435" ],
    [ "yeb", "\u0435\u0431" ],
    [ "eh", "\u044d" ],
    [ "g'e", "\u0433\u04cf\u0435" ],
    [ "``e", "\u044a\u0435" ],
    [ "a\\e", "\u0430\u0435" ]
  ]);
});

test("av: AV3 und AV9, Doppelbuchstaben, die laengste Folge gewinnt", () => {
  check(a, [
    [ "kk", "\u043a\u043a" ],
    [ "kkolev", "\u043a\u043a\u043e\u043b\u0435\u0432" ],
    [ "ssa", "\u0441\u0441\u0430" ],
    [ "chvaxxuleb", "\u0447\u0432\u0430\u0445\u0445\u0443\u043b\u0435\u0431" ],
    [ "xx'a", "\u0445\u044c\u0445\u044c\u0430" ],
    [ "cca", "\u0446\u0446\u0430" ],
    [ "llha", "\u043b\u044a\u043b\u044a\u0430" ],
    [ "billhanqxagi", "\u0431\u0438\u043b\u044a\u043b\u044a\u0430\u043d\u0445\u044a\u0430\u0433\u0438" ],
    [ "kk'alaqxan", "\u043a\u04cf\u043a\u04cf\u0430\u043b\u0430\u0445\u044a\u0430\u043d" ],
    [ "vecc'un", "\u0432\u0435\u0446\u04cf\u0446\u04cf\u0443\u043d" ],
    [ "cchug'a", "\u0447\u0447\u0443\u0433\u04cf\u0430" ],
    [ "racch'", "\u0440\u0430\u0447\u04cf\u0447\u04cf" ],
    [ "cch'a", "\u0447\u04cf\u0447\u04cf\u0430" ]
  ]);
});

test("av: AV5, der Trenner \\ und + trennen kollidierende Folgen", () => {
  check(a, [
    [ "s\\h", "\u0441\u0433\u044c" ],
    [ "x\\h", "\u0445\u0433\u044c" ],
    [ "l\\lh", "\u043b\u043b\u044a" ],
    [ "k\\k'", "\u043a\u043a\u04cf" ],
    [ "s+h", "\u0441\u0433\u044c" ],
    [ "t\\l", "\u0442\u043b" ]
  ]);
});

test("av: \u042c und \u042a, Backtick und zwei Backticks", () => {
  check(a, [
    [ "`a", "\u044c\u0430" ],
    [ "a`a", "\u0430\u044c\u0430" ],
    [ "``a", "\u044a\u0430" ],
    [ "a``a", "\u0430\u044a\u0430" ]
  ]);
});

test("av: AV4, Palochka nach B3, \u04c0 (U+04C0) vor Grossbuchstabe oder am Wortende eines Grosswortes, sonst \u04cf (U+04CF)", () => {
  check(a, [
    [ "K'al", "\u041a\u04cf\u0430\u043b" ],
    [ "K'A", "\u041a\u04c0\u0410" ],
    [ "AK'", "\u0410\u041a\u04c0" ],
    [ "K'", "\u041a\u04c0" ],
    [ "k'al", "\u043a\u04cf\u0430\u043b" ],
    [ "k'A", "\u043a\u04c0\u0410" ],
    [ "kk'a", "\u043a\u04cf\u043a\u04cf\u0430" ],
    [ "KK'", "\u041a\u04c0\u041a\u04c0" ],
    [ "Kk'a", "\u041a\u04cf\u043a\u04cf\u0430" ],
    [ "KK'A", "\u041a\u04c0\u041a\u04c0\u0410" ],
    [ "Tl", "\u041b\u04cf" ],
    [ "TL", "\u041b\u04c0" ],
    [ "Xh", "\u0425\u04cf" ],
    [ "XH", "\u0425\u04c0" ],
    [ "CCH'", "\u0427\u04c0\u0427\u04c0" ],
    [ "Ch'van", "\u0427\u04cf\u0432\u0430\u043d" ],
    [ "AK'a", "\u0410\u041a\u04cf\u0430" ]
  ]);
});

test("av: Gross- und Kleinschreibung der Digraphe", () => {
  check(a, [
    [ "Gh", "\u0413\u044a" ],
    [ "GH", "\u0413\u042a" ],
    [ "Shch", "\u0429" ],
    [ "KK", "\u041a\u041a" ],
    [ "Ela", "\u042d\u043b\u0430" ],
    [ "Ye", "\u0415" ]
  ]);
});

test("av: kbd hat eine eigene Karte (AV7), h ergibt dort U+0445 U+044C, bei av U+0433 U+044C", () => {
  assert.equal(SCHEMES.kbd.convert("h"), "\u0445\u044c");
  assert.equal(SCHEMES.av.convert("h"), "\u0433\u044c");
});
