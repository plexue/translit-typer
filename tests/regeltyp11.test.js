"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { dir } = require("./_helpers");
const { SCHEMES, convert, ladeSchema, schemaCacheLeeren } = require(path.join(dir, "engine.js"));

const lisuJson = JSON.parse(fs.readFileSync(path.join(dir, "src", "schemes", "lisu.json"), "utf8"));
const kopie = (id, aenderung) => Object.assign(JSON.parse(JSON.stringify(lisuJson)), { id }, aenderung || {});
const quelle = (dateien) => (url) => {
  const id = url.replace(/^.*\//, "").replace(/\.json$/, "");
  return dateien[id] ? Promise.resolve(dateien[id]) : Promise.reject(new Error(url + ": HTTP 404"));
};
const laden = async () => {
  schemaCacheLeeren();
  await ladeSchema("lisb", quelle({ lisb: kopie("lisb") }));
};

test("Regeltyp 11: lisu.json wird als regeltyp11 geladen (HS-W13)", async () => {
  await laden();
  assert.equal(SCHEMES.lisb.type, "regeltyp11");
  assert.equal(SCHEMES.lisb.group, "Ostasien");
});

test("Regeltyp 11: Beispiele der URS (E3, E8, E10)", async () => {
  await laden();
  assert.equal(convert("jue5", "lisb"), "\ua4d9\ua4f5\ua4fd");
  assert.equal(convert("c16", "lisb"), "\ua4da\ua4f8\ua4fc");
  assert.equal(convert("chi", "lisb"), "\ua4db\ua4f2");
  assert.equal(convert("li-su", "lisb"), "\ua4e1\ua4f2-\ua4e2\ua4f4");
  assert.equal(convert("zh6", "lisb"), "\ua4e3\ua4fc");
  assert.equal(convert("h4", "lisb"), "\ua4e6\ua4fb");
  assert.equal(convert("hhw", "lisb"), "\ua4e8\ua4ea");
  assert.equal(convert("tsai", "lisb"), "\ua4dd\ua4ee\ua4f2");
  assert.equal(convert("bi26", "lisb"), "\ua4d0\ua4f2\ua4f9\ua4fc");
});

test("Regeltyp 11: yh, Apostroph und Unterstrich (E7, E9) mit Tonziffer dahinter (F7)", async () => {
  await laden();
  assert.equal(convert("yh4", "lisb"), "\u{11fb0}\ua4fb");
  assert.equal(convert("muh'4", "lisb"), "\ua4df\ua4f6\u02bc\ua4fb");
  assert.equal(convert("yi_", "lisb"), "\ua4ec\ua4f2\u02cd");
  assert.equal(convert("muh\u2019", "lisb"), "\ua4df\ua4f6\u02bc");
  assert.equal(convert("y\\h", "lisb"), "\ua4ec\ua4e6");
});

test("Regeltyp 11: Ziffer hinter Ton 5, Ton 6 oder Doppelton bleibt Ziffer (E11)", async () => {
  await laden();
  assert.equal(convert("bi55", "lisb"), "\ua4d0\ua4f2\ua4fd5");
  assert.equal(convert("bi263", "lisb"), "\ua4d0\ua4f2\ua4f9\ua4fc3");
  assert.equal(convert("bi15", "lisb"), "\ua4d0\ua4f2\ua4f8\ua4fd");
  assert.equal(convert("bi45", "lisb"), "\ua4d0\ua4f2\ua4fb\ua4fd");
});

test("Regeltyp 11: Unterdrueckung mit \\ und +, Ziffern ohne Ausloeser bleiben (E4, E10)", async () => {
  await laden();
  assert.equal(convert("bi\\5", "lisb"), "\ua4d0\ua4f2" + "5");
  assert.equal(convert("bi+5", "lisb"), "\ua4d0\ua4f2" + "5");
  assert.equal(convert("bi5\\5", "lisb"), "\ua4d0\ua4f2\ua4fd5");
  assert.equal(convert("5", "lisb"), "5");
  assert.equal(convert("2026", "lisb"), "2026");
  assert.equal(convert("a 5", "lisb"), "\ua4ee 5");
});

test("Regeltyp 11: keine Unterscheidung von Gross- und Kleinschreibung (E5)", async () => {
  await laden();
  assert.equal(convert("BI5", "lisb"), convert("bi5", "lisb"));
  assert.equal(convert("Tsh", "lisb"), convert("tsh", "lisb"));
});

test("Regeltyp 11: fehlende oder falsche rules werden gemeldet", async () => {
  schemaCacheLeeren();
  const rules = (aenderung) => Object.assign({}, lisuJson.rules, aenderung);
  await assert.rejects(ladeSchema("lisc", quelle({ lisc: kopie("lisc", { rules: {} }) })), /rules\.digits/);
  await assert.rejects(ladeSchema("lisd", quelle({ lisd: kopie("lisd", { rules: rules({ after: { chars: "x" } }) }) })), /rules\.after/);
  await assert.rejects(ladeSchema("lise", quelle({ lise: kopie("lise", { rules: rules({ double: { first: "1" } }) }) })), /rules\.double/);
  await assert.rejects(ladeSchema("lisf", quelle({ lisf: kopie("lisf", { rules: rules({ suppress: 5 }) }) })), /rules\.suppress/);
});
