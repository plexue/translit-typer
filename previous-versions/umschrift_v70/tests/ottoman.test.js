"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, REGIONS, SCRIPTGROUPS, EXAMPLES } = require(latest("engine"));
const o = (t) => SCHEMES.ota.convert(t), m = (t) => SCHEMES.otm.convert(t);

test("Ottomanisch: ASCII-Ersatz ergibt dieselben Buchstaben wie die Sonderzeichen", () => {
  for (const [a, b] of [["ṡ", "s_"], ["ẕ", "z_"], ["ḫ", "x"], ["ṣ", "s.a"], ["ḍ", "d.a"], ["ż", "d.a"], ["ṭ", "t.a"], ["ẓ", "z.a"], ["ḥ", "h.a"], ["ḳ", "k.a"], ["ḳ", "q"], ["ʿ", "`a"], ["ġ", "ğ"], ["ñ", "n~"]]) {
    assert.equal(o(a), o(b), a + " = " + b);
  }
  assert.equal(o("ṣ ḍ ṭ ẓ ḥ ḳ ṡ ẕ ḫ ʿ ġ"), "ص ض ط ظ ح ق ث ذ خ ع غ");
});

test("Ottomanisch (Umschrift): Vokale nach Stellung im Wort", () => {
  assert.equal(o("ab"), "اب");
  assert.equal(o("ba"), "ب");
  assert.equal(o("bā"), "با");
  assert.equal(o("āb"), "آب");
  assert.equal(o("ub"), "اوب");
  assert.equal(o("bu"), "بو");
  assert.equal(o("bū bī"), "بو بي");
  assert.equal(o("istānbūl"), "استانبول");
  assert.equal(o("kitāb"), "كتاب");
});

test("Ottomanisch (modernes Türkisch): Vokale, Wortende und Wortanfang", () => {
  assert.equal(m("ben"), "بن");
  assert.equal(m("su"), "سو");
  assert.equal(m("dost"), "دوست");
  assert.equal(m("ot ev o"), "اوت او او");
  assert.equal(m("oda"), "اوده");
  assert.equal(m("kapı"), "كپي");
  assert.equal(m("kitâb"), "كتاب");
  assert.equal(m("Türkçe"), "توركچه");
  assert.equal(m("İstanbul Isı"), "استنبول اسي");
  assert.equal(m("k.uş"), "قوش");
});

test("Ottomanisch: Ziffern, Satzzeichen und Punkt am Wortende", () => {
  assert.equal(m("a, b; c? 12"), "ا، ب؛ ج؟ ١٢");
  assert.equal(o("kes."), "كس.");
  assert.equal(o("kes. ba"), "كس. ب");
  assert.equal(o("d\\.a"), "د.ا");
  assert.equal(o(""), "");
  assert.equal(m("'ayn"), "ءين");
  assert.equal(m("(x)"), "(خ)");
});

test("Ottomanisch: jeder Eintrag der Eingabetabelle ergibt allein getippt sein Zeichen", () => {
  const CONTEXT = new Set(["a", "e", "ı", "i", "ā", "â", "o", "ö", "u", "ü"]);
  const fails = [];
  for (const id of ["ota", "otm"]) for (const [k, v] of Object.entries(SCHEMES[id].map)) {
    if (CONTEXT.has(k)) continue;
    const alone = /[`'.]$/.test(k);
    const got = SCHEMES[id].convert(alone ? k + "a" : k), want = id === "otm" && alone ? v + "ه" : v;
    if (got !== want) fails.push(id + ": " + k + " -> " + got + " statt " + want);
  }
  assert.deepEqual(fails, []);
});

test("Ottomanisch steht in Naher Osten und Arabische Schrift, rtl, drei Beispiele, erstes Beispiel stimmt", () => {
  for (const id of ["ota", "otm"]) {
    assert.ok(REGIONS.find((r) => r.name === "Naher Osten").ids.includes(id));
    assert.ok(SCRIPTGROUPS.find((g) => g.name === "Arabische Schrift").ids.includes(id));
    assert.equal(SCHEMES[id].group, "Naher Osten");
    assert.equal(SCHEMES[id].rtl, true);
    assert.equal(EXAMPLES[id].length, 3);
  }
  assert.equal(o(EXAMPLES.ota[0]), "استانبول، كتاب، عثمانلي، مرحبا، صباح.");
  assert.equal(m(EXAMPLES.otm[0]), "توركچه، عثمانلي، مرحبا، استنبول، كتاب، صباح.");
});
