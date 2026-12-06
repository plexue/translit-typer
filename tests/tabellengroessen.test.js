"use strict";
// Feste Groessen der Eingabetabellen (docs/urs-allgemein/tests-konsolidierung.md, E4).
// Eine bewusste Aenderung der Tabelle aendert die Zahl im selben PR wie die zugehoerige URS.
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES } = require(latest("engine"));

// Anzahl der Schluessel in map (und upper, falls vorhanden)
const GROESSEN = {
  bbc: { map: 45 }, shi: { map: 44 }, ks: { map: 57 }, kkar: { map: 43 },
  lep: { map: 52 }, new: { map: 77 }, otk: { map: 60 }, sw: { map: 52 },
  todr: { map: 57 }, ugar: { map: 36 }, xej: { map: 400 }, armi: { map: 22 },
  cprt: { map: 55 }, hung: { map: 59, upper: 59 }, osge: { map: 44, upper: 44 },
  shaw: { map: 51 }, xs: { map: 180 },
};

for (const [id, sizes] of Object.entries(GROESSEN)) {
  test(id + ": Groesse der Eingabetabelle", () => {
    assert.ok(SCHEMES[id], "Schema fehlt");
    for (const [feld, soll] of Object.entries(sizes)) {
      assert.equal(Object.keys(SCHEMES[id][feld] || {}).length, soll, feld);
    }
  });
}
