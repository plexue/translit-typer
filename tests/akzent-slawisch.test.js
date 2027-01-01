"use strict";
// Akzente bei ru, be, uk, bg und mk, Entscheidungen E15 bis E30 (docs/urs/akzent-slawisch/akzent-slawisch.md)
// Pro Zeile der Zeichenliste ein Fall (E29). Zeichen als Codepoints.
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES } = require(latest("engine"));

function check(id, rows) {
  assert.ok(SCHEMES[id], id + ": Schema fehlt");
  for (const [input, expected] of rows) assert.equal(SCHEMES[id].convert(input), expected, id + " | " + JSON.stringify(input));
}

test("Akzent Russisch (E19, E30, E15)", () => {
  check("ru", [
    ["a\u00b4", "\u0430\u0301"],
    ["\u00e1", "\u0430\u0301"],
    ["\u00c1", "\u0410\u0301"],
    ["\u00e9", "\u0435\u0301"],
    ["\u00ed", "\u0438\u0301"],
    ["\u00f3", "\u043e\u0301"],
    ["\u00fa", "\u0443\u0301"],
    ["\u00fd", "\u044b\u0301"],
    ["\u00dd", "\u042b\u0301"],
    ["eh\u00b4", "\u044d\u0301"],
    ["yje\u00b4", "\u044b\u0435\u0301"],
    ["yo\u00b4", "\u0451\u0301"],
    ["x\u00b4", "\u043a\u0441\u00b4"],
    ["y\u00b4e", "\u044b\u0301\u044d"],
    ["y\u00b4je", "\u044b\u0301\u0435"],
    ["s\u00b4h", "\u0441\u00b4\u0445"],
    ["a\u00b4 b", "\u0430\u0301 \u0431"],
    ["a\u00b4\u00b4", "\u0430\u0301\u00b4"],
    ["\u00b4", "\u00b4"],
    ["'\u00b4", "\u044c\u00b4"],
    ["ye\u00b4", "\u0435\u0301"],
  ]);
});

test("Akzent Ukrainisch (E21)", () => {
  check("uk", [
    ["a\u00b4", "\u0430\u0301"],
    ["\u00e9", "\u0435\u0301"],
    ["\u00ed", "\u0456\u0301"],
    ["\u00fd", "\u0438\u0301"],
    ["\u00da", "\u0423\u0301"],
    ["ye\u00b4", "\u0454\u0301"],
    ["ie\u00b4", "\u0456\u0435\u0301"],
    ["yi\u00b4", "\u0457\u0301"],
    ["yu\u00b4", "\u044e\u0301"],
    ["ya\u00b4", "\u044f\u0301"],
    ["y\u00b4e", "\u0438\u0301\u0435"],
    ["'\u00b4", "\u044c\u00b4"],
  ]);
});

test("Akzent Belarussisch (E22, E24, E30)", () => {
  check("be", [
    ["a\u00b4", "\u0430\u0301"],
    ["\u00e9", "\u044d\u0301"],
    ["\u00c9", "\u042d\u0301"],
    ["i\u00e9", "\u0435\u0301"],
    ["j\u00e9", "\u0435\u0301"],
    ["y\u00e9", "\u0435\u0301"],
    ["\u00ed", "\u0456\u0301"],
    ["\u00fd", "\u044b\u0301"],
    ["i\u00e1", "\u044f\u0301"],
    ["y\u00e1", "\u044f\u0301"],
    ["j\u00fa", "\u044e\u0301"],
    ["i\u00f3", "\u0451\u0301"],
    ["Y\u00c1", "\u042f\u0301"],
    ["io\u00b4", "\u0451\u0301"],
    ["yu\u00b4", "\u044e\u0301"],
    ["ia\u00b4", "\u044f\u0301"],
    ["je\u00b4", "\u0435\u0301"],
    ["eh\u00b4", "\u044d\u0301"],
    ["yje\u00b4", "\u044b\u0435\u0301"],
    ["y\u00b4je", "\u044b\u0301\u0435"],
    ["y\u00b4e", "\u044b\u0301\u044d"],
    ["i\u00b4o", "\u0456\u0301\u043e"],
    ["\u00fdje", "\u044b\u0301\u0435"],
    ["w\u00b4", "\u045e\u00b4"],
    ["'\u00b4", "\u044c\u00b4"],
  ]);
});

test("Akzent Bulgarisch (Gravis, E17, E26)", () => {
  check("bg", [
    ["a`", "\u0430\u0300"],
    ["a\u00b4", "\u0430\u0300"],
    ["\u00e0", "\u0430\u0300"],
    ["\u00c0", "\u0410\u0300"],
    ["\u00e8", "\u0435\u0300"],
    ["\u00ec", "\u0438\u0300"],
    ["\u00f2", "\u043e\u0300"],
    ["\u00f9", "\u0443\u0300"],
    ["\u1ef3", "\u044a\u0300"],
    ["\u1ef2", "\u042a\u0300"],
    ["\u00e1", "\u0430\u0300"],
    ["\u00e9", "\u0435\u0300"],
    ["\u00ed", "\u0438\u0300"],
    ["\u00f3", "\u043e\u0300"],
    ["\u00fa", "\u0443\u0300"],
    ["\u00fd", "\u044a\u0300"],
    ["\u00dd", "\u042a\u0300"],
    ["y`", "\u044a\u0300"],
    ["yu`", "\u044e\u0300"],
    ["ya\u00b4", "\u044f\u0300"],
    ["'`", "\u044c`"],
    ["'\u00b4", "\u044c\u00b4"],
    ["y\u00b4e", "\u044a\u0300\u0435"],
    ["s`", "\u0441`"],
  ]);
});

test("Akzent Makedonisch (Gravis, E23, E25)", () => {
  check("mk", [
    ["a`", "\u0430\u0300"],
    ["r`", "\u0440\u0300"],
    ["l\u00b4", "\u043b\u0300"],
    ["\u00e0", "\u0430\u0300"],
    ["\u00e8", "\u0435\u0300"],
    ["\u00ec", "\u0438\u0300"],
    ["\u00f2", "\u043e\u0300"],
    ["\u00f9", "\u0443\u0300"],
    ["\u00e1", "\u0430\u0300"],
    ["\u00e9", "\u0435\u0300"],
    ["\u00ed", "\u0438\u0300"],
    ["\u00f3", "\u043e\u0300"],
    ["\u00fa", "\u0443\u0300"],
    ["\u0155", "\u0440\u0300"],
    ["\u0154", "\u0420\u0300"],
    ["\u013a", "\u043b\u0300"],
    ["\u0139", "\u041b\u0300"],
    ["\u01f5", "\u0453"],
    ["\u1e31", "\u045c"],
    ["\u00fd", "\u00fd"],
    ["j`", "\u0458`"],
    ["gj\u00b4", "\u0453\u00b4"],
    ["l\u00b4j", "\u043b\u0300\u0458"],
    ["n\u00b4", "\u043d\u00b4"],
  ]);
});

test("Akzent: Schriften ausserhalb der Liste bleiben unveraendert (E13)", () => {
  for (const [id, input, expected] of [
    ["tt", "a\u00b4", "\u0430\u00b4"],
    ["tt", "\u00e1", "\u00e1"],
    ["myv", "a\u00b4", "\u0430\u00b4"],
    ["myv", "\u00e1", "\u00e1"],
    ["mdf", "a\u00b4", "\u0430\u00b4"],
    ["bsc", "a\u00b4", "\u0430\u00b4"],
    ["bsc", "\u00e1", "\u00e1"],
  ]) {
    assert.ok(SCHEMES[id], id + ": Schema fehlt");
    assert.equal(SCHEMES[id].convert(input), expected, id + " | " + JSON.stringify(input));
  }
});
