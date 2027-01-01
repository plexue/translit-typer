"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, NOTES } = require(latest("engine"));

test("Jeder Hinweis geh\u00F6rt zu einem vorhandenen Schema", () => {
  const unknown = Object.keys(NOTES).filter((id) => !SCHEMES[id]);
  assert.deepEqual(unknown, []);
});

test("Kein Hinweis ist l\u00E4nger als 700 Zeichen (nur Besonderheiten, der Rest steht in der Schema\u00FCbersicht)", () => {
  const long = Object.entries(NOTES).filter(([, t]) => t.length > 700).map(([id, t]) => id + ": " + t.length);
  assert.deepEqual(long, []);
});
