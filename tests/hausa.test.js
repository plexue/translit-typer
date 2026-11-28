"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, REGIONS, SCRIPTGROUPS, EXAMPLES } = require(latest("engine"));
const h = (t) => SCHEMES.hau.convert(t);

test("Hausa Ajami: Buchstaben und Vokalzeichen", () => {
  assert.equal(h("hausa"), "\u062D\u064E\u0648\u0652\u0633\u064E");
  assert.equal(h("harshen"), "\u062D\u064E\u0631\u0652\u0634\u065C\u08BD\u0652");
  assert.equal(h("tsada"), "\u069F\u064E\u062F\u064E");
  assert.equal(h("shiga"), "\u0634\u0650\u063A\u064E");
  assert.equal(h("kai"), "\u06A9\u064E\u06CC\u0652");
});

test("Hausa Ajami: Hakenbuchstaben, auch mit ASCII-Ersatz", () => {
  assert.equal(h("\u0257an"), "\u0637\u064E\u08BD\u0652");
  assert.equal(h("\u0199asa"), "\u08BC\u064E\u0633\u064E");
  assert.equal(h("\u01b4a"), "\u06D1\u064E");
  assert.equal(h("d'an"), h("\u0257an"));
  assert.equal(h("k'asa"), h("\u0199asa"));
  assert.equal(h("'ya"), h("\u01b4a"));
  assert.equal(h("b'aure"), h("\u0253aure"));
});

test("Hausa Ajami: lange Vokale, Anfangsvokale, Verdopplung, Backslash", () => {
  assert.equal(h("kaa"), "\u06A9\u064E\u0627");
  assert.equal(h("ee"), "\u0627\u065C\u06CC");
  assert.equal(h("ai"), "\u0627\u064E\u06CC\u0652");
  assert.equal(h("bb"), "\u0628\u0651");
  assert.equal(h("n\\s"), "\u08BD\u0652\u0633\u0652");
});

test("Hausa Ajami: Ziffern, Satzzeichen, Großschreibung, leere Eingabe", () => {
  assert.equal(h("12"), "\u0661\u0662");
  assert.equal(h("a, b?"), "\u0627\u064E\u060C \u0628\u0652\u061F");
  assert.equal(h("HAUSA"), h("hausa"));
  assert.equal(h(""), "");
});

test("Hausa Ajami steht in Afrika und Arabische Schrift, rtl, drei Beispiele", () => {
  assert.ok(REGIONS.find((r) => r.name === "Afrika").ids.includes("hau"));
  assert.ok(SCRIPTGROUPS.find((g) => g.name === "Arabische Schrift").ids.includes("hau"));
  assert.equal(SCHEMES.hau.group, "Afrika");
  assert.equal(SCHEMES.hau.rtl, true);
  assert.equal(EXAMPLES.hau.length, 3);
});
