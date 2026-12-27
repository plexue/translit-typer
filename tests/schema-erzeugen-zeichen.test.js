"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("path");
const { dir } = require("./_helpers");
const { leseThema, leseZeichenliste } = require(path.join(dir, "tools", "urs-lesen.js"));
const { erzeugeSchema } = require(path.join(dir, "tools", "schema-erzeugen.js"));

const KOPF = "| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begr\u00fcndung | Beispiel | Status |\n|---|---|---|---|---|---|---|---|---|\n";
const zeile = (nr, zeichen, eingabe, regel) => "| " + nr + " | " + zeichen + " | - | - | " + eingabe + " | " + regel + " | - | - | Entwurf |";
const liste = (...zeilen) => leseZeichenliste("# T\n\n## Standard\n\n" + KOPF + zeilen.join("\n") + "\n", "liste.md");
const thema = () => leseThema([
  "# Test", "", "## Kopf", "",
  "- Schema-Id: `tst`", "- Bezeichnung: Test (Schrift)", "- Region: Ostasien", "- Schriftgruppe: Alphabet",
  "- Richtung: links-nach-rechts", "",
  "## Hinweise", "", "- Erster Hinweis.", "",
  "## Beispiele", "", "| Eingabe | Ausgabe | Quelle | Status |", "|---|---|---|---|", "| `ab` | AB | q | Annahme |", "",
].join("\n"), "thema.md");

test("Schema erzeugen: Zeichen mit Gross- und Kleinform ergibt die Kleinform (ZL-Z13)", () => {
  const l = liste(
    zeile(1, "\u0410 \u0430", "`a`", "-"),
    zeile(2, "\u2019", "`'`", "-"),
    zeile(3, "\u0429 \u0449", "`shch`", "-"),
    zeile(4, "\u0434\u0436", "`dzh`", "-")
  );
  const r = erzeugeSchema(thema(), l);
  assert.deepEqual(r.meldungen, []);
  assert.deepEqual(r.schema.map, { a: "\u0430", "'": "\u2019", shch: "\u0449", dzh: "\u0434\u0436" });
});
