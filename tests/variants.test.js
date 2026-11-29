"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, EXAMPLES, EXAMPLE_TEXTS, pickVariant, convOptions } = require(latest("engine"));

const VARS = [{ key: "std", label: "Standard" }, { key: "alt", label: "Alternative" }];
function withVariants(id, fn) {
  const sc = SCHEMES[id], oldV = sc.variants, oldT = sc.variantTitle;
  sc.variantTitle = "Test"; sc.variants = VARS;
  try { fn(); } finally {
    if (oldV === undefined) delete sc.variants; else sc.variants = oldV;
    if (oldT === undefined) delete sc.variantTitle; else sc.variantTitle = oldT;
  }
}

test("Varianten: pickVariant liefert gültige Wahl, sonst die Standardvariante", () => {
  assert.equal(pickVariant("ru", "alt"), "");
  withVariants("ru", () => {
    assert.equal(pickVariant("ru", "alt"), "alt");
    assert.equal(pickVariant("ru", "std"), "std");
    assert.equal(pickVariant("ru", ""), "std");
    assert.equal(pickVariant("ru", "gibtsnicht"), "std");
  });
  assert.equal(pickVariant("zzz", "alt"), "");
});

test("Varianten: convOptions setzt variant nur bei Nicht-Standard, vowels nur bei vocalize", () => {
  assert.deepEqual(convOptions("ru", false, ""), {});
  assert.deepEqual(convOptions("ru", true, "alt"), {});
  assert.deepEqual(convOptions("fa", true, ""), { vowels: true });
  assert.deepEqual(convOptions("fa", false, ""), {});
  withVariants("ru", () => {
    assert.deepEqual(convOptions("ru", false, "std"), {});
    assert.deepEqual(convOptions("ru", false, "alt"), { variant: "alt" });
    assert.deepEqual(convOptions("ru", true, "alt"), { variant: "alt" });
  });
  withVariants("fa", () => {
    assert.deepEqual(convOptions("fa", true, "alt"), { vowels: true, variant: "alt" });
    assert.deepEqual(convOptions("fa", true, "std"), { vowels: true });
  });
  assert.deepEqual(convOptions("zzz", true, "alt"), {});
});

test("Varianten: Schriften ohne Varianten und ohne vocalize bekommen nie Optionen", () => {
  for (const id of Object.keys(SCHEMES)) {
    const sc = SCHEMES[id];
    if (sc.variants || sc.vocalize) continue;
    assert.deepEqual(convOptions(id, true, "alt"), {}, id);
  }
});

test("EXAMPLE_TEXTS: ein Text je Schema, aus den Beispielen mit Zeilenumbruch zusammengesetzt", () => {
  for (const id of Object.keys(SCHEMES)) {
    assert.equal(EXAMPLE_TEXTS[id], (EXAMPLES[id] || []).join("\n"), id);
    assert.ok(EXAMPLE_TEXTS[id].length > 0, id + ": leer");
  }
});

test("EXAMPLE_TEXTS: Umwandlung gleicht der zeilenweisen Umwandlung der Einzelbeispiele", () => {
  const diffs = [];
  for (const id of Object.keys(SCHEMES)) {
    const want = (EXAMPLES[id] || []).map((e) => SCHEMES[id].convert(e)).join("\n");
    if (SCHEMES[id].convert(EXAMPLE_TEXTS[id]) !== want) diffs.push(id);
  }
  assert.deepEqual(diffs.slice(0, 20), [], diffs.length + " Schrift(en) wandeln den Zeilenumbruch anders um");
});
