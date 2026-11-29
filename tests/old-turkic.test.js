"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, REGIONS, SCRIPTGROUPS, EXAMPLES, NOTES } = require(latest("engine"));
const ot = (t) => SCHEMES.otk.convert(t);
const check = (pairs) => { for (const [i, o] of pairs) assert.equal(ot(i), o, i); };

test("Alttuerkisch: W\u00f6rter mit harter und weicher Reihe", () => {
  check([
    ["tengri", "\u{10c45}\u{10c05}\u{10c2d}\u{10c3c}\u{10c03}"],
    ["bilge kagan", "\u{10c0b}\u{10c03}\u{10c20}\u{10c0f}\u{10c05}\u205a\u{10c34}\u{10c00}\u{10c0d}\u{10c00}\u{10c23}"],
    ["qagan", "\u{10c34}\u{10c00}\u{10c0d}\u{10c00}\u{10c23}"],
    ["oguz", "\u{10c06}\u{10c0d}\u{10c06}\u{10c14}"],
    ["otuz", "\u{10c47}\u{10c06}\u{10c14}"],
    ["kul tegin", "\u{10c34}\u{10c06}\u{10c1e}\u205a\u{10c45}\u{10c05}\u{10c0f}\u{10c03}\u{10c24}"],
    ["\u00f6t\u00fcken", "\u{10c07}\u{10c45}\u{10c1c}\u{10c05}\u{10c24}"],
    ["ay ay", "\u{10c00}\u{10c16}\u205a\u{10c00}\u{10c16}"],
  ]);
});

test("Alttuerkisch: Ligaturen nach Wortart und Trenner", () => {
  check([
    ["ich", "\u{10c31}"],
    ["chi", "\u{10c31}"],
    ["iiq", "\u{10c36}"],
    ["qii", "\u{10c36}"],
    ["nch", "\u{10c28}"],
    ["lt", "\u{10c21}"],
    ["nt", "\u{10c26}"],
    ["ash", "\u{10c3f}"],
    ["bash", "\u{10c48}"],
    ["ot", "\u{10c47}"],
    ["ut", "\u{10c47}"],
    ["oq", "\u{10c38}"],
    ["uq", "\u{10c38}"],
    ["oek", "\u{10c1c}"],
    ["\u00f6k", "\u{10c1c}"],
    ["tashi", "\u{10c43}\u{10c3f}\u{10c03}"],
    ["bashliq", "\u{10c48}\u{10c1e}\u{10c03}\u{10c34}"],
    ["qilich", "\u{10c1a}\u{10c03}\u{10c20}\u{10c31}"],
    ["anchi", "\u{10c00}\u{10c28}\u{10c03}"],
  ]);
});

test("Alttuerkisch: Vokale, Paare und erzwungene weiche Form", () => {
  check([
    ["b", "\u{10c09}"],
    ["b~", "\u{10c0b}"],
    ["b~ba", "\u{10c0b}\u{10c09}\u{10c00}"],
    ["t~a", "\u{10c45}\u{10c00}"],
    ["k", "\u{10c34}"],
    ["q", "\u{10c34}"],
    ["g", "\u{10c0d}"],
    ["gh", "\u{10c0d}"],
    ["y", "\u{10c16}"],
    ["j", "\u{10c16}"],
    ["a", "\u{10c00}"],
    ["ae", "\u{10c00}"],
    ["\u00e4", "\u{10c00}"],
    ["\u0131", "\u{10c03}"],
    ["i", "\u{10c03}"],
    ["e", "\u{10c05}"],
  ]);
});

test("Alttuerkisch: Digraphen, Trenner, Leerzeichen und unver\u00e4nderte Zeichen", () => {
  check([
    ["ch sh ng ny z m p", "\u{10c32}\u205a\u{10c41}\u205a\u{10c2d}\u205a\u{10c2a}\u205a\u{10c14}\u205a\u{10c22}\u205a\u{10c2f}"],
    ["a\\sh", "\u{10c00}\u{10c41}"],
    ["a\\lt", "\u{10c00}\u{10c21}"],
    ["o\\q", "\u{10c06}\u{10c34}"],
    ["h v w f x", "h\u205av\u205aw\u205af\u205ax"],
    ["1, 2.", "1,\u205a2."],
    ["a  b", "\u{10c00}\u205a\u205a\u{10c09}"],
    ["tengri bilge", "\u{10c45}\u{10c05}\u{10c2d}\u{10c3c}\u{10c03}\u205a\u{10c0b}\u{10c03}\u{10c20}\u{10c0f}\u{10c05}"],
  ]);
});

test("Alttuerkisch: Eingabetabelle (60 Eintr\u00e4ge), jeder Eintrag allein getippt", () => {
  const map = SCHEMES.otk.map;
  assert.equal(Object.keys(map).length, 60);
  for (const [k, v] of Object.entries(map)) assert.equal(ot(k), v, k);
});

test("Alttuerkisch: Region, Schriftgruppe, rechts nach links, Beispiele und Hinweis", () => {
  assert.ok(REGIONS.find((r) => r.name === "Zentralasien").ids.includes("otk"));
  assert.ok(SCRIPTGROUPS.find((g) => g.name === "Runen und Ogham").ids.includes("otk"));
  assert.equal(SCHEMES.otk.group, "Zentralasien");
  assert.equal(SCHEMES.otk.rtl, true);
  assert.equal(EXAMPLES.otk.length, 3);
  for (const e of EXAMPLES.otk) assert.ok(!/[A-Za-z]/.test(ot(e)), e);
  assert.match(NOTES.otk, /Nicht von Muttersprachlern gepr\u00fcft\.$/);
  assert.ok(NOTES.otk.length <= 700);
});
