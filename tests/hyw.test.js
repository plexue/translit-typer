"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, REGIONS, SCRIPTGROUPS, EXAMPLES } = require(latest("engine"));
const w = (t) => SCHEMES.hyw.convert(t), e = (t) => SCHEMES.hy.convert(t);

test("Westarmenisch: Verschlusslaute sind gegenüber dem Ostarmenischen vertauscht", () => {
  for (const [west, east] of [["p", "b"], ["b", "p"], ["t", "d"], ["d", "t"], ["k", "g"], ["g", "k"], ["ts", "dz"], ["dz", "ts"], ["ch", "j"], ["j", "tch"]]) {
    assert.equal(w(west), e(east), "west " + west + " = ost " + east);
  }
});

test("Westarmenisch: Aspirierte, Vokale und Ligatur", () => {
  assert.equal(w("p' ph t' th k' q ts' c ch'"), "փ փ թ թ ք ք ց ց չ");
  assert.equal(w("e eh ē e' ë ə o oh ô u ye"), "ե է է ը ը ը ո օ օ ու ե");
  assert.equal(w("w &"), "ւ և");
  assert.equal(w("ew"), "եւ");
});

test("Westarmenisch: Beispielwörter in klassischer Schreibung", () => {
  assert.equal(w("parew"), "բարեւ");
  assert.equal(w("shnorhagal em"), "շնորհակալ եմ");
  assert.equal(w("Yerewan"), "Երեւան");
  assert.equal(w("Behyrut'"), "Պէյրութ");
  assert.equal(w("BARI"), "ՊԱՐԻ");
  assert.equal(w("t\\s"), "դս");
  assert.equal(w("1, 2; (3)"), "1, 2; (3)");
});

test("Westarmenisch: jeder Eintrag der Eingabetabelle ergibt allein getippt sein Zeichen", () => {
  const fails = [];
  for (const [k, v] of Object.entries(SCHEMES.hyw.map)) if (w(k) !== v) fails.push(k + " -> " + w(k) + " statt " + v);
  assert.deepEqual(fails, []);
});

test("Westarmenisch steht in Kaukasus und in Georgisch und Armenisch, Beispiele sind vorhanden", () => {
  assert.ok(REGIONS.find((r) => r.name === "Kaukasus").ids.includes("hyw"));
  assert.ok(SCRIPTGROUPS.find((g) => g.name === "Georgisch und Armenisch").ids.includes("hyw"));
  assert.equal(SCHEMES.hyw.group, "Kaukasus");
  assert.equal(EXAMPLES.hyw.length, 3);
  assert.equal(w(EXAMPLES.hyw[0]), "բարեւ, ինչ պէս ես? լաւ եմ, շնորհակալ եմ.");
});
