"use strict";
// Jotierte Vokale mit Akzent bei ru und uk, Entscheidungen J1 bis J4 (docs/urs-1.8.5/akzent-jotiert.md).
// Zeichen als Codepoints.
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES } = require(latest("engine"));

function check(id, rows) {
  assert.ok(SCHEMES[id], id + ": Schema fehlt");
  for (const [input, expected] of rows) assert.equal(SCHEMES[id].convert(input), expected, id + " | " + JSON.stringify(input));
}

test("Jotiert Russisch: Akzentformen (J1, J4)", () => {
  check("ru", [
    ["j\u00e1", "\u044f\u0301"],
    ["ja\u00b4", "\u044f\u0301"],
    ["j\u00fa", "\u044e\u0301"],
    ["ju\u00b4", "\u044e\u0301"],
    ["y\u00e1", "\u044f\u0301"],
    ["y\u00fa", "\u044e\u0301"],
    ["i\u00e1", "\u044f\u0301"],
    ["i\u00fa", "\u044e\u0301"],
    ["i\u00f3", "\u0451\u0301"],
    ["J\u00e1", "\u042f\u0301"],
  ]);
});

test("Jotiert Russisch: je, ye, ie folgen ruYe (J2, J4)", () => {
  check("ru", [
    ["j\u00e9", "\u0435\u0301"],
    ["y\u00e9", "\u0435\u0301"],
    ["i\u00e9", "\u0435\u0301"],
    ["tj\u00e9", "\u0442\u044c\u0435\u0301"],
    ["aj\u00e9", "\u0430\u0435\u0301"],
    ["ie", "\u0435"],
    ["tie", "\u0442\u044c\u0435"],
  ]);
});

test("Jotiert Russisch: neue Schluessel ohne Akzent und Backslash (J4)", () => {
  check("ru", [
    ["ia", "\u044f"],
    ["iu", "\u044e"],
    ["io", "\u0451"],
    ["Ia", "\u042f"],
    ["Maria", "\u041c\u0430\u0440\u044f"],
    ["Mari\\a", "\u041c\u0430\u0440\u0438\u0430"],
  ]);
});

test("Jotiert Ukrainisch: Akzentformen (J1, J2, J3, J4)", () => {
  check("uk", [
    ["j\u00e1", "\u044f\u0301"],
    ["j\u00fa", "\u044e\u0301"],
    ["y\u00e1", "\u044f\u0301"],
    ["y\u00fa", "\u044e\u0301"],
    ["i\u00e1", "\u044f\u0301"],
    ["i\u00fa", "\u044e\u0301"],
    ["j\u00e9", "\u0454\u0301"],
    ["y\u00e9", "\u0454\u0301"],
    ["i\u00e9", "\u0454\u0301"],
    ["j\u00ed", "\u0457\u0301"],
    ["y\u00ed", "\u0457\u0301"],
    ["J\u00ed", "\u0407\u0301"],
  ]);
});

test("Jotiert Ukrainisch: neue Schluessel ohne Akzent (J2, J4)", () => {
  check("uk", [
    ["je", "\u0454"],
    ["Je", "\u0404"],
    ["ia", "\u044f"],
    ["iu", "\u044e"],
  ]);
});
