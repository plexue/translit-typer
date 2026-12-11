"use strict";
// Tschetschenisch (ce) und Inguschisch (inh): Regeln aus docs/urs/tschetschenisch/ (T1 bis T17) und docs/urs/inguschisch/ (I3, I9).
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES } = require(latest("engine"));

const c = (x) => SCHEMES.ce.convert(x);
const i = (x) => SCHEMES.inh.convert(x);
const check = (fn, rows) => { for (const [from, to] of rows) assert.equal(fn(from), to, from); };

test("ce: T5, e am Wortanfang, nach Vokal und Nicht-Buchstabe ergibt U+044D, sonst U+0435; ie ergibt immer U+0435", () => {
  check(c, [
    [ "e", "\u044d" ],
    [ "Ela", "\u042d\u043b\u0430" ],
    [ "aeroport", "\u0430\u044c\u0440\u043e\u043f\u043e\u0440\u0442" ],
    [ "be", "\u0431\u0435" ],
    [ "ie", "\u0435" ],
    [ "Ie", "\u0415" ],
    [ "oe e", "\u043e\u044c \u044d" ],
    [ "a e", "\u0430 \u044d" ],
    [ "k e", "\u043a \u044d" ],
    [ "y e", "\u0439 \u044d" ],
    [ "`e", "\u044c\u0435" ],
    [ "``e", "\u044a\u0435" ],
    [ "i\\e", "\u0438\u044d" ],
    [ "a\\e", "\u0430\u044d" ],
    [ "u\\e", "\u0443\u044d" ],
    [ "u\\o", "\u0443\u043e" ],
    [ "uo", "\u043e" ]
  ]);
});

test("ce: T7, y ergibt U+0439; ya, yu, yo, ye, yae, yue getrennt; die Formen mit Unterstrich ergeben U+044F, U+044E, U+0451 und mit U+044C", () => {
  check(c, [
    [ "y", "\u0439" ],
    [ "yaz", "\u0439\u0430\u0437" ],
    [ "ya yu yo ye", "\u0439\u0430 \u0439\u0443 \u0439\u043e \u0439\u0435" ],
    [ "yae yue y\u00e4 y\u00fc", "\u0439\u0430\u044c \u0439\u0443\u044c \u0439\u0430\u044c \u0439\u0443\u044c" ],
    [ "ya_ yu_ yo_", "\u044f \u044e \u0451" ],
    [ "yae_ yue_ y\u00e4_ y\u00fc_", "\u044f\u044c \u044e\u044c \u044f\u044c \u044e\u044c" ],
    [ "Ya_ YA_ Yae_ Ye", "\u042f \u042f \u042f\u044c \u0419\u0435" ],
    [ "y+a", "\u0439\u0430" ]
  ]);
});

test("ce: T17, ii ergibt U+0438 U+0439", () => {
  check(c, [
    [ "ii", "\u0438\u0439" ],
    [ "iy", "\u0438\u0439" ],
    [ "Ii II", "\u0418\u0439 \u0418\u0419" ],
    [ "iii", "\u0438\u0439\u0438" ],
    [ "i\\i", "\u0438\u0438" ]
  ]);
});

test("ce: T2 und T8, Palochka-Buchstaben, Trenner und j", () => {
  check(c, [
    [ "gh kh ph th h", "\u0433\u04c0 \u043a\u04c0 \u043f\u04c0 \u0442\u04c0 \u0445\u04c0" ],
    [ "Gh GH Kh KH", "\u0413\u04c0 \u0413\u04c0 \u041a\u04c0 \u041a\u04c0" ],
    [ "k\\h p\\h t\\h c\\h s\\h z\\h g\\h x\\h", "\u043a\u0445\u04c0 \u043f\u0445\u04c0 \u0442\u0445\u04c0 \u0446\u0445\u04c0 \u0441\u0445\u04c0 \u0437\u0445\u04c0 \u0433\u0445\u04c0 \u0445\u0445\u04c0" ],
    [ "rh", "\u0440\u0445\u04c0" ],
    [ "k+h", "\u043a\u0445\u04c0" ],
    [ "j", "\u04c0" ],
    [ "Ja", "\u04c0\u0430" ],
    [ "|", "\u04c0" ]
  ]);
});

test("ce: T4 und T11, Diakritika, Ejektive, U+044C und U+044A, ueoe", () => {
  check(c, [
    [ "q q' qq qq'", "\u043a\u0445 \u043a\u044a \u043a\u043a\u0445 \u043a\u043a\u044a" ],
    [ "c' ch' c ch", "\u0446\u04c0 \u0447\u04c0 \u0446 \u0447" ],
    [ "xh x", "\u0445\u044c \u0445" ],
    [ "ae oe ue", "\u0430\u044c \u043e\u044c \u0443\u044c" ],
    [ "\u00e4 \u00f6 \u00fc", "\u0430\u044c \u043e\u044c \u0443\u044c" ],
    [ "ueoe \u00fc\u00f6", "\u043e\u044c \u043e\u044c" ],
    [ "ue\\oe \u00fc\\\u00f6", "\u0443\u044c\u043e\u044c \u0443\u044c\u043e\u044c" ],
    [ "sh shch sh\\ch", "\u0448 \u0449 \u0448\u0447" ],
    [ "zh \u01b6 \u0121 \u1e8b", "\u0436 \u0436 \u0433\u04c0 \u0445\u044c" ],
    [ "\u00e7 \u00e7\u0307 \u015f \u015f\u00e7 \u010b q\u0307", "\u0447 \u0447\u04c0 \u0448 \u0449 \u0446\u04c0 \u043a\u044a" ],
    [ "`` `", "\u044a \u044c" ],
    [ "\u0131", "\u044b" ]
  ]);
});

test("ce: Buchstabenfolgen und ein Wort", () => {
  check(c, [
    [ "kk pp ss tt ov uv", "\u043a\u043a \u043f\u043f \u0441\u0441 \u0442\u0442 \u043e\u0432 \u0443\u0432" ],
    [ "\u00fcy", "\u0443\u044c\u0439" ],
    [ "Dagestan", "\u0414\u0430\u0433\u0435\u0441\u0442\u0430\u043d" ]
  ]);
});

test("ce: ja, jo, ju, je, eh, ts, sch und der Apostroph allein sind keine Eingaben mehr", () => {
  check(c, [
    [ "ja jo ju je", "\u04c0\u0430 \u04c0\u043e \u04c0\u0443 \u04c0\u0435" ],
    [ "eh ts sch", "\u044d\u0445\u04c0 \u0442\u0441 \u0441\u0447" ],
    [ "Nazran'", "\u041d\u0430\u0437\u0440\u0430\u043d'" ]
  ]);
});

test("ce: Beispiele", () => {
  check(c, [
    [ "Marsha doghiila! Noxchiin mott \u2014 Barkalla.", "\u041c\u0430\u0440\u0448\u0430 \u0434\u043e\u0433\u04c0\u0438\u0439\u043b\u0430! \u041d\u043e\u0445\u0447\u0438\u0439\u043d \u043c\u043e\u0442\u0442 \u2014 \u0411\u0430\u0440\u043a\u0430\u043b\u043b\u0430." ],
    [ "Marsha doghiila, Noxchiin mott! Barkalla, Noxchiin mott.", "\u041c\u0430\u0440\u0448\u0430 \u0434\u043e\u0433\u04c0\u0438\u0439\u043b\u0430, \u041d\u043e\u0445\u0447\u0438\u0439\u043d \u043c\u043e\u0442\u0442! \u0411\u0430\u0440\u043a\u0430\u043b\u043b\u0430, \u041d\u043e\u0445\u0447\u0438\u0439\u043d \u043c\u043e\u0442\u0442." ],
    [ "gh kh ph th c' ch' q q' h xh, ae oe ue, ya_ yae_ ii", "\u0433\u04c0 \u043a\u04c0 \u043f\u04c0 \u0442\u04c0 \u0446\u04c0 \u0447\u04c0 \u043a\u0445 \u043a\u044a \u0445\u04c0 \u0445\u044c, \u0430\u044c \u043e\u044c \u0443\u044c, \u044f \u044f\u044c \u0438\u0439" ]
  ]);
});

test("inh: gleiche Karte wie ce (I9) und gleicher Kontext fuer e (T5)", () => {
  check(i, [
    [ "e a e", "\u044d \u0430 \u044d" ],
    [ "ie", "\u0435" ],
    [ "ii", "\u0438\u0439" ],
    [ "ya_ yae_ ya", "\u044f \u044f\u044c \u0439\u0430" ],
    [ "gh h j", "\u0433\u04c0 \u0445\u04c0 \u04c0" ],
    [ "ue oe yue_", "\u0443\u044c \u043e\u044c \u044e\u044c" ],
    [ "Nazran`", "\u041d\u0430\u0437\u0440\u0430\u043d\u044c" ]
  ]);
});

test("inh: gleiche Ausgabe wie ce fuer weitere Eingaben", () => {
  for (const x of ["ya_ yae_ ii", "k\\h", "Kh KH", "Ela be"]) assert.equal(i(x), c(x), x);
});
