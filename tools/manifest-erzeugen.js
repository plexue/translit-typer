"use strict";
const fs = require("fs"), path = require("path");

const SCHEMA_VERSION = 1;
const root = path.join(__dirname, "..");
const LISTE = path.join(root, "docs", "urs", "schemaliste", "schemaliste.md");
const SCHEMES = path.join(root, "src", "schemes");
const ZIEL = path.join(SCHEMES, "manifest.json");

function zellen(zeile) {
  const t = zeile.trim();
  return t.slice(1, t.endsWith("|") ? -1 : t.length).split("|").map((c) => c.trim());
}

function leseTabelle(zeilen, titel, kopf, meld) {
  const start = zeilen.findIndex((z) => z.trim() === "## " + titel);
  if (start < 0) { meld(1, "Tabelle " + titel + " fehlt (SL1)"); return []; }
  const rows = [];
  let kopfGelesen = false;
  for (let i = start + 1; i < zeilen.length && !zeilen[i].startsWith("## "); i++) {
    if (!zeilen[i].trim().startsWith("|")) continue;
    const c = zellen(zeilen[i]);
    if (!kopfGelesen) {
      kopfGelesen = true;
      if (c.join(" | ") !== kopf.join(" | ")) { meld(i + 1, "Tabelle " + titel + ": Kopfzeile " + kopf.join(" | ") + " erwartet"); return rows; }
      continue;
    }
    if (c.every((x) => x !== "" && x.replace(/-/g, "") === "")) continue;
    if (c.length !== kopf.length) { meld(i + 1, "Tabelle " + titel + ": falsche Spaltenzahl (" + c.length + " statt " + kopf.length + ")"); continue; }
    rows.push({ zeile: i + 1, c });
  }
  if (!kopfGelesen) meld(start + 1, "Tabelle " + titel + " ohne Kopfzeile");
  return rows;
}

function leseSchemaliste(text) {
  const meldungen = [];
  const meld = (zeile, t) => meldungen.push({ zeile, text: t });
  const zeilen = text.split("\n");
  const namen = (titel) => {
    const out = [];
    for (const r of leseTabelle(zeilen, titel, ["Nr.", "Name"], meld)) {
      if (out.includes(r.c[1])) meld(r.zeile, "Tabelle " + titel + ": Name " + r.c[1] + " kommt mehrfach vor");
      else out.push(r.c[1]);
    }
    return out;
  };
  const regions = namen("Regionen"), scriptGroups = namen("Schriftgruppen");
  const schemata = [];
  for (const r of leseTabelle(zeilen, "Schemata", ["Nr.", "Id", "Bezeichnung", "Region", "Schriftgruppe"], meld)) {
    const roh = r.c[1];
    const id = roh.length > 2 && roh.startsWith("`") && roh.endsWith("`") ? roh.slice(1, -1) : "";
    if (!id || id.includes(" ") || id.includes("`")) { meld(r.zeile, "Tabelle Schemata: Id " + roh + " nicht in Backticks"); continue; }
    if (schemata.some((s) => s.id === id)) { meld(r.zeile, "Tabelle Schemata: Id " + id + " kommt mehrfach vor"); continue; }
    if (!r.c[2]) meld(r.zeile, "Tabelle Schemata: Bezeichnung fehlt bei Id " + id + " (SL6)");
    if (!regions.includes(r.c[3])) meld(r.zeile, "Tabelle Schemata: Region " + r.c[3] + " steht nicht in der Tabelle Regionen");
    if (!scriptGroups.includes(r.c[4])) meld(r.zeile, "Tabelle Schemata: Schriftgruppe " + r.c[4] + " steht nicht in der Tabelle Schriftgruppen");
    schemata.push({ id, label: r.c[2], region: r.c[3], scriptGroup: r.c[4], zeile: r.zeile });
  }
  return { regions, scriptGroups, schemata, meldungen };
}

function erzeugeManifest(liste, schemas) {
  const meldungen = liste.meldungen.map((m) => ({ datei: "schemaliste.md", zeile: m.zeile, text: m.text }));
  const meld = (datei, text) => meldungen.push({ datei, zeile: 1, text });
  const nachId = new Map();
  for (const { datei, schema } of schemas) {
    if (!schema || typeof schema !== "object" || Array.isArray(schema)) { meld(datei, "Schemadatei ist kein Objekt"); continue; }
    if (schema.id !== datei.slice(0, -5)) meld(datei, "id " + schema.id + " passt nicht zum Dateinamen (SS-F12)");
    const eintrag = liste.schemata.find((s) => s.id === schema.id);
    if (!eintrag) { meld(datei, "Id " + schema.id + " steht nicht in der Tabelle Schemata (SL2)"); continue; }
    for (const f of ["region", "scriptGroup"]) {
      if (schema[f] !== eintrag[f]) meld(datei, f + " weicht ab: Schemadatei " + schema[f] + ", Tabelle " + eintrag[f] + " (SL3)");
    }
    if (schema.schemaVersion !== SCHEMA_VERSION) meld(datei, "schemaVersion " + schema.schemaVersion + " statt " + SCHEMA_VERSION + " (HS-W3)");
    if (typeof schema.label !== "string" || !schema.label) meld(datei, "label fehlt (SS-F16)");
    else if (schema.label !== eintrag.label) meld(datei, "label weicht ab: Schemadatei " + schema.label + ", Tabelle " + eintrag.label + " (SL6)");
    nachId.set(schema.id, schema);
  }
  const schemes = [];
  for (const s of liste.schemata) {
    const sc = nachId.get(s.id);
    if (sc) schemes.push({ id: sc.id, label: sc.label, region: sc.region, scriptGroup: sc.scriptGroup });
    else schemes.push({ id: s.id, label: s.label, region: s.region, scriptGroup: s.scriptGroup, builtin: true });
  }
  if (meldungen.length) return { manifest: null, meldungen };
  return { manifest: { schemaVersion: SCHEMA_VERSION, schemes, regions: liste.regions, scriptGroups: liste.scriptGroups }, meldungen };
}

function ladeSchemas(dir) {
  const schemas = [], meldungen = [];
  const dateien = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".json") && f !== "manifest.json").sort() : [];
  for (const datei of dateien) {
    try { schemas.push({ datei, schema: JSON.parse(fs.readFileSync(path.join(dir, datei), "utf8")) }); }
    catch (e) { meldungen.push({ datei, zeile: 1, text: "JSON nicht lesbar: " + e.message }); }
  }
  return { schemas, meldungen };
}

function serialisiere(manifest) {
  return JSON.stringify(manifest, null, 2) + "\n";
}

function erzeugeDatei(listePfad, schemesDir) {
  const liste = leseSchemaliste(fs.readFileSync(listePfad, "utf8"));
  const geladen = ladeSchemas(schemesDir);
  const r = erzeugeManifest(liste, geladen.schemas);
  const meldungen = geladen.meldungen.concat(r.meldungen);
  return { manifest: meldungen.length ? null : r.manifest, meldungen, liste };
}

module.exports = { SCHEMA_VERSION, leseSchemaliste, erzeugeManifest, erzeugeDatei, serialisiere };

if (require.main === module) {
  const gruen = (s) => "\u001b[32m" + s + "\u001b[0m", rot = (s) => "\u001b[31m" + s + "\u001b[0m";
  const pruefen = process.argv.includes("--check");
  const r = erzeugeDatei(LISTE, SCHEMES);
  if (r.meldungen.length || !r.manifest) {
    console.log(rot("Manifest: " + r.meldungen.length + " Meldung(en), keine Datei erzeugt"));
    for (const m of r.meldungen) console.log(rot("  " + m.datei + " Zeile " + m.zeile + ": " + m.text));
    process.exit(1);
  }
  const text = serialisiere(r.manifest);
  const rel = path.relative(root, ZIEL);
  if (pruefen) {
    const gleich = fs.existsSync(ZIEL) && fs.readFileSync(ZIEL, "utf8") === text;
    console.log(gleich ? gruen("OK: " + rel + " entspricht der Schemaliste und den Schemadateien") : rot("ABWEICHUNG: " + rel + " entspricht nicht der Schemaliste und den Schemadateien"));
    process.exit(gleich ? 0 : 1);
  }
  fs.mkdirSync(SCHEMES, { recursive: true });
  fs.writeFileSync(ZIEL, text, "utf8");
  console.log(gruen(rel + " geschrieben (" + r.manifest.schemes.length + " Schemata, " + r.manifest.regions.length + " Regionen, " + r.manifest.scriptGroups.length + " Schriftgruppen)"));
}
