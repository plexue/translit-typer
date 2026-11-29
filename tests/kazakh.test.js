"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, REGIONS, SCRIPTGROUPS, EXAMPLES, NOTES } = require(latest("engine"));
const k = (t) => SCHEMES.kkar.convert(t);
const M = "\u0674";

test("Kasachisch (China): W\u00f6rter", () => {
  assert.equal(k("qazaq"), "\u0642\u0627\u0632\u0627\u0642");
  assert.equal(k("Altay"), "\u0627\u0644\u062A\u0627\u0649");
  assert.equal(k("Kuytun"), "\u0643\u06C7\u0649\u062A\u06C7\u0646");
  assert.equal(k("qazaq tili"), k("qazaq") + " " + k("tili"));
  assert.equal(k("e"), "\u06D5");
  assert.equal(k("v"), "\u06C6");
});

test("Kasachisch (China): Wortmarke automatisch bei rein weichen W\u00f6rtern", () => {
  assert.equal(k("tili"), M + "\u062A\u0649\u0644\u0649");
  for (const s of ["ae", "oe", "ue", "i"]) assert.equal(k(s)[0], M, s);
  assert.equal(k("bi"), M + "\u0628\u0649");
  assert.equal(k("qi"), "\u0642\u0649");
  assert.equal(k("ki"), "\u0643\u0649");
  assert.equal(k("Ile"), "\u0649\u0644\u06D5");
  assert.equal(k("iy"), "\u064A");
  assert.equal(k("iya"), "\u064A\u0627");
  assert.equal(k("iyw"), "\u064A\u06CB");
});

test("Kasachisch (China): Wortmarke unterdr\u00fcckt mit Backslash, erzwingt mit Tilde", () => {
  assert.equal(k("\\ae"), "\u0627");
  assert.equal(k("\\tili"), "\u062A\u0649\u0644\u0649");
  assert.equal(k("~a"), M + "\u0627");
  assert.equal(k("~qaz"), M + "\u0642\u0627\u0632");
});

test("Kasachisch (China): Digraphe, Trenner, H und h, Lehnbuchstaben", () => {
  assert.equal(k("gh"), "\u0639");
  assert.equal(k("Gh"), "\u0639");
  assert.equal(k("ng"), "\u06AD");
  assert.equal(k("zh"), "\u062C");
  assert.equal(k("ch"), "\u0686");
  assert.equal(k("Sh"), "\u0634");
  assert.equal(k("shsh"), "\u0634\u0634");
  assert.equal(k("n\\g"), "\u0646\u06AF");
  assert.equal(k("n'g"), "\u0646\u06AF");
  assert.equal(k("H"), "\u062D");
  assert.equal(k("aH"), "\u0627\u062D");
  assert.equal(k("h"), "\u06BE");
  assert.equal(k("x"), "\u062E");
  assert.equal(k("ts"), "\u062A\u0633");
  assert.equal(k("iyo"), "\u064A\u0648");
});

test("Kasachisch (China): Akzentzeichen wie ihre ASCII-Digraphe, \u0131 bleibt unver\u00e4ndert", () => {
  for (const [a, b] of [["\u00E4", "ae"], ["\u00F6", "oe"], ["\u00FC", "ue"], ["\u011F", "gh"], ["\u00F1", "ng"], ["\u015F", "sh"], ["\u00E7", "ch"]]) assert.equal(k(a), k(b), a);
  assert.equal(k("\u0131"), "\u0131");
  assert.equal(k("c"), "c");
  assert.equal(k("12, 3?"), "12, 3?");
  assert.equal(k(""), "");
});

test("Kasachisch (China): Eingabetabelle (43 Eintr\u00e4ge), Region, Schriftgruppe, Beispiele", () => {
  const front = new Set(["ae", "oe", "ue", "i", "\u00E4", "\u00F6", "\u00FC"]);
  const map = SCHEMES.kkar.map;
  assert.equal(Object.keys(map).length, 43);
  for (const [key, v] of Object.entries(map)) assert.equal(k(key), (front.has(key) ? M : "") + v, key);
  assert.ok(REGIONS.find((r) => r.name === "Zentralasien").ids.includes("kkar"));
  assert.ok(SCRIPTGROUPS.find((g) => g.name === "Arabische Schrift").ids.includes("kkar"));
  assert.equal(SCHEMES.kkar.group, "Zentralasien");
  assert.equal(SCHEMES.kkar.rtl, true);
  assert.equal(EXAMPLES.kkar.length, 3);
  for (const e of EXAMPLES.kkar) assert.ok(!/[A-Za-z]/.test(k(e)), e);
  assert.match(NOTES.kkar, /Nicht von Muttersprachlern gepr\u00fcft/);
});
