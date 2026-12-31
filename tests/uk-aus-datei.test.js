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
const lisuJson = JSON.parse(fs.readFileSync(path.join(dir, "src", "schemes", "lisu.json"), "utf8"));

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

test("uk: armi bleibt im Code und laedt nichts (E87)", async () => {
  schemaCacheLeeren();
  const aufrufe = [];
  const holen = (url) => { aufrufe.push(url); return Promise.reject(new Error(url)); };
  for (const id of ["armi"]) await schemaBereit(id, holen);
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

test("lisu: schemaBereit laedt die Schemadatei, bei einem Ladefehler bleibt der Code-Eintrag (lisu.md E12)", async () => {
  schemaCacheLeeren();
  const codeEintrag = SCHEMES.lisu;
  await assert.rejects(schemaBereit("lisu", () => Promise.reject(new Error("src/schemes/lisu.json: HTTP 404"))), /lisu.*HTTP 404/);
  assert.equal(SCHEMES.lisu, codeEintrag);
  assert.equal(convert("bi^5", "lisu"), "\ua4d0\ua4f2\ua4fc");
  const aufrufe = [];
  await schemaBereit("lisu", (url) => { aufrufe.push(url); return Promise.resolve(lisuJson); });
  assert.deepEqual(aufrufe, ["src/schemes/lisu.json"]);
  assert.notEqual(SCHEMES.lisu, codeEintrag);
  assert.equal(convert("bi5", "lisu"), "\ua4d0\ua4f2\ua4fd");
});

test("uk: Anfuehrungszeichen aus der Schemadatei, \" ergibt kein Apostroph mehr (E27, AZ12)", async () => {
  schemaCacheLeeren();
  await schemaBereit("uk", () => Promise.resolve(ukJson));
  const auf = "\u00ab\u0433\u043e\u0432\u043e\u0440\u0438\u0442\u0438\u00bb";
  assert.equal(convert("\"hovoryty\"", "uk"), auf);
  assert.equal(convert("<<hovoryty>>", "uk"), auf);
  assert.equal(convert("bur''yan", "uk"), "\u0431\u0443\u0440\u2019\u044f\u043d");
});

test("thaa: Anfuehrungszeichen aus der Schemadatei, Paar \u201d \u201c (DV18, AZ12)", async () => {
  schemaCacheLeeren();
  await schemaBereit("thaa", () => Promise.resolve(thaaJson));
  const auf = "\u201d\u0784\u07a6\u201c";
  assert.equal(convert("\"ba\"", "thaa"), auf);
  assert.equal(convert("<<ba>>", "thaa"), auf);
});

test("lisu: Anfuehrungszeichen aus der Schemadatei, Paar \u300a \u300b (E13, AZ12)", async () => {
  schemaCacheLeeren();
  await schemaBereit("lisu", () => Promise.resolve(lisuJson));
  const auf = "\u300a\ua4d0\ua4f2\u300b";
  assert.equal(convert("\"bi\"", "lisu"), auf);
  assert.equal(convert("<<bi>>", "lisu"), auf);
});
