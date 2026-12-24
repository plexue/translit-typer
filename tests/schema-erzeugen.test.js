"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { dir } = require("./_helpers");
const { leseThema, leseZeichenliste, leseDatei } = require(path.join(dir, "tools", "urs-lesen.js"));
const { erzeugeSchema, erzeugeDatei, serialisiere } = require(path.join(dir, "tools", "schema-erzeugen.js"));

const KOPF = "| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begr\u00fcndung | Beispiel | Status |\n|---|---|---|---|---|---|---|---|---|\n";
const zeile = (nr, zeichen, eingabe, regel) => "| " + nr + " | " + zeichen + " | - | - | " + eingabe + " | " + regel + " | - | - | Entwurf |";
const liste = (...zeilen) => leseZeichenliste("# T\n\n## Standard\n\n" + KOPF + zeilen.join("\n") + "\n", "liste.md");
const thema = (o = {}) => leseThema([
  "# Test", "", "## Kopf", "",
  "- Schema-Id: `tst`", "- Bezeichnung: Test (Schrift)", "- Region: Ostasien", "- Schriftgruppe: Alphabet",
  "- Richtung: " + (o.richtung || "links-nach-rechts"), ...(o.kopf || []), "",
  "## Hinweise", "", ...(o.hinweise || ["- Erster Hinweis.", "- Zweiter Hinweis."]), "",
  "## Beispiele", "", "| Eingabe | Ausgabe | Quelle | Status |", "|---|---|---|---|",
  ...(o.beispiele || ["| `ab` | AB | q | Annahme |"]), "",
].join("\n"), "thema.md");
const einfach = () => liste(zeile(1, "X", "`x`", "-"));

test("Schema erzeugen: Kopffelder, Standardwerte und Reihenfolge (SS-F26, SS-F3)", () => {
  const r = erzeugeSchema(thema(), einfach());
  assert.deepEqual(r.meldungen, []);
  assert.deepEqual(Object.keys(r.schema), ["id", "label", "region", "scriptGroup", "schemaVersion", "bufferUnit", "map", "examples", "notes"]);
  assert.equal(r.schema.id, "tst");
  assert.equal(r.schema.label, "Test (Schrift)");
  assert.equal(r.schema.region, "Ostasien");
  assert.equal(r.schema.scriptGroup, "Alphabet");
  assert.equal(r.schema.schemaVersion, 1);
  assert.equal(r.schema.bufferUnit, "wort");
});

test("Schema erzeugen: Richtung ergibt rtl und vertical nur bei wahr (SS-F3, SS-F7)", () => {
  const a = erzeugeSchema(thema({ richtung: "rechts-nach-links" }), einfach()).schema;
  assert.equal(a.rtl, true);
  assert.ok(!("vertical" in a));
  const b = erzeugeSchema(thema({ richtung: "vertikal" }), einfach()).schema;
  assert.equal(b.vertical, true);
  assert.ok(!("rtl" in b));
  const c = erzeugeSchema(thema(), einfach()).schema;
  assert.ok(!("rtl" in c) && !("vertical" in c));
});

test("Schema erzeugen: Puffereinheit aus dem Kopf (SS-F3)", () => {
  assert.equal(erzeugeSchema(thema({ kopf: ["- Puffereinheit: silbe"] }), einfach()).schema.bufferUnit, "silbe");
});

test("Schema erzeugen: map nur aus direkten Zeilen, Schl\u00fcssel in Kleinschreibung (HS-W5)", () => {
  const l = liste(zeile(1, "X", "`x`", "-"), zeile(2, "Y", "`Y`, `yy`", "-"), zeile(3, "T", "-", "Regeltyp 11 (Ton, Ziffer 1)"), zeile(4, "Q", "-", "-"));
  const r = erzeugeSchema(thema(), l);
  assert.deepEqual(r.meldungen, []);
  assert.deepEqual(r.schema.map, { x: "X", y: "Y", yy: "Y" });
  assert.deepEqual(Object.keys(r.schema.map), ["x", "y", "yy"]);
  assert.deepEqual(r.ausgelassen, [11]);
});

test("Schema erzeugen: nicht unterst\u00fctzte F\u00e4lle werden gemeldet, kein Schema (SS-F29)", () => {
  const treffer = (r, muster) => r.schema === null && r.meldungen.some((m) => muster.test(m.text));
  assert.ok(treffer(erzeugeSchema(thema({ kopf: ["- Variante: `a` (A)"] }), einfach()), /Variante/));
  assert.ok(treffer(erzeugeSchema(thema({ kopf: ["- Schema-Id: `tsk` (Zweite)"] }), einfach()), /genau eine Schema-Id/));
  assert.ok(treffer(erzeugeSchema(thema(), liste(zeile(1, "X", "`x`", "-"), zeile(2, "Y", "`x`", "-"))), /mehrfach/));
  assert.ok(treffer(erzeugeSchema(thema(), liste(zeile(1, "\u0428", "`Sh`", "-"), zeile(2, "\u0448", "`sh`", "-"))), /exakte Eingabe/));
  assert.ok(treffer(erzeugeSchema(thema(), liste(zeile(1, "Anfang: a; Mitte: b", "`x`", "-"))), /Positionsformen/));
});

test("Schema erzeugen: examples sind die Eingaben, notes die Hinweise mit Mittelpunkt (SS-F25, SS-F30)", () => {
  const t = thema({ beispiele: ["| `ab` | AB | q | Annahme |", "| `c d` | CD | q | Annahme |"] });
  const r = erzeugeSchema(t, einfach());
  assert.deepEqual(r.schema.examples, ["ab", "c d"]);
  assert.equal(r.schema.notes, "Erster Hinweis. \u00b7 Zweiter Hinweis.");
});

test("Schema erzeugen: JSON mit Zeichen direkt, zwei Leerzeichen, Zeilenende (E12)", () => {
  assert.equal(serialisiere({ a: "\u00e4" }), "{\n  \"a\": \"\u00e4\"\n}\n");
});

const lisuThema = path.join(dir, "docs", "urs", "lisu", "lisu.md");
const lisuJson = path.join(dir, "src", "schemes", "lisu.json");

function umschreiben(map, text) {
  const keys = Object.keys(map).sort((a, b) => b.length - a.length);
  const klein = text.toLowerCase();
  let out = "", i = 0;
  while (i < text.length) {
    const k = keys.find((x) => klein.startsWith(x, i));
    if (k) { out += map[k]; i += k.length; } else { out += text[i]; i++; }
  }
  return out;
}

test("lisu: Schemadatei entspricht der URS (HS-W3, SS-F29)", () => {
  assert.ok(fs.existsSync(lisuJson), "Datei fehlt: " + lisuJson);
  const r = erzeugeDatei(lisuThema);
  assert.deepEqual(r.meldungen, []);
  assert.deepEqual(r.ausgelassen, [11]);
  assert.equal(fs.readFileSync(lisuJson, "utf8"), serialisiere(r.schema));
  assert.equal(Object.keys(r.schema.map).length, 45);
  assert.equal(r.schema.examples.length, 17);
  assert.equal(r.thema.hinweise.length, 13);
  assert.equal(r.schema.notes.split(" \u00b7 ").length, 13);
});

test("lisu: Beispiele ohne Tonziffer ergeben die URS-Ausgabe (SS-F31)", () => {
  const r = erzeugeDatei(lisuThema);
  const schema = JSON.parse(fs.readFileSync(lisuJson, "utf8"));
  const liste = leseDatei(path.join(dir, "docs", "urs", "lisu", "lisu-zeichenliste.md"));
  const nurRegel = new Set(liste.varianten[0].zeilen.filter((z) => z.regel.art === "regeltyp").map((z) => z.zeichen));
  let geprueft = 0, uebersprungen = 0;
  for (const b of r.thema.beispiele) {
    if ([...b.ausgabe].some((c) => nurRegel.has(c))) { uebersprungen++; continue; }
    assert.equal(umschreiben(schema.map, b.eingabe), b.ausgabe, b.eingabe);
    geprueft++;
  }
  assert.equal(geprueft, 10);
  assert.equal(uebersprungen, 7);
});
