"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { dir } = require("./_helpers");
const { leseZeichenliste, leseDatei } = require(path.join(dir, "tools", "urs-lesen.js"));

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
