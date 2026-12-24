"use strict";
// Erzeugt die Hilfeseite einer Schrift aus ihrer URS (HS-W1, HS-W2, HS-W10; Issue #661):
//   docs/help/<sprache>/<region>/<thema>.md
// Quellen: <thema>.md (Kopf, Hinweise, Beispiele) und <thema>-zeichenliste.md (Tabelle).
// Aufruf: node tools/hilfe-erzeugen.js <thema.md> ... [--check]
const fs = require("fs"), path = require("path");
const { leseThemaDatei, leseDatei, pruefeRegeltypen } = require("./urs-lesen.js");

const root = path.join(__dirname, "..");

const REGION_DIR = {
  "Osteuropa": "osteuropa", "Wolga und Ural": "wolga-und-ural", "Balkan und S\u00fcdeuropa": "balkan-und-suedeuropa",
  "Historisches Europa": "historisches-europa", "Kaukasus": "kaukasus", "Naher Osten": "naher-osten", "Sibirien": "sibirien",
  "Zentralasien": "zentralasien", "Ostasien": "ostasien", "S\u00fcdasien": "suedasien", "S\u00fcdostasien": "suedostasien",
  "Afrika": "afrika", "Nordamerika": "nordamerika"
};
const RICHTUNG = { "links-nach-rechts": "links nach rechts", "rechts-nach-links": "rechts nach links", "vertikal": "vertikal" };

const LANGS = {
  de: {
    region: "Region", dir: "Schreibrichtung", status: "Status der Zeichenliste", asOf: "Stand", mixed: "gemischt",
    quick: "Schnellstart", table: "Umwandlungstabelle", notes: "Hinweise",
    input: "Eingabe", output: "Ausgabe", sign: "Zeichen", ipa: "IPA", example: "Beispiel",
    gen: "Erzeugt mit tools/hilfe-erzeugen.js aus der URS. Nicht von Hand \u00e4ndern."
  }
};

const esc = (s) => String(s).replace(/\|/g, "\\|");

function statusUndStand(zeilen) {
  const status = new Set(), daten = [];
  for (const z of zeilen) {
    const m = /^([^\s(]+)(?:\s*\((\d{4}-\d{2}-\d{2})\))?/.exec(z.status);
    if (!m) continue;
    status.add(m[1]);
    if (m[2]) daten.push(m[2]);
  }
  return { status: [...status], stand: daten.sort().pop() || "" };
}

const eingabeZelle = (z) => z.eingaben.length ? z.eingaben.join(", ") : (z.regel && z.regel.art === "regeltyp" ? z.regel.text : "-");

function seite(thema, liste, lang) {
  const L = LANGS[lang], k = thema.kopf, meldungen = [];
  if (liste.varianten.length !== 1) meldungen.push("Zeichenliste: genau ein Abschnitt erwartet, gefunden " + liste.varianten.length + " (Varianten werden noch nicht erzeugt, HS-W10)");
  if (thema.beispiele.length < 3) meldungen.push("Beispiele: mindestens drei Zeilen f\u00fcr den Schnellstart erwartet (HP-L4), gefunden " + thema.beispiele.length);
  if (meldungen.length) return { text: null, meldungen };
  const zeilen = liste.varianten[0].zeilen;
  const s = statusUndStand(zeilen);
  const st = (s.status.length === 1 ? s.status[0] : L.mixed) + (s.stand ? ", " + L.asOf + " " + s.stand : "");
  const out = ["# " + k.bezeichnung, "",
    "- " + L.region + ": " + k.region,
    "- " + L.dir + ": " + (RICHTUNG[k.richtung] || k.richtung),
    "- " + L.status + ": " + st, "",
    "## " + L.quick, "", "| " + L.input + " | " + L.output + " |", "|---|---|"];
  for (const b of thema.beispiele.slice(0, 3)) out.push("| " + esc(b.eingabe) + " | " + esc(b.ausgabe) + " |");
  out.push("", "## " + L.table, "", "| " + [L.input, L.sign, L.ipa, L.example].join(" | ") + " |", "|---|---|---|---|");
  for (const z of zeilen) out.push("| " + [eingabeZelle(z), z.zeichen, z.ipa, z.beispiel].map(esc).join(" | ") + " |");
  out.push("", "## " + L.notes, "");
  for (const h of thema.hinweise) out.push("- " + h.text);
  out.push("", "<!-- " + L.gen + " -->", "");
  return { text: out.join("\n"), meldungen };
}

function erzeugeDatei(themaPfad, lang) {
  const thema = leseThemaDatei(themaPfad);
  const listePfad = themaPfad.replace(/\.md$/, "-zeichenliste.md");
  const meldungen = thema.meldungen.slice();
  let liste = { varianten: [], meldungen: [] };
  if (fs.existsSync(listePfad)) {
    liste = leseDatei(listePfad);
    meldungen.push(...liste.meldungen, ...pruefeRegeltypen(thema, liste, themaPfad));
  } else meldungen.push({ datei: listePfad, zeile: 1, text: "Zeichenliste fehlt" });
  const rd = REGION_DIR[thema.kopf.region];
  if (!rd) meldungen.push({ datei: themaPfad, zeile: 1, text: "Region ohne Ordnername: " + thema.kopf.region });
  const r = meldungen.length ? { text: null, meldungen: [] } : seite(thema, liste, lang);
  for (const t of r.meldungen) meldungen.push({ datei: themaPfad, zeile: 1, text: t });
  const ziel = rd ? path.join(root, "docs", "help", lang, rd, path.basename(themaPfad, ".md") + ".md") : null;
  return { thema, liste, ziel, text: meldungen.length ? null : r.text, meldungen };
}

module.exports = { seite, erzeugeDatei, REGION_DIR };

if (require.main === module) {
  const gruen = (s) => "\u001b[32m" + s + "\u001b[0m", rot = (s) => "\u001b[31m" + s + "\u001b[0m";
  const args = process.argv.slice(2);
  const pruefen = args.includes("--check");
  const dateien = args.filter((a) => a !== "--check");
  if (!dateien.length) { console.log(rot("Aufruf: node tools/hilfe-erzeugen.js <thema.md> ... [--check]")); process.exit(2); }
  let fehler = 0;
  for (const d of dateien) {
    for (const lang of Object.keys(LANGS)) {
      const r = erzeugeDatei(d, lang);
      if (r.meldungen.length || !r.text) {
        console.log(rot(d + ": " + r.meldungen.length + " Meldung(en), keine Hilfeseite erzeugt"));
        for (const m of r.meldungen) console.log(rot("  " + path.basename(m.datei) + " Zeile " + m.zeile + ": " + m.text));
        fehler += Math.max(1, r.meldungen.length);
        continue;
      }
      const rel = path.relative(root, r.ziel);
      const cur = fs.existsSync(r.ziel) ? fs.readFileSync(r.ziel, "utf8").replace(/\r\n/g, "\n") : null;
      const gleich = cur === r.text;
      if (pruefen) {
        console.log(gleich ? gruen("OK: " + rel + " entspricht der URS") : rot("ABWEICHUNG: " + rel + " entspricht nicht der URS"));
        if (!gleich) fehler++;
      } else if (gleich) {
        console.log(gruen(rel + " unver\u00e4ndert"));
      } else {
        fs.mkdirSync(path.dirname(r.ziel), { recursive: true });
        fs.writeFileSync(r.ziel, r.text, "utf8");
        console.log(gruen(rel + " geschrieben"));
      }
    }
  }
  process.exit(fehler ? 1 : 0);
}
