"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, REGIONS, SCRIPTGROUPS, EXAMPLES, NOTES, convert, convOptions } = require(latest("engine"));
const x = (t, variant) => SCHEMES.xej.convert(t, variant ? { variant } : undefined);
const Z = "\u200C";

test("Xiao'erjing: Silben, Tonzeichen und Tonzahlen", () => {
  assert.equal(x("ba"), "\u0628\u064E\u0627");
  assert.equal(x("ma3"), "\u0645\u064E\u0627");
  assert.equal(x("m\u01CE"), "\u0645\u064E\u0627");
  assert.equal(x("hao"), "\u062E\u064E\u0648\u0652");
  assert.equal(x("lv"), x("l\u00FC"));
  assert.equal(x("l\u00FC"), "\u0644\u0650\u06CC\u064F\u0648\u0650");
  assert.equal(x("l\u00FCe"), "\u0644\u0650\u06CC\u064F\u0648\u064E");
  assert.equal(x("CENG"), "\u069E\u064D\u0652");
});

test("Xiao'erjing: Silben werden selbst getrennt, ZWNJ zwischen den Silben", () => {
  assert.equal(x("xi'an"), "\u062B\u0650" + Z + "\u0627\u064B");
  assert.equal(x("xi-an"), x("xi'an"));
  assert.equal(x("zhongguo"), "\u062C\u0652\u0648" + Z + "\u0642\u064F\u0648\u064E");
  assert.equal(x("ni3hao3"), "\u0646\u0650" + Z + "\u062E\u064E\u0648\u0652");
  assert.equal(x("ba ma"), x("ba") + " " + x("ma"));
});

test("Xiao'erjing: Silben ohne Eintrag und Fremdes bleiben unverändert", () => {
  for (const s of ["eng", "kei"]) assert.equal(x(s), s);
  assert.equal(x("Hello World 123"), "Hello World \u0661\u0662\u0663");
  assert.equal(x("Mp3"), "Mp\u0663");
  assert.equal(x("12, 3?"), "\u0661\u0662\u060C \u0663\u061F");
  assert.equal(x("ba eng"), x("ba") + " eng");
});

test("Xiao'erjing: Arabische Wörter in [...] und mit @", () => {
  assert.equal(x("[salAm]"), convert("salAm", "ar"));
  assert.equal(x("ba [salAm] ma"), x("ba") + " " + convert("salAm", "ar") + " " + x("ma"));
  assert.equal(x("@salAm, ba"), convert("salAm", "ar") + "\u060C " + x("ba"));
});

test("Xiao'erjing: Variante Linxia ersetzt nur j und q", () => {
  assert.equal(x("ji", "linxia"), "\u062F\u0650");
  assert.equal(x("jiang", "linxia"), "\u062F\u0650\u06CC\u064E\u0627\u0646\u0652");
  assert.equal(x("qi", "linxia"), "\u067F\u0650");
  assert.notEqual(x("ji"), x("ji", "linxia"));
  assert.notEqual(x("qi"), x("qi", "linxia"));
  assert.equal(x("ji").slice(1), x("ji", "linxia").slice(1));
  for (const s of ["ba", "zhi", "xi", "shi", "ri", "zi", "ci", "si", "wu"]) assert.equal(x(s), x(s, "linxia"), s);
  assert.equal(x("ji", "gibtsnicht"), x("ji"));
  assert.equal(x("ji", "moschee"), x("ji"));
});

test("Xiao'erjing: Eingabetabelle, jede Silbe allein getippt", () => {
  const map = SCHEMES.xej.map;
  for (const [k, v] of Object.entries(map)) assert.equal(x(k), v, k);
});

test("Xiao'erjing: Variantenschalter, Region, Schriftgruppe, Beispiele", () => {
  const sc = SCHEMES.xej;
  assert.equal(sc.variantTitle, "Schreibung von q und j");
  assert.deepEqual(sc.variants.map((v) => v.key), ["moschee", "linxia"]);
  assert.deepEqual(convOptions("xej", true, ""), {});
  assert.deepEqual(convOptions("xej", false, "linxia"), { variant: "linxia" });
  assert.ok(REGIONS.find((r) => r.name === "Ostasien").ids.includes("xej"));
  assert.ok(SCRIPTGROUPS.find((g) => g.name === "Arabische Schrift").ids.includes("xej"));
  assert.equal(sc.group, "Ostasien");
  assert.equal(sc.rtl, true);
  assert.equal(EXAMPLES.xej.length, 3);
  for (const e of EXAMPLES.xej) for (const v of [undefined, "linxia"]) assert.ok(!/[A-Za-z]/.test(x(e, v)), e);
  assert.match(NOTES.xej, /Nicht von Muttersprachlern gepr\u00FCft/);
});
