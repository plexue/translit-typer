"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("path");
const { dir } = require("./_helpers");
const { SCHEMES, convert, ladeSchema, schemaCacheLeeren } = require(path.join(dir, "engine.js"));

const rules = { marks: { "?": "\u055e", "!": "\u055c", "^": "\u055b" }, vowels: "\u0561\u0565\u0567\u056b\u0578\u0585", script: "Armenian", suppress: "\\" };
const def = (id, aenderung) => Object.assign({
  id, label: id, region: "Kaukasus", scriptGroup: "Georgisch und Armenisch", schemaVersion: 1, bufferUnit: "wort",
  map: { a: "\u0561", e: "\u0565", y: "\u0568", k: "\u056f", t: "\u057f", o: "\u0578", u: "\u0582", ou: "\u0578\u0582" },
  ruleType: 13, rules
}, aenderung || {});
const quelle = (dateien) => (url) => {
  const id = url.replace(/^.*\//, "").replace(/\.json$/, "");
  return dateien[id] ? Promise.resolve(dateien[id]) : Promise.reject(new Error(url + ": HTTP 404"));
};
const lade = async (id, aenderung) => {
  schemaCacheLeeren();
  await ladeSchema(id, quelle({ [id]: def(id, aenderung) }));
};

test("Regeltyp 13: Zeichen steht hinter dem letzten Vokal des Wortes (A7, A17)", async () => {
  await lade("r13a");
  assert.equal(SCHEMES.r13a.type, "regeltyp13");
  assert.equal(convert("kat?", "r13a"), "\u056f\u0561\u055e\u057f");
  assert.equal(convert("kat!", "r13a"), "\u056f\u0561\u055c\u057f");
  assert.equal(convert("kat^", "r13a"), "\u056f\u0561\u055b\u057f");
  assert.equal(convert("kate?", "r13a"), "\u056f\u0561\u057f\u0565\u055e");
  assert.equal(convert("kat? kot!", "r13a"), "\u056f\u0561\u055e\u057f \u056f\u0578\u055c\u057f");
});

test("Regeltyp 13: bei ou sitzt das Zeichen auf dem ersten Buchstaben, vor dem zweiten (A14)", async () => {
  await lade("r13b");
  assert.equal(convert("kou?", "r13b"), "\u056f\u0578\u055e\u0582");
  assert.equal(convert("kout?", "r13b"), "\u056f\u0578\u055e\u0582\u057f");
});

test("Regeltyp 13: ohne Vokal steht das Zeichen am Wortende, der Laut y zaehlt nicht als Vokal (A17)", async () => {
  await lade("r13c");
  assert.equal(convert("ktk?", "r13c"), "\u056f\u057f\u056f\u055e");
  assert.equal(convert("kyt?", "r13c"), "\u056f\u0568\u057f\u055e");
});

test("Regeltyp 13: Zeichen ohne Wort der Schrift davor bleiben unveraendert", async () => {
  await lade("r13d");
  assert.equal(convert("?", "r13d"), "?");
  assert.equal(convert("12?", "r13d"), "12?");
  assert.equal(convert("kat ?", "r13d"), "\u056f\u0561\u057f ?");
});

test("Regeltyp 13: Backslash vor dem Zeichen unterdrueckt es, sonst entfaellt der Backslash wie bisher (W14)", async () => {
  await lade("r13e");
  assert.equal(convert("kat\\?", "r13e"), "\u056f\u0561\u057f?");
  assert.equal(convert("kat\\!", "r13e"), "\u056f\u0561\u057f!");
  assert.equal(convert("kat\\^", "r13e"), "\u056f\u0561\u057f^");
  assert.equal(convert("\\?", "r13e"), "?");
  assert.equal(convert("k\\at?", "r13e"), "\u056f\u0561\u055e\u057f");
  assert.equal(convert("kat\\?\ue000", "r13e"), "\u056f\u0561\u057f?\ue000");
});

test("Regeltyp 13: fehlende oder falsche rules und Varianten werden gemeldet (SS-F47)", async () => {
  schemaCacheLeeren();
  await assert.rejects(ladeSchema("r13f", quelle({ r13f: def("r13f", { rules: {} }) })), /rules\.marks/);
  await assert.rejects(ladeSchema("r13g", quelle({ r13g: def("r13g", { rules: Object.assign({}, rules, { vowels: "" }) }) })), /rules\.vowels/);
  await assert.rejects(ladeSchema("r13h", quelle({ r13h: def("r13h", { rules: Object.assign({}, rules, { script: "Gibtesnicht" }) }) })), /rules\.script ist keine Schrift/);
  await assert.rejects(ladeSchema("r13i", quelle({ r13i: def("r13i", { variants: [{ key: "x", label: "X", map: {} }] }) })), /Varianten/);
});
