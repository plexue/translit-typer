"use strict";
const assert = require("assert");
const { leseThema, leseZeichenliste } = require("../tools/urs-lesen.js");
const { erzeugeSchema } = require("../tools/schema-erzeugen.js");

const GK = "- Gro\u00df- und Kleinschreibung: ";
const thema = (zeilen) => leseThema([
  "# Test", "", "## Kopf", "",
  "- Schema-Id: `tst`", "- Bezeichnung: Test", "- Region: Europa", "- Schriftgruppe: Kyrillisch", "- Richtung: links-nach-rechts",
].concat(zeilen, ["", "## Hinweise", "", "- Hinweis", "", "## Beispiele", "", "| Eingabe | Ausgabe | Quelle | Status |", "|---|---|---|---|", "| `a` | \u0430 | q | s |", ""]).join("\n"), "test.md");
const liste = () => leseZeichenliste([
  "## Zeichen", "",
  "| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begr\u00fcndung | Beispiel | Status |",
  "|---|---|---|---|---|---|---|---|---|",
  "| 1 | \u0430 | a | a | `a` | - | x | y | z |", ""].join("\n"), "test-zeichenliste.md");

{
  const t = thema([]);
  assert.strictEqual(t.kopf.grossKleinschreibung, null);
  assert.deepStrictEqual(t.meldungen, []);
  const r = erzeugeSchema(t, liste());
  assert.deepStrictEqual(r.meldungen, []);
  assert.ok(!("noCase" in r.schema));
}
{
  const t = thema([GK + "keine"]);
  assert.strictEqual(t.kopf.grossKleinschreibung, "keine");
  assert.deepStrictEqual(t.meldungen, []);
  const r = erzeugeSchema(t, liste());
  assert.deepStrictEqual(r.meldungen, []);
  assert.strictEqual(r.schema.noCase, true);
  const k = Object.keys(r.schema);
  assert.strictEqual(k.indexOf("noCase"), k.indexOf("bufferUnit") - 1);
}
{
  const t = thema([GK + "alle"]);
  assert.ok(t.meldungen.some((m) => /nicht lesbar/.test(m.text)));
}
{
  const t = thema([GK + "keine", GK + "keine"]);
  assert.ok(t.meldungen.some((m) => /mehrfach/.test(m.text)));
}
console.log("nocase-kopfzeile: OK");
