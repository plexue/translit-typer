"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { dir } = require("./_helpers");
const { leseThema, leseZeichenliste } = require(path.join(dir, "tools", "urs-lesen.js"));
const { erzeugeSchema, erzeugeDatei, serialisiere, markdownReserviert } = require(path.join(dir, "tools", "schema-erzeugen.js"));

const KOPF = "| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begr\u00fcndung | Beispiel | Status |\n|---|---|---|---|---|---|---|---|---|\n";
const zeile = (nr, zeichen, eingabe, regel) => "| " + nr + " | " + zeichen + " | - | - | " + eingabe + " | " + regel + " | - | - | Entwurf |";
const liste = (...zeilen) => leseZeichenliste("# T\n\n## Standard\n\n" + KOPF + zeilen.join("\n") + "\n", "liste.md");
const thema = (o = {}) => leseThema([
  "# Test", "", "## Kopf", "",
  "- Schema-Id: `tst`", "- Bezeichnung: Test (Schrift)", "- Region: Ostasien", "- Schriftgruppe: Alphabet",
  "- Richtung: " + (o.richtung || "links-nach-rechts"), ...(o.kopf || []), "",
  "## Hinweise", "", ...(o.hinweise || ["- Erster Hinweis.", "- Zweiter Hinweis."]), "",
  ...(o.regeln ? ["## Regeln", "", ...o.regeln, ""] : []),
  "## Beispiele", "", "| Eingabe | Ausgabe | Quelle | Status |", "|---|---|---|---|",
  ...(o.beispiele || ["| `ab` | AB | q | Annahme |"]), "",
].join("\n"), "thema.md");
const einfach = () => liste(zeile(1, "X", "`x`", "-"));

const REGELN11 = [
  "### Regeltyp 11 (Tonziffer)", "",
  "| Parameter | Wert | Quelle | Status |", "|---|---|---|---|",
  "| Zuordnung | `1` A, `2` B, `3` C | E3 | Annahme |",
  "| Ausl\u00f6ser | ASCII-Ziffer `1` bis `3` unmittelbar hinter einem Buchstaben (U+0061 bis U+007A), hinter \u00df (U+00DF) oder \u00e4 (U+00E4) | E10 | Annahme |",
  "| Doppelton | Ziffer `3` unmittelbar hinter einem Ton 1 bis 2; zwei Folgen `13 23` | E8 | Annahme |",
  "| Unterdr\u00fcckung | `+` oder `\\` vor der Ziffer; sie bleibt eine ASCII-Ziffer | E10 | Annahme |",
];
const mitTon = () => liste(zeile(1, "X", "`x`", "-"), zeile(2, "T", "-", "Regeltyp 11 (Tonziffer, Ziffer 1)"));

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
  const l = liste(zeile(1, "X", "`x`", "-"), zeile(2, "Y", "`Y`, `yy`", "-"), zeile(4, "Q", "-", "-"));
  const r = erzeugeSchema(thema(), l);
  assert.deepEqual(r.meldungen, []);
  assert.deepEqual(r.schema.map, { x: "X", y: "Y", yy: "Y" });
  assert.deepEqual(Object.keys(r.schema.map), ["x", "y", "yy"]);
});

test("Schema erzeugen: exakte Eingaben behalten den Schl\u00fcssel der Zeichenliste (HS-W5 (4), SS-F36)", () => {
  const l = liste(zeile(1, "\u0428", "`Sh`", "-"), zeile(2, "\u0448", "`sh`", "-"), zeile(3, "\u0427", "`C`", "-"), zeile(4, "\u0436", "`Zh`", "-"));
  const r = erzeugeSchema(thema(), l);
  assert.deepEqual(r.meldungen, []);
  assert.deepEqual(r.schema.map, { Sh: "\u0428", sh: "\u0448", c: "\u0427", zh: "\u0436" });
  assert.deepEqual(Object.keys(r.schema.map), ["Sh", "sh", "c", "zh"]);
});

test("Schema erzeugen: nicht unterst\u00fctzte F\u00e4lle werden gemeldet, kein Schema (SS-F29)", () => {
  const treffer = (r, muster) => r.schema === null && r.meldungen.some((m) => muster.test(m.text));
  assert.ok(treffer(erzeugeSchema(thema({ kopf: ["- Variante: `a` (A)"] }), einfach()), /Variante/));
  assert.ok(treffer(erzeugeSchema(thema({ kopf: ["- Schema-Id: `tsk` (Zweite)"] }), einfach()), /genau eine Schema-Id/));
  assert.ok(treffer(erzeugeSchema(thema(), liste(zeile(1, "X", "`x`", "-"), zeile(2, "Y", "`x`", "-"))), /mehrfach/));
  assert.ok(treffer(erzeugeSchema(thema(), liste(zeile(1, "Anfang: a; Mitte: b", "`x`", "-"))), /Positionsformen/));
  assert.ok(treffer(erzeugeSchema(thema(), liste(zeile(1, "X", "`x`", "-"), zeile(2, "T", "-", "Regeltyp 15 (Kontextfunktion)"))), /Regeltyp 15 wird noch nicht erzeugt/));
  assert.ok(treffer(erzeugeSchema(thema(), mitTon()), /Abschnitt Regeln fehlt/));
  assert.ok(treffer(erzeugeSchema(thema({ regeln: REGELN11.filter((x) => !x.startsWith("| Zuordnung")) }), mitTon()), /Parameter Zuordnung fehlt/));
  assert.ok(treffer(erzeugeSchema(thema({ regeln: REGELN11.map((x) => x.startsWith("| Doppelton") ? "| Doppelton | nichts | E8 | Annahme |" : x) }), mitTon()), /Parameter Doppelton nicht lesbar/));
});

test("Schema erzeugen: Regeltyp 11 ergibt ruleType und rules (SS-F32)", () => {
  const r = erzeugeSchema(thema({ regeln: REGELN11 }), mitTon());
  assert.deepEqual(r.meldungen, []);
  assert.deepEqual(Object.keys(r.schema), ["id", "label", "region", "scriptGroup", "schemaVersion", "bufferUnit", "map", "ruleType", "rules", "examples", "notes"]);
  assert.equal(r.schema.ruleType, 11);
  assert.deepEqual(r.schema.rules, { digits: { 1: "A", 2: "B", 3: "C" }, after: { ranges: [["a", "z"]], chars: "\u00df\u00e4" }, double: { first: "12", second: "3" }, suppress: "+\\" });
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

test("markdownReserved: erstes oder letztes Zeichen eines map-Schl\u00fcssels, feste Reihenfolge (SS-F35)", () => {
  assert.deepEqual(markdownReserviert({}), []);
  assert.deepEqual(markdownReserviert({ a: "A", "c~c": "C", "x*y*z": "Z" }), []);
  assert.deepEqual(markdownReserviert({ "_": "A", "b*": "B", "d`": "D" }), ["*", "`", "_"]);
  assert.deepEqual(markdownReserviert({ "~1": "A", "a**": "B" }), ["*", "~"]);
  assert.deepEqual(markdownReserviert({ "[": "A", "#": "B", "<": "C" }), []);
});

test("Schema erzeugen: markdownReserved steht nach map und rules, vor examples, und fehlt ohne belegte Zeichen (SS-F35)", () => {
  const mit = erzeugeSchema(thema(), liste(zeile(1, "X", "`x_`", "-"))).schema;
  assert.deepEqual(mit.markdownReserved, ["_"]);
  assert.deepEqual(Object.keys(mit), ["id", "label", "region", "scriptGroup", "schemaVersion", "bufferUnit", "map", "markdownReserved", "examples", "notes"]);
  const ton = erzeugeSchema(thema({ regeln: REGELN11 }), liste(zeile(1, "X", "`x_`", "-"), zeile(2, "T", "-", "Regeltyp 11 (Tonziffer, Ziffer 1)"))).schema;
  assert.deepEqual(Object.keys(ton), ["id", "label", "region", "scriptGroup", "schemaVersion", "bufferUnit", "map", "ruleType", "rules", "markdownReserved", "examples", "notes"]);
  assert.ok(!("markdownReserved" in erzeugeSchema(thema(), einfach()).schema));
});

const lisuThema = path.join(dir, "docs", "urs", "lisu", "lisu.md");
const lisuJson = path.join(dir, "src", "schemes", "lisu.json");

function umschreiben(schema, text) {
  const map = schema.map, regeln = schema.rules;
  const keys = Object.keys(map).sort((a, b) => b.length - a.length);
  const klein = text.toLowerCase();
  const ausloeser = (c) => regeln.after.chars.includes(c) || regeln.after.ranges.some(([von, bis]) => c >= von && c <= bis);
  const out = [];
  let i = 0;
  while (i < text.length) {
    const c = text[i];
    const ton = regeln.digits[c];
    if (ton !== undefined && out.length) {
      const davor = out[out.length - 1];
      const erster = Object.keys(regeln.digits).find((d) => regeln.digits[d] === davor);
      const doppel = erster !== undefined && regeln.double.first.includes(erster) && regeln.double.second.includes(c);
      if (ausloeser(davor) || doppel) { out.push(ton); i++; continue; }
    }
    const k = keys.find((x) => klein.startsWith(x, i));
    if (k) { out.push(map[k]); i += k.length; } else { out.push(c); i++; }
  }
  return out.join("");
}

test("lisu: Schemadatei entspricht der URS (HS-W3, SS-F29, SS-F32, SS-F35)", () => {
  assert.ok(fs.existsSync(lisuJson), "Datei fehlt: " + lisuJson);
  const r = erzeugeDatei(lisuThema);
  assert.deepEqual(r.meldungen, []);
  assert.equal(fs.readFileSync(lisuJson, "utf8"), serialisiere(r.schema));
  assert.equal(Object.keys(r.schema.map).length, 45);
  assert.equal(r.schema.examples.length, 17);
  assert.equal(r.thema.hinweise.length, 13);
  assert.equal(r.schema.notes.split(" \u00b7 ").length, 13);
  assert.equal(r.schema.ruleType, 11);
  assert.deepEqual(r.schema.rules, { digits: { 1: "\ua4f8", 2: "\ua4f9", 3: "\ua4fa", 4: "\ua4fb", 5: "\ua4fd", 6: "\ua4fc" }, after: { ranges: [["\ua4d0", "\ua4f7"]], chars: "\ud807\udfb0\u02bc\u02cd" }, double: { first: "1234", second: "56" }, suppress: "+\\" });
  assert.deepEqual(r.schema.markdownReserved, ["_"]);
});

test("lisu: Beispiele ergeben die URS-Ausgabe (SS-F31)", () => {
  const r = erzeugeDatei(lisuThema);
  const schema = JSON.parse(fs.readFileSync(lisuJson, "utf8"));
  let geprueft = 0;
  for (const b of r.thema.beispiele) {
    assert.equal(umschreiben(schema, b.eingabe), b.ausgabe, b.eingabe);
    geprueft++;
  }
  assert.equal(geprueft, 17);
});

const armiThema = path.join(dir, "docs", "urs", "imperial-aramaic", "imperial-aramaic.md");
const armiJson = path.join(dir, "src", "schemes", "armi.json");

test("armi: Schemadatei entspricht der URS (HS-W3, SS-F29, SS-F35, SS-F36)", () => {
  assert.ok(fs.existsSync(armiJson), "Datei fehlt: " + armiJson);
  const r = erzeugeDatei(armiThema);
  assert.deepEqual(r.meldungen, []);
  assert.equal(fs.readFileSync(armiJson, "utf8"), serialisiere(r.schema));
  assert.equal(Object.keys(r.schema.map).length, 22);
  assert.equal(r.schema.map.c, "\u{10851}");
  assert.ok(!("C" in r.schema.map));
  assert.equal(r.schema.rtl, true);
  assert.equal(r.schema.examples.length, 3);
  assert.equal(r.schema.notes.split(" \u00b7 ").length, r.thema.hinweise.length);
  assert.deepEqual(r.schema.markdownReserved, ["`"]);
});

test("armi: Beispiele ergeben die URS-Ausgabe (SS-F31, SS-F36)", () => {
  const { SCHEMES } = require(path.join(dir, "engine.js"));
  const r = erzeugeDatei(armiThema);
  let geprueft = 0;
  for (const b of r.thema.beispiele) {
    assert.equal(SCHEMES.armi.convert(b.eingabe), b.ausgabe, b.eingabe);
    geprueft++;
  }
  assert.equal(geprueft, 3);
});
