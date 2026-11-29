"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, REGIONS, SCRIPTGROUPS, EXAMPLES, NOTES } = require(latest("engine"));
const bt = (t) => SCHEMES.bbc.convert(t);
const check = (pairs) => { for (const [i, o] of pairs) assert.equal(bt(i), o, i); };

test("Batak (Toba): W\u00f6rter und Ortsnamen", () => {
  check([
    ["toba", "\u1bd6\u1bec\u1bc5"],
    ["samosir", "\u1bd8\u1bd4\u1bec\u1bd8\u1bea\u1bd2\u1bf2"],
    ["balige", "\u1bc5\u1bde\u1bea\u1bce\u1be9"],
    ["parapat", "\u1bc7\u1bd2\u1bc7\u1bd6\u1bf2"],
    ["tarutung", "\u1bd6\u1bd2\u1bee\u1bd6\u1bee\u1bf0"],
    ["horas", "\u1bc2\u1bec\u1bd2\u1bd8\u1bf2"],
    ["mauliate", "\u1bd4\u1be5\u1bde\u1bea\u1bc0\u1bd6\u1be9"],
    ["hita", "\u1bc2\u1bea\u1bd6"],
    ["dongan", "\u1bd1\u1bec\u1bdd\u1bc9\u1bf2"],
    ["boru", "\u1bc5\u1bec\u1bd2\u1bee"],
    ["batak", "\u1bc5\u1bd6\u1bc2\u1bf2"],
  ]);
});

test("Batak (Toba): Vokale, Anfangsvokale und e in allen Schreibungen", () => {
  check([
    ["a", "\u1bc0"],
    ["i", "\u1be4"],
    ["u", "\u1be5"],
    ["e", "\u1bc0\u1be9"],
    ["\u00e9", "\u1bc0\u1be9"],
    ["\u00e8", "\u1bc0\u1be9"],
    ["\u00ea", "\u1bc0\u1be9"],
    ["o", "\u1bc0\u1bec"],
    ["hai", "\u1bc2\u1be4"],
    ["ki", "\u1bc2\u1bea"],
    ["ku", "\u1bc2\u1bee"],
    ["ke", "\u1bc2\u1be9"],
    ["ko", "\u1bc2\u1bec"],
    ["k\u00e9", "\u1bc2\u1be9"],
  ]);
});

test("Batak (Toba): Endkonsonanten, Pangolat und Trenner", () => {
  check([
    ["kak", "\u1bc2\u1bc2\u1bf2"],
    ["kah", "\u1bc2\u1bf1"],
    ["kang", "\u1bc2\u1bf0"],
    ["kam", "\u1bc2\u1bd4\u1bf2"],
    ["kan", "\u1bc2\u1bc9\u1bf2"],
    ["kap", "\u1bc2\u1bc7\u1bf2"],
    ["kar", "\u1bc2\u1bd2\u1bf2"],
    ["kat", "\u1bc2\u1bd6\u1bf2"],
    ["tondi", "\u1bd6\u1bec\u1bc9\u1bf2\u1bd1\u1bea"],
    ["ambar", "\u1bc0\u1bd4\u1bf2\u1bc5\u1bd2\u1bf2"],
    ["sombaon", "\u1bd8\u1bec\u1bd4\u1bf2\u1bc5\u1bc0\u1bec\u1bc9\u1bf2"],
    ["ka\\ng", "\u1bc2\u1bdd\u1bf2"],
    ["dang", "\u1bd1\u1bf0"],
    ["h", "\u1bc2\u1bf2"],
    ["k", "\u1bc2\u1bf2"],
    ["ng", "\u1bdd\u1bf2"],
  ]);
});

test("Batak (Toba): Fremdlaute f v z q c, h und k", () => {
  check([
    ["fa", "\u1bc7"],
    ["va", "\u1bc7"],
    ["za", "\u1bd0"],
    ["qa", "\u1bc2"],
    ["ca", "\u1bda\u1be6"],
    ["cinta", "\u1bda\u1be6\u1bea\u1bc9\u1bf2\u1bd6"],
    ["zaman", "\u1bd0\u1bd4\u1bc9\u1bf2"],
    ["fakta", "\u1bc7\u1bc2\u1bf2\u1bd6"],
    ["qur", "\u1bc2\u1bee\u1bd2\u1bf2"],
    ["ha", "\u1bc2"],
    ["ka", "\u1bc2"],
  ]);
});

test("Batak (Toba): nd und mb sind zwei Buchstaben, Ziffern und Satzzeichen bleiben", () => {
  check([
    ["mba", "\u1bd4\u1bf2\u1bc5"],
    ["nda", "\u1bc9\u1bf2\u1bd1"],
    ["mbo", "\u1bd4\u1bf2\u1bc5\u1bec"],
    ["12", "12"],
    ["a, b.", "\u1bc0, \u1bc5\u1bf2."],
    ["", ""],
    ["x", "x"],
  ]);
});

test("Batak (Toba): Eingabetabelle (45 Eintr\u00e4ge), jeder Eintrag allein getippt", () => {
  const map = SCHEMES.bbc.map;
  assert.equal(Object.keys(map).length, 45);
  for (const [k, v] of Object.entries(map)) assert.equal(bt(k), v, k);
});

test("Batak (Toba): Region, Schriftgruppe, Eigenschaften, Beispiele und Hinweis", () => {
  assert.ok(REGIONS.find((r) => r.name === "S\u00fcdostasien").ids.includes("bbc"));
  assert.ok(SCRIPTGROUPS.find((g) => g.name === "Indonesische Schriften").ids.includes("bbc"));
  assert.equal(SCHEMES.bbc.group, "S\u00fcdostasien");
  assert.equal(SCHEMES.bbc.rtl, false);
  assert.equal(EXAMPLES.bbc.length, 3);
  for (const e of EXAMPLES.bbc) assert.ok(!/[A-Za-z]/.test(bt(e)), e);
  assert.match(NOTES.bbc, /Nicht von Muttersprachlern gepr\u00fcft\.$/);
  assert.ok(NOTES.bbc.length <= 450);
});
