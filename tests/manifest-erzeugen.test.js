"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { dir } = require("./_helpers");
const { SCHEMA_VERSION, leseSchemaliste, erzeugeManifest, erzeugeDatei, serialisiere } = require(path.join(dir, "tools", "manifest-erzeugen.js"));
const schemaErzeugen = require(path.join(dir, "tools", "schema-erzeugen.js"));

const TESTLISTE = [
  "# L", "", "## Regionen", "", "| Nr. | Name |", "|---|---|", "| 1 | Ostasien |", "| 2 | Afrika |", "",
  "## Schriftgruppen", "", "| Nr. | Name |", "|---|---|", "| 1 | Alphabet |", "| 2 | Weitere Schriften |", "",
  "## Schemata", "", "| Nr. | Id | Region | Schriftgruppe |", "|---|---|---|---|",
  "| 1 | `aa` | Ostasien | Alphabet |", "| 2 | `bb` | Afrika | Alphabet |", "| 3 | `cc` | Afrika | Weitere Schriften |", "",
].join("\n");
const TAB = { aa: ["Ostasien", "Alphabet"], bb: ["Afrika", "Alphabet"], cc: ["Afrika", "Weitere Schriften"] };
const sch = (id, o = {}) => {
  const t = TAB[id] || ["Afrika", "Alphabet"];
  return { datei: id + ".json", schema: Object.assign({ id, label: id.toUpperCase(), region: t[0], scriptGroup: t[1], schemaVersion: SCHEMA_VERSION }, o) };
};
const hat = (r, muster) => r.manifest === null && r.meldungen.some((m) => muster.test(m.text));

test("Schemaliste lesen: Regionen, Schriftgruppen und Schemata in Tabellenreihenfolge (SL1, SL2)", () => {
  const l = leseSchemaliste(TESTLISTE);
  assert.deepEqual(l.meldungen, []);
  assert.deepEqual(l.regions, ["Ostasien", "Afrika"]);
  assert.deepEqual(l.scriptGroups, ["Alphabet", "Weitere Schriften"]);
  assert.deepEqual(l.schemata.map((s) => s.id), ["aa", "bb", "cc"]);
  assert.equal(l.schemata[2].region, "Afrika");
  assert.equal(l.schemata[2].scriptGroup, "Weitere Schriften");
});

test("Schemaliste lesen: Fehler werden gemeldet (SL1)", () => {
  const meldet = (text, muster) => assert.ok(leseSchemaliste(text).meldungen.some((m) => muster.test(m.text)), String(muster));
  meldet(TESTLISTE.replace("| 2 | Afrika |", "| 2 | Ostasien |"), /kommt mehrfach vor/);
  meldet(TESTLISTE.replace("| 2 | `bb` | Afrika |", "| 2 | `bb` | Mars |"), /Mars/);
  meldet(TESTLISTE.replace("| 3 | `cc` | Afrika | Weitere Schriften |", "| 3 | `cc` | Afrika |"), /falsche Spaltenzahl/);
  meldet(TESTLISTE.replace("## Schemata", "## Andere"), /Tabelle Schemata fehlt/);
  meldet(TESTLISTE.replace("`aa`", "aa"), /Backticks/);
  meldet(TESTLISTE.replace("| Nr. | Id | Region | Schriftgruppe |", "| Nr. | Id | Gebiet | Schriftgruppe |"), /Kopfzeile/);
  meldet(TESTLISTE.replace("| 3 | `cc` |", "| 3 | `aa` |"), /kommt mehrfach vor/);
});

test("Manifest erzeugen: schemes in Tabellenreihenfolge, nur mit Schemadatei (SS-F33)", () => {
  const r = erzeugeManifest(leseSchemaliste(TESTLISTE), [sch("cc"), sch("aa")]);
  assert.deepEqual(r.meldungen, []);
  assert.deepEqual(Object.keys(r.manifest), ["schemaVersion", "schemes", "regions", "scriptGroups"]);
  assert.deepEqual(r.manifest.schemes.map((s) => s.id), ["aa", "cc"]);
  assert.deepEqual(Object.keys(r.manifest.schemes[0]), ["id", "label", "region", "scriptGroup"]);
  assert.equal(r.manifest.schemes[1].label, "CC");
  assert.deepEqual(r.manifest.regions, ["Ostasien", "Afrika"]);
  assert.deepEqual(r.manifest.scriptGroups, ["Alphabet", "Weitere Schriften"]);
  assert.equal(r.manifest.schemaVersion, SCHEMA_VERSION);
});

test("Manifest erzeugen: Abweichungen werden gemeldet, kein Manifest (SL3, HS-W3, SS-F12)", () => {
  const l = leseSchemaliste(TESTLISTE);
  assert.ok(hat(erzeugeManifest(l, [sch("zz")]), /steht nicht in der Tabelle Schemata/));
  assert.ok(hat(erzeugeManifest(l, [sch("aa", { region: "Afrika" })]), /region weicht ab/));
  assert.ok(hat(erzeugeManifest(l, [sch("aa", { scriptGroup: "Weitere Schriften" })]), /scriptGroup weicht ab/));
  assert.ok(hat(erzeugeManifest(l, [sch("aa", { schemaVersion: 99 })]), /schemaVersion/));
  assert.ok(hat(erzeugeManifest(l, [sch("aa", { label: "" })]), /label fehlt/));
  assert.ok(hat(erzeugeManifest(l, [{ datei: "xx.json", schema: sch("aa").schema }]), /Dateinamen/));
  assert.ok(hat(erzeugeManifest(l, [{ datei: "aa.json", schema: null }]), /kein Objekt/));
});

test("Manifest serialisieren: zwei Leerzeichen, Zeichen direkt, Zeilenende (E12)", () => {
  assert.equal(serialisiere({ a: [1] }), '{\n  "a": [\n    1\n  ]\n}\n');
  assert.ok(serialisiere({ a: "\u00e4" }).includes("\u00e4"));
});

const LISTE_PFAD = path.join(dir, "docs", "urs", "schemaliste", "schemaliste.md");
const SCHEMES = path.join(dir, "src", "schemes");
const MANIFEST = path.join(SCHEMES, "manifest.json");
const LISU_THEMA = path.join(dir, "docs", "urs", "lisu", "lisu.md");

test("Manifest: src/schemes/manifest.json entspricht der Schemaliste und den Schemadateien (HS-W3, SS-F33)", () => {
  assert.ok(fs.existsSync(MANIFEST), "Datei fehlt: " + MANIFEST);
  const r = erzeugeDatei(LISTE_PFAD, SCHEMES);
  assert.deepEqual(r.meldungen, []);
  assert.equal(fs.readFileSync(MANIFEST, "utf8"), serialisiere(r.manifest));
});

test("Manifest: jede Schemadatei steht im Manifest und stimmt mit ihrem Eintrag \u00fcberein (SS-F12, SS-F16, SS-F33)", () => {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
  const ids = fs.readdirSync(SCHEMES).filter((f) => f.endsWith(".json") && f !== "manifest.json").map((f) => f.slice(0, -5)).sort();
  assert.deepEqual(manifest.schemes.map((s) => s.id).sort(), ids);
  assert.ok(ids.includes("lisu"));
  for (const e of manifest.schemes) {
    const s = JSON.parse(fs.readFileSync(path.join(SCHEMES, e.id + ".json"), "utf8"));
    assert.deepEqual(e, { id: s.id, label: s.label, region: s.region, scriptGroup: s.scriptGroup });
    assert.equal(s.schemaVersion, manifest.schemaVersion);
    assert.ok(manifest.regions.includes(e.region), e.id);
    assert.ok(manifest.scriptGroups.includes(e.scriptGroup), e.id);
  }
});

test("Manifest: schemaVersion ist die Version, die der Schema-Generator schreibt (SS-F4, SS-F13)", () => {
  assert.equal(schemaErzeugen.erzeugeDatei(LISU_THEMA).schema.schemaVersion, SCHEMA_VERSION);
});
