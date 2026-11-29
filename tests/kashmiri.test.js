"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, REGIONS, SCRIPTGROUPS, EXAMPLES, NOTES } = require(latest("engine"));
const k = (t) => SCHEMES.ks.convert(t);

test("Kaschmiri: W\u00f6rter und Vokale nach Stellung", () => {
  assert.equal(k("kaaeshur"), "\u06A9\u0672\u0634\u064F\u0631");
  assert.equal(k("srinagar"), "\u0633\u0631\u0650\u0646\u064E\u06AF\u064E\u0631");
  assert.equal(k("a"), "\u0627\u064E");
  assert.equal(k("ka"), "\u06A9\u064E");
  assert.equal(k("kaa"), "\u06A9\u0627");
  assert.equal(k("aa"), "\u0622");
  assert.equal(k("ii"), "\u0627\u06CC\u0656");
  assert.equal(k("kii"), "\u06A9\u06CC");
  assert.equal(k("kiib"), "\u06A9\u06CC\u0656\u0628");
  assert.equal(k("ke"), "\u06A9\u06D2\u065A");
  assert.equal(k("kee"), "\u06A9\u06D2");
  assert.equal(k("kib"), "\u06A9\u0650\u0628");
  assert.equal(k("ba ba"), k("ba") + " " + k("ba"));
});

test("Kaschmiri: y vor einem Vokal ist Halbvokal, sonst Vokal; Backslash trennt", () => {
  assert.equal(k("ya"), "\u06CC\u064E");
  assert.equal(k("yaa"), "\u06CC\u0627");
  assert.equal(k("y"), "\u0625");
  assert.equal(k("y\\a"), "\u0625\u064E");
  assert.equal(k("by"), "\u0628\u0655");
  assert.equal(k("yy"), "\u0627\u065F");
});

test("Kaschmiri: weitere Vokale ae, aae, oe, ooe", () => {
  assert.equal(k("ae"), "\u0623");
  assert.equal(k("aae"), "\u0672");
  assert.equal(k("oe"), "\u0627\u06C4");
  assert.equal(k("ooe"), "\u0627\u06C4\u0627");
});

test("Kaschmiri: Konsonanten, Aspirierte und Lehnlaute", () => {
  assert.equal(k("tt"), "\u0679");
  assert.equal(k("tth"), "\u0679\u06BE");
  assert.equal(k("tsh"), "\u0698\u06BE");
  assert.equal(k("chh"), "\u0686\u06BE");
  assert.equal(k("kh"), "\u06A9\u06BE");
  assert.equal(k("th"), "\u062A\u06BE");
  assert.equal(k("gh"), "\u063A");
  assert.equal(k("`"), "\u0639");
  assert.equal(k("S"), "\u0635");
  assert.equal(k("T"), "\u0637");
  assert.equal(k("D"), "\u0636");
  assert.equal(k("Z"), "\u0638");
  assert.equal(k("H"), "\u062D");
  assert.equal(k("s~"), "\u062B");
  assert.equal(k("z~"), "\u0630");
  assert.equal(k("s"), "\u0633");
  assert.equal(k("h"), "\u0647");
  assert.equal(k("zh"), "\u0632\u0647");
});

test("Kaschmiri: Palatalisierung mit Apostroph, Nasalierung mit Tilde", () => {
  assert.equal(k("k'"), "\u06A9\u0620");
  assert.equal(k("a'"), "\u0627\u064E");
  assert.equal(k("'"), "");
  assert.equal(k("ba~"), "\u0628\u064E\u06BA");
  assert.equal(k("a~"), "\u0627\u064E\u06BA");
  assert.equal(k("ba~b"), "\u0628\u064E\u0646\u0652\u0628");
  assert.equal(k("~"), "~");
  assert.equal(k("12, 3?"), "12, 3?");
  assert.equal(k(""), "");
});

test("Kaschmiri: Eingabetabelle (57 Eintr\u00e4ge), Region, Schriftgruppe, Beispiele", () => {
  const map = SCHEMES.ks.map;
  assert.equal(Object.keys(map).length, 57);
  const skip = new Set(["a", "aa", "i", "ii", "y", "yy", "u", "uu", "e", "ee", "o", "oo", "ae", "aae", "oe", "ooe", "'", "~"]);
  for (const [key, v] of Object.entries(map)) {
    if (skip.has(key)) continue;
    assert.equal(k(key), v, key);
  }
  assert.ok(REGIONS.find((r) => r.name === "S\u00FCdasien").ids.includes("ks"));
  assert.ok(SCRIPTGROUPS.find((g) => g.name === "Arabische Schrift").ids.includes("ks"));
  assert.equal(SCHEMES.ks.group, "S\u00FCdasien");
  assert.equal(SCHEMES.ks.rtl, true);
  assert.equal(EXAMPLES.ks.length, 3);
  for (const e of EXAMPLES.ks) assert.ok(!/[A-Za-z]/.test(k(e)), e);
  assert.match(NOTES.ks, /Nicht von Muttersprachlern gepr\u00fcft/);
});
