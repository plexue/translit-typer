"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, REGIONS, SCRIPTGROUPS, EXAMPLES, NOTES } = require(latest("engine"));
const nw = (t) => SCHEMES.new.convert(t);
const check = (pairs) => { for (const [i, o] of pairs) assert.equal(nw(i), o, i); };

test("Newa: W\u00f6rter in Hindi-Konvention", () => {
  check([
    ["nepaal", "\u{11423}\u{1143e}\u{11425}\u{11435}\u{1142e}"],
    ["lalitapur", "\u{1142e}\u{1142e}\u{11436}\u{1141f}\u{11425}\u{11438}\u{1142c}"],
    ["bhak^tapur", "\u{11428}\u{1140e}\u{11442}\u{1141f}\u{11425}\u{11438}\u{1142c}"],
    ["kaaThamaaNDau", "\u{1140e}\u{11435}\u{1141b}\u{11429}\u{11435}\u{1141e}\u{11442}\u{1141c}\u{11441}"],
    ["paTan", "\u{11425}\u{1141a}\u{11423}"],
    ["banepaa", "\u{11427}\u{11423}\u{1143e}\u{11425}\u{11435}"],
  ]);
});

test("Newa: Murmellaute sind eigene Buchstaben, getrennt mit ^ und \\", () => {
  check([
    ["~Nh", "\u{11413}"],
    ["~nh", "\u{11419}"],
    ["nh", "\u{11424}"],
    ["mh", "\u{1142a}"],
    ["rh", "\u{1142d}"],
    ["lh", "\u{1142f}"],
    ["n^h", "\u{11423}\u{11442}\u{11434}"],
    ["n\\h", "\u{11423}\u{11434}"],
    ["nh\\a", "\u{11424}\u{11400}"],
  ]);
});

test("Newa: Nukta-Formen und Konjunkte", () => {
  check([
    ["q", "\u{1140e}\u{11446}"],
    ["K", "\u{1140f}\u{11446}"],
    ["G", "\u{11410}\u{11446}"],
    ["z", "\u{11416}\u{11446}"],
    ["f", "\u{11426}\u{11446}"],
    [".D", "\u{1141c}\u{11446}"],
    [".Dh", "\u{1141d}\u{11446}"],
    ["x", "\u{1140e}\u{11442}\u{11432}"],
    ["GY", "\u{11416}\u{11442}\u{11418}"],
    ["qa", "\u{1140e}\u{11446}"],
    ["fa", "\u{11426}\u{11446}"],
  ]);
});

test("Newa: vokalisches R und L, selbst\u00e4ndig und als Zeichen", () => {
  check([
    ["Ri", "\u{11406}"],
    ["RRi", "\u{11407}"],
    ["Li", "\u{11408}"],
    ["LLi", "\u{11409}"],
    ["kRi", "\u{1140e}\u{1143a}"],
    ["kRRi", "\u{1140e}\u{1143b}"],
    ["kLi", "\u{1140e}\u{1143c}"],
    ["kLLi", "\u{1140e}\u{1143d}"],
  ]);
});

test("Newa: Zeichen, Satzzeichen und Unver\u00e4ndertes", () => {
  check([
    ["kaM", "\u{1140e}\u{11444}"],
    ["kaH", "\u{1140e}\u{11445}"],
    ["ka.N", "\u{1140e}\u{11443}"],
    ["|", "\u{1144b}"],
    ["||", "\u{1144c}"],
    ["M", "\u{11444}"],
    ["H", "\u{11445}"],
    ["12, 3?", "12, 3?"],
    ["", ""],
  ]);
});

test("Newa: jeder Eingabeschl\u00fcssel der Tabelle ergibt allein seinen Eintrag (77 Eintr\u00e4ge)", () => {
  const map = SCHEMES.new.map;
  assert.equal(Object.keys(map).length, 77);
  for (const [k, v] of Object.entries(map)) {
    if (k === "^") continue;
    assert.equal(nw(k), v, k);
  }
  for (const v of Object.values(map)) assert.ok(/^[\u{11400}-\u{1147f}]+$/u.test(v), v);
});

test("Newa: Region, Schriftgruppe, Eigenschaften, Beispiele und Hinweis", () => {
  assert.ok(REGIONS.find((r) => r.name === "S\u00fcdasien").ids.includes("new"));
  assert.ok(SCRIPTGROUPS.find((g) => g.name === "Indische Schriften (Brahmi)").ids.includes("new"));
  assert.equal(SCHEMES.new.group, "S\u00fcdasien");
  assert.equal(SCHEMES.new.rtl, false);
  assert.equal(EXAMPLES.new.length, 3);
  for (const e of EXAMPLES.new) assert.ok(!/[A-Za-z]/.test(nw(e)), e);
  assert.match(NOTES.new, /Nicht von Muttersprachlern gepr\u00fcft\.$/);
  assert.ok(NOTES.new.length <= 450);
});
