"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("path");
const { dir } = require("./_helpers");
const { leseThema, leseThemaDatei } = require(path.join(dir, "tools", "urs-lesen.js"));

const thema = (regeln) => leseThema([
  "# Test", "", "## Kopf", "",
  "- Schema-Id: `tst`", "- Bezeichnung: Test", "- Region: Ostasien", "- Schriftgruppe: Alphabet", "- Richtung: links-nach-rechts", "",
  "## Hinweise", "", "- Hinweis.", "",
  "## Regeln", "", ...regeln, "",
  "## Beispiele", "", "| Eingabe | Ausgabe | Quelle | Status |", "|---|---|---|---|", "| `a` | A | q | Annahme |", "",
].join("\n"), "thema.md");

test("Regeln lesen: Parametertabelle (HS-W6, SS-F32)", () => {
  const t = thema(["### Regeltyp 11 (Tonziffer)", "", "Text davor.", "", "| Parameter | Wert | Quelle | Status |", "|---|---|---|---|", "| Zuordnung | `1` A | E3 | Annahme |", "| Doppelton | Ziffer `5` | E8 | Entwurf |"]);
  assert.deepEqual(t.meldungen, []);
  assert.deepEqual(t.regeln[0].parameter.map((p) => [p.name, p.wert, p.quelle, p.status]), [["Zuordnung", "`1` A", "E3", "Annahme"], ["Doppelton", "Ziffer `5`", "E8", "Entwurf"]]);
  assert.ok(t.regeln[0].parameter.every((p) => Number.isInteger(p.zeile)));
});

test("Regeln lesen: ohne Parametertabelle und mit fremder Tabelle bleibt parameter leer", () => {
  const a = thema(["### Regeltyp 11 (Tonziffer)", "", "Ziffer 1 bis 6."]);
  assert.deepEqual(a.meldungen, []);
  assert.deepEqual(a.regeln[0].parameter, []);
  const b = thema(["### Regeltyp 15 (Kontextfunktion)", "", "| Menge | Zeichen |", "|---|---|", "| v | aeiou |"]);
  assert.deepEqual(b.meldungen, []);
  assert.deepEqual(b.regeln[0].parameter, []);
});

test("Regeln lesen: Parameterzeile mit falscher Spaltenzahl wird gemeldet", () => {
  const t = thema(["### Regeltyp 11 (Tonziffer)", "", "| Parameter | Wert | Quelle | Status |", "|---|---|---|---|", "| Zuordnung | `1` A | E3 |"]);
  assert.equal(t.meldungen.length, 1);
  assert.match(t.meldungen[0].text, /Parameterzeile hat 3 statt 4 Spalten/);
  assert.deepEqual(t.regeln[0].parameter, []);
});

test("Regeln lesen: lisu.md hat sechs Parameter im Regeltyp 11", () => {
  const t = leseThemaDatei(path.join(dir, "docs", "urs", "lisu", "lisu.md"));
  const r = t.regeln.find((x) => x.typ === 11);
  assert.equal(r.parameter.length, 6);
  assert.deepEqual(r.parameter.slice(0, 4).map((p) => p.name), ["Zuordnung", "Ausl\u00f6ser", "Doppelton", "Unterdr\u00fcckung"]);
});
