"use strict";
// Eigenschaftstests für die neueren kyrillischen und kartwelischen Schriften (ab v55).
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, EXAMPLES } = require(latest("engine"));

const IDS = "cnr cu rue rsk lez dar lbe agx rut tab nog crh cjs inh abq krc kum dng evn mrj myv mdf ckt kmr mol xmf sva tkr ddd kjj ani udi ttt yrk kca mns sel eve gld itl dlg kpy alr niv neg ude tof ess krl sjd gag wbl bs"
  .split(" ").filter((id) => SCHEMES[id]);
const CYR = IDS.filter((id) => !["xmf", "sva"].includes(id));
const CONTEXT = new Set(["e"]);

test("Jeder Eingabeschlüssel ergibt allein getippt seinen Eintrag in der Tabelle", () => {
  const fails = [];
  for (const id of IDS) for (const [k, v] of Object.entries(SCHEMES[id].map)) {
    if (CONTEXT.has(k) || !/^[\x20-\x7e\u00c0-\u02ff]+$/.test(k)) continue;
    if (SCHEMES[id].convert(k) !== v) fails.push(id + ": " + k);
  }
  assert.deepEqual(fails, []);
});

test("Kyrillische Eingabe, Ziffern und Satzzeichen bleiben unverändert", () => {
  for (const id of IDS) for (const s of ["Привет, мир! 123 ӏ ҷ", "1, 2; 3. (4)! ?", ""]) assert.equal(SCHEMES[id].convert(s), s, id);
});

test("Großbuchstaben am Wortanfang bleiben groß", () => {
  for (const id of CYR) {
    if (id === "mol") continue;
    const out = SCHEMES[id].convert("Salam");
    assert.ok(out[0] === out[0].toUpperCase() && out[0] !== out[0].toLowerCase(), id + ": " + out);
  }
});

test("Swanisch: Doppelpunkt und Buchstabenpaare bleiben unverändert, ASCII-Ersatz greift nur mit _ und ~", () => {
  const sva = (x) => SCHEMES.sva.convert(x);
  assert.equal(sva("kveqanaa: mtebi"), "ქვეყანაა: მთები");
  assert.equal(sva("Svaneti: lushnu nin"), "სვანეთი: ლუშნუ ნინ");
  assert.equal(sva("aeroporti"), "აეროფორთი");
  assert.equal(sva("a_ e_ i_ o_ u_ ə_"), "ა\u0304 ე\u0304 ი\u0304 ო\u0304 უ\u0304 ჷ\u0304");
  assert.equal(sva("a~ o~ u~"), "ა\u0308 ო\u0308 უ\u0308");
  assert.equal(sva("ā ī ō ū ǟ ȫ ǖ"), "ა\u0304 ი\u0304 ო\u0304 უ\u0304 ა\u0304\u0308 ო\u0304\u0308 უ\u0304\u0308");
});

test("Mansisch: Doppelpunkt bleibt Satzzeichen, Längenstrich über _ oder ā ē ī ō ū", () => {
  const mns = (x) => SCHEMES.mns.convert(x);
  assert.equal(mns("Mansi: Ob'"), "Манси: Обь");
  assert.equal(mns("Man'si: Ob'"), "Маньси: Обь");
  assert.equal(mns("a_ e_ i_ o_ u_ y_"), "а\u0304 е\u0304 ӣ о\u0304 ӯ ы\u0304");
  assert.equal(mns("ā ē ī ō ū"), "а\u0304 е\u0304 ӣ о\u0304 ӯ");
});

test("Moldauisch: häufige Wörter und Randfälle", () => {
  const m = (x) => SCHEMES.mol.convert(x);
  assert.equal(m("CHIȘINĂU"), "КИШИНЭУ");
  assert.equal(m("pâine"), "пыне");
  assert.equal(m("Dunărea"), "Дунэря");
  assert.equal(m("cinci"), "чинчь");
  assert.equal(m("1 ianuarie"), "1 януарие");
  assert.equal(m("să"), "сэ");
});

test("Moldauisch: angezeigte Eingabetabelle enthält nur Einträge, die allein getippt gelten", () => {
  for (const [k, v] of Object.entries(SCHEMES.mol.map)) assert.equal(SCHEMES.mol.convert(k), v, k);
  assert.ok(!("gh" in SCHEMES.mol.map) && !("ch" in SCHEMES.mol.map) && !("ia" in SCHEMES.mol.map));
  assert.equal(SCHEMES.mol.convert("chi ghe"), "ки ге");
});

test("Beispiele der neuen Schriften enthalten keine Lateinreste (Apostrophe ausgenommen)", () => {
  for (const id of CYR) for (const x of EXAMPLES[id]) assert.ok(!/[A-Za-z]/.test(SCHEMES[id].convert(x)), id + ": " + x);
});
