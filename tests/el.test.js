"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES } = require(latest("engine"));
const el = (x) => SCHEMES.el.convert(x);

test("Neugriechisch: jeder Eingabeschlüssel ergibt allein getippt seinen Eintrag, b steht am Wortanfang", () => {
  const fails = [];
  for (const [k, v] of Object.entries(SCHEMES.el.map)) {
    const want = k === "b" ? "μπ" : v;
    if (el(k) !== want) fails.push(k + " -> " + el(k) + " statt " + want);
  }
  assert.deepEqual(fails, []);
});

test("Neugriechisch: η über ē, e: und ee, h allein bleibt Latein", () => {
  for (const k of ["\u0113", "e:", "ee", "Ee", "EE", "\u0112"]) assert.equal(el(k).toLowerCase(), "η", k);
  for (const k of ["\u0113'", "e:'", "ee'"]) assert.equal(el(k), "ή", k);
  assert.equal(el("h"), "h");
  assert.equal(el("kh"), "κh");
  assert.equal(el("e\\e"), "εε");
});

test("Neugriechisch: ēu, e:u und eeu ergeben ηυ", () => {
  assert.equal(el("\u0113u e:u eeu"), "ηυ ηυ ηυ");
  assert.equal(el("\u0113u' e:u' eeu'"), "ηύ ηύ ηύ");
  assert.equal(el("\u0112u \u0112U"), "Ηυ ΗΥ");
});

test("Neugriechisch: υ nur über y, Dialytika, ΐ und ΰ", () => {
  assert.equal(el("y y'"), "υ ύ");
  assert.equal(el("i: y:"), "ϊ ϋ");
  assert.equal(el("i:' y:'"), "ΐ ΰ");
});

test("Neugriechisch: u und ou ergeben ου, au und eu ergeben αυ und ευ", () => {
  assert.equal(el("u ou oy"), "ου ου ου");
  assert.equal(el("u' ou'"), "ού ού");
  assert.equal(el("au ay eu ey"), "αυ αυ ευ ευ");
  assert.equal(el("au' eu'"), "αύ εύ");
  assert.equal(el("Au AU Eu EU"), "Αυ ΑΥ Ευ ΕΥ");
  assert.equal(el("a\\u"), "αου");
  assert.equal(el("mou Uranos"), "μου Ουρανος");
  assert.equal(el("Ou OU"), "Ου ΟΥ");
  assert.equal(el("KU KURIOS"), "ΚΟΥ ΚΟΥΡΙΟΣ");
  assert.equal(el("Eucharistw' poly'"), "Ευχαριστώ πολύ");
});

test("Neugriechisch: b am Wortanfang μπ, sonst β", () => {
  assert.equal(el("bar"), "μπαρ");
  assert.equal(el("Bar"), "Μπαρ");
  assert.equal(el("BAR"), "ΜΠΑΡ");
  assert.equal(el("abba"), "αββα");
  assert.equal(el("mpar"), "μπαρ");
  assert.equal(el("vari"), "βαρι");
  assert.equal(el("1 b 2"), "1 μπ 2");
  assert.equal(el("bou BOU"), "μπου ΜΠΟΥ");
});

test("Neugriechisch: Digraphen, Trenner, Schlusssigma und Satzzeichen", () => {
  assert.equal(el("th ph ch ps ks"), "θ φ χ ψ ξ");
  assert.equal(el("p\\sa"), "πσα");
  assert.equal(el("kosmos"), "κοσμος");
  assert.equal(el("KOSMOS"), "ΚΟΣΜΟΣ");
  assert.equal(el("Ti? ok; \"logos\""), "Τι; οκ\u0387 «λογος»");
});

test("Neugriechisch: Beispielsatz", () => {
  assert.equal(
    el("Kal\u0113me'ra! Ei'mai apo' t\u0113n Ella'da kai agapw' t\u0113 filosofi'a."),
    "Καλημέρα! Είμαι από την Ελλάδα και αγαπώ τη φιλοσοφία.");
});

test("Neugriechisch: Schluss-Sigma vor Apostroph, Bindestrich und Kombinationszeichen (S1 bis S4)", () => {
  assert.equal(el("dw's' to"), "δώσ' το");
  assert.equal(el("mes' apo'"), "μεσ' από");
  assert.equal(el("s' agapw'"), "σ' αγαπώ");
  assert.equal(el("kalo's"), "καλός");
  assert.equal(el("mes sto"), "μες στο");
  assert.equal(el("kas-kas"), "κας-κας");
  assert.equal(el("kas\u030c"), "κας\u030c");
  assert.equal(el("kas\u030ca"), "κασ\u030cα");
  assert.equal(el("kas\u030c'"), "κασ\u030c'");
});
