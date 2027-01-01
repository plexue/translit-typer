"use strict";
// Mingrelisch aus der Schemadatei (M7; #96): schemaBereit("xmf") laedt die Datei, der Code-Eintrag bleibt Rueckfall. Zeichen als Codepoints.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { dir } = require("./_helpers");
const { SCHEMES, convert, schemaBereit, schemaCacheLeeren } = require(path.join(dir, "engine.js"));
const { leseThemaDatei } = require(path.join(dir, "tools", "urs-lesen.js"));

const xmfJson = JSON.parse(fs.readFileSync(path.join(dir, "src", "schemes", "xmf.json"), "utf8"));
const thema = leseThemaDatei(path.join(dir, "docs", "urs", "mingrelisch", "mingrelisch.md"));

test("xmf: Ladefehler lehnt ab, der Code-Eintrag bleibt und rechnet weiter, ein zweiter Versuch ist moeglich (M7)", async () => {
  schemaCacheLeeren();
  const codeEintrag = SCHEMES.xmf;
  await assert.rejects(schemaBereit("xmf", () => Promise.reject(new Error("src/schemes/xmf.json: HTTP 404"))), /xmf.*HTTP 404/);
  assert.equal(SCHEMES.xmf, codeEintrag);
  assert.equal(typeof convert("kali", "xmf"), "string");
  const aufrufe = [];
  await schemaBereit("xmf", (url) => { aufrufe.push(url); return Promise.resolve(xmfJson); });
  assert.deepEqual(aufrufe, ["src/schemes/xmf.json"]);
  assert.notEqual(SCHEMES.xmf, codeEintrag);
});

test("xmf: Beispiele ergeben ueber xmf.json die URS-Ausgabe (HS-W3)", async () => {
  schemaCacheLeeren();
  await schemaBereit("xmf", () => Promise.resolve(xmfJson));
  const abweichungen = [];
  for (const b of thema.beispiele) {
    const ist = convert(b.eingabe, "xmf");
    if (ist !== b.ausgabe) abweichungen.push(b.eingabe + " => " + ist + " (erwartet " + b.ausgabe + ")");
  }
  assert.deepEqual(abweichungen, []);
  assert.equal(thema.beispiele.length, 9);
});

test("xmf: Grossbuchstaben ergeben dieselben Zeichen wie Kleinbuchstaben (G3)", async () => {
  schemaCacheLeeren();
  await schemaBereit("xmf", () => Promise.resolve(xmfJson));
  assert.equal(convert("T", "xmf"), "\u10d7");
  assert.equal(convert("K", "xmf"), "\u10e5");
  assert.equal(convert("TS", "xmf"), "\u10ea");
  assert.equal(convert("CH", "xmf"), "\u10e9");
});

test("xmf: c', q' und c allein (M3, G4, G5, G8)", async () => {
  schemaCacheLeeren();
  await schemaBereit("xmf", () => Promise.resolve(xmfJson));
  assert.equal(convert("c'", "xmf"), "\u10ec");
  assert.equal(convert("q'", "xmf"), "\u10e7");
  assert.equal(convert("c", "xmf"), "\u10ea");
});

test("xmf: ' ergibt \u10f8, nach Ejektiv-Buchstaben mit Trenner (M5)", async () => {
  schemaCacheLeeren();
  await schemaBereit("xmf", () => Promise.resolve(xmfJson));
  assert.equal(convert("'", "xmf"), "\u10f8");
  assert.equal(convert("\u0294", "xmf"), "\u10f8");
  assert.equal(convert("t+'", "xmf"), "\u10d7\u10f8");
});

test("xmf: typografischer Apostroph wie ' (M3, G6)", async () => {
  schemaCacheLeeren();
  await schemaBereit("xmf", () => Promise.resolve(xmfJson));
  assert.equal(convert("k\u2019ochi", "xmf"), "\u10d9\u10dd\u10e9\u10d8");
});

test("xmf: Anfuehrungszeichen aus der Schemadatei, Paar \u201e \u201c (M6, AZ12)", async () => {
  schemaCacheLeeren();
  await schemaBereit("xmf", () => Promise.resolve(xmfJson));
  const auf = "\u201e\u10e5\u10d0\u10da\u10d8\u201c";
  assert.equal(convert("\"kali\"", "xmf"), auf);
  assert.equal(convert("<<kali>>", "xmf"), auf);
});
