"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs"), path = require("path");
const { latest } = require("./_helpers");
const { SCHEMES, REGIONS, SCRIPTGROUPS, EXAMPLES } = require(latest("engine"));
const golden = JSON.parse(fs.readFileSync(path.join(__dirname, "golden.json"), "utf8"));
const PROBES = ["Hello World 123", "Äpfel öl über ß", "kh sh ch ng ny th", "a e i o u", ""];
const ids = Object.keys(SCHEMES);

test("Jedes Schema erfüllt die einheitliche Schnittstelle", () => {
  for (const id of ids) {
    const sc = SCHEMES[id];
    assert.equal(sc.id, id, id + ": id");
    assert.equal(typeof sc.label, "string", id + ": label");
    assert.equal(typeof sc.rtl, "boolean", id + ": rtl");
    assert.equal(typeof sc.vertical, "boolean", id + ": vertical");
    assert.equal(typeof sc.convert, "function", id + ": convert");
  }
});

test("Jedes Schema steht in genau einer Region und einem Schriftsystem", () => {
  for (const [name, groups] of [["REGIONS", REGIONS], ["SCRIPTGROUPS", SCRIPTGROUPS]]) {
    const seen = {};
    for (const g of groups) for (const id of g.ids) {
      assert.ok(SCHEMES[id], name + ": unbekannte ID " + id);
      assert.equal(seen[id], undefined, name + ": doppelt " + id);
      seen[id] = g.name;
    }
    for (const id of ids) assert.ok(seen[id], name + ": fehlt " + id);
  }
});

test("Leere Eingabe ergibt leere Ausgabe, kein Schema wirft bei Randfällen", () => {
  for (const id of ids) {
    assert.equal(SCHEMES[id].convert(""), "", id + ": leer");
    for (const p of PROBES) assert.equal(typeof SCHEMES[id].convert(p), "string", id + ": " + p);
  }
});

test("Beispiele sind vorhanden und ergeben nichtleere Ausgabe", () => {
  for (const id of ids) {
    const ex = EXAMPLES[id] || [];
    assert.ok(ex.length > 0, id + ": keine Beispiele");
    for (const e of ex) assert.ok(SCHEMES[id].convert(e).length > 0, id + ": " + e);
  }
});

test("Regressionstest gegen golden.json", () => {
  const diffs = [];
  for (const id of ids) {
    [...(EXAMPLES[id] || []), ...PROBES].forEach((x, i) => {
      const want = golden[id] && golden[id][i], got = SCHEMES[id].convert(x);
      if (want !== got) diffs.push(id + " | " + JSON.stringify(x) + " | erwartet " + want + " | erhalten " + got);
    });
  }
  assert.deepEqual(diffs.slice(0, 10), [], diffs.length + " Abweichung(en)");
});
