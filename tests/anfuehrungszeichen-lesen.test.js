"use strict";
const assert = require("assert");
const { leseThema, leseZeichenliste } = require("../tools/urs-lesen.js");
const { erzeugeSchema } = require("../tools/schema-erzeugen.js");

const AZ = "- Anf\u00fchrungszeichen: ";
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
  assert.strictEqual(t.kopf.anfuehrungszeichen, null);
  assert.deepStrictEqual(t.meldungen, []);
  const r = erzeugeSchema(t, liste());
  assert.deepStrictEqual(r.meldungen, []);
  assert.ok(!("quotes" in r.schema));
}
{
  const t = thema([AZ + "`\u00ab` `\u00bb`"]);
  assert.deepStrictEqual(t.kopf.anfuehrungszeichen, { open: "\u00ab", close: "\u00bb" });
  assert.deepStrictEqual(t.meldungen, []);
  const r = erzeugeSchema(t, liste());
  assert.deepStrictEqual(r.meldungen, []);
  assert.deepStrictEqual(r.schema.quotes, { open: "\u00ab", close: "\u00bb" });
  const k = Object.keys(r.schema);
  assert.strictEqual(k.indexOf("quotes"), k.indexOf("bufferUnit") + 1);
  assert.strictEqual(k.indexOf("map"), k.indexOf("quotes") + 1);
}
{
  const t = thema([AZ + "`\u00ab`"]);
  assert.strictEqual(t.kopf.anfuehrungszeichen, null);
  assert.ok(t.meldungen.some((m) => /nicht lesbar/.test(m.text)));
}
{
  const t = thema([AZ + "`\u00ab` `\u00bb`", AZ + "`\u201e` `\u201c`"]);
  assert.ok(t.meldungen.some((m) => /mehrfach/.test(m.text)));
}
console.log("anfuehrungszeichen-lesen: OK");
