"use strict";
// Editor: Leerzeichenfolge im Puffer, Thai E69 und Editor E77 (docs/urs/thai/thai.md, docs/urs/editor/editor.md)
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const esbuild = require("esbuild");
const { latest } = require("./_helpers");
const { SCHEMES } = require(latest("engine"));

const file = path.join(__dirname, "..", "tools", "editor", "auswahl.js");
const mod = { exports: {} };
new Function("module", "exports", esbuild.transformSync(fs.readFileSync(file, "utf8"), { format: "cjs" }).code)(mod, mod.exports);
const { spaceRun } = mod.exports;
const ZW = "\u200B";

function tippe(doc, n, conv) {
  let d = doc;
  for (let i = 0; i < n; i++) {
    const r = spaceRun(d, conv);
    d = d.slice(0, d.length - r.old.length) + r.ins;
  }
  return d;
}

for (const id of ["th", "thp"]) {
  test("E77: " + id + ": getippte Leerzeichen ergeben dasselbe wie convert (E69)", () => {
    const conv = (t) => SCHEMES[id].convert(t);
    assert.equal(tippe("", 1, conv), ZW);
    assert.equal(tippe("", 2, conv), " ");
    assert.equal(tippe("", 3, conv), "  ");
    for (let n = 1; n <= 6; n++) assert.equal(tippe("", n, conv), conv(" ".repeat(n)), String(n));
  });
}

test("E77: Text vor den Leerzeichen bleibt unveraendert", () => {
  const conv = (t) => SCHEMES.thp.convert(t);
  assert.equal(tippe("abc", 1, conv), "abc" + ZW);
  assert.equal(tippe("abc", 2, conv), "abc ");
});

test("E77: Schriften ohne Regel (lo) liefern null", () => {
  assert.equal(spaceRun("", (t) => SCHEMES.lo.convert(t)), null);
});
