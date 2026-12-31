"use strict";
// Pflicht der Kopfzeile Anfuehrungszeichen im Generator (AZ12): Ausnahmen xs und armi. Zeichen als Codepoints.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { dir } = require("./_helpers");
const { erzeugeDatei } = require(path.join(dir, "tools", "schema-erzeugen.js"));

const themaText = (id) => [
  "# Test", "", "## Kopf", "",
  "- Schema-Id: `" + id + "`", "- Bezeichnung: Test", "- Region: Europa", "- Schriftgruppe: Kyrillisch", "- Richtung: links-nach-rechts",
  "", "## Hinweise", "", "- Hinweis", "", "## Beispiele", "", "| Eingabe | Ausgabe | Quelle | Status |", "|---|---|---|---|", "| `a` | \u0430 | q | s |", "",
].join("\n");
const listeText = [
  "## Zeichen", "",
  "| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begr\u00fcndung | Beispiel | Status |",
  "|---|---|---|---|---|---|---|---|---|",
  "| 1 | \u0430 | a | a | `a` | - | x | y | z |", "",
].join("\n");
const FEHLT = /Anf.hrungszeichen fehlt \(AZ12\)/;

function meldungenFuer(id) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), "azp-"));
  try {
    const p = path.join(d, id + ".md");
    fs.writeFileSync(p, themaText(id));
    fs.writeFileSync(path.join(d, id + "-zeichenliste.md"), listeText);
    return erzeugeDatei(p).meldungen;
  } finally {
    fs.rmSync(d, { recursive: true, force: true });
  }
}

test("Pflicht: Themendatei ohne Kopfzeile Anfuehrungszeichen wird gemeldet (AZ12)", () => {
  assert.ok(meldungenFuer("tst").some((m) => FEHLT.test(m.text)));
});

test("Pflicht: armi ist Ausnahme und wird nicht gemeldet (AZ10, AZ12)", () => {
  assert.ok(!meldungenFuer("armi").some((m) => FEHLT.test(m.text)));
});

test("Pflicht: jede Schemadatei ausser armi hat quotes (AZ12)", () => {
  const ordner = path.join(dir, "src", "schemes");
  const dateien = fs.readdirSync(ordner).filter((f) => f.endsWith(".json") && f !== "manifest.json" && f !== "armi.json");
  assert.ok(dateien.length >= 3);
  for (const f of dateien) {
    const s = JSON.parse(fs.readFileSync(path.join(ordner, f), "utf8"));
    assert.ok(s.quotes && s.quotes.open && s.quotes.close, f + ": quotes fehlt");
  }
});
