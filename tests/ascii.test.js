"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const EXTENSIONS = new Set([".js", ".html", ".css"]);
const SKIP_DIRS = new Set([".git", "node_modules", "previous-versions", "docs", "icons", "tests", "tools"]);

// Bestand mit bekannten Verstoessen: Pfad (relativ zum Wurzelverzeichnis, mit "/")
// und die Hoechstzahl der Nicht-ASCII-Zeichen. Die Zahlen duerfen nur sinken;
// ist eine Datei sauber, wird der Eintrag entfernt.
const ALTLASTEN = {
  "core.js": 6,
  "engine.js": 22530,
  "index.html": 320,
  "script.js": 47,
  "src/00-cyrillic-basis.js": 268,
  "src/00a-greek.js": 75,
  "src/00b-kartvelian-armenian.js": 85,
  "src/01-indic.js": 195,
  "src/02-vietnamese.js": 16,
  "src/03-thai-lao.js": 137,
  "src/04-cyrillic-more.js": 414,
  "src/05-syllabic.js": 914,
  "src/06-hangul.js": 48,
  "src/07-kana.js": 249,
  "src/08-tifinagh.js": 58,
  "src/09-nko.js": 82,
  "src/10-adlam.js": 5,
  "src/11-vai.js": 360,
  "src/12-bamum.js": 85,
  "src/13-osmanya.js": 40,
  "src/14-bassa.js": 43,
  "src/15-garay.js": 40,
  "src/16-coptic.js": 39,
  "src/17-mende.js": 322,
  "src/19-meroitic.js": 94,
  "src/20-hieroglyphs.js": 1092,
  "src/21-philippine.js": 83,
  "src/22-nusantara.js": 183,
  "src/22a-batak.js": 38,
  "src/23-myanmar-khmer.js": 119,
  "src/24-tai.js": 142,
  "src/25-near-east.js": 357,
  "src/26-tibetan.js": 86,
  "src/27-sinhala.js": 77,
  "src/28-mongolian-yi.js": 1368,
  "src/29-perso-arabic.js": 581,
  "src/29a-sindhi-shahmukhi.js": 368,
  "src/29b-arebica.js": 67,
  "src/29c-kitab.js": 70,
  "src/29d-perso-vowels.js": 26,
  "src/29e-arabic-b.js": 46,
  "src/30-historic-europe.js": 552,
  "src/31-bopomofo-lisu.js": 156,
  "src/32-cyrillic-kartvelian.js": 597,
  "src/32a-kartvelian.js": 59,
  "src/33-south-asia-more.js": 7,
  "src/33a-cyrillic-v65.js": 1504,
  "src/34-regions.js": 3,
  "src/35-scriptgroups.js": 5,
  "src/35a-xsampa.js": 97,
  "src/35b-western-armenian.js": 55,
  "src/35c-ottoman.js": 135,
  "src/35d-tsakonian.js": 25,
  "src/35e-jawi-pegon.js": 326,
  "src/35f-wolofal.js": 59,
  "src/35g-hausa-ajami.js": 67,
  "src/35h-meetei-mayek.js": 15,
  "src/35i-shavian.js": 2,
  "src/35j-old-hungarian.js": 5,
  "src/35k-osage.js": 3,
  "src/35l-hungarian-extra.js": 2,
  "src/35m-xiaoerjing.js": 1922,
  "src/35s-newa.js": 102,
  "src/35t-lepcha.js": 69,
  "src/35v-old-turkic.js": 1,
  "src/35w-imperial-aramaic.js": 5,
  "src/35x-cypriot.js": 2,
  "src/36-examples-a.js": 509,
  "src/37-notes-a.js": 3880,
  "src/38-examples-b.js": 62,
  "src/39-notes-b.js": 1134,
  "src/39a-sd-pnb-texts.js": 399,
  "src/39b-arebica-texts.js": 107,
  "src/39c-kitab-texts.js": 114,
  "src/39d-xsampa-texts.js": 56,
  "src/39e-hyw-texts.js": 45,
  "src/39f-ottoman-texts.js": 227,
  "src/39g-tsakonian-texts.js": 83,
  "src/39h-jawipegon-texts.js": 333,
  "src/39i-rejang-lontara-texts.js": 54,
  "src/39j-wolofal-texts.js": 91,
  "src/39k-hausa-texts.js": 84,
  "src/39l-meetei-texts.js": 99,
  "src/39m-shavian-texts.js": 24,
  "src/39n-hungarian-texts.js": 46,
  "src/39o-osage-texts.js": 45,
  "src/39p-notes-short.js": 555,
  "src/39q-notes-arabic-b.js": 1,
  "src/39r-notes-hungarian.js": 2,
  "src/39s-el-texts.js": 87,
  "src/40-examples-extra.js": 2,
  "src/40a-examples-v65.js": 76,
  "src/40b-examples-arabic-b.js": 2,
  "src/40c-texts-v180.js": 120,
  "src/40d-texts-brahmi.js": 6,
  "src/40e-texts-lepcha.js": 11,
  "src/40f-texts-batak.js": 24,
  "src/40g-texts-sonstige.js": 42,
  "src/40h-texts-v181.js": 16,
  "src/41-context.js": 42,
  "src/45-telex-engine.js": 30,
  "src/46-malayalam.js": 15,
  "src/47-interface.js": 4,
  "src/47c-tsakonian-register.js": 2,
  "src/47h-vowels-register.js": 1,
  "src/47j-arabic-b-register.js": 1,
  "src/48-punctuation.js": 41,
  "src/49-generic.js": 7,
  "src/50-helpers.js": 1,
  "src/50a-examples-merged.js": 3,
  "style.css": 5,
};

function collect(dir, out) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) collect(path.join(dir, entry.name), out);
    } else if (EXTENSIONS.has(path.extname(entry.name))) {
      out.push(path.join(dir, entry.name));
    }
  }
  return out;
}

function findNonAscii(file) {
  const found = [];
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    let col = 0;
    for (const ch of line) {
      col += 1;
      const cp = ch.codePointAt(0);
      if (cp > 0x7f) {
        found.push("Zeile " + (i + 1) + ", Spalte " + col + ": U+" +
          cp.toString(16).toUpperCase().padStart(4, "0"));
      }
    }
  });
  return found;
}

const files = collect(ROOT, []).map((f) => ({
  file: f,
  rel: path.relative(ROOT, f).split(path.sep).join("/"),
}));

test("Code-Dateien enthalten nur ASCII (Rest als Unicode-Codepoints)", () => {
  const errors = [];
  for (const { file, rel } of files) {
    const hits = findNonAscii(file);
    const erlaubt = Object.prototype.hasOwnProperty.call(ALTLASTEN, rel) ? ALTLASTEN[rel] : 0;
    if (hits.length > erlaubt) {
      errors.push(rel + " (" + hits.length + " Zeichen, erlaubt " + erlaubt + "), erste: " +
        hits.slice(0, 3).join("; "));
    }
  }
  assert.deepEqual(errors, [], "Nicht-ASCII-Zeichen gefunden:\n" + errors.join("\n"));
});

test("ALTLASTEN: jeder Eintrag existiert und ist auf dem aktuellen Stand", () => {
  const errors = [];
  for (const rel of Object.keys(ALTLASTEN)) {
    const entry = files.find((f) => f.rel === rel);
    if (!entry) { errors.push(rel + ": Datei nicht gefunden, Eintrag entfernen"); continue; }
    const n = findNonAscii(entry.file).length;
    if (n === 0) errors.push(rel + ": ist sauber, Eintrag entfernen");
    else if (n < ALTLASTEN[rel]) errors.push(rel + ": nur noch " + n + " Zeichen, Eintrag auf " + n + " senken");
  }
  assert.deepEqual(errors, [], errors.join("\n"));
});
