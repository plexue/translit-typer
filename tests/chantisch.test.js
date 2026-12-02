"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, EXAMPLES, NOTES } = require(latest("engine"));
const kca = (t) => SCHEMES.kca.convert(t);

test("Chantisch: Alphabet der Regeln von 2023 (K3 bis K8, K11)", () => {
  const want = { "ng": "\u04c8", "\u00f1": "\u04c8", "\u00f6": "\u04e9", "oe": "\u04e9", "\u00fc": "\u045e", "ue": "\u045e", "\u00ea": "\u0454", "tj": "\u1c8a", "\u0103": "\u04d1", "\u0259": "\u04d9", "lj": "\u0459", "nj": "\u045a", "lh": "\u0513", "v": "\u0432", "w": "\u0432" };
  for (const [k, v] of Object.entries(want)) assert.equal(kca(k), v, k);
});

test("Chantisch: kein \u04e7 mehr (K3)", () => {
  assert.ok(!Object.values(SCHEMES.kca.map).some((v) => v.includes("\u04e7")));
});

test("Chantisch: Grossbuchstaben (Tje ab Unicode 16)", () => {
  const want = { Tj: "\u1c89", W: "\u0412", Ng: "\u04c7", Oe: "\u04e8", Ue: "\u040e", Lj: "\u0409", Nj: "\u040a", Lh: "\u0512" };
  for (const [k, v] of Object.entries(want)) assert.equal(kca(k), v, k);
});

test("Chantisch: jotierte Eingaben und Trenner (K10, K4, K6, K7)", () => {
  assert.equal(kca("ja"), "\u044f");
  assert.equal(kca("ye"), "\u0435");
  assert.equal(kca("j\\a"), "\u0439\u0430");
  assert.equal(kca("t\\j"), "\u0442\u0439");
  assert.equal(kca("l\\j"), "\u043b\u0439");
  assert.equal(kca("n\\j"), "\u043d\u0439");
  assert.equal(kca("u\\e"), "\u0443\u0435");
});

test("Chantisch: jeder Eintrag der Eingabetabelle ergibt allein getippt sein Zeichen", () => {
  const fails = [];
  for (const [k, v] of Object.entries(SCHEMES.kca.map)) {
    const got = kca(k);
    if (got !== v) fails.push(k + " -> " + got + " statt " + v);
  }
  assert.deepEqual(fails, []);
});

test("Chantisch: Beispiele ohne Lateinreste, Beispiel 3 mit den neuen Tasten", () => {
  assert.equal(EXAMPLES.kca.length, 3);
  for (const x of EXAMPLES.kca) assert.ok(!/[A-Za-z]/.test(kca(x)), x);
  assert.equal(kca(EXAMPLES.kca[2]), "\u0432 \u04c8 \u04c8 \u04e9 \u04e9 \u045e \u045e \u0454 \u1c8a \u04d1 \u04d9 \u0459 \u045a \u0513");
});

test("Chantisch: Hinweistext vorhanden und kurz", () => {
  assert.equal(typeof NOTES.kca, "string");
  assert.ok(NOTES.kca.length <= 700);
  assert.ok(NOTES.kca.includes("\u1c8a"));
});
