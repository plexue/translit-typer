"use strict";
// Jotierung bei ru und uk, Entscheidungen J1 bis J10 (docs/urs/akzent-slawisch/akzent-slawisch.md).
// Zeichen als Codepoints.
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES } = require(latest("engine"));

function check(id, rows) {
  assert.ok(SCHEMES[id], id + ": Schema fehlt");
  for (const [input, expected] of rows) assert.equal(SCHEMES[id].convert(input), expected, id + " | " + JSON.stringify(input));
}

test("Jotiert Russisch: Akzentformen (J1, J10)", () => {
  check("ru", [
    ["j\u00e1", "\u044f\u0301"],
    ["ja\u00b4", "\u044f\u0301"],
    ["j\u00fa", "\u044e\u0301"],
    ["ju\u00b4", "\u044e\u0301"],
    ["y\u00e1", "\u044f\u0301"],
    ["y\u00fa", "\u044e\u0301"],
    ["J\u00e1", "\u042f\u0301"],
    ["j\u00f3", "\u0451\u0301"],
    ["y\u00f3", "\u0451\u0301"],
    ["jo\u00b4", "\u0451\u0301"],
    ["yo\u00b4", "\u0451\u0301"],
    ["i\u00e1", "\u044f\u0301"],
    ["ti\u00e1", "\u0442\u0438\u0430\u0301"],
  ]);
});

test("Jotiert Russisch: je und ye folgen ruYe, ie nach J11 (J2, J11)", () => {
  check("ru", [
    ["j\u00e9", "\u0435\u0301"],
    ["y\u00e9", "\u0435\u0301"],
    ["tj\u00e9", "\u0442\u044c\u0435\u0301"],
    ["aj\u00e9", "\u0430\u0435\u0301"],
    ["i\u00e9", "\u0435\u0301"],
    ["ti\u00e9", "\u0442\u0438\u0435\u0301"],
    ["ie", "\u0435"],
    ["tie", "\u0442\u0438\u0435"],
  ]);
});

test("Jotiert Russisch: ia, iu, io, ie nach J11, jo und yo ergeben ё, й und о nur mit Trenner (J5, J6)", () => {
  check("ru", [
    ["ja", "\u044f"],
    ["ju", "\u044e"],
    ["jo", "\u0451"],
    ["yo", "\u0451"],
    ["ia", "\u044f"],
    ["iu", "\u044e"],
    ["io", "\u0451"],
    ["Ia", "\u042f"],
    ["moia", "\u043c\u043e\u044f"],
    ["Maria", "\u041c\u0430\u0440\u0438\u0430"],
    ["Mari\\a", "\u041c\u0430\u0440\u0438\u0430"],
    ["j+o", "\u0439\u043e"],
    ["j\\o", "\u0439\u043e"],
  ]);
});

test("Jotiert Ukrainisch: Akzentformen (J1, J2, J3, J14)", () => {
  check("uk", [
    ["j\u00e1", "\u044f\u0301"],
    ["j\u00fa", "\u044e\u0301"],
    ["y\u00e1", "\u044f\u0301"],
    ["y\u00fa", "\u044e\u0301"],
    ["j\u00e9", "\u0454\u0301"],
    ["y\u00e9", "\u0454\u0301"],
    ["j\u00ed", "\u0457\u0301"],
    ["y\u00ed", "\u0457\u0301"],
    ["J\u00ed", "\u0407\u0301"],
    ["i\u00e1", "\u044f\u0301"],
    ["i\u00fa", "\u044e\u0301"],
  ]);
});

test("Jotiert Ukrainisch: ia und iu ergeben я und ю, nur je und ye ergeben є, io und ie bleiben getrennt (J5, J7, J14)", () => {
  check("uk", [
    ["ja", "\u044f"],
    ["ju", "\u044e"],
    ["je", "\u0454"],
    ["Je", "\u0404"],
    ["ye", "\u0454"],
    ["ia", "\u044f"],
    ["iu", "\u044e"],
    ["io", "\u0456\u043e"],
    ["ie", "\u0456\u0435"],
  ]);
});

test("Jotiert Ukrainisch: jo und yo nach Wortanfang, Vokal, Konsonant und Apostroph (J8)", () => {
  check("uk", [
    ["jo", "\u0439\u043e"],
    ["Jo", "\u0419\u043e"],
    ["JO", "\u0419\u041e"],
    ["ajo", "\u0430\u0439\u043e"],
    ["tjo", "\u0442\u044c\u043e"],
    ["miljon", "\u043c\u0456\u043b\u044c\u043e\u043d"],
    ["milyon", "\u043c\u0456\u043b\u044c\u043e\u043d"],
    ["mil'on", "\u043c\u0456\u043b\u044c\u043e\u043d"],
    ["mil'jon", "\u043c\u0456\u043b\u044c\u043e\u043d"],
    ["mil'yon", "\u043c\u0456\u043b\u044c\u043e\u043d"],
    ["j+o", "\u0439\u043e"],
    ["tj+o", "\u0442\u0439\u043e"],
  ]);
});

test("Jotiert Ukrainisch: Akzent steht immer auf dem о (J10)", () => {
  check("uk", [
    ["j\u00f3", "\u0439\u043e\u0301"],
    ["y\u00f3", "\u0439\u043e\u0301"],
    ["jo\u00b4", "\u0439\u043e\u0301"],
    ["yo\u00b4", "\u0439\u043e\u0301"],
    ["J\u00f3", "\u0419\u043e\u0301"],
    ["tj\u00f3", "\u0442\u044c\u043e\u0301"],
    ["aj\u00f3", "\u0430\u0439\u043e\u0301"],
    ["milj\u00f3n", "\u043c\u0456\u043b\u044c\u043e\u0301\u043d"],
    ["mil'j\u00f3n", "\u043c\u0456\u043b\u044c\u043e\u0301\u043d"],
  ]);
});

test("Jotiert Ukrainisch: ii ergibt ії, überall im Wort (J9)", () => {
  check("uk", [
    ["ii", "\u0456\u0457"],
    ["Ii", "\u0406\u0457"],
    ["II", "\u0406\u0407"],
    ["Anhlii", "\u0410\u043d\u0433\u043b\u0456\u0457"],
    ["i+i", "\u0456\u0456"],
    ["i\\i", "\u0456\u0456"],
  ]);
});
