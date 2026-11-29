"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, REGIONS, SCRIPTGROUPS, EXAMPLES, NOTES } = require(latest("engine"));
const b = (t) => SCHEMES.shi.convert(t);

test("Berber: W\u00f6rter", () => {
  assert.equal(b("tashlHit"), "\u062A\u0634\u0644\u062D\u064A\u062A");
  assert.equal(b("Agadir"), "\u0627\u0763\u062F\u064A\u0631");
  assert.equal(b("tiznit"), "\u062A\u064A\u0632\u0646\u064A\u062A");
  assert.equal(b("Tiznit"), "\u0637\u064A\u0632\u0646\u064A\u062A");
  assert.equal(b("ba ba"), b("ba") + " " + b("ba"));
});

test("Berber: Vokale nach Stellung im Wort", () => {
  assert.equal(b("a"), "\u0627");
  assert.equal(b("i"), "\u0627\u064A");
  assert.equal(b("u"), "\u0627\u0648");
  assert.equal(b("aa"), "\u0627");
  assert.equal(b("ab"), "\u0627\u0628");
  assert.equal(b("ba"), "\u0628\u0627");
  assert.equal(b("bab"), "\u0628\u0628");
  assert.equal(b("baab"), "\u0628\u0627\u0628");
  assert.equal(b("bib"), "\u0628\u064A\u0628");
  assert.equal(b("bub"), "\u0628\u0648\u0628");
  assert.equal(b("ib"), "\u0627\u064A\u0628");
  assert.equal(b("bi"), "\u0628\u064A");
});

test("Berber: g, Z, Z~ und die Sonderzeichen", () => {
  assert.equal(b("g"), "\u0763");
  assert.equal(b("k"), "\u0643");
  assert.equal(b("y"), "\u064A");
  assert.equal(b("z"), "\u0632");
  assert.equal(b("Z"), "\u069E");
  assert.equal(b("\u1E93"), "\u069E");
  assert.equal(b("Z~"), "\u0638");
  assert.equal(b("gh"), "\u063A");
  assert.equal(b("sh"), "\u0634");
  for (const s of ["\u0263", "\u03B3"]) assert.equal(b(s), "\u063A");
  for (const s of ["\u025B", "\u03B5", "`"]) assert.equal(b(s), "\u0639");
  for (const s of ["c", "\u0161"]) assert.equal(b(s), "\u0634");
  assert.equal(b("\u017E"), "\u0698");
  assert.equal(b("\u1E5B"), "\u0631");
});

test("Berber: emphatische Gro\u00dfbuchstaben und Punktzeichen, Kleinbuchstaben bleiben normal", () => {
  assert.equal(b("S"), "\u0635");
  assert.equal(b("T"), "\u0637");
  assert.equal(b("D"), "\u0636");
  assert.equal(b("H"), "\u062D");
  assert.equal(b("\u1E63"), "\u0635");
  assert.equal(b("\u1E6D"), "\u0637");
  assert.equal(b("\u1E0D"), "\u0636");
  assert.equal(b("\u1E25"), "\u062D");
  assert.equal(b("s"), "\u0633");
  assert.equal(b("t"), "\u062A");
  assert.equal(b("d"), "\u062F");
  assert.equal(b("h"), "\u0647");
});

test("Berber: Trenner, nicht belegte Zeichen, Ziffern und Satzzeichen", () => {
  assert.equal(b("s\\h"), "\u0633\u0647");
  assert.equal(b("g\\h"), "\u0763\u0647");
  assert.equal(b("s'h"), "\u0633\u0647");
  for (const s of ["e", "o", "p", "12, 3?", ""]) assert.equal(b(s), s);
});

test("Berber: Eingabetabelle (44 Eintr\u00e4ge), Region, Schriftgruppe, Beispiele", () => {
  const map = SCHEMES.shi.map;
  assert.equal(Object.keys(map).length, 44);
  for (const [k, v] of Object.entries(map)) {
    if (["a", "aa", "i", "u"].includes(k)) continue;
    assert.equal(b(k), v, k);
  }
  assert.ok(REGIONS.find((r) => r.name === "Afrika").ids.includes("shi"));
  assert.ok(SCRIPTGROUPS.find((g) => g.name === "Arabische Schrift").ids.includes("shi"));
  assert.equal(SCHEMES.shi.group, "Afrika");
  assert.equal(SCHEMES.shi.rtl, true);
  assert.equal(EXAMPLES.shi.length, 3);
  for (const e of EXAMPLES.shi) assert.ok(!/[A-Za-z]/.test(b(e)), e);
  assert.match(NOTES.shi, /Nicht von Muttersprachlern gepr\u00fcft/);
});
