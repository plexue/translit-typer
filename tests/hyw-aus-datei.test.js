"use strict";
// Westarmenisch aus der Schemadatei (W16, #641): schemaBereit("hyw") laedt die Datei, der Code-Eintrag bleibt Rueckfall. Zeichen als Codepoints.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { dir } = require("./_helpers");
const { SCHEMES, convert, schemaBereit, schemaCacheLeeren } = require(path.join(dir, "engine.js"));
const { leseThemaDatei } = require(path.join(dir, "tools", "urs-lesen.js"));

const hywJson = JSON.parse(fs.readFileSync(path.join(dir, "src", "schemes", "hyw.json"), "utf8"));
const thema = leseThemaDatei(path.join(dir, "docs", "urs", "westarmenisch", "westarmenisch.md"));

test("hyw: Ladefehler lehnt ab, der Code-Eintrag bleibt und rechnet weiter, ein zweiter Versuch ist moeglich (W16)", async () => {
  schemaCacheLeeren();
  const codeEintrag = SCHEMES.hyw;
  await assert.rejects(schemaBereit("hyw", () => Promise.reject(new Error("src/schemes/hyw.json: HTTP 404"))), /hyw.*HTTP 404/);
  assert.equal(SCHEMES.hyw, codeEintrag);
  assert.equal(convert("c", "hyw"), "\u0581");
  const aufrufe = [];
  await schemaBereit("hyw", (url) => { aufrufe.push(url); return Promise.resolve(hywJson); });
  assert.deepEqual(aufrufe, ["src/schemes/hyw.json"]);
  assert.notEqual(SCHEMES.hyw, codeEintrag);
  assert.equal(convert("c", "hyw"), "\u0571");
  assert.equal(convert("c'", "hyw"), "\u0581");
});

test("hyw: Beispiele ergeben ueber hyw.json die URS-Ausgabe (HS-W3)", async () => {
  schemaCacheLeeren();
  await schemaBereit("hyw", () => Promise.resolve(hywJson));
  const abweichungen = [];
  for (const b of thema.beispiele) {
    const ist = convert(b.eingabe, "hyw");
    if (ist !== b.ausgabe) abweichungen.push(b.eingabe + " => " + ist + " (erwartet " + b.ausgabe + ")");
  }
  assert.deepEqual(abweichungen, []);
});

test("hyw: Anfuehrungszeichen aus der Schemadatei, Paar \u00ab \u00bb (W15, AZ12)", async () => {
  schemaCacheLeeren();
  await schemaBereit("hyw", () => Promise.resolve(hywJson));
  const auf = "\u00ab\u0570\u0561\u0575\u0561\u057d\u057f\u0561\u0576\u00bb";
  assert.equal(convert("\"hayasdan\"", "hyw"), auf);
  assert.equal(convert("<<hayasdan>>", "hyw"), auf);
});
