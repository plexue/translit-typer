"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, EXAMPLES, NOTES } = require(latest("engine"));
const sel = (t) => SCHEMES.sel.convert(t);
const cps = (s) => [...s].map((c) => c.codePointAt(0));

test("Selkupisch: neue Buchstaben (S5, S6, S9, S10)", () => {
  const want = { ng: "\u04c8", "\u00f1": "\u04c8", q: "\u04c4", "\u0259": "\u04d9", "\u00fc": "\u04f1", ue: "\u04f1", "\u00e4": "\u04d3", ae: "\u04d3", "\u00ef": "\u0456", "i:": "\u0456", "o:": "\u04e9", "\u00f6": "\u04e7", oe: "\u04e7" };
  for (const [k, v] of Object.entries(want)) assert.equal(sel(k), v, k);
});

test("Selkupisch: ng ergibt kein U+04A2 mehr (S5)", () => {
  assert.ok(!sel("ng").includes("\u04a2"));
  assert.ok(!Object.values(SCHEMES.sel.map).some((v) => v.includes("\u04a2")));
});

test("Selkupisch: = setzt den kombinierenden Makron U+0304 (S12)", () => {
  const long = [["a", "\u0430"], ["\u00e4", "\u04d3"], ["ae", "\u04d3"], ["e", "\u0435"], ["ye", "\u0435"], ["je", "\u0435"], ["\u0259", "\u04d9"], ["yo", "\u0451"], ["jo", "\u0451"], ["i", "\u0438"], ["\u00ef", "\u0456"], ["i:", "\u0456"], ["o", "\u043e"], ["o:", "\u04e9"], ["\u00f6", "\u04e7"], ["oe", "\u04e7"], ["u", "\u0443"], ["\u00fc", "\u04f1"], ["ue", "\u04f1"], ["y", "\u044b"], ["eh", "\u044d"], ["yu", "\u044e"], ["ju", "\u044e"], ["ya", "\u044f"], ["ja", "\u044f"]];
  for (const [k, base] of long) assert.deepEqual(cps(sel(k + "=")), [...cps(base), 0x304], k + "=");
});

test("Selkupisch: Grossbuchstaben", () => {
  assert.equal(sel("Ng"), "\u04c7");
  assert.equal(sel("Qo"), "\u04c3\u043e");
  assert.equal(sel("O:"), "\u04e8");
  assert.deepEqual(cps(sel("Ae=")), [0x4d2, 0x304]);
});

test("Selkupisch: Folgen von : und = und der Trenner (S9, S10, S12)", () => {
  assert.equal(sel("hi: "), "\u0445\u0456 ");
  assert.equal(sel("dato: dann"), "\u0434\u0430\u0442\u04e9 \u0434\u0430\u043d\u043d");
  assert.equal(sel("i\\:"), "\u0438:");
  assert.equal(sel("o\\:"), "\u043e:");
  assert.equal(sel("a\\=b"), "\u0430=\u0431");
  assert.equal(sel("a=b"), "\u0430\u0304\u0431");
  assert.equal(sel("u\\e"), "\u0443\u0435");
  assert.equal(sel("ue"), "\u04f1");
});

test("Selkupisch: jeder Eintrag der Eingabetabelle ergibt allein getippt sein Zeichen", () => {
  const fails = [];
  for (const [k, v] of Object.entries(SCHEMES.sel.map)) {
    const got = sel(k);
    if (got !== v) fails.push(k + " -> " + got + " statt " + v);
  }
  assert.deepEqual(fails, []);
});

test("Selkupisch: Beispiele ohne Lateinreste, Beispiel 3 mit den neuen Tasten", () => {
  assert.equal(EXAMPLES.sel.length, 3);
  for (const x of EXAMPLES.sel) assert.ok(!/[A-Za-z]/.test(sel(x)), x);
  assert.equal(sel(EXAMPLES.sel[2]), "\u04c8 \u04c8 \u04c4 \u04d9 \u04f1 \u04f1 \u04d3 \u04d3 \u0456 \u0456 \u04e9 \u04e7 \u04e7 \u0430\u0304 \u044f\u0304");
});

test("Selkupisch: Hinweistext vorhanden und kurz", () => {
  assert.equal(typeof NOTES.sel, "string");
  assert.ok(NOTES.sel.length <= 700);
  assert.ok(NOTES.sel.includes("\u04c8"));
});
