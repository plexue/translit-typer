"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, EXAMPLES } = require(latest("engine"));
const V = { vowels: true };
const on = (id, t) => SCHEMES[id].convert(t, V);
const off = (id, t) => SCHEMES[id].convert(t);

test("Vokalzeichen: Persisch ohne Option wie bisher, mit Option Fatha, Kasra, Damma", () => {
  assert.equal(off("fa", "ketab"), "\u06A9\u062A\u0628");
  assert.equal(SCHEMES.fa.convert("ketab", { vowels: false }), "\u06A9\u062A\u0628");
  assert.equal(on("fa", "ketab"), "\u06A9\u0650\u062A\u064E\u0628");
  assert.equal(on("fa", "ab"), "\u0627\u064E\u0628");
  assert.equal(on("fa", "khane"), "\u062E\u064E\u0646\u0647");
});

test("Vokalzeichen: Sukun bei Konsonant vor Konsonant, nicht am Wortanfang", () => {
  assert.equal(on("fa", "daftar"), "\u062F\u064E\u0641\u0652\u062A\u064E\u0631");
  assert.equal(on("fa", "dowlat"), "\u062F\u064F\u0648\u0652\u0644\u064E\u062A");
  assert.equal(on("fa", "star"), "\u0633\u062A\u064E\u0631");
});

test("Vokalzeichen: Schadda bei doppeltem Konsonanten", () => {
  assert.equal(on("fa", "moddat"), "\u0645\u064F\u062F\u0651\u064E\u062A");
});

test("Vokalzeichen: Ezafe -e wird zur Kasra", () => {
  assert.equal(off("fa", "ketab-e"), "\u06A9\u062A\u0628");
  assert.equal(on("fa", "ketab-e"), "\u06A9\u0650\u062A\u064E\u0628\u0650");
});

test("Vokalzeichen: Urdu, Paschto und Sorani", () => {
  assert.equal(on("ur", "kitab"), "\u06A9\u0650\u062A\u064E\u0628");
  assert.equal(off("ur", "kitab"), "\u06A9\u062A\u0628");
  assert.equal(on("ps", "kor"), off("ps", "kor"));
  assert.equal(on("ckb", "dil"), "\u062F\u0650\u0644");
  assert.equal(off("ckb", "dil"), "\u062F\u0644");
});

test("Vokalzeichen: Lange Vokale, Ziffern und Satzzeichen bleiben unverändert", () => {
  assert.equal(on("fa", "12, 3?"), off("fa", "12, 3?"));
  assert.equal(on("fa", "kuh"), off("fa", "kuh"));
  assert.equal(on("fa", ""), "");
});

test("Vokalzeichen: Nur Persisch, Urdu, Paschto und Sorani sind vokalisierbar", () => {
  const ids = Object.keys(SCHEMES).filter((id) => SCHEMES[id].vocalize);
  assert.deepEqual(ids.sort(), ["ckb", "fa", "ps", "ur"]);
});

test("Vokalzeichen: Die Option ändert keine andere Schrift (Vergleich über alle Beispiele)", () => {
  for (const id of Object.keys(SCHEMES)) {
    if (SCHEMES[id].vocalize) continue;
    for (const ex of EXAMPLES[id] || []) {
      assert.equal(SCHEMES[id].convert(ex, V), SCHEMES[id].convert(ex), id);
    }
  }
});
