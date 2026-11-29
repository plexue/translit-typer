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

test("Vokalzeichen: Nur Persisch, Urdu, Paschto, Sorani, Arabisch und Swahili Ajami (Umschrift) sind vokalisierbar", () => {
  const ids = Object.keys(SCHEMES).filter((id) => SCHEMES[id].vocalize);
    assert.deepEqual(ids.sort(), ["arn", "ckb", "fa", "ps", "sw", "ur"]);
});

test("Vokalzeichen: Die Option ändert keine andere Schrift (Vergleich über alle Beispiele)", () => {
  for (const id of Object.keys(SCHEMES)) {
    if (SCHEMES[id].vocalize) continue;
    for (const ex of EXAMPLES[id] || []) {
      assert.equal(SCHEMES[id].convert(ex, V), SCHEMES[id].convert(ex), id);
    }
  }
});

test("Tanwin: +an, +in, +un am Wortende", () => {
  assert.equal(on("fa", "ketab+an"), "\u06A9\u0650\u062A\u064E\u0628\u064B\u0627");
  assert.equal(on("fa", "ketab+in"), "\u06A9\u0650\u062A\u064E\u0628\u064D");
  assert.equal(on("fa", "ketab+un"), "\u06A9\u0650\u062A\u064E\u0628\u064C");
  assert.equal(on("fa", "ketab+AN"), on("fa", "ketab+an"));
  assert.equal(on("fa", "ket\u00E2b+an"), "\u06A9\u0650\u062A\u0627\u0628\u064B\u0627");
  assert.equal(on("ur", "kitab+an"), "\u06A9\u0650\u062A\u064E\u0628\u064B\u0627");
  assert.equal(on("ckb", "dil+in"), "\u062F\u0650\u0644\u064D");
});

test("Tanwin: Nur mit Markierung am Wortende", () => {
  assert.equal(on("fa", "ketab+ant"), on("fa", "ketab") + "+" + on("fa", "ant"));
  assert.equal(on("fa", "+an"), "+" + on("fa", "an"));
  assert.equal(off("fa", "ketab+ant"), "\u06A9\u062A\u0628+\u0627\u0646\u062A");
  assert.equal(off("fa", "+an"), "+\u0627\u0646");
});

test("Tanwin: Gilt auch ohne Vokalzeichen", () => {
  assert.equal(off("fa", "ketab+an"), "\u06A9\u062A\u0628\u064B\u0627");
  assert.equal(off("fa", "ketab+in"), "\u06A9\u062A\u0628\u064D");
  assert.equal(off("fa", "ketab+un"), "\u06A9\u062A\u0628\u064C");
  assert.equal(off("fa", "ket\u00E2b+an"), "\u06A9\u062A\u0627\u0628\u064B\u0627");
  assert.equal(off("fa", "qor'\u00E2n+un"), "\u0642\u0631\u0622\u0646\u064C");
  assert.equal(off("ur", "kitab+an"), "\u06A9\u062A\u0628\u064B\u0627");
  assert.equal(off("ckb", "dil+in"), "\u062F\u0644\u064D");
});

test("Tanwin: Fathatan ohne zus\u00E4tzliches Alif nach Hamza hinter Alif", () => {
  assert.equal(off("fa", "sam\u00E2'+an"), "\u0633\u0645\u0627\u0621\u064B");
});

test("Madda: Apostroph vor \u00E2 mitten im Wort ergibt \u0622", () => {
  assert.equal(on("fa", "qor'\u00E2n"), "\u0642\u064F\u0631\u0652\u0622\u0646");
  assert.equal(on("fa", "'\u00E2n"), "\u0622\u0646");
  assert.equal(on("fa", "qor'\u00E2n+un"), "\u0642\u064F\u0631\u0652\u0622\u0646\u064C");
  assert.equal(off("fa", "ta'\u00E2luf"), "\u062A\u0622\u0644\u0648\u0641");
});

test("Hamza-Träger: Apostroph im Wort bekommt Träger passend zum Vokal", () => {
  assert.equal(on("fa", "sa'al"), "\u0633\u064E\u0623\u064E\u0644");
  assert.equal(on("fa", "mas'ol"), "\u0645\u064E\u0633\u0652\u0624\u064F\u0644");
  assert.equal(on("fa", "'ab"), "\u0623\u064E\u0628");
  assert.equal(on("fa", "'esm"), "\u0625\u0650\u0633\u0652\u0645");
  assert.equal(on("ur", "mas'ul"), "\u0645\u064E\u0633\u0652\u0624\u064F\u0644");
  assert.equal(on("fa", "sa'"), "\u0633\u064E\u0623");
  assert.equal(on("fa", "m\u00E2'"), "\u0645\u0627\u0621");
});

test("Hamza-Träger: Der stärkere Vokal von Hamza und Vorvokal bestimmt den Träger (Kasra, Damma, Fatha)", () => {
  assert.equal(off("fa", "so'al"), "\u0633\u0624\u0644");
  assert.equal(on("fa", "so'al"), "\u0633\u064F\u0624\u064E\u0644");
  assert.equal(off("fa", "mo'men"), "\u0645\u0624\u0645\u0646");
  assert.equal(on("fa", "mo'men"), "\u0645\u064F\u0624\u0652\u0645\u0650\u0646");
  assert.equal(off("fa", "be'r"), "\u0628\u0626\u0631");
  assert.equal(on("fa", "be'r"), "\u0628\u0650\u0626\u0652\u0631");
  assert.equal(off("fa", "ra'is"), "\u0631\u0626\u06CC\u0633");
  assert.equal(off("fa", "so'\u00E2l"), "\u0633\u0624\u0627\u0644");
  assert.equal(on("fa", "so'\u00E2l"), "\u0633\u064F\u0624\u0627\u0644");
});

test("Madda und Hamza-Träger gelten auch ohne Vokalzeichen", () => {
  assert.equal(off("fa", "qor'\u00E2n"), "\u0642\u0631\u0622\u0646");
  assert.equal(off("fa", "'\u00E2n"), "\u0622\u0646");
  assert.equal(off("fa", "sa'al"), "\u0633\u0623\u0644");
  assert.equal(off("fa", "mas'ol"), "\u0645\u0633\u0624\u0644");
  assert.equal(off("fa", "'ab"), "\u0623\u0628");
  assert.equal(off("fa", "'esm"), "\u0625\u0633\u0645");
  assert.equal(off("fa", "sa'"), "\u0633\u0623");
  assert.equal(off("fa", "m\u00E2'"), "\u0645\u0627\u0621");
  assert.equal(off("ur", "mas'ul"), "\u0645\u0633\u0624\u0644");
  assert.equal(off("fa", "moddat"), "\u0645\u062F\u062F\u062A");
});

test("Hamza-Träger: Alleinstehender Apostroph bleibt wie bisher", () => {
  assert.equal(off("fa", "'"), "\u0621");
  assert.equal(on("fa", "'"), "\u0621");
});

test("Hamza-Träger: Sorani, Sindhi und Shahmukhi bekommen keine neuen Regeln", () => {
  assert.ok(!/[\u0622-\u0625]/.test(on("ckb", "sa'al")));
  assert.ok(!/[\u0622-\u0625]/.test(off("ckb", "sa'al")));
  for (const id of ["sd", "pnb"]) {
    assert.ok(!/[\u0623-\u0625]/.test(off(id, "sa'al")), id);
    assert.ok(!/[\u0623-\u0625]/.test(off(id, "mas'ol")), id);
  }
});
