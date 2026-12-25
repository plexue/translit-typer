"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const esbuild = require("esbuild");

const file = path.join(__dirname, "..", "tools", "editor", "auswahl.js");
const mod = { exports: {} };
new Function("module", "exports", esbuild.transformSync(fs.readFileSync(file, "utf8"), { format: "cjs" }).code)(mod, mod.exports);
const A = mod.exports;

test("E68 (5): Marke lesen und entfernen", () => {
  assert.equal(A.markOf("maa=2"), 2);
  assert.equal(A.markOf("maa=12"), 12);
  assert.equal(A.markOf("maa"), 0);
  assert.equal(A.markOf("maa="), 0);
  assert.equal(A.stripMark("maa=2"), "maa");
  assert.equal(A.stripMark("maa"), "maa");
});

test("E68 (5): Wahl schreibt =n, Nummer 1 entfernt die Marke", () => {
  assert.equal(A.setMark("maa", 2), "maa=2");
  assert.equal(A.setMark("maa=2", 3), "maa=3");
  assert.equal(A.setMark("maa=2", 1), "maa");
  assert.equal(A.setMark("maa", 1), "maa");
  assert.equal(A.setMark("maa", 0), "maa");
  assert.equal(A.setMark("maa", 12), "maa=12");
});

test("E68 (9): Weitertippen nach der Wahl entfernt die Marke", () => {
  assert.equal(A.appendChar("maa=2", "x"), "maax");
  assert.equal(A.appendChar("maa=2", "-"), "maa-");
  assert.equal(A.appendChar("maa", "x"), "maax");
  assert.equal(A.appendChar("maa=", "x"), "maa=x");
  assert.equal(A.appendChar("maa", "="), "maa=");
});

test("Annahme: Ziffern nach einer Marke verlaengern die Zahl", () => {
  assert.equal(A.appendChar("maa=2", "3"), "maa=23");
  assert.equal(A.appendChar("maa=", "2"), "maa=2");
});

test("E68 (4): Alt+1 bis Alt+9 ueber event.code", () => {
  for (let i = 1; i <= 9; i++) assert.equal(A.numberFromCode("Digit" + i), i);
  assert.equal(A.numberFromCode("Digit0"), 0);
  assert.equal(A.numberFromCode("KeyA"), 0);
  assert.equal(A.numberFromCode("Numpad1"), 0);
  assert.equal(A.numberFromCode(undefined), 0);
  assert.equal(A.numberFromCode(""), 0);
});

test("E68 (4): Nummer ohne Treffer waehlt nichts", () => {
  assert.equal(A.choose(2, 3), 2);
  assert.equal(A.choose(3, 3), 3);
  assert.equal(A.choose(4, 3), 0);
  assert.equal(A.choose(0, 3), 0);
  assert.equal(A.choose(1, 0), 0);
});

test("Annahme: Alt+Pfeil springt am Ende der Liste um", () => {
  assert.equal(A.stepCursor(0, 1, 3), 2);
  assert.equal(A.stepCursor(1, 1, 3), 2);
  assert.equal(A.stepCursor(3, 1, 3), 1);
  assert.equal(A.stepCursor(1, -1, 3), 3);
  assert.equal(A.stepCursor(2, -1, 3), 1);
  assert.equal(A.stepCursor(1, 1, 0), 0);
  assert.equal(A.stepCursor(1, 1, 1), 1);
});
