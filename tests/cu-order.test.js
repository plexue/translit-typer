"use strict";
// cu: Kreis, Sortierung, Namen in Klammern und Backslash (E17, E31, E32, E34, E42, E47).
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES } = require(latest("engine"));

const cu = (s) => SCHEMES.cu.convert(s);
const A = "\u0430", C = "\u25CC";

test("cu: Ein Kombinationszeichen ohne Buchstaben davor bekommt den Kreis (E31)", () => {
  assert.equal(cu("/"), C + "\u0301");
  assert.equal(cu("a /"), A + " " + C + "\u0301");
  assert.equal(cu("a\n="), A + "\n" + C + "\u0483");
  assert.equal(cu("a/"), A + "\u0301");
});

test("cu: Eine Folge allein stehender Zeichen bekommt einen gemeinsamen Kreis, ein Backslash verhindert ihn (E34)", () => {
  assert.equal(cu("{oksia}{titlo}"), C + "\u0301\u0483");
  assert.equal(cu("\\{oksia}"), "\u0301");
  assert.equal(cu("\\/"), "\u0301");
  assert.equal(cu("a \\="), A + " \u0483");
});

test("cu: Mehrere Zeichen auf einem Buchstaben stehen immer in derselben Reihenfolge (E32, E33)", () => {
  assert.equal(cu("a/\u00b0"), A + "\u0486\u0301");
  assert.equal(cu("a=/"), A + "\u0301\u0483");
  assert.equal(cu("a~d/"), A + "\u0485\u0301");
  assert.equal(cu("a{pokrytie}="), A + "\u0487\u0483");
  assert.equal(cu("a=/\u00b0"), A + "\u0486\u0301\u0483");
});

test("cu: Unbekannte Namen in Klammern bleiben unver\u00e4ndert, Zahlen und Leerzeichen auch (E17, E38)", () => {
  for (const s of ["{foo}", "{Hinweis}", "{100}", "{titlo left}", "{titloleft}", "{pokritie}"]) assert.equal(cu(s), s, s);
  assert.equal(cu("a{foo}b"), A + "{foo}" + cu("b"));
  assert.equal(cu("{OKSIA}"), cu("{oksia}"));
  assert.equal(cu("{ oksia}"), "{ oksia}");
});

test("cu: Backslash trennt weiter, kein NFC (E42)", () => {
  assert.equal(cu("s\\h"), "\u0441\u0445");
  assert.equal(cu("e<"), "\u0435\u0300");
  assert.equal(cu("a\u0340"), A + "\u0340");
  assert.equal(cu("\u0438\u0300"), "\u0438\u0300");
});

test("cu: Texte ohne neue Zeichen bleiben wie bisher (E5)", () => {
  assert.equal(cu("ot\u012d\u010de"), "\u043e\u0442\u044c\u0447\u0435");
  assert.equal(cu("a, b. (c)! ? 123"), "\u0430, \u0431. (\u0446)! ? 123");
});
