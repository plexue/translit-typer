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

test("Anfuehrungszeichen: ein Backslash vor dem Anfuehrungszeichen schuetzt es (AZ7)", async () => {
  await lade("qj");
  assert.equal(convert('"a\\"a"', "qj"), O + 'x"x' + C);
  assert.equal(convert('\\"a"', "qj"), '"x"');
  assert.equal(convert('\\"a', "qj"), '"x');
  assert.equal(convert('a\\"\\"a', "qj"), 'x""x');
});

test("Anfuehrungszeichen: ein Zeichen aus dem Privatbereich in der Eingabe bleibt neben einem geschuetzten erhalten (AZ7)", async () => {
  await lade("qk");
  assert.equal(convert('a\ue000\\"', "qk"), 'x\ue000"');
});

test("Anfuehrungszeichen: ohne quotes entfaellt der Backslash wie bisher (AZ7)", async () => {
  await lade("ql", { quotes: undefined });
  assert.equal(convert('\\"a', "ql"), '"x');
});

test("Anfuehrungszeichen: + vor dem Anfuehrungszeichen schuetzt wie ein Backslash, wenn + trennt (AZ8, ER-T11)", async () => {
  await lade("qm");
  assert.equal(convert('"a+"a"', "qm"), O + 'x"x' + C);
  assert.equal(convert('+"a"', "qm"), "+" + O + "x" + C);
  assert.equal(convert('a +"a"', "qm"), "x +" + O + "x" + C);
});

test("Anfuehrungszeichen: in Schemata mit eigener Belegung von + schuetzt nur der Backslash (AZ8, ER-T10)", async () => {
  await lade("nko");
  assert.equal(convert('"a+"a"', "nko"), O + "x+" + C + 'x"');
});

test("Anfuehrungszeichen: << oeffnet und >> schliesst, immer (AZ9)", async () => {
  await lade("qn");
  assert.equal(convert("<<a>>", "qn"), O + "x" + C);
  assert.equal(convert(">>a<<", "qn"), C + "x" + O);
  assert.equal(convert("<<a", "qn"), O + "x");
  assert.equal(convert("a>>", "qn"), "x" + C);
});

test("Anfuehrungszeichen: << und >> zaehlen beim Anfuehrungszeichen nicht mit (AZ11)", async () => {
  await lade("qo");
  assert.equal(convert('"a<<a"', "qo"), O + "x" + O + "x" + C);
  assert.equal(convert('<<a "a" a>>', "qo"), O + "x " + O + "x" + C + " x" + C);
  assert.equal(convert('>>"a"', "qo"), C + O + "x" + C);
});

test("Anfuehrungszeichen: Zeichen aus dem Privatbereich und Backslash-Anfuehrungszeichen neben << und >> (AZ7, AZ9)", async () => {
  await lade("qp");
  assert.equal(convert("\ue000<<a>>\ue001", "qp"), "\ue000" + O + "x" + C + "\ue001");
  assert.equal(convert('\\"<<a>>', "qp"), '"' + O + "x" + C);
});

test("Anfuehrungszeichen: ohne quotes bleiben << und >> unveraendert (AZ9)", async () => {
  await lade("qq", { quotes: undefined });
  assert.equal(convert("<<a>>", "qq"), "<<x>>");
});
