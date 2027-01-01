"use strict";
// Swanisch aus der Schemadatei (S16; #198): schemaBereit("sva") laedt die Datei, der Code-Eintrag bleibt Rueckfall. Zeichen als Codepoints.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { dir } = require("./_helpers");
const { SCHEMES, convert, schemaBereit, schemaCacheLeeren } = require(path.join(dir, "engine.js"));
const { leseThemaDatei } = require(path.join(dir, "tools", "urs-lesen.js"));

const svaJson = JSON.parse(fs.readFileSync(path.join(dir, "src", "schemes", "sva.json"), "utf8"));
const thema = leseThemaDatei(path.join(dir, "docs", "urs", "swanisch", "swanisch.md"));

test("sva: Ladefehler lehnt ab, der Code-Eintrag bleibt und rechnet weiter, ein zweiter Versuch ist moeglich (S16)", async () => {
  schemaCacheLeeren();
  const codeEintrag = SCHEMES.sva;
  await assert.rejects(schemaBereit("sva", () => Promise.reject(new Error("src/schemes/sva.json: HTTP 404"))), /sva.*HTTP 404/);
  assert.equal(SCHEMES.sva, codeEintrag);
  assert.equal(typeof convert("lali", "sva"), "string");
  const aufrufe = [];
  await schemaBereit("sva", (url) => { aufrufe.push(url); return Promise.resolve(svaJson); });
  assert.deepEqual(aufrufe, ["src/schemes/sva.json"]);
  assert.notEqual(SCHEMES.sva, codeEintrag);
});

test("sva: Beispiele ergeben ueber sva.json die URS-Ausgabe (HS-W3)", async () => {
  schemaCacheLeeren();
  await schemaBereit("sva", () => Promise.resolve(svaJson));
  const abweichungen = [];
  for (const b of thema.beispiele) {
    const ist = convert(b.eingabe, "sva");
    if (ist !== b.ausgabe) abweichungen.push(b.eingabe + " => " + ist + " (erwartet " + b.ausgabe + ")");
  }
  assert.deepEqual(abweichungen, []);
  assert.equal(thema.beispiele.length, 10);
});

test("sva: Grossbuchstaben ergeben dieselben Zeichen wie Kleinbuchstaben (G3)", async () => {
  schemaCacheLeeren();
  await schemaBereit("sva", () => Promise.resolve(svaJson));
  assert.equal(convert("T", "sva"), "\u10d7");
  assert.equal(convert("TS", "sva"), "\u10ea");
  assert.equal(convert("CH", "sva"), "\u10e9");
  assert.equal(convert("Q", "sva"), "\u10f4");
});

test("sva: c', q, q' und c allein (S3, S4, S6)", async () => {
  schemaCacheLeeren();
  await schemaBereit("sva", () => Promise.resolve(svaJson));
  assert.equal(convert("c'", "sva"), "\u10ec");
  assert.equal(convert("q'", "sva"), "\u10e7");
  assert.equal(convert("q", "sva"), "\u10f4");
  assert.equal(convert("c", "sva"), "\u10ea");
});

test("sva: Umlaut, Laenge und eh (S9, S10, S12, S13)", async () => {
  schemaCacheLeeren();
  await schemaBereit("sva", () => Promise.resolve(svaJson));
  assert.equal(convert("ae", "sva"), "\u10d0\u0308");
  assert.equal(convert("\u00e4", "sva"), "\u10d0\u0308");
  assert.equal(convert("aa", "sva"), "\u10d0\u0304");
  assert.equal(convert("ee", "sva"), "\u10d4\u0304");
  assert.equal(convert("\u0113", "sva"), "\u10d4\u0304");
  assert.equal(convert("eh", "sva"), "\u10f1");
  assert.equal(convert("\u0259\u0259", "sva"), "\u10f7\u0304");
});

test("sva: wi, we, w und ' (S6, S8)", async () => {
  schemaCacheLeeren();
  await schemaBereit("sva", () => Promise.resolve(svaJson));
  assert.equal(convert("wi", "sva"), "\u10f3\u10d8");
  assert.equal(convert("we", "sva"), "\u10f3\u10d4");
  assert.equal(convert("w", "sva"), "\u10e3\u0302");
  assert.equal(convert("'", "sva"), "\u10f8");
});

test("sva: Anfuehrungszeichen aus der Schemadatei, Paar \u201e \u201c (S15, AZ12)", async () => {
  schemaCacheLeeren();
  await schemaBereit("sva", () => Promise.resolve(svaJson));
  const auf = "\u201e\u10da\u10d8\u10ea\u201c";
  assert.equal(convert("\"lic\"", "sva"), auf);
  assert.equal(convert("<<lic>>", "sva"), auf);
});
