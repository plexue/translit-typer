"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, REGIONS, SCRIPTGROUPS, EXAMPLES, findMissingWords } = require(latest("engine"));
const xs = (t) => SCHEMES.xs.convert(t);

test("X-SAMPA: Grundsymbole, auch mit Backslash und Gravis", () => {
  assert.equal(xs("SIp TIn DEn \"vIZ@n"), "ʃɪp θɪn ðɛn ˈvɪʒən");
  assert.equal(xs("r\\ h\\ s\\ z\\ x\\ j\\ l\\ p\\"), "ɹ ɦ ɕ ʑ ɧ ʝ ɺ ɸ");
  assert.equal(xs("d` t` n` l` r` s` z` r\\`"), "ɖ ʈ ɳ ɭ ɽ ʂ ʐ ɻ");
  assert.equal(xs("g @ @\\ @` { } 1 2 3 3\\ 4 5 6 7 8 9 &"), "ɡ ə ɘ ɚ æ ʉ ɨ ø ɜ ɞ ɾ ɫ ɐ ɤ ɵ œ ɶ");
  assert.equal(xs("? ?\\ <\\ >\\ P v\\ I\\ U\\"), "ʔ ʕ ʢ ʡ ʋ ʋ ᵻ ᵿ");
});

test("X-SAMPA: Groß- und Kleinschreibung unterscheidet Symbole", () => {
  assert.equal(xs("s S"), "s ʃ");
  assert.equal(xs("a A e E o O"), "a ɑ e ɛ o ɔ");
});

test("X-SAMPA: Zusatzzeichen folgen dem Symbol", () => {
  assert.equal(xs("p_h"), "pʰ");
  assert.equal(xs("a_~ a~"), "a\u0303 a\u0303");
  assert.equal(xs("n= n_="), "n\u0329 n\u0329");
  assert.equal(xs("t_j t' t_w t_>"), "tʲ tʲ tʷ tʼ");
  assert.equal(xs("a_0 a_t a_k a_d"), "a\u0325 a\u0324 a\u0330 a\u032a");
  assert.equal(xs("a:"), "aː");
  assert.equal(xs("\"a %a"), "ˈa ˌa");
});

test("X-SAMPA: Bindebogen mit _, Trenner mit -", () => {
  assert.equal(xs("t_S d_Z t_s k_p g_b"), "t\u0361ʃ d\u0361ʒ t\u0361s k\u0361p ɡ\u0361b");
  assert.equal(xs("tS"), "tʃ");
  assert.equal(xs("t-S"), "tʃ");
  assert.equal(xs("a_ b"), "a_ b");
});

test("X-SAMPA: Töne als Zusatzzeichen, auch Konturtöne", () => {
  assert.equal(xs("a_T a_H a_M a_L a_B"), ["\u030b", "\u0301", "\u0304", "\u0300", "\u030f"].map((m) => "a" + m).join(" "));
  assert.equal(xs("a_R a_F a_/ a_\\"), ["\u030c", "\u0302", "\u030c", "\u0302"].map((m) => "a" + m).join(" "));
  assert.equal(xs("a_H_T a_B_L a_R_F"), ["\u1dc4", "\u1dc5", "\u1dc8"].map((m) => "a" + m).join(" "));
});

test("X-SAMPA: Tonbuchstaben in spitzen Klammern werden Buchstabe für Buchstabe gesetzt", () => {
  assert.equal(xs("<T><H><M><L><B>"), "˥˦˧˨˩");
  assert.equal(xs("a<BT> a<TB> a<HT> a<BL> a<HTH>"), "a˩˥ a˥˩ a˦˥ a˩˨ a˦˥˦");
  assert.equal(xs("<R> </> <F> <\\> <^> <!>"), "↗ ↗ ↘ ↘ ꜛ ꜜ");
  assert.equal(xs("<x> a<> <"), "<x> a<> <");
});

test("X-SAMPA: Unbekanntes, Reserviertes und Leeres bleibt unverändert", () => {
  assert.equal(xs(""), "");
  assert.equal(xs("a_1 a_6"), "a_1 a_6");
  assert.equal(xs("[SIp] /SIp/ 0 * ü ж"), "[ʃɪp] /ʃɪp/ 0 * ü ж");
  assert.equal(xs("\\"), "\\");
});

test("Eingabetabelle: jeder Eintrag wandelt allein getippt in seine Ausgabe um", () => {
  const fails = [];
  for (const [k, v] of Object.entries(SCHEMES.xs.map)) {
    assert.equal(typeof v, "string");
    if (xs(k) !== v.replace("\u25cc", "")) fails.push(k + " -> " + xs(k) + " statt " + v);
  }
  assert.deepEqual(fails, []);
  assert.ok(Object.keys(SCHEMES.xs.map).length > 150);
});

test("IPA steht in Region Phonetik und Schriftgruppe Weitere Schriften, Beispiele laufen, kein Live-Hinweis", () => {
  assert.ok(REGIONS.find((r) => r.name === "Phonetik").ids.includes("xs"));
  assert.ok(SCRIPTGROUPS.find((g) => g.name === "Weitere Schriften").ids.includes("xs"));
  assert.equal(SCHEMES.xs.group, "Phonetik");
  assert.equal(EXAMPLES.xs.length, 3);
  assert.equal(xs(EXAMPLES.xs[0]), "ˈvɪʒən, ˈfɑːðəɹ, ʃɪp, θɪn, ðɛn");
  assert.deepEqual(findMissingWords(["SIp", "ma_H", "hello"], "xs"), []);
});
