"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("path");
const { dir } = require("./_helpers");
const { regeltyp15Ctx, regeltyp15Registrieren, convert } = require(path.join(dir, "engine.js"));
const { leseThemaDatei, leseDatei } = require(path.join(dir, "tools", "urs-lesen.js"));
const { erzeugeSchema } = require(path.join(dir, "tools", "schema-erzeugen.js"));

let zaehler = 0;
const registriere = (map, rules) => {
  const id = "t15x" + (zaehler++);
  regeltyp15Registrieren({ id, label: id, map, ruleType: 15, rules });
  return id;
};

test("Regeltyp 15: wordStart gilt nicht nach Trenner (HS-W19)", () => {
  const id = registriere({ a: "A" }, { sets: {}, table: { x: [{ when: [{ wordStart: true }], output: "S" }, { output: "M" }] } });
  assert.equal(convert("x", id), "S");
  assert.equal(convert("ax", id), "AM");
  assert.equal(convert("a x", id), "A S");
  assert.equal(convert("\\x", id), "M");
});

test("Regeltyp 15: wordEnd gilt am Eingabeende, nicht vor Buchstabe oder Trenner (HS-W19)", () => {
  const id = registriere({ a: "A" }, { sets: {}, table: { e: [{ when: [{ wordEnd: true }], output: "E" }, { output: "e" }] } });
  assert.equal(convert("e", id), "E");
  assert.equal(convert("ea", id), "eA");
  assert.equal(convert("e a", id), "E A");
  assert.equal(convert("e\\a", id), "eA");
  assert.equal(convert("e'", id), "e'");
});

test("Regeltyp 15: vowelBefore, vowelAfter, charBefore und letterBeforeExcept (HS-W19)", () => {
  const id = registriere({ a: "A", t: "T", x: "X" }, {
    sets: { v: "ae" },
    table: {
      p: [{ when: [{ vowelBefore: "v" }], output: "1" }, { output: "0" }],
      q: [{ when: [{ vowelAfter: "ae" }], output: "1" }, { output: "0" }],
      r: [{ when: [{ charBefore: "T" }], output: "1" }, { output: "0" }],
      b: [{ when: [{ letterBeforeExcept: "x" }], output: "B" }, { output: "b" }],
    },
  });
  assert.equal(convert("ap", id), "A1");
  assert.equal(convert("tp", id), "T0");
  assert.equal(convert("p", id), "0");
  assert.equal(convert("qa", id), "1A");
  assert.equal(convert("qt", id), "0T");
  assert.equal(convert("q", id), "0");
  assert.equal(convert("tr", id), "T1");
  assert.equal(convert("ar", id), "A0");
  assert.equal(convert("ab", id), "AB");
  assert.equal(convert("xb", id), "Xb");
  assert.equal(convert("b", id), "b");
});

test("Regeltyp 15: charsBefore, Gross- und Kleinschreibung davor gleich, Trenner hebt auf (HS-W19, SS-F38)", () => {
  const id = registriere({ a: "A", b: "B", c: "C" }, {
    sets: { l: "b", d: "a^" },
    table: { y: [{ when: [{ charsBefore: ["l", "d"] }], output: "1" }, { output: "0" }] },
  });
  assert.equal(convert("by", id), "B1");
  assert.equal(convert("aby", id), "AB1");
  assert.equal(convert("Aby", id), "AB1");
  assert.equal(convert("cby", id), "CB0");
  assert.equal(convert("b\\y", id), "B0");
  assert.equal(convert(" by", id), " B1");
});

test("Regeltyp 15: output null wendet den Fall nicht an, es gilt die kuerzere Eingabe (HS-W19)", () => {
  const id = registriere({ y: "Y", a: "A" }, { sets: {}, table: { ya: [{ when: [{ wordStart: true }], output: null }] } });
  assert.equal(convert("ya", id), "YA");
  assert.equal(convert("aya", id), "AYA");
});

test("Regeltyp 15: unbekannte Bedingung, falscher output und falsches charsBefore werden gemeldet", () => {
  assert.throws(() => regeltyp15Ctx({ sets: {}, table: { a: [{ when: [{ foo: true }], output: "x" }] } }), /foo/);
  assert.throws(() => regeltyp15Ctx({ sets: {}, table: { a: [{ output: 1 }] } }), /output/);
  assert.throws(() => regeltyp15Ctx({ sets: {}, table: { a: [{ when: [{ charsBefore: ["x"] }], output: "x" }] } }), /charsBefore/);
});

test("Regeltyp 15: Beispiele aus ukrainisch.md, Schema aus Themendatei und Zeichenliste (E7, E8, E9, E11)", () => {
  const themaPfad = path.join(dir, "docs", "urs", "ukrainisch", "ukrainisch.md");
  const r = erzeugeSchema(leseThemaDatei(themaPfad), leseDatei(themaPfad.replace(/\.md$/, "-zeichenliste.md")));
  assert.deepEqual(r.meldungen, []);
  assert.equal(r.schema.ruleType, 15);
  const id = "ukt";
  regeltyp15Registrieren(Object.assign({}, r.schema, { id }));
  const faelle = [
    ["myaso", "\u043c\u2019\u044f\u0441\u043e"],
    ["pyu", "\u043f\u2019\u044e"],
    ["zdorovya", "\u0437\u0434\u043e\u0440\u043e\u0432\u2019\u044f"],
    ["solovyi", "\u0441\u043e\u043b\u043e\u0432\u2019\u0457"],
    ["torfyanyy", "\u0442\u043e\u0440\u0444\u2019\u044f\u043d\u0438\u0439"],
    ["verbya", "\u0432\u0435\u0440\u0431\u2019\u044f"],
    ["b+yuro", "\u0431\u044e\u0440\u043e"],
    ["bur''yan", "\u0431\u0443\u0440\u2019\u044f\u043d"],
    ["pyat'", "\u043f\u2019\u044f\u0442\u044c"],
    ["lyon", "\u043b\u044c\u043e\u043d"],
    ["syohodni", "\u0441\u044c\u043e\u0433\u043e\u0434\u043d\u0456"],
    ["vorobjov", "\u0432\u043e\u0440\u043e\u0431\u0439\u043e\u0432"],
    ["serjoznyy", "\u0441\u0435\u0440\u0439\u043e\u0437\u043d\u0438\u0439"],
    ["denj", "\u0434\u0435\u043d\u044c"],
    ["vijna", "\u0432\u0456\u0439\u043d\u0430"],
    ["harnyy", "\u0433\u0430\u0440\u043d\u0438\u0439"],
    ["Kyyiv", "\u041a\u0438\u0457\u0432"],
    ["vyyty", "\u0432\u0438\u0439\u0442\u0438"],
    ["vyyavyty", "\u0432\u0438\u044f\u0432\u0438\u0442\u0438"],
    ["vyyizd", "\u0432\u0438\u0457\u0437\u0434"],
    ["piesa", "\u043f\u2019\u0454\u0441\u0430"],
    ["iak", "\u044f\u043a"],
    ["piat'", "\u043f\u2019\u044f\u0442\u044c"],
    ["piu", "\u043f\u2019\u044e"],
    ["radio", "\u0440\u0430\u0434\u0456\u043e"],
    ["Maxym", "\u041c\u0430\u043a\u0441\u0438\u043c"],
    ["cybulya", "\u0446\u0438\u0431\u0443\u043b\u044f"],
    ["shchastya", "\u0449\u0430\u0441\u0442\u044f"],
    ["tr'okh", "\u0442\u0440\u044c\u043e\u0445"],
    ["mil'yon", "\u043c\u0456\u043b\u044c\u0439\u043e\u043d"],
  ];
  for (const [eingabe, erwartet] of faelle) assert.equal(convert(eingabe, id), erwartet, eingabe);
});

test("Regeltyp 15: mya\u00b4so mit der Schemadatei uk.json, Akzentregeln zusammengefuehrt (SS-F39, #863)", () => {
  const fs = require("fs");
  const json = JSON.parse(fs.readFileSync(path.join(dir, "src", "schemes", "uk.json"), "utf8"));
  regeltyp15Registrieren(Object.assign({}, json, { id: "ukj" }));
  assert.equal(convert("mya\u00b4so", "ukj"), "\u043c\u2019\u044f\u0301\u0441\u043e");
});

test("Regeltyp 15: wordUpper gilt nur im Wort aus mindestens zwei Grossbuchstaben (HS-W19)", () => {
  const id = registriere({ b: "B" }, { sets: {}, table: { x: [{ when: [{ wordUpper: true }], output: "XX" }, { output: "x" }] } });
  assert.equal(convert("BX", id), "BXX");
  assert.equal(convert("Bx", id), "Bx");
  assert.equal(convert("X", id), "X");
});

test("Regeltyp 15: keepCase schaltet die Grossschreibung des Ergebnisses ab (SS-F38)", () => {
  const id = registriere({ a: "a" }, { sets: {}, table: { y: [{ when: [{ wordStart: true }], output: "yy" }, { output: "yy", keepCase: true }] } });
  assert.equal(convert("Y", id), "Yy");
  assert.equal(convert("y", id), "yy");
  assert.equal(convert("aY", id), "ayy");
  assert.equal(convert("ay", id), "ayy");
  assert.throws(() => regeltyp15Ctx({ sets: {}, table: { a: [{ output: "x", keepCase: "ja" }] } }), /keepCase/);
});
