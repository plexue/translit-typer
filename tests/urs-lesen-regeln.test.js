"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("path");
const { dir } = require("./_helpers");
const { leseThema, leseThemaDatei, leseKontext } = require(path.join(dir, "tools", "urs-lesen.js"));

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

const KONTEXT_KOPF = ["| Eingabe | Nr. | Bedingung (ODER) | Ausgabe |", "|---|---|---|---|"];
const MENGEN = "Mengen (`sets`): `v` = a e i.";

const kontext = (zeilen) => {
  const t = thema(["### Regeltyp 15 (Kontextfunktion)", "", ...zeilen]);
  const meldungen = [];
  const r = leseKontext(t.regeln[0], (zeile, text) => meldungen.push({ zeile, text }));
  return { t, r, meldungen };
};

test("Regeltyp 15 lesen: Mengen und Tabelle (SS-F38, SS-F40)", () => {
  const { t, r, meldungen } = kontext([
    MENGEN, "",
    "Mengen (`sets`), Erg\u00e4nzung (E7): `l` = b p; `d` = a ^ (`^` = Wortanfang).", "",
    ...KONTEXT_KOPF,
    "| `jo`, `yo` | 1 | `wordStart` oder `vowelBefore` = `v` | X |",
    "| `jo`, `yo` | 2 | `charBefore` = q | Y |",
    "| `jo`, `yo` | 3 | (immer) | Z + U+0301 |",
    "| `ya` | 1 | `charsBefore` = `l`; `d` | U+2019 + A |",
    "| `ya` | 2 | (immer) | A |",
    "| `\u00b4` (U+00B4) | 1 | `vowelBefore` = `v` | U+0301 |",
  ]);
  assert.deepEqual(t.meldungen, []);
  assert.deepEqual(meldungen, []);
  const jo = [
    { when: [{ wordStart: true }, { vowelBefore: "v" }], output: "X" },
    { when: [{ charBefore: "q" }], output: "Y" },
    { output: "Z\u0301" },
  ];
  assert.deepEqual(r, {
    sets: { v: "aei", l: "bp", d: "a^" },
    table: {
      jo, yo: jo,
      ya: [{ when: [{ charsBefore: ["l", "d"] }], output: "\u2019A" }, { output: "A" }],
      "\u00b4": [{ when: [{ vowelBefore: "v" }], output: "\u0301" }],
    },
  });
  assert.ok(t.regeln[0].zeilen.every((z) => Number.isInteger(z.zeile)));
});

test("Regeltyp 15 lesen: Fehler werden mit Zeile gemeldet", () => {
  const faelle = [
    [["| `a` | 1 | (immer) | X |", "| `a` | 3 | (immer) | Y |"], /Nr\. 3 statt 2/],
    [["| `a` | 1 | `foo` | X |"], /Bedingung nicht lesbar: `foo`/],
    [["| `a` | 1 | `charBefore` = `nix` | X |"], /Bedingung nicht lesbar: `charBefore` = `nix`/],
    [["| `a` | 1 | (immer) | X |", "", ...KONTEXT_KOPF, "| `a`, `b` | 1 | (immer) | Y |"], /Eingabe a, b kommt mehrfach vor/],
    [["| `a` | 1 | (immer) |"], /Zeile hat 3 statt 4 Spalten/],
    [["| `a` | 1 | (immer) | `X` |"], /Ausgabe nicht lesbar/],
    [["| a | 1 | (immer) | X |"], /Eingabe nicht lesbar: a/],
  ];
  for (const [zeilen, muster] of faelle) {
    const { r, meldungen } = kontext([MENGEN, "", ...KONTEXT_KOPF, ...zeilen]);
    assert.equal(r, null);
    assert.equal(meldungen.length, 1, JSON.stringify(meldungen));
    assert.match(meldungen[0].text, muster);
    assert.ok(Number.isInteger(meldungen[0].zeile));
  }
});

test("Regeltyp 15 lesen: ohne Mengen und Tabelle, unlesbare Menge", () => {
  const a = kontext(["Nur Text."]);
  assert.equal(a.r, null);
  assert.equal(a.meldungen.length, 1);
  assert.match(a.meldungen[0].text, /keine Mengen und keine Tabelle/);
  const b = kontext(["Mengen (`sets`): `v` = ab c."]);
  assert.equal(b.r, null);
  assert.ok(b.meldungen.some((m) => /Menge nicht lesbar/.test(m.text)));
});

test("Regeltyp 15 lesen: ukrainisch.md ohne Meldung (E7, E8, E9, E11, E18)", () => {
  const t = leseThemaDatei(path.join(dir, "docs", "urs", "ukrainisch", "ukrainisch.md"));
  const regel = t.regeln.find((x) => x.typ === 15);
  const meldungen = [];
  const r = leseKontext(regel, (zeile, text) => meldungen.push({ zeile, text }));
  assert.deepEqual(meldungen, []);
  assert.deepEqual(Object.keys(r.sets), ["vokale", "konsonanten", "weich", "labiale", "davor"]);
  assert.deepEqual(r.table.j, [{ when: [{ charBefore: "konsonanten" }], output: "\u044c" }, { output: "\u0439" }]);
  assert.deepEqual(r.table.ya[0], { when: [{ charsBefore: ["labiale", "davor"] }], output: "\u2019\u044f" });
  assert.equal(r.table.yy, undefined);
});

test("Regeln lesen: Unterabschnitt Variante wird je Regeltyp getrennt gelesen (SS-F43, SS-F45)", () => {
  const t = thema(["### Regeltyp 15 (Kontextfunktion)", "", MENGEN, "", ...KONTEXT_KOPF, "| `a` | 1 | (immer) | X |", "", "#### Variante `alt`", "", "Mengen (`sets`): `w` = o p.", "", ...KONTEXT_KOPF, "| `a` | 1 | (immer) | nicht anwenden |"]);
  assert.deepEqual(t.meldungen, []);
  const regel = t.regeln[0];
  assert.deepEqual(Object.keys(regel.varianten), ["alt"]);
  const meldungen = [];
  const std = leseKontext(regel, (zeile, text) => meldungen.push({ zeile, text }));
  const alt = leseKontext(regel.varianten.alt, (zeile, text) => meldungen.push({ zeile, text }));
  assert.deepEqual(meldungen, []);
  assert.deepEqual(std, { sets: { v: "aei" }, table: { a: [{ output: "X" }] } });
  assert.deepEqual(alt, { sets: { w: "op" }, table: { a: [{ output: null }] } });
  assert.ok(Number.isInteger(regel.varianten.alt.zeile));
});

test("Regeln lesen: Variante doppelt oder ohne Regeltyp-Ueberschrift wird gemeldet (SS-F43)", () => {
  const a = thema(["### Regeltyp 15 (Kontextfunktion)", "", "#### Variante `alt`", "", "Text.", "#### Variante `alt`", "", "Text."]);
  assert.equal(a.meldungen.length, 1);
  assert.match(a.meldungen[0].text, /Variante `alt` kommt im Regeltyp 15 mehrfach vor/);
  const b = thema(["#### Variante `alt`", "", "Text."]);
  assert.equal(b.meldungen.length, 2);
  assert.match(b.meldungen[0].text, /Variante ohne Regeltyp/);
});

test("Regeltyp 15 lesen: ukrainisch.md, Variante latynka ohne Meldung (E22, SS-F43, SS-F45)", () => {
  const t = leseThemaDatei(path.join(dir, "docs", "urs", "ukrainisch", "ukrainisch.md"));
  const regel = t.regeln.find((x) => x.typ === 15);
  assert.deepEqual(Object.keys(regel.varianten), ["latynka"]);
  const meldungen = [];
  const r = leseKontext(regel.varianten.latynka, (zeile, text) => meldungen.push({ zeile, text }));
  assert.deepEqual(meldungen, []);
  assert.deepEqual(Object.keys(r.sets), ["vokale", "konsonanten"]);
  assert.deepEqual(r.table.ia, [{ when: [{ charBefore: "konsonanten" }], output: "\u044f" }, { output: null }]);
  assert.deepEqual(r.table["\u010fa"], [{ output: "\u0434\u044f" }]);
  assert.equal(r.table.ja.length, 3);
});

test("Regeltyp 15 lesen: wordUpper und Feste Schreibung (keepCase) (SS-F38, SS-F40)", () => {
  const { t, r, meldungen } = kontext([
    MENGEN, "",
    "Feste Schreibung (`keepCase`): `o`, `u` Nr. 3.", "",
    ...KONTEXT_KOPF,
    "| `o`, `u` | 1 | `wordUpper` | XX |",
    "| `o`, `u` | 2 | `wordStart` | X |",
    "| `o`, `u` | 3 | (immer) | x |",
  ]);
  assert.deepEqual(t.meldungen, []);
  assert.deepEqual(meldungen, []);
  const o = [{ when: [{ wordUpper: true }], output: "XX" }, { when: [{ wordStart: true }], output: "X" }, { output: "x", keepCase: true }];
  assert.deepEqual(r.table, { o, u: o });
});

test("Regeltyp 15 lesen: Feste Schreibung mit Fehler wird mit Zeile gemeldet (SS-F40)", () => {
  const faelle = [
    ["Feste Schreibung (`keepCase`): `o` Nr. 9.", /Feste Schreibung: Eingabe o Nr\. 9 steht nicht in der Tabelle/],
    ["Feste Schreibung (`keepCase`): `q` Nr. 1.", /Feste Schreibung: Eingabe q Nr\. 1 steht nicht in der Tabelle/],
    ["Feste Schreibung (`keepCase`): o Nr. 1.", /Feste Schreibung nicht lesbar/],
  ];
  for (const [zeile, muster] of faelle) {
    const { r, meldungen } = kontext([MENGEN, "", zeile, "", ...KONTEXT_KOPF, "| `o` | 1 | (immer) | x |"]);
    assert.equal(r, null);
    assert.equal(meldungen.length, 1, JSON.stringify(meldungen));
    assert.match(meldungen[0].text, muster);
    assert.ok(Number.isInteger(meldungen[0].zeile));
  }
});
