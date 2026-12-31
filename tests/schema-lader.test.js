"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { dir } = require("./_helpers");
const { SCHEMES, convert, convOptions, ladeSchema, schemaBereit, schemaCacheLeeren } = require(path.join(dir, "engine.js"));

const ukJson = JSON.parse(fs.readFileSync(path.join(dir, "src", "schemes", "uk.json"), "utf8"));
const kopie = (id, aenderung) => Object.assign(JSON.parse(JSON.stringify(ukJson)), { id }, aenderung || {});
const quelle = (dateien, aufrufe) => (url) => {
  aufrufe.push(url);
  const name = url.replace(/^.*\//, "");
  if (name === "manifest.json") {
    return Promise.resolve({ schemaVersion: 1, schemes: Object.keys(dateien).map((id) => ({ id, label: id })).concat([{ id: "kein", label: "kein", builtin: true }]) });
  }
  const id = name.replace(/\.json$/, "");
  return dateien[id] ? Promise.resolve(dateien[id]) : Promise.reject(new Error(url + ": HTTP 404"));
};

test("Lader: Standard und Variante latynka aus der Schemadatei (E83)", async () => {
  schemaCacheLeeren();
  const holen = quelle({ ukl: kopie("ukl") }, []);
  await schemaBereit("ukl", holen);
  assert.equal(convert("zdorovya", "ukl"), "\u0437\u0434\u043e\u0440\u043e\u0432\u2019\u044f");
  const lat = convOptions("ukl", false, "latynka");
  assert.deepEqual(lat, { variant: "latynka" });
  assert.equal(convert("\u010das", "ukl", lat), "\u0447\u0430\u0441");
  assert.equal(convert("\u0142atynka", "ukl", lat), "\u043b\u0430\u0442\u0438\u043d\u043a\u0430");
  assert.notEqual(convert("\u010das", "ukl"), "\u0447\u0430\u0441");
});

test("Lader: eine unbekannte Variante gilt wie der Standard", async () => {
  schemaCacheLeeren();
  await schemaBereit("ukm", quelle({ ukm: kopie("ukm") }, []));
  assert.equal(convert("zdorovya", "ukm", { variant: "gibtesnicht" }), convert("zdorovya", "ukm"));
});

test("Lader: Ladefehler nennen Kennung und Grund, ein zweiter Versuch ist moeglich", async () => {
  schemaCacheLeeren();
  await assert.rejects(ladeSchema("ukn", quelle({}, [])), /ukn.*HTTP 404/);
  await ladeSchema("ukn", quelle({ ukn: kopie("ukn") }, []));
  assert.ok(SCHEMES.ukn);
});

test("Lader: falsche Kennung, neue Schemaversion und Regeltyp 16 ohne passende rules werden abgewiesen (E12, E60)", async () => {
  schemaCacheLeeren();
  await assert.rejects(ladeSchema("uko", quelle({ uko: kopie("andere") }, [])), /gehoert nicht/);
  await assert.rejects(ladeSchema("ukp", quelle({ ukp: kopie("ukp", { schemaVersion: 2 }) }, [])), /Datei: 2, Editor: 1/);
  await assert.rejects(ladeSchema("ukq", quelle({ ukq: kopie("ukq", { ruleType: 16 }) }, [])), /Regeltyp 16: rules\.consonants/);
});

test("schemaBereit: Schriften im Code und builtin-Eintraege laden nichts (E85)", async () => {
  schemaCacheLeeren();
  const aufrufe = [];
  const holen = quelle({ ukr: kopie("ukr") }, aufrufe);
  await schemaBereit("ru", holen);
  assert.deepEqual(aufrufe, []);
  await schemaBereit("kein", holen);
  assert.equal(SCHEMES.kein, undefined);
  assert.deepEqual(aufrufe, ["src/schemes/manifest.json"]);
  await schemaBereit("ukr", holen);
  assert.ok(SCHEMES.ukr);
  assert.deepEqual(aufrufe, ["src/schemes/manifest.json", "src/schemes/ukr.json"]);
});
