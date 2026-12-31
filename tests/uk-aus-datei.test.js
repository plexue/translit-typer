"use strict";
// Ukrainisch aus der Schemadatei (E87, E88, #653): schemaBereit("uk") laedt die Datei, der Code-Eintrag bleibt Rueckfall. Zeichen als Codepoints.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { dir } = require("./_helpers");
const { SCHEMES, convert, schemaBereit, schemaCacheLeeren } = require(path.join(dir, "engine.js"));

const ukJson = JSON.parse(fs.readFileSync(path.join(dir, "src", "schemes", "uk.json"), "utf8"));
const thaaJson = JSON.parse(fs.readFileSync(path.join(dir, "src", "schemes", "thaa.json"), "utf8"));

test("uk: Ladefehler lehnt ab, der Code-Eintrag bleibt und rechnet weiter, ein zweiter Versuch ist moeglich (E87)", async () => {
  schemaCacheLeeren();
  const codeEintrag = SCHEMES.uk;
  await assert.rejects(schemaBereit("uk", () => Promise.reject(new Error("src/schemes/uk.json: HTTP 404"))), /uk.*HTTP 404/);
  assert.equal(SCHEMES.uk, codeEintrag);
  assert.equal(convert("harnyy", "uk"), "\u0433\u0430\u0440\u043d\u0438\u0439");
  const aufrufe = [];
  await schemaBereit("uk", (url) => { aufrufe.push(url); return Promise.resolve(ukJson); });
  assert.deepEqual(aufrufe, ["src/schemes/uk.json"]);
});

test("uk: schemaBereit laedt die Schemadatei trotz Code-Eintrag, ohne das Manifest zu lesen (E87)", async () => {
  schemaCacheLeeren();
  const aufrufe = [];
  await schemaBereit("uk", (url) => { aufrufe.push(url); return Promise.resolve(ukJson); });
  assert.deepEqual(aufrufe, ["src/schemes/uk.json"]);
  assert.equal(convert("zdorovya", "uk"), "\u0437\u0434\u043e\u0440\u043e\u0432\u2019\u044f");
});

test("uk: armi und lisu bleiben im Code und laden nichts (E87)", async () => {
  schemaCacheLeeren();
  const aufrufe = [];
  const holen = (url) => { aufrufe.push(url); return Promise.reject(new Error(url)); };
  for (const id of ["armi", "lisu"]) await schemaBereit(id, holen);
  assert.deepEqual(aufrufe, []);
});

test("thaa: schemaBereit laedt die Schemadatei, bei einem Ladefehler bleibt der Code-Eintrag (E94)", async () => {
  schemaCacheLeeren();
  const codeEintrag = SCHEMES.thaa;
  await assert.rejects(schemaBereit("thaa", () => Promise.reject(new Error("src/schemes/thaa.json: HTTP 404"))), /thaa.*HTTP 404/);
  assert.equal(SCHEMES.thaa, codeEintrag);
  assert.equal(typeof convert("ba", "thaa"), "string");
  const aufrufe = [];
  await schemaBereit("thaa", (url) => { aufrufe.push(url); return Promise.resolve(thaaJson); });
  assert.deepEqual(aufrufe, ["src/schemes/thaa.json"]);
  assert.notEqual(SCHEMES.thaa, codeEintrag);
  assert.equal(typeof convert("ba", "thaa"), "string");
});
