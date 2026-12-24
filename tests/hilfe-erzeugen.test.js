"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs"), path = require("path");
const { dir } = require("./_helpers");
const { zellen } = require("../tools/urs-lesen.js");
const { erzeugeDatei } = require("../tools/hilfe-erzeugen.js");

const THEMA = path.join(dir, "docs", "urs", "imperial-aramaic", "imperial-aramaic.md");
const r = erzeugeDatei(THEMA, "de");

function tabelle(text, ueberschrift) {
  const md = text.split("\n");
  const rows = [];
  for (let i = md.indexOf(ueberschrift) + 4; i < md.length && md[i].startsWith("|"); i++) rows.push(zellen(md[i]));
  return rows;
}

test("Hilfeseite armi: URS ohne Meldungen", () => {
  assert.deepEqual(r.meldungen, []);
  assert.ok(r.text);
});

test("Hilfeseite armi: Tabelle entspricht der Zeichenliste", () => {
  const zeilen = r.liste.varianten[0].zeilen;
  const tab = tabelle(r.text, "## Umwandlungstabelle");
  assert.equal(tab.length, zeilen.length);
  zeilen.forEach((z, i) => assert.deepEqual(tab[i], [z.eingaben.length ? z.eingaben.join(", ") : "-", z.zeichen, z.ipa, z.beispiel]));
});

test("Hilfeseite armi: Schnellstart sind die ersten drei Beispiele, Hinweise stehen vollst\u00e4ndig da", () => {
  const tab = tabelle(r.text, "## Schnellstart");
  assert.deepEqual(tab, r.thema.beispiele.slice(0, 3).map((b) => [b.eingabe, b.ausgabe]));
  for (const h of r.thema.hinweise) assert.ok(r.text.includes("- " + h.text + "\n"));
});

test("Hilfeseite armi: docs/help/de/naher-osten/imperial-aramaic.md entspricht der URS", () => {
  assert.ok(fs.existsSync(r.ziel), "Datei fehlt: node tools/hilfe-erzeugen.js docs/urs/imperial-aramaic/imperial-aramaic.md");
  assert.equal(fs.readFileSync(r.ziel, "utf8").replace(/\r\n/g, "\n"), r.text);
});
