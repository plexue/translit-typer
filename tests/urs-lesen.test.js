"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { dir } = require("./_helpers");
const { leseZeichenliste, leseDatei, leseThema, leseThemaDatei, pruefeRegeltypen, grossKlein } = require(path.join(dir, "tools", "urs-lesen.js"));

const KOPF = "| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begr\u00fcndung | Beispiel | Status |\n|---|---|---|---|---|---|---|---|---|\n";
const liste = (...zeilen) => "# Test\n\n## Standard\n\n" + KOPF + zeilen.join("\n") + "\n";
const z = (nr, eingabe, regel) => "| " + nr + " | \u0431 | [b] | b | " + eingabe + " | " + regel + " | U+0431 | - | Entwurf (2026-12-19) |";
const lies = (...zeilen) => leseZeichenliste(liste(...zeilen), "test.md");

test("Zeichenliste lesen: direkte Zeile", () => {
  const r = lies(z(1, "`b`", "-"));
  assert.deepEqual(r.meldungen, []);
  const zeile = r.varianten[0].zeilen[0];
  assert.deepEqual(zeile.eingaben, ["b"]);
  assert.equal(zeile.regel.art, "direkt");
  assert.equal(zeile.zeichen, "\u0431");
  assert.equal(r.varianten[0].titel, "Standard");
});

test("Zeichenliste lesen: mehrere Eingaben", () => {
  const r = lies(z(1, "`\u00e9`, `\u00eb`, `ee`", "-"));
  assert.deepEqual(r.varianten[0].zeilen[0].eingaben, ["\u00e9", "\u00eb", "ee"]);
});

test("Zeichenliste lesen: maskiertes Pipe-Zeichen (ZL-Z12)", () => {
  const r = lies(z(1, "`\\|`", "-"), z(2, "`x\\|`, `y`", "-"));
  assert.deepEqual(r.meldungen, []);
  assert.deepEqual(r.varianten[0].zeilen[0].eingaben, ["|"]);
  assert.deepEqual(r.varianten[0].zeilen[1].eingaben, ["x|", "y"]);
});

test("Zeichenliste lesen: Backtick als Eingabe (ZL-Z12)", () => {
  const r = lies(z(1, "`` ` ``", "-"), z(2, "``` `` ```", "-"), z(3, "`` ` ``, `a`", "-"));
  assert.deepEqual(r.meldungen, []);
  assert.deepEqual(r.varianten[0].zeilen[0].eingaben, ["`"]);
  assert.deepEqual(r.varianten[0].zeilen[1].eingaben, ["``"]);
  assert.deepEqual(r.varianten[0].zeilen[2].eingaben, ["`", "a"]);
});

test("Zeichenliste lesen: Eingabe - ergibt keine Eingabe, Regeltyp wird erkannt", () => {
  const r = lies(z(1, "-", "Regeltyp 11 (Tonziffer, Ziffer 1)"), z(2, "-", "-"));
  assert.deepEqual(r.meldungen, []);
  const [a, b] = r.varianten[0].zeilen;
  assert.deepEqual(a.eingaben, []);
  assert.equal(a.regel.art, "regeltyp");
  assert.equal(a.regel.typ, 11);
  assert.equal(a.regel.parameter, "Tonziffer, Ziffer 1");
  assert.deepEqual(b.eingaben, []);
});

test("Zeichenliste lesen: vorangestelltes U+25CC ist nur Anzeige", () => {
  const r = leseZeichenliste(liste("| 1 | \u25cc\u0300 | - | - | `x` | - | U+0300 | - | Entwurf |"), "test.md");
  assert.equal(r.varianten[0].zeilen[0].zeichen, "\u0300");
});

test("Zeichenliste lesen: mehrere Varianten", () => {
  const text = "# T\n\n## Arabisch\n\n" + KOPF + z(1, "`a`", "-") + "\n\n## Kyrillisch\n\n" + KOPF + z(1, "`b`", "-") + "\n";
  const r = leseZeichenliste(text, "test.md");
  assert.deepEqual(r.varianten.map((v) => v.titel), ["Arabisch", "Kyrillisch"]);
  assert.deepEqual(r.meldungen, []);
});

test("Zeichenliste lesen: Abweichungen werden gemeldet, das Lesen geht weiter", () => {
  const r = lies(z(1, "`a`", "-"), "| 2 | x | y |", z(2, "a, b", "-"), z(3, "`c`", "irgendwas"), z(5, "`d`", "-"));
  assert.equal(r.varianten[0].zeilen.length, 4);
  assert.equal(r.meldungen.length, 4);
  assert.deepEqual(r.meldungen.map((m) => m.zeile), [8, 9, 10, 11]);
  assert.ok(r.meldungen.every((m) => m.datei === "test.md"));
});

test("Zeichenliste lesen: Liste mit anderen Spalten wird als nicht ZL-Z10 gemeldet", () => {
  const text = "# T\n\n| Nr. | Zeichen | IPA | Eingabe | Begr\u00fcndung | Beispiel | Status |\n|---|---|---|---|---|---|---|\n| 1 | a | a | `a` | W | - | Entwurf |\n";
  const r = leseZeichenliste(text, "alt.md");
  assert.equal(r.varianten.length, 0);
  assert.equal(r.meldungen.length, 1);
  assert.match(r.meldungen[0].text, /nicht ZL-Z10/);
});

test("Zeichenliste lesen: Lisu-Zeichenliste ohne Meldungen", () => {
  const datei = path.join(dir, "docs", "urs", "lisu", "lisu-zeichenliste.md");
  assert.ok(fs.existsSync(datei), "Datei fehlt: " + datei);
  const r = leseDatei(datei);
  assert.deepEqual(r.meldungen, []);
  assert.equal(r.varianten.length, 1);
  const zeilen = r.varianten[0].zeilen;
  assert.ok(zeilen.length > 0);
  assert.ok(zeilen.every((x, i) => x.nr === i + 1));
  assert.ok(zeilen.filter((x) => x.regel.art === "regeltyp").every((x) => x.eingaben.length === 0));
});

const THEMA = [
  "# Test", "", "## Kopf", "",
  "- Schema-Id: `tst`", "- Bezeichnung: Test (Schrift)", "- Region: Ostasien", "- Schriftgruppe: Alphabet", "- Richtung: links-nach-rechts", "",
  "## Hinweise", "", "- Erster Hinweis.", "- Zweiter Hinweis.", "",
  "## Regeln", "", "### Regeltyp 11 (Tonziffer)", "", "Ziffer 1 bis 6.", "",
  "## Beispiele", "", "| Eingabe | Ausgabe | Quelle | Status |", "|---|---|---|---|",
  "| `jue5` | \ua4d9\ua4f5 | r12a | Annahme |", "",
].join("\n");
const ersetze = (text, alt, neu) => { assert.ok(text.includes(alt), "Vorlage enth\u00e4lt nicht: " + alt); return text.replace(alt, neu); };
const lies2 = (text) => leseThema(text, "thema.md");

test("Themendatei lesen: alle vier Abschnitte", () => {
  const t = lies2(THEMA);
  assert.deepEqual(t.meldungen, []);
  assert.deepEqual(t.kopf.schemaIds.map((s) => [s.id, s.variante]), [["tst", ""]]);
  assert.equal(t.kopf.bezeichnung, "Test (Schrift)");
  assert.equal(t.kopf.region, "Ostasien");
  assert.equal(t.kopf.schriftgruppe, "Alphabet");
  assert.equal(t.kopf.richtung, "links-nach-rechts");
  assert.equal(t.kopf.puffereinheit, "wort");
  assert.deepEqual(t.kopf.varianten, []);
  assert.equal(t.kopf.variantentitel, null);
  assert.deepEqual(t.hinweise.map((h) => h.text), ["Erster Hinweis.", "Zweiter Hinweis."]);
  assert.deepEqual(t.regeln.map((r) => [r.typ, r.name, r.text]), [[11, "Tonziffer", "Ziffer 1 bis 6."]]);
  assert.deepEqual(t.beispiele.map((b) => [b.eingabe, b.ausgabe, b.quelle, b.status]), [["jue5", "\ua4d9\ua4f5", "r12a", "Annahme"]]);
});

test("Themendatei lesen: Varianten im Kopf", () => {
  const t = lies2(ersetze(THEMA, "- Schema-Id: `tst`", "- Schema-Id: `tst` (Arabisch)\n- Schema-Id: `tsk` (Kyrillisch)"));
  assert.deepEqual(t.meldungen, []);
  assert.deepEqual(t.kopf.schemaIds.map((s) => [s.id, s.variante]), [["tst", "Arabisch"], ["tsk", "Kyrillisch"]]);
});

test("Themendatei lesen: Richtung, Puffereinheit, Varianten und Variantentitel im Kopf (HS-W14)", () => {
  const kopf = "- Richtung: rechts-nach-links\n- Puffereinheit: silbe\n- Variantentitel: Schreibung von q und j\n- Variante: `moschee` (Moschee-System)\n- Variante: `linxia` (Linxia)";
  const t = lies2(ersetze(THEMA, "- Richtung: links-nach-rechts", kopf));
  assert.deepEqual(t.meldungen, []);
  assert.equal(t.kopf.richtung, "rechts-nach-links");
  assert.equal(t.kopf.puffereinheit, "silbe");
  assert.equal(t.kopf.variantentitel, "Schreibung von q und j");
  assert.deepEqual(t.kopf.varianten.map((v) => [v.key, v.name]), [["moschee", "Moschee-System"], ["linxia", "Linxia"]]);
});

test("Themendatei lesen: Kopf, F\u00e4lle f\u00fcr Richtung, Puffereinheit und Variante", () => {
  const ohne = lies2(ersetze(THEMA, "- Richtung: links-nach-rechts\n", ""));
  assert.deepEqual(ohne.meldungen.map((m) => m.text), ["Kopf: Zeile Richtung fehlt"]);
  const falsch = lies2(ersetze(THEMA, "- Richtung: links-nach-rechts", "- Richtung: oben\n- Puffereinheit: satz"));
  assert.equal(falsch.meldungen.length, 2);
  assert.match(falsch.meldungen[0].text, /Richtung nicht lesbar/);
  assert.match(falsch.meldungen[1].text, /Puffereinheit nicht lesbar/);
  const v = lies2(ersetze(THEMA, "- Richtung: links-nach-rechts", "- Richtung: links-nach-rechts\n- Variante: moschee\n- Variante: `a` (A)\n- Variante: `a` (B)"));
  assert.equal(v.meldungen.length, 2);
  assert.match(v.meldungen[0].text, /Variante nicht lesbar/);
  assert.match(v.meldungen[1].text, /kommt mehrfach vor/);
});

test("Themendatei lesen: Sammelzeile im Kopf wird gemeldet", () => {
  const kopf = "- Schema-Id: `tst`, Bezeichnung \"Test\", Region Ostasien";
  const t = lies2(ersetze(THEMA, "- Schema-Id: `tst`\n- Bezeichnung: Test (Schrift)\n- Region: Ostasien\n- Schriftgruppe: Alphabet", kopf));
  const texte = t.meldungen.map((m) => m.text);
  assert.equal(texte.length, 5);
  assert.match(texte[0], /Schema-Id nicht lesbar/);
  assert.equal(t.meldungen[0].zeile, 5);
  for (const f of ["Schema-Id", "Bezeichnung", "Region", "Schriftgruppe"]) assert.ok(texte.some((x) => x === "Kopf: Zeile " + f + " fehlt"), f);
  assert.ok(t.meldungen.every((m) => m.datei === "thema.md"));
});

test("Themendatei lesen: fehlende Abschnitte, Regeln sind optional", () => {
  const ohneRegeln = THEMA.slice(0, THEMA.indexOf("## Regeln")) + THEMA.slice(THEMA.indexOf("## Beispiele"));
  const a = lies2(ohneRegeln);
  assert.deepEqual(a.meldungen, []);
  assert.deepEqual(a.regeln, []);
  const b = lies2("# Test\n\n## Regeln\n\n### Regeltyp 11 (Tonziffer)\n\nText\n");
  assert.deepEqual(b.meldungen.map((m) => m.text), ["Abschnitt Kopf fehlt", "Abschnitt Hinweise fehlt", "Abschnitt Beispiele fehlt"]);
});

test("Themendatei lesen: weitere Abschnitte werden ignoriert", () => {
  const t = lies2(ersetze(THEMA, "## Regeln", "## Entscheidungen\n\n- E1 ignoriert\n\n## Offene Punkte\n\n- ignoriert\n\n## Regeln"));
  assert.deepEqual(t.meldungen, []);
  assert.equal(t.hinweise.length, 2);
});

test("Themendatei lesen: Hinweis mit Folgezeile wird gemeldet", () => {
  const t = lies2(ersetze(THEMA, "- Erster Hinweis.", "- Erster Hinweis.\n  Folgezeile."));
  assert.equal(t.meldungen.length, 1);
  assert.match(t.meldungen[0].text, /ohne Aufz\u00e4hlungszeichen/);
  assert.equal(t.hinweise.length, 2);
});

test("Themendatei lesen: Regeln mit unlesbarer \u00dcberschrift und doppeltem Regeltyp", () => {
  const a = lies2(ersetze(THEMA, "### Regeltyp 11 (Tonziffer)", "### Tonziffer"));
  assert.equal(a.meldungen.length, 2);
  assert.match(a.meldungen[0].text, /\u00dcberschrift nicht lesbar/);
  assert.match(a.meldungen[1].text, /Text ohne Regeltyp-\u00dcberschrift/);
  const b = lies2(ersetze(THEMA, "## Beispiele", "### Regeltyp 11 (Nochmal)\n\n## Beispiele"));
  assert.equal(b.meldungen.length, 1);
  assert.match(b.meldungen[0].text, /kommt mehrfach vor/);
});

test("Themendatei lesen: Beispiele, Fehlerf\u00e4lle und maskiertes Pipe-Zeichen", () => {
  const zeile = "| `jue5` | \ua4d9\ua4f5 | r12a | Annahme |";
  const a = lies2(ersetze(THEMA, zeile, zeile + "\n| `\\|` | x | r | s |"));
  assert.deepEqual(a.meldungen, []);
  assert.deepEqual(a.beispiele.map((b) => b.eingabe), ["jue5", "|"]);
  const b = lies2(ersetze(THEMA, zeile, "| `a`, `b` | x | r | s |\n| a | x | r | s |\n| `c` | | r | s |\n| `d` | x |"));
  assert.equal(b.meldungen.length, 5);
  assert.equal(b.beispiele.length, 0);
  const c = lies2(ersetze(THEMA, "| Eingabe | Ausgabe | Quelle | Status |", "| Eingabe | Ausgabe |"));
  assert.equal(c.meldungen.length, 1);
  assert.match(c.meldungen[0].text, /Kopfzeile erwartet/);
  assert.deepEqual(c.beispiele, []);
});

test("Themendatei lesen: Regeltyp der Zeichenliste fehlt in Regeln", () => {
  const l = lies(z(1, "-", "Regeltyp 11 (Ton)"), z(2, "-", "Regeltyp 11 (Ton)"), z(3, "`a`", "-"));
  const ohne = lies2(ersetze(THEMA, "### Regeltyp 11 (Tonziffer)", "### Regeltyp 5 (Vokalisierung)"));
  const m = pruefeRegeltypen(ohne, l, "thema.md");
  assert.equal(m.length, 1);
  assert.match(m[0].text, /Regeltyp 11 steht in der Zeichenliste \(Zeile 7\)/);
  assert.deepEqual(pruefeRegeltypen(lies2(THEMA), l, "thema.md"), []);
});

test("Themendatei lesen: lisu.md wird gelesen, Abweichungen werden gemeldet", () => {
  const datei = path.join(dir, "docs", "urs", "lisu", "lisu.md");
  assert.ok(fs.existsSync(datei), "Datei fehlt: " + datei);
  const t = leseThemaDatei(datei);
  assert.ok(t.hinweise.length > 0);
  assert.ok(t.meldungen.every((m) => m.datei === datei && Number.isInteger(m.zeile)));
});

const zf = (nr, zeichen) => "| " + nr + " | " + zeichen + " | [b] | b | `b` | - | U+0431 | - | Entwurf (2026-12-19) |";

test("Zeichenliste lesen: Positionsformen mit Beschriftung und leerer Form (HS-W5 (2), (3))", () => {
  const r = lies(zf(1, "Anfang: \u0628; Mitte: \u0640\u0628\u0640; Ende: \u2205"));
  assert.deepEqual(r.meldungen, []);
  const zeile = r.varianten[0].zeilen[0];
  assert.deepEqual(zeile.formen, [
    { name: "Anfang", wert: "\u0628" },
    { name: "Mitte", wert: "\u0640\u0628\u0640" },
    { name: "Ende", wert: "" },
  ]);
  assert.equal(zeile.zeichen, "Anfang: \u0628; Mitte: \u0640\u0628\u0640; Ende: \u2205");
});

test("Zeichenliste lesen: gew\u00f6hnliche Zeichen haben keine Positionsformen", () => {
  const r = lies(zf(1, "\u0431"), zf(2, ";"), zf(3, "Anfang: x"), zf(4, "\u25cc\u0300"));
  assert.deepEqual(r.meldungen, []);
  assert.deepEqual(r.varianten[0].zeilen.map((x) => x.formen), [[], [], [], []]);
  assert.equal(r.varianten[0].zeilen[3].zeichen, "\u0300");
});

const zl = (nr, eingabe, zeichen) => "| " + nr + " | " + zeichen + " | - | - | `" + eingabe + "` | - | - | - | Entwurf (2026-12-20) |";

test("Gross-/Kleinform: verschiedene Ausgaben ergeben exakte Eingaben, ganze Eingabe als Schluessel (HS-W5 (4))", () => {
  const r = lies(zl(1, "sh", "\u0448"), zl(2, "Sh", "\u0428"), zl(3, "SH", "\u0428"), zl(4, "x", "\u0445"));
  assert.deepEqual(r.meldungen, []);
  assert.deepEqual(grossKlein(r.varianten[0]).map((x) => [x.eingabe, x.exakt]), [["sh", true], ["Sh", true], ["SH", true], ["x", false]]);
});

test("Gross-/Kleinform: Einzelform und gleiche Ausgaben bleiben ohne Unterschied (HS-W5 (4))", () => {
  const a = lies(zl(1, "b", "\u0431"));
  assert.deepEqual(grossKlein(a.varianten[0]).map((x) => x.exakt), [false]);
  const b = lies(zl(1, "b", "\u0431"), zl(2, "B", "\u0431"));
  assert.deepEqual(grossKlein(b.varianten[0]).map((x) => x.exakt), [false, false]);
});

test("Gross-/Kleinform: Lisu-Zeichenliste hat keine exakte Eingabe (HS-W5 (4))", () => {
  const datei = path.join(dir, "docs", "urs", "lisu", "lisu-zeichenliste.md");
  assert.ok(fs.existsSync(datei), "Datei fehlt: " + datei);
  const g = grossKlein(leseDatei(datei).varianten[0]);
  assert.ok(g.length > 0);
  assert.ok(g.every((x) => x.exakt === false));
});

test("Themendatei lesen: Variante ohne Unterabschnitt, unbekannter Schluessel, Standardvariante (SS-F43)", () => {
  const kopf = "- Richtung: links-nach-rechts\n- Variante: `std` (Standard)\n- Variante: `alt` (Alternativ)";
  const thema2 = (zusatz) => lies2(ersetze(ersetze(THEMA, "- Richtung: links-nach-rechts", kopf), "Ziffer 1 bis 6.", "Ziffer 1 bis 6." + zusatz));
  const l = leseZeichenliste("# T\n\n## A\n\n" + KOPF + z(1, "`a`", "-") + "\n\n## B\n\n" + KOPF + z(1, "-", "Regeltyp 11 (Ton)") + "\n", "test.md");
  assert.match(pruefeRegeltypen(thema2(""), l, "thema.md")[0].text, /Variante alt\), aber "#### Variante `alt`" fehlt/);
  assert.deepEqual(pruefeRegeltypen(thema2("\n\n#### Variante `alt`\n\nText."), l, "thema.md"), []);
  assert.match(pruefeRegeltypen(thema2("\n\n#### Variante `alt`\n\nT.\n\n#### Variante `x`\n\nT."), l, "thema.md")[0].text, /Variante `x` steht nicht im Kopf/);
  assert.match(pruefeRegeltypen(thema2("\n\n#### Variante `alt`\n\nT.\n\n#### Variante `std`\n\nT."), l, "thema.md")[0].text, /Standardvariante `std` hat keinen Unterabschnitt/);
});
