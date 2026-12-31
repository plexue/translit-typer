"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("path");
const { dir } = require("./_helpers");
const { SCHEMES, convert, ladeSchema, schemaCacheLeeren } = require(path.join(dir, "engine.js"));
const { leseThema, leseZeichenliste } = require(path.join(dir, "tools", "urs-lesen.js"));
const { erzeugeSchema } = require(path.join(dir, "tools", "schema-erzeugen.js"));

const r13 = { marks: { "?": "\u055e", "!": "\u055c", "^": "\u055b" }, vowels: "\u0561\u0565\u0567\u056b\u0578\u0585", script: "Armenian", suppress: "\\" };
const klein = "\u0567\u0585";
const r15 = { sets: {}, table: { "\u00f6": [{ when: [{ wordUpper: true }], output: "\u0537\u0555" }, { when: [{ wordStart: true }], output: klein }, { output: klein, keepCase: true }] } };
const def = (id, aenderung) => Object.assign({
  id, label: id, region: "Kaukasus", scriptGroup: "Georgisch und Armenisch", schemaVersion: 1, bufferUnit: "wort",
  map: { a: "\u0561", k: "\u056f", t: "\u057f" }, ruleType: [13, 15], rules: { "13": r13, "15": r15 }
}, aenderung || {});
const quelle = (dateien) => (url) => {
  const id = url.replace(/^.*\//, "").replace(/\.json$/, "");
  return dateien[id] ? Promise.resolve(dateien[id]) : Promise.reject(new Error(url + ": HTTP 404"));
};
const lade = async (id, aenderung) => { schemaCacheLeeren(); await ladeSchema(id, quelle({ [id]: def(id, aenderung) })); };

test("mehrere Regeltypen: Regeltyp 15 wandelt um, Regeltyp 13 setzt das Zeichen (SS-F49)", async () => {
  await lade("rm1");
  assert.equal(SCHEMES.rm1.type, "regeltyp13");
  assert.equal(convert("kat?", "rm1"), "\u056f\u0561\u055e\u057f");
  assert.equal(convert("kat\\?", "rm1"), "\u056f\u0561\u057f?");
  assert.equal(convert("\u00f6", "rm1"), klein);
  assert.equal(convert("k\u00f6", "rm1"), "\u056f" + klein);
  assert.equal(convert("\u00f6?", "rm1"), klein + "\u055e");
  assert.equal(convert("\u00d6T", "rm1"), "\u0537\u0555\u054f");
});

test("mehrere Regeltypen: falsche Listen und rules werden abgewiesen (SS-F49)", async () => {
  schemaCacheLeeren();
  await assert.rejects(ladeSchema("rm2", quelle({ rm2: def("rm2", { ruleType: [15, 13] }) })), /aufsteigender Reihenfolge/);
  await assert.rejects(ladeSchema("rm3", quelle({ rm3: def("rm3", { ruleType: [13] }) })), /mindestens zwei/);
  await assert.rejects(ladeSchema("rm4", quelle({ rm4: def("rm4", { ruleType: [11, 15], rules: { "11": {}, "15": r15 } }) })), /zusammen/);
  await assert.rejects(ladeSchema("rm5", quelle({ rm5: def("rm5", { rules: { "13": r13 } }) })), /je einen Eintrag/);
  await assert.rejects(ladeSchema("rm6", quelle({ rm6: def("rm6", { variants: [{ key: "x", label: "X", map: {} }] }) })), /Varianten/);
  await assert.rejects(ladeSchema("rm7", quelle({ rm7: def("rm7", { ruleType: [10, 15] }) })), /Regeltypen 10 und 15 zusammen/);
  assert.equal(SCHEMES.rm2, undefined);
});

const r10 = { sets: {}, table: {
  ew: [{ output: "\u0587" }],
  yev: [{ when: [{ wholeWord: true }], output: "\u0587" }, { output: null }],
  ";": [{ when: [{ escaped: true }], output: ";" }, { output: "\u055d" }]
}, capital: { inputs: ["ew", "yev"], title: "\u0535\u057e", upper: "\u0535\u054e" } };

test("mehrere Regeltypen: Regeltyp 10 mit 13 und 15 teilt eine Tabelle, capital setzt die Grossform (SS-F50)", async () => {
  await lade("rm8", { ruleType: [10, 13, 15], rules: { "10": r10, "13": r13, "15": r15 } });
  assert.equal(convert("ew", "rm8"), "\u0587");
  assert.equal(convert("Ew", "rm8"), "\u0535\u057e");
  assert.equal(convert("EW", "rm8"), "\u0535\u054e");
  assert.equal(convert("yev", "rm8"), "\u0587");
  assert.equal(convert("Yev", "rm8"), "\u0535\u057e");
  assert.equal(convert("kat?", "rm8"), "\u056f\u0561\u055e\u057f");
  assert.equal(convert("\u00f6", "rm8"), klein);
  assert.equal(convert("a;t", "rm8"), "\u0561\u055d\u057f");
  assert.equal(convert("a\\;t", "rm8"), "\u0561;\u057f");
  assert.equal(convert("a+;t", "rm8"), "\u0561;\u057f");
});

test("mehrere Regeltypen: Regeltyp 10 und 15 allein oder mit doppelter Eingabe werden abgewiesen (SS-F50)", async () => {
  schemaCacheLeeren();
  await assert.rejects(ladeSchema("rm9", quelle({ rm9: def("rm9", { ruleType: [10, 15], rules: { "10": r10, "15": r15 } }) })), /zusammen/);
  await assert.rejects(ladeSchema("rm10", quelle({ rm10: def("rm10", { ruleType: [10, 13, 15], rules: { "10": { table: r15.table }, "13": r13, "15": r15 } }) })), /Eingabe .* steht in Regeltyp 10 und 15/);
});

test("mehrere Regeltypen: der Generator schreibt ruleType als Liste und rules je Regeltyp (SS-F49)", async () => {
  const thema = ["# Test", "", "## Kopf", "", "- Schema-Id: `tmr`", "- Bezeichnung: Test", "- Region: Kaukasus", "- Schriftgruppe: Georgisch und Armenisch", "- Richtung: links-nach-rechts", "", "## Hinweise", "", "- Test", "", "## Regeln", "", "### Regeltyp 13 (Intonationszeichen)", "", "| Parameter | Wert | Quelle | Status |", "|---|---|---|---|",
    "| Zeichen | `?` ergibt \u055e (U+055E); `!` ergibt \u055c (U+055C); `^` ergibt \u055b (U+055B) | Test | Annahme |",
    "| Zielvokal | letzter Vokal des Wortes aus \u0561 \u0565 \u0567 \u056b \u0578 \u0585; \u0568 ist ausgenommen | Test | Annahme |",
    "| Wort | die Buchstaben der Schrift `Armenian` direkt vor dem Zeichen | Test | Annahme |",
    "| Unterdr\u00fcckung | `\\` direkt vor dem Zeichen | Test | Annahme |", "", "### Regeltyp 15 (Kontextfunktion)", "", "| Eingabe | Nr. | Bedingung (ODER) | Ausgabe |", "|---|---|---|---|",
    "| `\u00f6` | 1 | `wordStart` | " + klein + " |", "| `\u00f6` | 2 | (immer) | " + klein + " |", "", "## Beispiele", "", "| Eingabe | Ausgabe | Quelle | Status |", "|---|---|---|---|", "| `a` | \u0561 | Test | Annahme |", ""].join("\n");
  const liste = ["# Test: Zeichenliste", "", "| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begr\u00fcndung | Beispiel | Status |", "|---|---|---|---|---|---|---|---|---|",
    "| 1 | \u0531 \u0561 | - | a | `a` | - | Test | - | Entwurf |",
    "| 2 | \u0537\u0555 " + klein + " | - | o | - | Regeltyp 15 (Test) | Test | - | Entwurf |",
    "| 3 | \u055e | - | - | - | Regeltyp 13 (Test) | Test | - | Entwurf |", ""].join("\n");
  const t = leseThema(thema, "t.md"), z = leseZeichenliste(liste, "t-zeichenliste.md");
  assert.deepEqual(t.meldungen, []);
  assert.deepEqual(z.meldungen, []);
  const r = erzeugeSchema(t, z);
  assert.deepEqual(r.meldungen, []);
  assert.deepEqual(r.schema.ruleType, [13, 15]);
  assert.deepEqual(Object.keys(r.schema.rules), ["13", "15"]);
  assert.deepEqual(Object.keys(r.schema.rules["15"].table), ["\u00f6"]);
  schemaCacheLeeren();
  await ladeSchema("tmr", quelle({ tmr: r.schema }));
  assert.equal(convert("\u00f6?", "tmr"), klein + "\u055e");
});
