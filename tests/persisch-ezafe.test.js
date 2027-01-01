"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES } = require(latest("engine"));
const off = (id, t) => SCHEMES[id].convert(t);
const on = (id, t) => SCHEMES[id].convert(t, { vowels: true });

test("P4: Persisch, -e nach stummem He ergibt He mit Hamza, mit und ohne Vokalzeichen", () => {
  assert.equal(off("fa", "khane-e"), "\u062E\u0646\u0647\u0654");
  assert.equal(on("fa", "khane-e"), "\u062E\u064E\u0646\u0647\u0654");
  assert.equal(off("fa", "khaale-e"), "\u062E\u0627\u0644\u0647\u0654");
  assert.equal(on("fa", "khaale-e"), "\u062E\u0627\u0644\u0647\u0654");
});

test("P4: Persisch, -ye nach stummem He ergibt He, ZWNJ und Ye, mit und ohne Vokalzeichen", () => {
  assert.equal(off("fa", "khane-ye"), "\u062E\u0646\u0647\u200C\u06CC");
  assert.equal(on("fa", "khane-ye"), "\u062E\u064E\u0646\u0647\u200C\u06CC");
  assert.equal(off("fa", "khaale-ye"), "\u062E\u0627\u0644\u0647\u200C\u06CC");
  assert.equal(on("fa", "khaale-ye"), "\u062E\u0627\u0644\u0647\u200C\u06CC");
});

test("P4: Persisch, gesprochenes h am Wortende bekommt die Ezafe wie ein Konsonant", () => {
  assert.equal(off("fa", "m\u00E2h-e"), "\u0645\u0627\u0647");
  assert.equal(on("fa", "m\u00E2h-e"), "\u0645\u0627\u0647\u0650");
  assert.equal(off("fa", "m\u00E2h-ye"), "\u0645\u0627\u0647\u06CC");
});

test("P4: Persisch, bisherige Ezafe-Regeln bleiben", () => {
  assert.equal(off("fa", "ketab-e"), "\u06A9\u062A\u0628");
  assert.equal(on("fa", "ketab-e"), "\u06A9\u0650\u062A\u064E\u0628\u0650");
  assert.equal(off("fa", "d\u00E2-ye"), "\u062F\u0627\u06CC");
});

test("U1: Urdu, Ezafe nach Konsonant und ی ist ein Zer nur mit Vokalzeichen", () => {
  assert.equal(off("ur", "kitab-e"), "\u06A9\u062A\u0628");
  assert.ok(on("ur", "kitab-e").endsWith("\u0628\u0650"));
  assert.equal(off("ur", "kh\u0101li-e"), "\u062E\u0627\u0644\u06CC");
  assert.ok(on("ur", "kh\u0101li-ye").endsWith("\u06CC\u0650"));
});

test("U1: Urdu, Ezafe nach ے, ا und و mit Hamza, auch ohne Vokalzeichen", () => {
  assert.equal(off("ur", "parde-e"), "\u067E\u0631\u062F\u06D3");
  assert.equal(off("ur", "sada-e"), "\u0633\u062F\u0627\u0626\u06D2");
  assert.equal(off("ur", "bu-ye"), "\u0628\u0648\u0626\u06D2");
});

test("U1: Urdu, stummes ہ mit -ye ergibt ۂ, gesprochenes ہ mit -e ein Zer", () => {
  assert.equal(off("ur", "jazbah-ye"), "\u062C\u0632\u0628\u06C2");
  assert.equal(off("ur", "jazbah-e"), "\u062C\u0632\u0628\u06C1");
  assert.ok(on("ur", "jazbah-e").endsWith("\u06C1\u0650"));
});

test("P5: Persisch, Bindestrich zwischen zwei Buchstaben ergibt ZWNJ", () => {
  assert.equal(off("fa", "mi-tav\u00E2n"), "\u0645\u06CC\u200C\u062A\u0648\u0627\u0646");
  assert.equal(off("fa", "sakhte-am"), "\u0633\u062E\u062A\u0647\u200C\u0627\u0645");
  assert.equal(off("fa", "zab\u00E2n-h\u00E2ye"), "\u0632\u0628\u0627\u0646\u200C\u0647\u0627\u06CC\u0647");
  assert.equal(on("fa", "mi-tav\u00E2n").includes("\u200C"), true);
});

test("P5: Bindestrich zwischen Ziffern bleibt, ur behaelt den Bindestrich", () => {
  assert.equal(off("fa", "1-2"), "\u06F1-\u06F2");
  assert.ok(off("ur", "mi-tavan").includes("-"));
  assert.ok(!off("ur", "mi-tavan").includes("\u200C"));
});

test("P6: fa und ur, das ganze Wort va ergibt ein einzelnes Waw", () => {
  for (const id of ["fa", "ur"]) {
    assert.equal(off(id, "va"), "\u0648");
    assert.equal(off(id, "Va"), "\u0648");
    assert.equal(off(id, "VA"), "\u0648");
    assert.equal(on(id, "va"), "\u0648");
  }
  assert.equal(off("fa", "ketab va qalam"), "\u06A9\u062A\u0628 \u0648 \u0642\u0644\u0645");
  assert.equal(off("fa", "nava"), "\u0646\u0648\u0647");
  assert.equal(off("ur", "nava"), "\u0646\u0648\u0627");
  assert.equal(off("ps", "va"), "\u0648\u0647");
});
