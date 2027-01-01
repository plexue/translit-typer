"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { dir } = require("./_helpers");
const { SCHEMES, convert, ladeSchema, schemaCacheLeeren } = require(path.join(dir, "engine.js"));
const { leseThemaDatei } = require(path.join(dir, "tools", "urs-lesen.js"));

const thaaJson = JSON.parse(fs.readFileSync(path.join(dir, "src", "schemes", "thaa.json"), "utf8"));
const kopie = (id, aenderung) => Object.assign(JSON.parse(JSON.stringify(thaaJson)), { id }, aenderung || {});
const quelle = (dateien) => (url) => {
  const id = url.replace(/^.*\//, "").replace(/\.json$/, "");
  return dateien[id] ? Promise.resolve(dateien[id]) : Promise.reject(new Error(url + ": HTTP 404"));
};
const GLEICH = leseThemaDatei(path.join(dir, "docs", "urs", "dhivehi", "dhivehi.md")).beispiele.map((b) => b.eingabe).concat([
  "Helo", "a e i o u", "kh sh ch ng ny th", "\u00c4pfel \u00f6l \u00fcber \u00df", "123 , ; ?",
  "k\\a", "'a m'", "n'a", "Th Dh Sh S D T Z A N", "Aa", "ey oa ee oo aa", ""
]);

test("Regeltyp 16: thaa.json ergibt wie convertThaana, ausser DV8, DV10, DV13 und DV17 (E93)", async () => {
  schemaCacheLeeren();
  await ladeSchema("thab", quelle({ thab: kopie("thab") }));
  assert.equal(SCHEMES.thab.type, "regeltyp16");
  assert.equal(SCHEMES.thaa.type, "thaana");
  for (const x of GLEICH) assert.equal(convert(x, "thab"), convert(x, "thaa"), JSON.stringify(x));
});

test("Regeltyp 16: gh und zh (DV8), Grossbuchstaben ohne Schluessel (DV10), Aa und Zh (SS-F46)", async () => {
  schemaCacheLeeren();
  await ladeSchema("thab", quelle({ thab: kopie("thab") }));
  assert.equal(convert("gh", "thab"), "\u07a3\u07b0");
  assert.equal(convert("zh", "thab"), "\u07a1\u07b0");
  assert.equal(convert("Gh Zh", "thab"), convert("Gh Zh", "thaa"));
  assert.equal(convert("Zh", "thab"), "\u07a1\u07b0");
  assert.equal(convert("W", "thab"), "\u07a5\u07b0");
  assert.equal(convert("B", "thab"), "\u0784\u07b0");
  assert.equal(convert("Helo World 123", "thab"), convert("Helo world 123", "thaa"));
  assert.equal(convert("Aa", "thab"), "\u07a2\u07a6");
});

test("Regeltyp 16: Vornasalierung n' und m' vor b, d, dh, g (DV13); davor Sukun (DV12)", async () => {
  schemaCacheLeeren();
  await ladeSchema("thab", quelle({ thab: kopie("thab") }));
  assert.equal(convert("kan'du", "thab"), "\u0786\u07a6\u0782\u0791\u07aa");
  assert.equal(convert("m'bi", "thab"), "\u0782\u0784\u07a8");
  assert.equal(convert("n'dhi", "thab"), "\u0782\u078b\u07a8");
  assert.equal(convert("n'ga", "thab"), "\u0782\u078e\u07a6");
  assert.equal(convert("m'", "thab"), "\u0789\u07b0\u0787\u07b0");
});

test("Regeltyp 16: Verdopplung (DV17)", async () => {
  schemaCacheLeeren();
  await ladeSchema("thab", quelle({ thab: kopie("thab") }));
  assert.equal(convert("raajje", "thab"), "\u0783\u07a7\u0787\u07b0\u0796\u07ac");
  assert.equal(convert("nn", "thab"), "\u0782\u07b0\u0782\u07b0");
  assert.equal(convert("mm", "thab"), "\u0782\u07b0\u0789\u07b0");
  assert.equal(convert("nnb", "thab"), "\u0782\u07b0\u0782\u07b0\u0784\u07b0");
  assert.equal(convert("ttt", "thab"), "\u0787\u07b0\u0793\u07b0\u0793\u07b0");
  assert.equal(convert("t\\t", "thab"), "\u0793\u07b0\u0793\u07b0");
  assert.equal(convert("tta", "thab"), "\u0787\u07b0\u0793\u07a6");
  assert.equal(convert("att", "thab"), "\u0787\u07a6\u0787\u07b0\u0793\u07b0");
  assert.equal(convert("dhdh", "thab"), "\u0787\u07b0\u078b\u07b0");
  assert.equal(convert("ThTh", "thab"), "\u0787\u07b0\u0798\u07b0");
});

test("Regeltyp 16: n' vor verdoppeltem Konsonanten ohne Vornasalierung (DV17)", async () => {
  schemaCacheLeeren();
  await ladeSchema("thab", quelle({ thab: kopie("thab") }));
  assert.equal(convert("n'bb", "thab"), "\u0782\u07b0\u0787\u07b0\u0787\u07b0\u0784\u07b0");
  assert.equal(convert("n'b", "thab"), "\u0782\u0784\u07b0");
});

test("Regeltyp 16: fehlende oder falsche rules werden gemeldet", async () => {
  schemaCacheLeeren();
  await assert.rejects(ladeSchema("thac", quelle({ thac: kopie("thac", { rules: {} }) })), /rules\.consonants/);
  const rules = Object.assign({}, thaaJson.rules, { prenasal: { char: "x" } });
  await assert.rejects(ladeSchema("thad", quelle({ thad: kopie("thad", { rules }) })), /rules\.prenasal/);
  const rulesD = Object.assign({}, thaaJson.rules, { doubling: { char: "x" } });
  await assert.rejects(ladeSchema("thae", quelle({ thae: kopie("thae", { rules: rulesD }) })), /rules\.doubling/);
});
