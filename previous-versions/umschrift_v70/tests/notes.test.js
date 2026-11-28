"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const { latest } = require("./_helpers");
const { noteAppliesTo } = require(latest("core"));
const { SCHEMES } = require(latest("engine"));
const html = fs.readFileSync(latest("index", "html"), "utf8");
const notes = [...html.matchAll(/<li data-for="([^"]*)">/g)].map((m) => m[1]);

test("Allgemeine Hinweise (* und ui) gelten für jedes Schema", () => {
  for (const id of Object.keys(SCHEMES)) { assert.equal(noteAppliesTo("*", id), true); assert.equal(noteAppliesTo("ui", id), true); }
});
test("Spezifische Hinweise gelten nur für ihre Schemata", () => {
  assert.equal(noteAppliesTo("ru be uk bg sr mk", "ru"), true);
  assert.equal(noteAppliesTo("ru be uk bg sr mk", "hi"), false);
  assert.equal(noteAppliesTo("ii", "i"), false);
  assert.equal(noteAppliesTo("", "ru"), false);
  assert.equal(noteAppliesTo(undefined, "ru"), false);
});
test("Alle data-for-Angaben in der HTML-Datei verweisen auf bekannte Schemata", () => {
  assert.ok(notes.length > 10);
  for (const f of notes) for (const k of f.split(/\s+/).filter(Boolean)) {
    if (k === "*" || k === "ui") continue;
    assert.ok(SCHEMES[k], "Unbekanntes Schema in data-for: " + k);
  }
});
test("Pro Schema sind allgemeine plus eigene Hinweise sichtbar, nie alle", () => {
  const general = notes.filter((f) => noteAppliesTo(f, "__keins__")).length;
  assert.ok(general >= 2);
  for (const id of Object.keys(SCHEMES)) {
    const shown = notes.filter((f) => noteAppliesTo(f, id)).length;
    assert.ok(shown >= general, id); assert.ok(shown < notes.length, id + ": zeigt alle Hinweise");
  }
});
