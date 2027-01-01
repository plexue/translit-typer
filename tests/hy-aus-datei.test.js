"use strict";
// Armenisch aus der Schemadatei (A20, A22, A24; #643, #999): schemaBereit("hy") laedt die Datei, der Code-Eintrag bleibt Rueckfall. Zeichen als Codepoints.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { dir } = require("./_helpers");
const { SCHEMES, convert, schemaBereit, schemaCacheLeeren } = require(path.join(dir, "engine.js"));
const { leseThemaDatei } = require(path.join(dir, "tools", "urs-lesen.js"));

const hyJson = JSON.parse(fs.readFileSync(path.join(dir, "src", "schemes", "hy.json"), "utf8"));
const thema = leseThemaDatei(path.join(dir, "docs", "urs", "armenisch", "armenisch.md"));

test("hy: Ladefehler lehnt ab, der Code-Eintrag bleibt und rechnet weiter, ein zweiter Versuch ist moeglich", async () => {
  schemaCacheLeeren();
  const codeEintrag = SCHEMES.hy;
  await assert.rejects(schemaBereit("hy", () => Promise.reject(new Error("src/schemes/hy.json: HTTP 404"))), /hy.*HTTP 404/);
  assert.equal(SCHEMES.hy, codeEintrag);
  assert.equal(convert("Ew", "hy"), "\u0535\u0552");
  const aufrufe = [];
  await schemaBereit("hy", (url) => { aufrufe.push(url); return Promise.resolve(hyJson); });
  assert.deepEqual(aufrufe, ["src/schemes/hy.json"]);
  assert.notEqual(SCHEMES.hy, codeEintrag);
  assert.equal(convert("Ew", "hy"), "\u0535\u057e");
});

test("hy: Beispiele ergeben ueber hy.json die URS-Ausgabe (HS-W3)", async () => {
  schemaCacheLeeren();
  await schemaBereit("hy", () => Promise.resolve(hyJson));
  const abweichungen = [];
  for (const b of thema.beispiele) {
    const ist = convert(b.eingabe, "hy");
    if (ist !== b.ausgabe) abweichungen.push(b.eingabe + " => " + ist + " (erwartet " + b.ausgabe + ")");
  }
  assert.deepEqual(abweichungen, []);
});

test("hy: Grossform von \u0587, ganzes Wort und Wortende (A13, A22)", async () => {
  schemaCacheLeeren();
  await schemaBereit("hy", () => Promise.resolve(hyJson));
  assert.equal(convert("ew", "hy"), "\u0587");
  assert.equal(convert("Ew", "hy"), "\u0535\u057e");
  assert.equal(convert("EW", "hy"), "\u0535\u054e");
  assert.equal(convert("yev", "hy"), "\u0587");
  assert.equal(convert("YEV", "hy"), "\u0535\u054e");
  assert.equal(convert("mijev", "hy"), "\u0574\u056b\u057b\u0587");
});

test("hy: behauchte Laute, c und c', Rueckfall von ye und vo, eh und oh am Wortanfang (A9, A10, A11, A12)", async () => {
  schemaCacheLeeren();
  await schemaBereit("hy", () => Promise.resolve(hyJson));
  assert.equal(convert("t'a", "hy"), "\u0569\u0561");
  assert.equal(convert("p'a", "hy"), "\u0583\u0561");
  assert.equal(convert("k'a", "hy"), "\u0584\u0561");
  assert.equal(convert("ts'a", "hy"), "\u0581\u0561");
  assert.equal(convert("ch'a", "hy"), "\u0579\u0561");
  assert.equal(convert("ca", "hy"), "\u056e\u0561");
  assert.equal(convert("c'a", "hy"), "\u0581\u0561");
  assert.equal(convert("aye", "hy"), "\u0561\u0575\u0565");
  assert.equal(convert("avo", "hy"), "\u0561\u057e\u0578");
  assert.equal(convert("eh", "hy"), "\u0567");
  assert.equal(convert("oh", "hy"), "\u0585");
});

test("hy: \u00f6 und \u00fc, Punkt und Ziffern (A18, A19, A23)", async () => {
  schemaCacheLeeren();
  await schemaBereit("hy", () => Promise.resolve(hyJson));
  assert.equal(convert("\u00dc", "hy"), "\u0545\u0578\u0582");
  assert.equal(convert("G\u00d6Z", "hy"), "\u0533\u0545\u0548\u0536");
  assert.equal(convert("hima.", "hy"), "\u0570\u056b\u0574\u0561\u0589");
  assert.equal(convert("3.14", "hy"), "3.14");
});

test("hy: Semikolon, Backslash davor ergibt ein ASCII-; (A7, A16, A24)", async () => {
  schemaCacheLeeren();
  await schemaBereit("hy", () => Promise.resolve(hyJson));
  assert.equal(convert("a;b", "hy"), "\u0561\u055d\u0562");
  assert.equal(convert("a\\;b", "hy"), "\u0561;\u0562");
  assert.equal(convert("a+;b", "hy"), "\u0561;\u0562");
});

test("hy: Anfuehrungszeichen aus der Schemadatei, Paar \u00ab \u00bb (AZ12)", async () => {
  schemaCacheLeeren();
  await schemaBereit("hy", () => Promise.resolve(hyJson));
  const auf = "\u00ab\u0570\u0561\u0575\u0561\u057d\u0564\u0561\u0576\u00bb";
  assert.equal(convert("\"hayasdan\"", "hy"), auf);
  assert.equal(convert("<<hayasdan>>", "hy"), auf);
});
