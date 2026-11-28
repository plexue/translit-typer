"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, NOTES } = require(latest("engine"));

test("Jeder Hinweis geh\u00F6rt zu einem vorhandenen Schema", () => {
  const unknown = Object.keys(NOTES).filter((id) => !SCHEMES[id]);
  assert.deepEqual(unknown, []);
});

test("Kein Hinweis ist l\u00E4nger als 600 Zeichen (nur Besonderheiten, der Rest steht in der Schema\u00FCbersicht)", () => {
  const long = Object.entries(NOTES).filter(([, t]) => t.length > 600).map(([id, t]) => id + ": " + t.length);
  assert.deepEqual(long, []);
});

test("Arabisch (Buckwalter): Die Vokalzeichen im Hinweis stimmen mit dem Schema \u00FCberein", () => {
  const want = { a: "\u064E", u: "\u064F", i: "\u0650", F: "\u064B", N: "\u064C", K: "\u064D", "~": "\u0651", o: "\u0652" };
  for (const [k, v] of Object.entries(want)) assert.equal(SCHEMES.ar.convert(k), v, k);
  assert.match(NOTES.ar, /a Fatha, u Damma, i Kasra, F N K = Tanwin/);
});
