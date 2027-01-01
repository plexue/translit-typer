"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { dir } = require("./_helpers");
const { leseThema, leseZeichenliste, leseAkzentRegeln } = require(path.join(dir, "tools", "urs-lesen.js"));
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
  assert.deepEqual(Object.keys(r.schema), ["id", "label", "region", "scriptGroup", "schemaVersion", "bufferUnit", "map", "notes"]);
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
  assert.ok(treffer(erzeugeSchema(thema({ kopf: ["- Variante: `a` (A)", "- Variante: `b` (B)"] }), einfach()), /Varianten/));
  assert.ok(treffer(erzeugeSchema(thema({ kopf: ["- Schema-Id: `tsk` (Zweite)"] }), einfach()), /genau eine Schema-Id/));
  assert.ok(treffer(erzeugeSchema(thema(), liste(zeile(1, "X", "`x`", "-"), zeile(2, "Y", "`x`", "-"))), /mehrfach/));
  assert.ok(treffer(erzeugeSchema(thema(), liste(zeile(1, "Anfang: a; Mitte: b", "`x`", "-"))), /Positionsformen/));
  assert.ok(treffer(erzeugeSchema(thema(), liste(zeile(1, "X", "`x`", "-"), zeile(2, "T", "-", "Regeltyp 14 (Silbenbildung)"))), /Regeltyp 14 wird noch nicht erzeugt/));
  assert.ok(treffer(erzeugeSchema(thema(), mitTon()), /Abschnitt Regeln fehlt/));
  assert.ok(treffer(erzeugeSchema(thema({ regeln: REGELN11.filter((x) => !x.startsWith("| Zuordnung")) }), mitTon()), /Parameter Zuordnung fehlt/));
  assert.ok(treffer(erzeugeSchema(thema({ regeln: REGELN11.map((x) => x.startsWith("| Doppelton") ? "| Doppelton | nichts | E8 | Annahme |" : x) }), mitTon()), /Parameter Doppelton nicht lesbar/));
});

test("Schema erzeugen: Regeltyp 11 ergibt ruleType und rules (SS-F32)", () => {
  const r = erzeugeSchema(thema({ regeln: REGELN11 }), mitTon());
  assert.deepEqual(r.meldungen, []);
  assert.deepEqual(Object.keys(r.schema), ["id", "label", "region", "scriptGroup", "schemaVersion", "bufferUnit", "map", "ruleType", "rules", "notes"]);
  assert.equal(r.schema.ruleType, 11);
  assert.deepEqual(r.schema.rules, { digits: { 1: "A", 2: "B", 3: "C" }, after: { ranges: [["a", "z"]], chars: "\u00df\u00e4" }, double: { first: "12", second: "3" }, suppress: "+\\" });
});

const REGELN15 = [
  "### Regeltyp 15 (Kontextfunktion)", "",
  "Mengen (`sets`): `v` = a e.", "",
  "| Eingabe | Nr. | Bedingung (ODER) | Ausgabe |", "|---|---|---|---|",
  "| `ja` | 1 | `vowelBefore` = `v` | X |",
  "| `ja` | 2 | (immer) | Y |",
];
const mitKontext = () => liste(zeile(1, "X", "`x`", "-"), zeile(2, "T", "-", "Regeltyp 15 (Kontextfunktion)"));

test("Schema erzeugen: Regeltyp 15 ergibt ruleType und rules (SS-F38, SS-F40)", () => {
  const r = erzeugeSchema(thema({ regeln: REGELN15 }), mitKontext());
  assert.deepEqual(r.meldungen, []);
  assert.deepEqual(Object.keys(r.schema), ["id", "label", "region", "scriptGroup", "schemaVersion", "bufferUnit", "map", "ruleType", "rules", "notes"]);
  assert.equal(r.schema.ruleType, 15);
  assert.deepEqual(r.schema.rules, { sets: { v: "ae" }, table: { ja: [{ when: [{ vowelBefore: "v" }], output: "X" }, { output: "Y" }] } });
  assert.deepEqual(Object.keys(r.schema.rules), ["sets", "table"]);
});

test("Schema erzeugen: Regeltyp 15, fehlende oder fehlerhafte Regeln werden gemeldet (SS-F40)", () => {
  const treffer = (r, muster) => r.schema === null && r.meldungen.some((m) => muster.test(m.text));
  assert.ok(treffer(erzeugeSchema(thema(), mitKontext()), /Abschnitt Regeln fehlt \(SS-F40\)/));
  assert.ok(treffer(erzeugeSchema(thema({ regeln: REGELN15.map((x) => x.startsWith("| `ja` | 2") ? "| `ja` | 2 | `foo` | Y |" : x) }), mitKontext()), /Regeltyp 15: Bedingung nicht lesbar: `foo`/));
});

const REGELN16 = [
  "### Regeltyp 16 (Thaana-Vokalisierung)", "",
  "| Parameter | Wert | Quelle | Status |", "|---|---|---|---|",
  "| Konsonanten | Zeichen der Zeilen 1 bis 2 | Z | Entwurf |",
  "| Vokalzeichen | Zeichen der Zeilen 3 bis 4 | Z | Entwurf |",
  "| Sukun | Zeichen der Zeile 5; steht hinter einem Konsonanten | Z | Entwurf |",
  "| Alifu | Zeichen der Zeile 6; steht vor einem Vokalzeichen | Z | Entwurf |",
  "| Trenner | `\\` | Z | Entwurf |",
];
const mitThaana = () => liste(zeile(1, "K", "`k`", "-"), zeile(2, "L", "`l`", "-"), zeile(3, "A", "`a`", "-"), zeile(4, "E", "`e`", "-"), zeile(5, "S", "-", "Regeltyp 16 (Test, Sukun)"), zeile(6, "I", "-", "Regeltyp 16 (Test, Alifu)"), zeile(7, "Q", "`'`", "-"));

test("Schema erzeugen: Regeltyp 16 ergibt ruleType und rules (SS-F37)", () => {
  const r = erzeugeSchema(thema({ regeln: REGELN16 }), mitThaana());
  assert.deepEqual(r.meldungen, []);
  assert.deepEqual(Object.keys(r.schema), ["id", "label", "region", "scriptGroup", "schemaVersion", "bufferUnit", "map", "ruleType", "rules", "notes"]);
  assert.equal(r.schema.ruleType, 16);
  assert.deepEqual(r.schema.rules, { consonants: "KL", vowels: "AE", sukun: "S", alifu: "I", separator: "\\" });
  assert.deepEqual(Object.keys(r.schema.rules), ["consonants", "vowels", "sukun", "alifu", "separator"]);
  assert.deepEqual(Object.keys(r.schema.map), ["k", "l", "a", "e", "'"]);
});

test("Schema erzeugen: Regeltyp 16, fehlerhafte Parameter werden gemeldet (SS-F37)", () => {
  const treffer = (r, muster) => r.schema === null && r.meldungen.some((m) => muster.test(m.text));
  const ohne = (name) => REGELN16.filter((x) => !x.startsWith("| " + name + " |"));
  const ersetze = (name, neu) => REGELN16.map((x) => x.startsWith("| " + name + " |") ? neu : x);
  assert.ok(treffer(erzeugeSchema(thema(), mitThaana()), /Abschnitt Regeln fehlt \(SS-F37\)/));
  assert.ok(treffer(erzeugeSchema(thema({ regeln: ohne("Alifu") }), mitThaana()), /Parameter Alifu fehlt/));
  assert.ok(treffer(erzeugeSchema(thema({ regeln: ersetze("Konsonanten", "| Konsonanten | Zeichen der Zeilen 1 bis 9 | Z | Entwurf |") }), mitThaana()), /Parameter Konsonanten nennt Zeile 8,/));
  assert.ok(treffer(erzeugeSchema(thema({ regeln: ersetze("Sukun", "| Sukun | Zeile fuenf | Z | Entwurf |") }), mitThaana()), /Parameter Sukun nicht lesbar/));
  assert.ok(treffer(erzeugeSchema(thema({ regeln: ersetze("Trenner", "| Trenner | Backslash | Z | Entwurf |") }), mitThaana()), /Parameter Trenner nicht lesbar/));
});

const REGELN16V = REGELN16.concat(["| Vornasalierung | Zeichen der Zeile 8; Ausl\u00f6ser `n'` und `m'` direkt vor den Eingaben der Zeilen 1 und 2 | Z | Entwurf |"]);
const mitThaanaV = () => liste(zeile(1, "K", "`k`", "-"), zeile(2, "L", "`l`", "-"), zeile(3, "A", "`a`", "-"), zeile(4, "E", "`e`", "-"), zeile(5, "S", "-", "Regeltyp 16 (Test, Sukun)"), zeile(6, "I", "-", "Regeltyp 16 (Test, Alifu)"), zeile(7, "Q", "`'`", "-"), zeile(8, "N", "-", "Regeltyp 16 (Test, Vornasalierung)"));

test("Schema erzeugen: Regeltyp 16, Vornasalierung ergibt rules.prenasal (SS-F37, DV13)", () => {
  const r = erzeugeSchema(thema({ regeln: REGELN16V }), mitThaanaV());
  assert.deepEqual(r.meldungen, []);
  assert.deepEqual(r.schema.rules, { consonants: "KL", vowels: "AE", sukun: "S", alifu: "I", separator: "\\", prenasal: { char: "N", marks: ["n'", "m'"], before: ["k", "l"] } });
  assert.deepEqual(Object.keys(r.schema.rules), ["consonants", "vowels", "sukun", "alifu", "separator", "prenasal"]);
  assert.deepEqual(Object.keys(r.schema.map), ["k", "l", "a", "e", "'"]);
});

test("Schema erzeugen: Regeltyp 16, fehlerhafte Vornasalierung wird gemeldet (SS-F37)", () => {
  const treffer = (r, muster) => r.schema === null && r.meldungen.some((m) => muster.test(m.text));
  const ersetze = (neu) => REGELN16V.map((x) => x.startsWith("| Vornasalierung |") ? neu : x);
  assert.ok(treffer(erzeugeSchema(thema({ regeln: ersetze("| Vornasalierung | nichts | Z | Entwurf |") }), mitThaanaV()), /Parameter Vornasalierung nicht lesbar/));
  assert.ok(treffer(erzeugeSchema(thema({ regeln: ersetze("| Vornasalierung | Zeichen der Zeile 9; Ausl\u00f6ser `n'` direkt vor den Eingaben der Zeilen 1 | Z | Entwurf |") }), mitThaanaV()), /nennt Zeile 9,/));
  assert.ok(treffer(erzeugeSchema(thema({ regeln: ersetze("| Vornasalierung | Zeichen der Zeile 8; Ausl\u00f6ser `n'` direkt vor den Eingaben der Zeilen 5 | Z | Entwurf |") }), mitThaanaV()), /Zeile 5 ohne genau eine Eingabe/));
});

const REGELN13 = [
  "### Regeltyp 13 (Intonationszeichen)", "",
  "| Parameter | Wert | Quelle | Status |", "|---|---|---|---|",
  "| Zeichen | `?` ergibt \u055e (U+055E); `!` ergibt \u055c (U+055C); `^` ergibt \u055b (U+055B) | A7 | Entwurf |",
  "| Zielvokal | letzter Vokal des Wortes aus \u0561 \u0565 \u0567 \u056b \u0578 \u0585; \u0568 ist ausgenommen | A17 | Entwurf |",
  "| Wort | die Buchstaben der Schrift `Armenian` direkt vor dem Zeichen (Ausgabe nach der Umwandlung) | Z | Annahme |",
  "| Unterdr\u00fcckung | `\\` direkt vor dem Zeichen: das Zeichen bleibt ASCII, das `\\` entf\u00e4llt | HS-W16 | Entwurf |",
];
const mitIntonation = () => liste(zeile(1, "X", "`x`", "-"), zeile(2, "T", "-", "Regeltyp 13 (Intonationszeichen)"));

test("Schema erzeugen: Regeltyp 13 ergibt ruleType und rules (SS-F47)", () => {
  const r = erzeugeSchema(thema({ regeln: REGELN13 }), mitIntonation());
  assert.deepEqual(r.meldungen, []);
  assert.deepEqual(Object.keys(r.schema), ["id", "label", "region", "scriptGroup", "schemaVersion", "bufferUnit", "map", "ruleType", "rules", "notes"]);
  assert.equal(r.schema.ruleType, 13);
  assert.deepEqual(r.schema.rules, { marks: { "?": "\u055e", "!": "\u055c", "^": "\u055b" }, vowels: "\u0561\u0565\u0567\u056b\u0578\u0585", script: "Armenian", suppress: "\\" });
  assert.deepEqual(Object.keys(r.schema.rules), ["marks", "vowels", "script", "suppress"]);
});

test("Schema erzeugen: Regeltyp 13, fehlende oder fehlerhafte Parameter werden gemeldet (SS-F47)", () => {
  const treffer = (r, muster) => r.schema === null && r.meldungen.some((m) => muster.test(m.text));
  const ohne = (name) => REGELN13.filter((x) => !x.startsWith("| " + name + " |"));
  const ersetze = (name, neu) => REGELN13.map((x) => x.startsWith("| " + name + " |") ? neu : x);
  assert.ok(treffer(erzeugeSchema(thema(), mitIntonation()), /Abschnitt Regeln fehlt \(SS-F47\)/));
  assert.ok(treffer(erzeugeSchema(thema({ regeln: ohne("Wort") }), mitIntonation()), /Parameter Wort fehlt/));
  assert.ok(treffer(erzeugeSchema(thema({ regeln: ersetze("Zeichen", "| Zeichen | nichts | A7 | Entwurf |") }), mitIntonation()), /Parameter Zeichen nicht lesbar/));
  assert.ok(treffer(erzeugeSchema(thema({ regeln: ersetze("Zielvokal", "| Zielvokal | alle Vokale | A17 | Entwurf |") }), mitIntonation()), /Parameter Zielvokal nicht lesbar/));
  assert.ok(treffer(erzeugeSchema(thema({ regeln: ersetze("Wort", "| Wort | Buchstaben | Z | Annahme |") }), mitIntonation()), /Parameter Wort nicht lesbar/));
  assert.ok(treffer(erzeugeSchema(thema({ regeln: ersetze("Unterdr\u00fcckung", "| Unterdr\u00fcckung | keine | HS-W16 | Entwurf |") }), mitIntonation()), /Parameter Unterdr\u00fcckung nicht lesbar/));
});

test("Schema erzeugen: notes sind die Hinweise mit Mittelpunkt, examples gibt es nicht (SS-F30, SS-F52)", () => {
  const t = thema({ beispiele: ["| `ab` | AB | q | Annahme |", "| `c d` | CD | q | Annahme |"] });
  const r = erzeugeSchema(t, einfach());
  assert.ok(!("examples" in r.schema));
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

test("Schema erzeugen: markdownReserved steht nach map und rules, vor notes, und fehlt ohne belegte Zeichen (SS-F35)", () => {
  const mit = erzeugeSchema(thema(), liste(zeile(1, "X", "`x_`", "-"))).schema;
  assert.deepEqual(mit.markdownReserved, ["_"]);
  assert.deepEqual(Object.keys(mit), ["id", "label", "region", "scriptGroup", "schemaVersion", "bufferUnit", "map", "markdownReserved", "notes"]);
  const ton = erzeugeSchema(thema({ regeln: REGELN11 }), liste(zeile(1, "X", "`x_`", "-"), zeile(2, "T", "-", "Regeltyp 11 (Tonziffer, Ziffer 1)"))).schema;
  assert.deepEqual(Object.keys(ton), ["id", "label", "region", "scriptGroup", "schemaVersion", "bufferUnit", "map", "ruleType", "rules", "markdownReserved", "notes"]);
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
  assert.ok(!("examples" in r.schema) && typeof r.schema.exampleText === "string");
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
  assert.ok(!("examples" in r.schema) && typeof r.schema.exampleText === "string");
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

const thaaThema = path.join(dir, "docs", "urs", "dhivehi", "dhivehi.md");
const thaaJson = path.join(dir, "src", "schemes", "thaa.json");
const bereich = (von, bis) => Array.from({ length: bis - von + 1 }, (_, i) => String.fromCharCode(von + i)).join("");

test("thaa: Schemadatei entspricht der URS (HS-W3, SS-F36, SS-F37, DV8)", () => {
  assert.ok(fs.existsSync(thaaJson), "Datei fehlt: " + thaaJson);
  const r = erzeugeDatei(thaaThema);
  assert.deepEqual(r.meldungen, []);
  assert.equal(fs.readFileSync(thaaJson, "utf8"), serialisiere(r.schema));
  const map = r.schema.map;
  assert.equal(Object.keys(map).length, 52);
  assert.equal(map.gh, "\u07a3");
  assert.equal(map.zh, "\u07a1");
  assert.ok(!("Gh" in map) && !("Zh" in map));
  assert.equal(map.th, "\u078c");
  assert.equal(map.Th, "\u0798");
  assert.equal(map.a, "\u07a6");
  assert.equal(map.A, "\u07a2");
  assert.equal(map["'"], "\u0787\u07b0");
  assert.equal(r.schema.rtl, true);
  assert.equal(r.schema.ruleType, 16);
  assert.deepEqual(r.schema.rules, { consonants: bereich(0x780, 0x786) + bereich(0x788, 0x7a5) + "\u07b1", vowels: bereich(0x7a6, 0x7af), sukun: "\u07b0", alifu: "\u0787", separator: "\\", prenasal: { char: "\u0782", marks: ["n'", "m'"], before: ["b", "dh", "g", "d"] }, doubling: { char: "\u0787\u07b0", nasals: "\u0782\u0789", nasalChar: "\u0782\u07b0" } });
  assert.ok(!("examples" in r.schema) && typeof r.schema.exampleText === "string");
  assert.equal(r.schema.notes.split(" \u00b7 ").length, r.thema.hinweise.length);
  assert.ok(!("markdownReserved" in r.schema));
});

test("thaa: Beispiele ergeben die URS-Ausgabe (SS-F31)", () => {
  const { SCHEMES } = require(path.join(dir, "engine.js"));
  const r = erzeugeDatei(thaaThema);
  let geprueft = 0;
  for (const b of r.thema.beispiele) {
    assert.equal(SCHEMES.thaa.convert(b.eingabe), b.ausgabe, b.eingabe);
    geprueft++;
  }
  assert.equal(geprueft, 3);
});

const listeV = (...abschnitte) => leseZeichenliste("# T\n\n" + abschnitte.map((a, i) => "## Abschnitt " + (i + 1) + "\n\n" + KOPF + a.join("\n") + "\n").join("\n"), "liste.md");
const VARIANTEN = ["- Variante: `std` (Standard)", "- Variante: `alt` (Alternativ)"];

test("Schema erzeugen: Varianten tragen die volle Tabelle, die oberste Ebene wiederholt den Standard (SS-F42, SS-F44)", () => {
  const l = listeV([zeile(1, "X", "`x`", "-"), zeile(2, "Y", "`y`", "-")], [zeile(1, "X", "`x`", "-"), zeile(2, "Z", "`z`", "-")]);
  const r = erzeugeSchema(thema({ kopf: VARIANTEN }), l);
  assert.deepEqual(r.meldungen, []);
  assert.deepEqual(r.schema.map, { x: "X", y: "Y" });
  assert.deepEqual(r.schema.variants, [
    { key: "std", label: "Standard", map: { x: "X", y: "Y" } },
    { key: "alt", label: "Alternativ", map: { x: "X", z: "Z" } },
  ]);
  assert.deepEqual(r.schema.variants[0].map, r.schema.map);
  assert.ok(!("variantTitle" in r.schema));
});

test("Schema erzeugen: variantTitle und variants stehen nach markdownReserved, vor notes (SS-F35, SS-F44)", () => {
  const l = listeV([zeile(1, "X", "`x_`", "-")], [zeile(1, "X", "`x`", "-")]);
  const r = erzeugeSchema(thema({ kopf: ["- Variantentitel: Schreibung", ...VARIANTEN] }), l);
  assert.deepEqual(r.meldungen, []);
  assert.deepEqual(Object.keys(r.schema), ["id", "label", "region", "scriptGroup", "schemaVersion", "bufferUnit", "map", "markdownReserved", "variantTitle", "variants", "notes"]);
  assert.equal(r.schema.variantTitle, "Schreibung");
  assert.deepEqual(Object.keys(r.schema.variants[1]), ["key", "label", "map"]);
});

const REGELN15V = [
  "### Regeltyp 15 (Kontextfunktion)", "",
  "Mengen (`sets`): `v` = a e.", "",
  "| Eingabe | Nr. | Bedingung (ODER) | Ausgabe |", "|---|---|---|---|",
  "| `ja` | 1 | `vowelBefore` = `v` | X |", "| `ja` | 2 | (immer) | Y |", "",
  "#### Variante `alt`", "",
  "Mengen (`sets`): `v` = i o.", "",
  "| Eingabe | Nr. | Bedingung (ODER) | Ausgabe |", "|---|---|---|---|",
  "| `ja` | 1 | `charBefore` = `v` | Q |", "| `ja` | 2 | (immer) | nicht anwenden |",
];
const mitKontextV = () => listeV([zeile(1, "X", "`x`", "-"), zeile(2, "T", "-", "Regeltyp 15 (Kontextfunktion)")], [zeile(1, "X", "`x`", "-"), zeile(2, "T", "-", "Regeltyp 15 (Kontextfunktion)")]);

test("Schema erzeugen: Regeltyp 15 je Variante getrennt, nicht anwenden ergibt null (SS-F43, SS-F45)", () => {
  const r = erzeugeSchema(thema({ kopf: VARIANTEN, regeln: REGELN15V }), mitKontextV());
  assert.deepEqual(r.meldungen, []);
  assert.equal(r.schema.ruleType, 15);
  assert.deepEqual(r.schema.rules, { sets: { v: "ae" }, table: { ja: [{ when: [{ vowelBefore: "v" }], output: "X" }, { output: "Y" }] } });
  const alt = r.schema.variants[1];
  assert.equal(alt.ruleType, 15);
  assert.deepEqual(alt.rules, { sets: { v: "io" }, table: { ja: [{ when: [{ charBefore: "v" }], output: "Q" }, { output: null }] } });
  assert.equal(r.schema.variants[0].ruleType, 15);
  assert.deepEqual(r.schema.variants[0].rules, r.schema.rules);
});

test("Schema erzeugen: Varianten, Fehlerfaelle werden gemeldet (SS-F43)", () => {
  const treffer = (r, muster) => r.schema === null && r.meldungen.some((m) => muster.test(m.text));
  const ohneUnter = REGELN15V.slice(0, REGELN15V.indexOf("#### Variante `alt`"));
  assert.ok(treffer(erzeugeSchema(thema({ kopf: VARIANTEN, regeln: ohneUnter }), mitKontextV()), /Variante alt\), aber "#### Variante `alt`" fehlt/));
  assert.ok(treffer(erzeugeSchema(thema({ kopf: VARIANTEN }), listeV([zeile(1, "X", "`x`", "-")])), /1 Abschnitte, der Kopf nennt 2 Varianten/));
  assert.ok(treffer(erzeugeSchema(thema(), listeV([zeile(1, "X", "`x`", "-")], [zeile(1, "X", "`x`", "-")])), /genau ein Abschnitt erwartet, gefunden 2/));
  assert.ok(treffer(erzeugeSchema(thema({ kopf: ["- Variantentitel: T"] }), einfach()), /Variantentitel ohne Zeilen Variante/));
  const l11 = listeV([zeile(1, "X", "`x`", "-")], [zeile(1, "X", "`x`", "-"), zeile(2, "T", "-", "Regeltyp 11 (Tonziffer, Ziffer 1)")]);
  assert.ok(treffer(erzeugeSchema(thema({ kopf: VARIANTEN, regeln: REGELN11 }), l11), /Regeltyp 11 wird in Varianten noch nicht erzeugt/));
});

const ukThema = path.join(dir, "docs", "urs", "ukrainisch", "ukrainisch.md");
const ukJson = path.join(dir, "src", "schemes", "uk.json");

test("uk: Schemadatei entspricht der URS (HS-W3, SS-F41, SS-F44)", () => {
  assert.ok(fs.existsSync(ukJson), "Datei fehlt: " + ukJson);
  const r = erzeugeDatei(ukThema);
  assert.deepEqual(r.meldungen, []);
  assert.equal(fs.readFileSync(ukJson, "utf8"), serialisiere(r.schema));
  const s = r.schema;
  assert.equal(s.id, "uk");
  assert.equal(s.label, "Ukrainisch");
  assert.equal(s.region, "Osteuropa");
  assert.equal(s.scriptGroup, "Kyrillisch");
  assert.equal(s.bufferUnit, "wort");
  assert.ok(!("rtl" in s) && !("vertical" in s));
  assert.ok(!("examples" in s) && typeof s.exampleText === "string");
  assert.equal(s.notes.split(" \u00b7 ").length, r.thema.hinweise.length);
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, "src", "schemes", "manifest.json"), "utf8"));
  const e = manifest.schemes.find((x) => x.id === "uk");
  assert.ok(e && !e.builtin);
  assert.equal(e.label, s.label);
});

test("uk: Varianten kyrillisch und latynka mit voller Tabelle (SS-F42, SS-F44, SS-F45)", () => {
  const s = JSON.parse(fs.readFileSync(ukJson, "utf8"));
  assert.deepEqual(s.variants.map((v) => v.key), ["kyrillisch", "latynka"]);
  assert.deepEqual(s.variants.map((v) => v.label), ["Kyrillisch", "\u0141atynka"]);
  const [std, lat] = s.variants;
  assert.equal(s.ruleType, 15);
  assert.deepEqual(std.map, s.map);
  assert.equal(std.ruleType, 15);
  assert.deepEqual(std.rules, s.rules);
  assert.deepEqual(std.rules.table.ia[0], { when: [{ vowelBefore: "vokale" }], output: null });
  assert.ok(!("\u010fa" in std.rules.table));
  assert.equal(lat.ruleType, 15);
  assert.notDeepEqual(lat.map, s.map);
  assert.ok(Object.keys(lat.map).length > 0);
  const ia = lat.rules.table.ia;
  assert.deepEqual(ia[ia.length - 1], { output: null });
  assert.deepEqual(lat.rules.table["\u010fa"], [{ output: "\u0434\u044f" }]);
  assert.equal(lat.rules.table.ja.length, 3);
});

test("uk: ia, iu und ie stehen in der Tabelle von Kyrillisch, vor Vokal nicht angewendet, io nicht (E5, E26, #920)", () => {
  const s = JSON.parse(fs.readFileSync(ukJson, "utf8"));
  const std = s.variants[0].rules.table;
  const vorVokal = { when: [{ vowelBefore: "vokale" }], output: null };
  assert.deepEqual(std.ia, [vorVokal].concat(std.ya));
  assert.deepEqual(std.iu, [vorVokal].concat(std.yu));
  assert.deepEqual(std.ie, [vorVokal].concat(std.ye));
  assert.ok(!("io" in std));
  assert.deepEqual(s.rules.table.ia, std.ia);
  assert.deepEqual(s.rules.table.iu, std.iu);
});

function ausgabeZelle(zelle) {
  const t = zelle.replace(/(\s+\([^)]*\))+$/, "");
  let out = "";
  for (const x of t.split(" + ")) {
    const m = /^`([^`]+)`$/.exec(x);
    const u = /^U\+([0-9A-Fa-f]{4,6})$/.exec(x);
    if (m) out += m[1];
    else if (u) out += String.fromCodePoint(parseInt(u[1], 16));
    else return null;
  }
  return out;
}

const UK_AKZENT_EINGABEN = [];
const UK_WIDERSPRUCH_EINGABEN = [];

test("uk: Beispiele ergeben ueber uk.json die URS-Ausgabe, Ausnahmen namentlich (SS-F31, SS-F39, SS-F41)", () => {
  const { SCHEMES, regeltyp15Registrieren } = require(path.join(dir, "engine.js"));
  const s = JSON.parse(fs.readFileSync(ukJson, "utf8"));
  regeltyp15Registrieren({ id: "ukjson", label: "ukjson", map: s.map, ruleType: 15, rules: s.rules, quotes: s.quotes });
  const r = erzeugeDatei(ukThema);
  const ausnahmen = new Set(UK_AKZENT_EINGABEN.concat(UK_WIDERSPRUCH_EINGABEN));
  const gesehen = new Set();
  let geprueft = 0, uebersprungen = 0, ausgenommen = 0;
  for (const b of r.thema.beispiele) {
    const soll = ausgabeZelle(b.ausgabe);
    if (ausnahmen.has(b.eingabe)) {
      gesehen.add(b.eingabe);
      ausgenommen++;
      assert.notEqual(SCHEMES.ukjson.convert(b.eingabe), soll, "Ausnahme nicht mehr n\u00f6tig: " + b.eingabe);
      continue;
    }
    if (soll === null) { uebersprungen++; continue; }
    assert.equal(SCHEMES.ukjson.convert(b.eingabe), soll, b.eingabe);
    geprueft++;
  }
  assert.equal(gesehen.size, ausnahmen.size, "Eine Ausnahme steht nicht mehr in den Beispielen");
  assert.equal(geprueft + uebersprungen + ausgenommen, r.thema.beispiele.length);
  assert.ok(geprueft > 0);
});

const akzentZusatz = (...zeilen) => liste(...zeilen).varianten[0].zeilen;

test("Schema erzeugen: Zusatzzeilen der Akzent-Zeichenliste erweitern nur die Standardvariante (E37)", () => {
  const l = listeV([zeile(1, "X", "`x`", "-")], [zeile(1, "X", "`x`", "-")]);
  const z = akzentZusatz(zeile(1, "A B", "`ab`", "-"), zeile(2, "Q", "`Q`, `qq`", "-"));
  const r = erzeugeSchema(thema({ kopf: VARIANTEN }), l, z);
  assert.deepEqual(r.meldungen, []);
  assert.deepEqual(r.schema.map, { x: "X", ab: "B", q: "Q", qq: "Q" });
  assert.deepEqual(r.schema.variants[0].map, r.schema.map);
  assert.deepEqual(r.schema.variants[1].map, { x: "X" });
});

test("Schema erzeugen: Zusatzzeilen mit vorhandener Eingabe oder Regel werden gemeldet (E37)", () => {
  const treffer = (r, muster) => r.schema === null && r.meldungen.some((m) => muster.test(m.text));
  const l = listeV([zeile(1, "X", "`x`", "-")], [zeile(1, "X", "`x`", "-")]);
  assert.ok(treffer(erzeugeSchema(thema({ kopf: VARIANTEN }), l, akzentZusatz(zeile(1, "Y", "`x`", "-"))), /Akzent-Zeichenliste/));
  assert.ok(treffer(erzeugeSchema(thema({ kopf: VARIANTEN }), l, akzentZusatz(zeile(1, "T", "-", "Regeltyp 15 (Kontextfunktion)"))), /nur direkte Zeilen/));
});

const AKZ_TEXT = ["# Akzente", "", "## Teil 1", "", "### Offene Punkte", "", "- x", "", "## Regeln", "", "### Regeltyp 15 (Kontextfunktion)", "", "Stand: Test.", "",
  "#### `tst`", "", "Mengen (`sets`): `akzv` = a e.", "", "| Eingabe | Nr. | Bedingung (ODER) | Ausgabe |", "|---|---|---|---|", "| `\u00b4` (U+00B4) | 1 | `vowelBefore` = `akzv` | U+0301 |", "",
  "#### `tst`, Variante `alt`", "", "Mengen (`sets`): `akzv` = i o.", "", "| Eingabe | Nr. | Bedingung (ODER) | Ausgabe |", "|---|---|---|---|", "| `\u00b4` (U+00B4) | 1 | `vowelBefore` = `akzv` | U+0301 |", ""].join("\n");
const AKZ_FALL = [{ when: [{ vowelBefore: "akzv" }], output: "\u0301" }];

test("Akzentregeln lesen: Standard und Variante getrennt (SS-F39, SS-F43)", () => {
  const r = leseAkzentRegeln(AKZ_TEXT, "akzent.md");
  assert.deepEqual(r.meldungen, []);
  assert.deepEqual(r.schriften.tst.standard, { sets: { akzv: "ae" }, table: { "\u00b4": AKZ_FALL } });
  assert.deepEqual(r.schriften.tst.varianten.alt, { sets: { akzv: "io" }, table: { "\u00b4": AKZ_FALL } });
  assert.ok(leseAkzentRegeln(AKZ_TEXT.replace("#### `tst`, Variante `alt`", "#### tst alt"), "a.md").meldungen.length > 0);
});

test("Schema erzeugen: Akzentregeln stehen hinter den Regeln der Themendatei (SS-F39)", () => {
  const akz = leseAkzentRegeln(AKZ_TEXT, "akzent.md").schriften.tst;
  const r = erzeugeSchema(thema({ regeln: REGELN15 }), mitKontext(), [], { standard: akz.standard, varianten: {} });
  assert.deepEqual(r.meldungen, []);
  assert.deepEqual(r.schema.rules.sets, { v: "ae", akzv: "ae" });
  assert.deepEqual(Object.keys(r.schema.rules.table), ["ja", "\u00b4"]);
  const doppelt = erzeugeSchema(thema({ regeln: REGELN15 }), mitKontext(), [], { standard: { sets: {}, table: { ja: [{ output: "Z" }] } }, varianten: {} });
  assert.ok(doppelt.schema === null && doppelt.meldungen.some((m) => /E36/.test(m.text)));
});

test("Schema erzeugen: Akzentregeln je Variante getrennt (SS-F43, E39)", () => {
  const akz = leseAkzentRegeln(AKZ_TEXT, "akzent.md").schriften.tst;
  const r = erzeugeSchema(thema({ kopf: VARIANTEN, regeln: REGELN15V }), mitKontextV(), [], { standard: null, varianten: { alt: akz.varianten.alt } });
  assert.deepEqual(r.meldungen, []);
  assert.ok(!("\u00b4" in r.schema.rules.table) && !("\u00b4" in r.schema.variants[0].rules.table));
  assert.deepEqual(Object.keys(r.schema.variants[1].rules.table), ["ja", "\u00b4"]);
});

test("uk: Akzentregeln hinter der Themendatei, latynka nur mit \u00b4 (SS-F39, E39)", () => {
  const s = JSON.parse(fs.readFileSync(ukJson, "utf8"));
  const std = Object.keys(s.rules.table);
  assert.ok(std.indexOf("\u00b4") > std.indexOf("yi") && std.indexOf("j\u00f3") > std.indexOf("yi"));
  assert.deepEqual(s.variants[0].rules, s.rules);
  const lat = s.variants[1].rules, lk = Object.keys(lat.table);
  assert.equal(lk[lk.length - 1], "\u00b4");
  assert.ok(!("j\u00e1" in lat.table) && !("y\u00e1" in lat.table));
});

test("Akzentregeln lesen: nur die genannten Schema-Ids werden gelesen (SS-F39)", () => {
  const mitBg = AKZ_TEXT + "\n#### `bg`\n\n| Eingabe | Nr. | Bedingung (ODER) | Ausgabe |\n|---|---|---|---|\n| `` ` `` (U+0060) | 1 | (immer) | U+0300 |\n";
  const nur = leseAkzentRegeln(mitBg, "akzent.md", ["tst"]);
  assert.deepEqual(nur.meldungen, []);
  assert.ok(!("bg" in nur.schriften));
  assert.ok(leseAkzentRegeln(mitBg, "akzent.md").meldungen.length > 0);
});

const bsp = require(path.join(dir, "tools", "schema-erzeugen.js"));

test("Schema erzeugen: exampleText steht vor notes und fehlt ohne Beispieltext (SS-F52)", () => {
  const mit = erzeugeSchema(thema(), einfach(), [], null, "a\nb\nc").schema;
  assert.equal(mit.exampleText, "a\nb\nc");
  assert.deepEqual(Object.keys(mit), ["id", "label", "region", "scriptGroup", "schemaVersion", "bufferUnit", "map", "exampleText", "notes"]);
  assert.ok(!("exampleText" in erzeugeSchema(thema(), einfach()).schema));
});

function beispielOrdner(dateien) {
  const wurzel = fs.mkdtempSync(path.join(require("os").tmpdir(), "bsp-"));
  for (const [name, inhalt] of Object.entries(dateien)) {
    fs.mkdirSync(path.dirname(path.join(wurzel, name)), { recursive: true });
    fs.writeFileSync(path.join(wurzel, name), inhalt, "utf8");
  }
  return wurzel;
}

test("leseBeispieltext: Zeilen durch Zeilenumbruch verbunden, ohne Umbruch am Ende, CRLF wird LF (SS-F52)", () => {
  const w = beispielOrdner({ "ost/tst.txt": "a\r\nb\r\nc\r\n", "west/aaa.txt": "x\ny\nz\nw\n" });
  assert.deepEqual(bsp.leseBeispieltext("tst", w), { text: "a\nb\nc", meldungen: [] });
  assert.equal(bsp.leseBeispieltext("aaa", w).text, "x\ny\nz\nw");
  assert.deepEqual(bsp.leseBeispieltext("fehlt", w), { text: null, meldungen: [] });
});

test("leseBeispieltext: zwei Regionen, Leerzeile und falsche Zeilenzahl werden gemeldet (BT2, SS-F52)", () => {
  const w = beispielOrdner({ "ost/dop.txt": "a\nb\nc\n", "west/dop.txt": "a\nb\nc\n", "ost/leer.txt": "a\n\nc\n", "ost/kurz.txt": "a\nb\n", "ost/lang.txt": "a\nb\nc\nd\ne\n" });
  for (const id of ["dop", "leer", "kurz", "lang"]) {
    const r = bsp.leseBeispieltext(id, w);
    assert.equal(r.text, null, id);
    assert.equal(r.meldungen.length, 1, id);
  }
});

test("ka: exampleText entspricht ka.txt (SS-F52)", () => {
  const r = erzeugeDatei(path.join(dir, "docs", "urs", "georgisch", "georgisch.md"));
  assert.deepEqual(r.meldungen, []);
  const txt = fs.readFileSync(path.join(dir, "docs", "beispieltexte", "kaukasus", "ka.txt"), "utf8").replace(/\r\n/g, "\n").replace(/\n$/, "");
  assert.equal(r.schema.exampleText, txt);
  assert.ok(!("examples" in r.schema));
});
