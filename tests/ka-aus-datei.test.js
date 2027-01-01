"use strict";
// Georgisch aus der Schemadatei (G11; #636): schemaBereit("ka") laedt die Datei, der Code-Eintrag bleibt Rueckfall. Zeichen als Codepoints.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { dir } = require("./_helpers");
const { SCHEMES, convert, schemaBereit, schemaCacheLeeren } = require(path.join(dir, "engine.js"));
const { leseThemaDatei } = require(path.join(dir, "tools", "urs-lesen.js"));

const kaJson = JSON.parse(fs.readFileSync(path.join(dir, "src", "schemes", "ka.json"), "utf8"));
const thema = leseThemaDatei(path.join(dir, "docs", "urs", "georgisch", "georgisch.md"));

test("ka: Ladefehler lehnt ab, der Code-Eintrag bleibt und rechnet weiter, ein zweiter Versuch ist moeglich (G11)", async () => {
  schemaCacheLeeren();
  const codeEintrag = SCHEMES.ka;
  await assert.rejects(schemaBereit("ka", () => Promise.reject(new Error("src/schemes/ka.json: HTTP 404"))), /ka.*HTTP 404/);
  assert.equal(SCHEMES.ka, codeEintrag);
  assert.equal(typeof convert("kali", "ka"), "string");
  const aufrufe = [];
  await schemaBereit("ka", (url) => { aufrufe.push(url); return Promise.resolve(kaJson); });
  assert.deepEqual(aufrufe, ["src/schemes/ka.json"]);
  assert.notEqual(SCHEMES.ka, codeEintrag);
});

test("ka: Beispiele ergeben ueber ka.json die URS-Ausgabe (HS-W3)", async () => {
  schemaCacheLeeren();
  await schemaBereit("ka", () => Promise.resolve(kaJson));
  const abweichungen = [];
  for (const b of thema.beispiele) {
    const ist = convert(b.eingabe, "ka");
    if (ist !== b.ausgabe) abweichungen.push(b.eingabe + " => " + ist + " (erwartet " + b.ausgabe + ")");
  }
  assert.deepEqual(abweichungen, []);
  assert.equal(thema.beispiele.length, 9);
});

test("ka: Grossbuchstaben ergeben dieselben Zeichen wie Kleinbuchstaben (G3)", async () => {
  schemaCacheLeeren();
  await schemaBereit("ka", () => Promise.resolve(kaJson));
  assert.equal(convert("T", "ka"), "\u10d7");
  assert.equal(convert("K", "ka"), "\u10e5");
  assert.equal(convert("P", "ka"), "\u10e4");
  assert.equal(convert("TS", "ka"), "\u10ea");
  assert.equal(convert("CH", "ka"), "\u10e9");
});

test("ka: c', q' und c allein (G4, G5, G8)", async () => {
  schemaCacheLeeren();
  await schemaBereit("ka", () => Promise.resolve(kaJson));
  assert.equal(convert("c'", "ka"), "\u10ec");
  assert.equal(convert("q'", "ka"), "\u10e7");
  assert.equal(convert("c", "ka"), "\u10ea");
});

test("ka: typografischer Apostroph wie ' (G6)", async () => {
  schemaCacheLeeren();
  await schemaBereit("ka", () => Promise.resolve(kaJson));
  assert.equal(convert("nik\u2019a", "ka"), "\u10dc\u10d8\u10d9\u10d0");
});

test("ka: Anfuehrungszeichen aus der Schemadatei, Paar \u201e \u201c (G9, AZ12)", async () => {
  schemaCacheLeeren();
  await schemaBereit("ka", () => Promise.resolve(kaJson));
  const auf = "\u201e\u10e5\u10d0\u10da\u10d8\u201c";
  assert.equal(convert("\"kali\"", "ka"), auf);
  assert.equal(convert("<<kali>>", "ka"), auf);
});
