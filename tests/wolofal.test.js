"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, REGIONS, SCRIPTGROUPS, EXAMPLES } = require(latest("engine"));
const w = (t) => SCHEMES.wol.convert(t);

test("Wolofal: Beispielwörter aus den Quellen (r12a und Wikipedia)", () => {
  assert.equal(w("bët"), "\u0628\u08F4\u062A\u0652");
  assert.equal(w("kepp"), "\u06A9\u08F9\u0752\u0651");
  assert.equal(w("dugub"), "\u062F\u064F\u06AF\u064F\u0628\u0652");
  assert.equal(w("caabi"), "\u0756\u064E\u0627\u0628\u0650");
  assert.equal(w("ceh"), "\u0756\u08F9\u0647\u0652");
  assert.equal(w("wolof"), "\u0648\u08F7\u0644\u08F7\u0641\u0652");
});

test("Wolofal: lange Vokale, Anfangsvokale und Verdopplung", () => {
  assert.equal(w("waaw"), "\u0648\u064E\u0627\u0648\u0652");
  assert.equal(w("aam"), "\u0622\u0645\u0652");
  assert.equal(w("iis"), "\u0627\u0650\u064A\u0633\u0652");
  assert.equal(w("ëëb"), "\u0627\u08F4\u0639\u08F4\u0628\u0652");
  assert.equal(w("jàmm"), "\u062C\u08F5\u0645\u0651");
});

test("Wolofal: Nasal vor Verschlusslaut ohne Sukun, Backslash trennt", () => {
  assert.equal(w("mbind"), "\u0645\u0628\u0650\u0646\u062F\u0652");
  assert.equal(w("ndox"), "\u0646\u062F\u08F7\u062E\u0652");
  assert.equal(w("n\\g"), "\u0646\u0652\u06AF\u0652");
});

test("Wolofal: Ziffern, Satzzeichen, Großschreibung, leere Eingabe", () => {
  assert.equal(w("12"), "\u0661\u0662");
  assert.equal(w("a, b?"), "\u0627\u064E\u060C \u0628\u0652\u061F");
  assert.equal(w("WOLOF"), w("wolof"));
  assert.equal(w(""), "");
});

test("Wolofal steht in Afrika und Arabische Schrift, rtl, drei Beispiele", () => {
  assert.ok(REGIONS.find((r) => r.name === "Afrika").ids.includes("wol"));
  assert.ok(SCRIPTGROUPS.find((g) => g.name === "Arabische Schrift").ids.includes("wol"));
  assert.equal(SCHEMES.wol.group, "Afrika");
  assert.equal(SCHEMES.wol.rtl, true);
  assert.equal(EXAMPLES.wol.length, 3);
});
