"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { dir, latest } = require("./_helpers");
const { SCHEMA_VERSION, leseSchemaliste, erzeugeManifest, erzeugeDatei, serialisiere } = require(path.join(dir, "tools", "manifest-erzeugen.js"));
const schemaErzeugen = require(path.join(dir, "tools", "schema-erzeugen.js"));
const engine = require(latest("engine"));

const TESTLISTE = [
  "# L", "", "## Regionen", "", "| Nr. | Name |", "|---|---|", "| 1 | Ostasien |", "| 2 | Afrika |", "",
  "## Schriftgruppen", "", "| Nr. | Name |", "|---|---|", "| 1 | Alphabet |", "| 2 | Weitere Schriften |", "",
  "## Schemata", "", "| Nr. | Id | Bezeichnung | Region | Schriftgruppe |", "|---|---|---|---|---|",
  "| 1 | `aa` | AA | Ostasien | Alphabet |", "| 2 | `bb` | BB | Afrika | Alphabet |", "| 3 | `cc` | CC | Afrika | Weitere Schriften |", "",
].join("\n");
const TAB = { aa: ["Ostasien", "Alphabet"], bb: ["Afrika", "Alphabet"], cc: ["Afrika", "Weitere Schriften"] };
const sch = (id, o = {}) => {
  const t = TAB[id] || ["Afrika", "Alphabet"];
  return { datei: id + ".json", schema: Object.assign({ id, label: id.toUpperCase(), region: t[0], scriptGroup: t[1], schemaVersion: SCHEMA_VERSION }, o) };
};
const hat = (r, muster) => r.manifest === null && r.meldungen.some((m) => muster.test(m.text));

test("Schemaliste lesen: Regionen, Schriftgruppen und Schemata in Tabellenreihenfolge (SL1, SL2, SL6)", () => {
  const l = leseSchemaliste(TESTLISTE);
  assert.deepEqual(l.meldungen, []);
  assert.deepEqual(l.regions, ["Ostasien", "Afrika"]);
  assert.deepEqual(l.scriptGroups, ["Alphabet", "Weitere Schriften"]);
  assert.deepEqual(l.schemata.map((s) => s.id), ["aa", "bb", "cc"]);
  assert.equal(l.schemata[2].label, "CC");
  assert.equal(l.schemata[2].region, "Afrika");
  assert.equal(l.schemata[2].scriptGroup, "Weitere Schriften");
});

test("Schemaliste lesen: Fehler werden gemeldet (SL1, SL6)", () => {
  const meldet = (text, muster) => assert.ok(leseSchemaliste(text).meldungen.some((m) => muster.test(m.text)), String(muster));
  meldet(TESTLISTE.replace("| 2 | Afrika |", "| 2 | Ostasien |"), /kommt mehrfach vor/);
  meldet(TESTLISTE.replace("| 2 | `bb` | BB | Afrika |", "| 2 | `bb` | BB | Mars |"), /Mars/);
  meldet(TESTLISTE.replace("| 3 | `cc` | CC | Afrika | Weitere Schriften |", "| 3 | `cc` | CC | Afrika |"), /falsche Spaltenzahl/);
  meldet(TESTLISTE.replace("## Schemata", "## Andere"), /Tabelle Schemata fehlt/);
  meldet(TESTLISTE.replace("`aa`", "aa"), /Backticks/);
  meldet(TESTLISTE.replace("| Nr. | Id | Bezeichnung | Region | Schriftgruppe |", "| Nr. | Id | Name | Region | Schriftgruppe |"), /Kopfzeile/);
  meldet(TESTLISTE.replace("| 3 | `cc` |", "| 3 | `aa` |"), /kommt mehrfach vor/);
  meldet(TESTLISTE.replace("| 2 | `bb` | BB |", "| 2 | `bb` |  |"), /Bezeichnung fehlt/);
});

test("Manifest erzeugen: alle Ids der Tabelle in Tabellenreihenfolge, ohne Schemadatei mit builtin (SS-F34)", () => {
  const r = erzeugeManifest(leseSchemaliste(TESTLISTE), [sch("cc"), sch("aa")]);
  assert.deepEqual(r.meldungen, []);
  assert.deepEqual(Object.keys(r.manifest), ["schemaVersion", "schemes", "regions", "scriptGroups"]);
  assert.deepEqual(r.manifest.schemes.map((s) => s.id), ["aa", "bb", "cc"]);
  assert.deepEqual(Object.keys(r.manifest.schemes[0]), ["id", "label", "region", "scriptGroup"]);
  assert.deepEqual(r.manifest.schemes[1], { id: "bb", label: "BB", region: "Afrika", scriptGroup: "Alphabet", builtin: true });
  assert.ok(!("builtin" in r.manifest.schemes[0]) && !("builtin" in r.manifest.schemes[2]));
  assert.deepEqual(r.manifest.regions, ["Ostasien", "Afrika"]);
  assert.deepEqual(r.manifest.scriptGroups, ["Alphabet", "Weitere Schriften"]);
  assert.equal(r.manifest.schemaVersion, SCHEMA_VERSION);
});

test("Manifest erzeugen: Abweichungen werden gemeldet, kein Manifest (SL3, SL6, HS-W3, SS-F12)", () => {
  const l = leseSchemaliste(TESTLISTE);
  assert.ok(hat(erzeugeManifest(l, [sch("zz")]), /steht nicht in der Tabelle Schemata/));
  assert.ok(hat(erzeugeManifest(l, [sch("aa", { region: "Afrika" })]), /region weicht ab/));
  assert.ok(hat(erzeugeManifest(l, [sch("aa", { scriptGroup: "Weitere Schriften" })]), /scriptGroup weicht ab/));
  assert.ok(hat(erzeugeManifest(l, [sch("aa", { label: "X" })]), /label weicht ab/));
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

test("Manifest: src/schemes/manifest.json entspricht der Schemaliste und den Schemadateien (HS-W3, SS-F34)", () => {
  assert.ok(fs.existsSync(MANIFEST), "Datei fehlt: " + MANIFEST);
  const r = erzeugeDatei(LISTE_PFAD, SCHEMES);
  assert.deepEqual(r.meldungen, []);
  assert.equal(fs.readFileSync(MANIFEST, "utf8"), serialisiere(r.manifest));
});

test("Manifest: Eintraege mit Schemadatei stimmen mit ihr ueberein, builtin-Eintraege haben keine (SS-F12, SS-F16, SS-F17, SS-F34)", () => {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
  const ids = fs.readdirSync(SCHEMES).filter((f) => f.endsWith(".json") && f !== "manifest.json").map((f) => f.slice(0, -5)).sort();
  assert.deepEqual(manifest.schemes.filter((s) => !s.builtin).map((s) => s.id).sort(), ids);
  assert.ok(ids.includes("lisu"));
  for (const e of manifest.schemes) {
    assert.ok(manifest.regions.includes(e.region), e.id);
    assert.ok(manifest.scriptGroups.includes(e.scriptGroup), e.id);
    if (e.builtin) { assert.equal(e.builtin, true); assert.ok(!ids.includes(e.id), e.id); continue; }
    const s = JSON.parse(fs.readFileSync(path.join(SCHEMES, e.id + ".json"), "utf8"));
    assert.deepEqual(e, { id: s.id, label: s.label, region: s.region, scriptGroup: s.scriptGroup });
    assert.equal(s.schemaVersion, manifest.schemaVersion);
  }
});

test("Manifest: schemaVersion ist die Version, die der Schema-Generator schreibt (SS-F4, SS-F13)", () => {
  assert.equal(schemaErzeugen.erzeugeDatei(LISU_THEMA).schema.schemaVersion, SCHEMA_VERSION);
});

test("Manifest: Ids, Bezeichnung, Region und Schriftgruppe sind gleich dem Code der Engine (SL3, SL4, SL6)", () => {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
  assert.deepEqual(manifest.schemes.map((s) => s.id).sort(), Object.keys(engine.SCHEMES).sort());
  const region = {}, gruppe = {};
  for (const g of engine.REGIONS) for (const id of g.ids) region[id] = g.name;
  for (const g of engine.SCRIPTGROUPS) for (const id of g.ids) gruppe[id] = g.name;
  const diffs = [];
  for (const e of manifest.schemes) {
    const sc = engine.SCHEMES[e.id];
    if (!sc) continue;
    if (sc.label !== e.label) diffs.push(e.id + ": label " + sc.label + " statt " + e.label);
    if (region[e.id] !== e.region) diffs.push(e.id + ": Region " + region[e.id] + " statt " + e.region);
    if (gruppe[e.id] !== e.scriptGroup) diffs.push(e.id + ": Schriftgruppe " + gruppe[e.id] + " statt " + e.scriptGroup);
  }
  assert.deepEqual(diffs.slice(0, 10), [], diffs.length + " Abweichung(en)");
});
