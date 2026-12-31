"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("path");
const { dir } = require("./_helpers");
const { convert, ladeSchema, schemaCacheLeeren } = require(path.join(dir, "engine.js"));

const def = (id, aenderung) => Object.assign({
  id, label: id, region: "Test", scriptGroup: "Test", schemaVersion: 1, bufferUnit: "wort",
  quotes: { open: "\u00ab", close: "\u00bb" }, map: { a: "x" }
}, aenderung || {});
const quelle = (dateien) => (url) => {
  const id = url.replace(/^.*\//, "").replace(/\.json$/, "");
  return dateien[id] ? Promise.resolve(dateien[id]) : Promise.reject(new Error(url + ": HTTP 404"));
};
const lade = async (id, aenderung) => {
  schemaCacheLeeren();
  await ladeSchema(id, quelle({ [id]: def(id, aenderung) }));
};
const O = "\u00ab", C = "\u00bb";

test("Anfuehrungszeichen: ein Paar wird zu open und close (AZ3)", async () => {
  await lade("qa");
  assert.equal(convert('"a"', "qa"), O + "x" + C);
  assert.equal(convert('"a" "a"', "qa"), O + "x" + C + " " + O + "x" + C);
});

test("Anfuehrungszeichen: zwei hintereinander ergeben ein ASCII-Anfuehrungszeichen (AZ2)", async () => {
  await lade("qb");
  assert.equal(convert('a""a', "qb"), 'x"x');
  assert.equal(convert('""', "qb"), '"');
});

test("Anfuehrungszeichen: Zeile von links lesen, Beispiel aus AZ5", async () => {
  await lade("qc");
  assert.equal(convert('"a""a"', "qc"), O + 'x"x' + C);
  assert.equal(convert('"a"""', "qc"), O + 'x"' + C);
});

test("Anfuehrungszeichen: ein einzelnes ohne Partner in der Zeile bleibt unveraendert (AZ5)", async () => {
  await lade("qd");
  assert.equal(convert('"a', "qd"), '"x');
  assert.equal(convert('a"', "qd"), 'x"');
  assert.equal(convert('"a" "a', "qd"), O + "x" + C + ' "x');
  assert.equal(convert('"""', "qd"), '""');
});

test("Anfuehrungszeichen: jede Zeile fuer sich (AZ5)", async () => {
  await lade("qe");
  assert.equal(convert('"a\n"a"', "qe"), '"x\n' + O + "x" + C);
});

test("Anfuehrungszeichen: ohne quotes bleibt alles unveraendert (AZ4)", async () => {
  await lade("qf", { quotes: undefined });
  assert.equal(convert('"a"', "qf"), '"x"');
  assert.equal(convert('""', "qf"), '""');
});

test("Anfuehrungszeichen: falsche quotes werden vom Lader gemeldet (SS-F48)", async () => {
  schemaCacheLeeren();
  await assert.rejects(ladeSchema("qg", quelle({ qg: def("qg", { quotes: { open: "", close: C } }) })), /quotes/);
  await assert.rejects(ladeSchema("qh", quelle({ qh: def("qh", { quotes: "ab" }) })), /quotes/);
  await assert.rejects(ladeSchema("qi", quelle({ qi: def("qi", { quotes: { open: O } }) })), /quotes/);
});
