"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, REGIONS, SCRIPTGROUPS, EXAMPLES, NOTES } = require(latest("engine"));
const u = (t) => SCHEMES.ugar.convert(t);
const H = "\u0626";

test("Uigurisch: W\u00f6rter und Ortsnamen", () => {
  assert.equal(u("uyghur tili"), "\u0626\u06C7\u064A\u063A\u06C7\u0631 \u062A\u0649\u0644\u0649");
  assert.equal(u("Qeshqer"), "\u0642\u06D5\u0634\u0642\u06D5\u0631");
  assert.equal(u("\u00DCr\u00FCmchi"), "\u0626\u06C8\u0631\u06C8\u0645\u0686\u0649");
  assert.equal(u("Turpan"), "\u062A\u06C7\u0631\u067E\u0627\u0646");
  assert.equal(u("Ghulja"), "\u063A\u06C7\u0644\u062C\u0627");
  assert.equal(u("QESHQER"), u("qeshqer"));
});

test("Uigurisch: Digraphe und Trenner", () => {
  assert.equal(u("ng"), "\u06AD");
  assert.equal(u("n'g"), "\u0646\u06AF");
  assert.equal(u("n\\g"), "\u0646\u06AF");
  assert.equal(u("s'h"), "\u0633\u06BE");
  assert.equal(u("sh"), "\u0634");
  assert.equal(u("zh"), "\u0698");
  assert.equal(u("ch"), "\u0686");
  assert.equal(u("gh"), "\u063A");
});

test("Uigurisch: \u00E9, \u00EB und ASCII-Ersatz ee, oe, ue", () => {
  assert.equal(u("\u00E9"), H + "\u06D0");
  assert.equal(u("\u00EB"), u("\u00E9"));
  assert.equal(u("ee"), u("\u00E9"));
  assert.equal(u("oe"), H + "\u06C6");
  assert.equal(u("\u00F6"), u("oe"));
  assert.equal(u("ue"), H + "\u06C8");
  assert.equal(u("\u00FC"), u("ue"));
  assert.equal(u("tee"), "\u062A\u06D0");
});

test("Uigurisch: Hamza am Wortanfang und nach einem Vokal, mit Backslash unterdr\u00FCckt", () => {
  assert.equal(u("aqsu"), H + "\u0627\u0642\u0633\u06C7");
  assert.equal(u("\\aqsu"), "\u0627\u0642\u0633\u06C7");
  assert.equal(u("bai"), "\u0628\u0627" + H + "\u0649");
  assert.equal(u("ba\\i"), "\u0628\u0627\u0649");
});

test("Uigurisch: Nicht-ULY-Zeichen, Ziffern und Satzzeichen bleiben unver\u00E4ndert", () => {
  assert.equal(u("c"), "c");
  assert.equal(u("\u00E4"), "\u00E4");
  assert.equal(u("12, 3?"), "12, 3?");
  assert.equal(u(""), "");
});

test("Uigurisch: Eingabetabelle (36 Eintr\u00E4ge), Region, Schriftgruppe, Beispiele", () => {
  const vowels = new Set(["\u0627", "\u06D5", "\u06D0", "\u0649", "\u0648", "\u06C6", "\u06C7", "\u06C8"]);
  const map = SCHEMES.ugar.map;
  assert.equal(Object.keys(map).length, 36);
  for (const [k, v] of Object.entries(map)) assert.equal(u(k), (vowels.has(v) ? H : "") + v, k);
  assert.ok(REGIONS.find((r) => r.name === "Zentralasien").ids.includes("ugar"));
  assert.ok(SCRIPTGROUPS.find((g) => g.name === "Arabische Schrift").ids.includes("ugar"));
  assert.equal(SCHEMES.ugar.group, "Zentralasien");
  assert.equal(SCHEMES.ugar.rtl, true);
  assert.equal(EXAMPLES.ugar.length, 3);
  for (const e of EXAMPLES.ugar) assert.ok(!/[A-Za-z]/.test(u(e)), e);
  assert.match(NOTES.ugar, /Nicht von Muttersprachlern gepr\u00FCft/);
});
