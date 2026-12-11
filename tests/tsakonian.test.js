"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, REGIONS, SCRIPTGROUPS, EXAMPLES } = require(latest("engine"));
const a = (t) => SCHEMES.tsa.convert(t), c = (t) => SCHEMES.tsc.convert(t);

test("Tsakonisch (Digraphen): Sonderlaute", () => {
  assert.equal(a("sh"), "σχ");
  assert.equal(a("tsh"), "τσχ");
  assert.equal(a("t'"), "τθ");
  assert.equal(a("k'"), "κχ");
  assert.equal(a("p'"), "πφ");
  assert.equal(a("tz'"), "τζ");
  assert.equal(a("rz"), "ρζ");
  assert.equal(a("e'nni"), "έννι");
  assert.equal(a("s\u0113"), "ση");
});

test("Tsakonisch (Costakis): Kombinationszeichen", () => {
  assert.equal(c("sh"), "σ\u030C");
  assert.equal(c("tsh"), "σ\u0313");
  assert.equal(c("t' k' p'"), "τ\u0314 κ\u0314 π\u0314");
  assert.equal(c("tz'"), "τζ\u030C");
  assert.equal(c("nn ll"), "ν\u0307 λ\u0323");
  assert.equal(c("e'nni"), "έν\u0307ι");
  assert.equal(c("Sh"), "Σ\u030C");
  assert.equal(c("n\\n"), "νν");
});

test("Tsakonisch: Schluss-Sigma auch nach und vor Kombinationszeichen, nicht vor Apostroph (S1, S2, S4)", () => {
  for (const f of [a, c]) {
    assert.equal(f("kas"), "κας");
    assert.equal(f("kasa"), "κασα");
    assert.equal(f("s"), "σ");
    assert.equal(f("kas'"), "κασ'");
    assert.equal(f("kas-kas"), "κας-κας");
  }
  assert.equal(c("kash"), "κας\u030C");
  assert.equal(c("kasha"), "κασ\u030Cα");
  assert.equal(c("kash'"), "κασ\u030C'");
  assert.equal(a("kash"), "κασχ");
});

test("Tsakonisch: jeder Eintrag der Eingabetabelle ergibt allein getippt sein Zeichen", () => {
  const fails = [];
  for (const id of ["tsa", "tsc"]) for (const [k, v] of Object.entries(SCHEMES[id].map)) {
    const got = SCHEMES[id].convert(k);
    if (got !== v) fails.push(id + ": " + k + " -> " + got + " statt " + v);
  }
  assert.deepEqual(fails, []);
});

test("Tsakonisch steht in Balkan und Südeuropa und Griechisch, drei Beispiele, Beispiel 1 stimmt", () => {
  for (const id of ["tsa", "tsc"]) {
    assert.ok(REGIONS.find((r) => r.name === "Balkan und Südeuropa").ids.includes(id));
    assert.ok(SCRIPTGROUPS.find((g) => g.name === "Griechisch").ids.includes(id));
    assert.equal(SCHEMES[id].group, "Balkan und Südeuropa");
    assert.equal(EXAMPLES[id].length, 3);
  }
  assert.equal(a(EXAMPLES.tsa[0]), "Γρούσα νάμου έννι τα Τσακώνικα.");
  assert.equal(c(EXAMPLES.tsc[0]), "Γρούσα νάμου έν\u0307ι τα Τσακώνικα.");
});
