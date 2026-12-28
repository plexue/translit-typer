"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("path");
const { dir } = require("./_helpers");
const fs = require("fs");
const { leseThema, leseThemaDatei, leseKontext, leseAkzentRegeln } = require(path.join(dir, "tools", "urs-lesen.js"));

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

const akzent = (...zeilen) => leseAkzentRegeln(["# Akzent", "", "## Regeln", "", ...zeilen, "", "## Offen", ""].join("\n"), "akzent.md");
const TYP15 = ["### Regeltyp 15 (Kontextfunktion)", "", "Einleitung ohne Schema-Id.", ""];
const AKZ = (id) => ["#### `" + id + "`", "", "Mengen (`sets`): `akzv` = a e.", "", ...KONTEXT_KOPF, "| `\u00b4` | 1 | `vowelBefore` = `akzv` | U+0301 |", ""];

test("Akzentregeln lesen: Unterabschnitte je Schema-Id, gleiche Mengennamen in zwei Ids (E35, E36)", () => {
  const r = akzent(...TYP15, ...AKZ("ru"), ...AKZ("be"));
  assert.deepEqual(r.meldungen, []);
  assert.deepEqual(Object.keys(r.kontext), ["ru", "be"]);
  const erwartet = { sets: { akzv: "ae" }, table: { "\u00b4": [{ when: [{ vowelBefore: "akzv" }], output: "\u0301" }] } };
  assert.deepEqual(r.kontext.ru, erwartet);
  assert.deepEqual(r.kontext.be, erwartet);
});

test("Akzentregeln lesen: Fehler werden mit Zeile gemeldet", () => {
  const treffer = (r, muster) => r.meldungen.some((m) => muster.test(m.text) && Number.isInteger(m.zeile));
  assert.ok(treffer(akzent(...TYP15, ...AKZ("ru"), ...AKZ("ru")), /Schema-Id ru kommt mehrfach vor/));
  assert.ok(treffer(akzent(...TYP15, "#### ru", "", ...AKZ("be")), /Ueberschrift nicht lesbar/));
  assert.ok(treffer(akzent("### Regeltyp 11 (Tonziffer)", "", ...AKZ("be")), /steht nicht unter Regeltyp 15/));
  assert.ok(treffer(akzent(...TYP15, "Nur Text."), /kein Unterabschnitt/));
  assert.ok(treffer(leseAkzentRegeln("# A\n", "a.md"), /Abschnitt Regeln fehlt/));
  const falsch = akzent(...TYP15, ...AKZ("ru").map((x) => x.startsWith("| `\u00b4`") ? "| `\u00b4` | 3 | (immer) | U+0301 |" : x));
  assert.ok(treffer(falsch, /Schema ru, Regeltyp 15: Nr\. 3 statt 1/));
  assert.equal(falsch.kontext.ru, undefined);
});

test("Akzentregeln lesen: akzent-slawisch.md ohne Meldung, fuenf Schriften (E35, E36)", () => {
  const pfad = path.join(dir, "docs", "urs", "akzent-slawisch", "akzent-slawisch.md");
  const r = leseAkzentRegeln(fs.readFileSync(pfad, "utf8"), pfad);
  assert.deepEqual(r.meldungen, []);
  assert.deepEqual(Object.keys(r.kontext).sort(), ["be", "bg", "mk", "ru", "uk"]);
  assert.deepEqual(r.kontext.ru.sets, { akzvokale: "\u0430\u0435\u0451\u0438\u043e\u0443\u044b\u044d\u044e\u044f" });
  assert.ok(r.kontext.uk.table["\u00b4"]);
});

test("Regeltyp 15 lesen: doppelte Backtick-Spanne fuer das Backtick-Zeichen (E35)", () => {
  const { r, meldungen } = kontext([
    MENGEN, "",
    ...KONTEXT_KOPF,
    "| `` ` `` (U+0060) | 1 | `vowelBefore` = `v` | U+0300 |",
    "| `a`, `` `b `` | 1 | (immer) | A |",
  ]);
  assert.deepEqual(meldungen, []);
  assert.deepEqual(r.table, {
    "`": [{ when: [{ vowelBefore: "v" }], output: "\u0300" }],
    a: [{ output: "A" }],
    "`b": [{ output: "A" }],
  });
});
