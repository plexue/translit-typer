"use strict";
// Thai Paiboon (thp): Silbenregeln, Entscheidungen E1 bis E45, E49, E63 und E64 (docs/urs/thai/thai.md, thai-zeichenliste.md)
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, REGIONS, SCRIPTGROUPS, EXAMPLES, NOTES } = require(latest("engine"));
const thp = (t) => SCHEMES.thp.convert(t);
const ZW = "\u200B";

function rows(name, list) {
  test(name, () => {
    for (const [inp, want] of list) assert.equal(thp(inp), want, inp);
  });
}

test("E33: Schema thp mit Label, Region und Schriftsystem; th bleibt Rota", () => {
  assert.equal(SCHEMES.thp.label, "Thai (Paiboon)");
  assert.equal(SCHEMES.thp.group, "S\u00FCdostasien");
  assert.ok(REGIONS.find((r) => r.name === "S\u00FCdostasien").ids.includes("thp"));
  assert.ok(SCRIPTGROUPS.find((g) => g.name === "Festlands\u00FCdostasien").ids.includes("thp"));
  assert.equal(SCHEMES.th.zwsp, true);
  assert.equal(EXAMPLES.thp.length, 3);
  assert.ok(NOTES.thp && NOTES.thp.length <= 700);
});

rows("Anlaute, Gro\u00DFbuchstabe (E6, E35) und Z\u00E4hlen mit # (E23)", [
  ["gin", "\u0E01\u0E34\u0E19"], ["kon", "\u0E04\u0E19"], ["Kaao", "\u0E02\u0E32\u0E27"], ["k##aa3", "\u0E06\u0E48\u0E32"], ["k#####aa", "\u0E04\u0E32"],
  ["Y#ing", "\u0E2B\u0E0D\u0E34\u0E07"], ["Nuu", "\u0E2B\u0E19\u0E39"], ["N#uu", "\u0E2B\u0E19\u0E39"], ["y##aak", "\u0E2D\u0E22\u0E32\u0E01"], ["s###oo3", "\u0E42\u0E0B\u0E48"],
  ["t#ung", "\u0E16\u0E38\u0E07"], ["T#ung", "\u0E10\u0E38\u0E07"], ["h#oor", "\u0E2E\u0E2D"], ["bpai", "\u0E44\u0E1B"], ["dtao2", "\u0E40\u0E15\u0E48\u0E32"], ["W\u00E4\u00E4n", "\u0E41\u0E2B\u0E27\u0E19"],
]);

rows("Auslaute (E5, E16, E23, E26)", [
  ["bpaak", "\u0E1B\u0E32\u0E01"], ["chook#", "\u0E42\u0E0A\u0E04"], ["rat###", "\u0E23\u0E31\u0E10"], ["got########", "\u0E01\u0E0E"], ["gaan#", "\u0E01\u0E32\u0E23"], ["bun##", "\u0E1A\u0E38\u0E0D"],
  ["meel", "\u0E40\u0E21\u0E25"], ["eef", "\u0E40\u0E2D\u0E1F"], ["raach", "\u0E23\u0E32\u0E0A"], ["gaal#", "\u0E01\u0E32\u0E2C"], ["joorn#", "\u0E08\u0E23"], ["noorn", "\u0E19\u0E2D\u0E19"], ["ros", "\u0E23\u0E2A"],
]);

rows("E63: n#### ergibt \u0E25, n##### ergibt \u0E2C, danach wieder \u0E19; l und l# bleiben", [
  ["gon####", "\u0E01\u0E25"], ["gaan####", "\u0E01\u0E32\u0E25"], ["gaan#####", "\u0E01\u0E32\u0E2C"], ["kon######", "\u0E04\u0E19"],
  ["gaal", "\u0E01\u0E32\u0E25"], ["gaal#", "\u0E01\u0E32\u0E2C"], ["kun###", "\u0E04\u0E38\u0E13"], ["gaan#", "\u0E01\u0E32\u0E23"],
]);

rows("Vokale und Diphthonge (E2, E3, E8, E9, E19, E39, E40)", [
  ["ga", "\u0E01\u0E30"], ["gan", "\u0E01\u0E31\u0E19"], ["dek", "\u0E40\u0E14\u0E47\u0E01"], ["dte", "\u0E40\u0E15\u0E30"], ["bpen", "\u0E40\u0E1B\u0E47\u0E19"], ["Kaeng", "\u0E41\u0E02\u0E47\u0E07"], ["pae", "\u0E41\u0E1E\u0E30"],
  ["dto4", "\u0E42\u0E15\u0E4A\u0E30"], ["bon", "\u0E1A\u0E19"], ["ngor4", "\u0E40\u0E07\u0E32\u0E30"], ["lor#k", "\u0E25\u0E47\u0E2D\u0E01"], ["gor#p#", "\u0E01\u0E47\u0E2D\u0E1B"], ["jer", "\u0E40\u0E08\u0E2D\u0E30"], ["geern", "\u0E40\u0E01\u0E34\u0E19"],
  ["fai", "\u0E44\u0E1F"], ["jai#", "\u0E43\u0E08"], ["rao", "\u0E40\u0E23\u0E32"], ["p##ay", "\u0E20\u0E31\u0E22"], ["chaai", "\u0E0A\u0E32\u0E22"], ["Kaao", "\u0E02\u0E32\u0E27"], ["Hiu", "\u0E2B\u0E34\u0E27"],
  ["reo", "\u0E40\u0E23\u0E47\u0E27"], ["leeo", "\u0E40\u0E25\u0E27"], ["m\u00E4\u00E4o", "\u0E41\u0E21\u0E27"], ["dooi", "\u0E42\u0E14\u0E22"], ["kori3", "\u0E04\u0E48\u0E2D\u0E22"], ["leeri", "\u0E40\u0E25\u0E22"], ["bpriao3", "\u0E40\u0E1B\u0E23\u0E35\u0E49\u0E22\u0E27"],
  ["Neuai2", "\u0E40\u0E2B\u0E19\u0E37\u0E48\u0E2D\u0E22"], ["suai", "\u0E2A\u0E27\u0E22"], ["deung", "\u0E14\u0E36\u0E07"], ["meeu", "\u0E21\u0E37\u0E2D"], ["d\u00FCng", "\u0E14\u0E36\u0E07"],
]);

rows("E44: ia, eua, ua kurz; iia, eeua, uua lang", [
  ["gia4", "\u0E40\u0E01\u0E35\u0E4A\u0E22\u0E30"], ["peua", "\u0E40\u0E1E\u0E37\u0E2D\u0E30"], ["p#ua", "\u0E1C\u0E31\u0E27\u0E30"],
  ["miia", "\u0E40\u0E21\u0E35\u0E22"], ["seeua", "\u0E40\u0E2A\u0E37\u0E2D"], ["wuua", "\u0E27\u0E31\u0E27"],
  ["riian", "\u0E40\u0E23\u0E35\u0E22\u0E19"], ["meeuang", "\u0E40\u0E21\u0E37\u0E2D\u0E07"], ["suuan", "\u0E2A\u0E27\u0E19"], ["suan", "\u0E2A\u0E27\u0E19"],
]);

rows("E44: geschlossen schreiben beide L\u00E4ngen gleich, die L\u00E4nge ver\u00E4ndert den Ton", [
  ["riak3", "\u0E40\u0E23\u0E35\u0E48\u0E22\u0E01"], ["riiak3", "\u0E40\u0E23\u0E35\u0E22\u0E01"],
]);

rows("E45: or# ohne Endkonsonant bleibt lateinisch (E42); mit Endkonsonant gilt \u25CC\u0E47\u0E2D (E2)", [
  ["gor#", "gor#"], ["O#", "O#"], ["gor#p#", "\u0E01\u0E47\u0E2D\u0E1B"], ["lor#k3", "\u0E25\u0E48\u0E2D\u0E01"],
]);

rows("E27, E43: Ro han a# nur geschlossen, am# gegen am", [
  ["ga#m", "\u0E01\u0E23\u0E23\u0E21"], ["t##a#m", "\u0E18\u0E23\u0E23\u0E21"], ["pa#k#", "\u0E1E\u0E23\u0E23\u0E04"], ["sa#n", "\u0E2A\u0E23\u0E23"], ["ga#", "\u0E01\u0E31"],
  ["gam", "\u0E01\u0E33"], ["gam#", "\u0E01\u0E31\u0E21"], ["nam4", "\u0E19\u0E49\u0E33"],
]);

rows("E49: Ro han schreibt kein Tonzeichen (Ton ignoriert), ohne Endkonsonant gilt der Ton wie sonst", [
  ["ga#m1", "\u0E01\u0E23\u0E23\u0E21"], ["ga#m3", "\u0E01\u0E23\u0E23\u0E21"], ["t##a#m4", "\u0E18\u0E23\u0E23\u0E21"],
  ["pa#k#2", "\u0E1E\u0E23\u0E23\u0E04"], ["sa#n5", "\u0E2A\u0E23\u0E23"], ["ga#3", "\u0E01\u0E31\u0E49"],
]);

rows("E11: \u0E24 und \u0E26 nur mit #", [
  ["reu#", "\u0E24"], ["reeu#", "\u0E24\u0E45"], ["leu#", "\u0E26"], ["leeu#", "\u0E26\u0E45"], ["reeu#-s##ii", "\u0E24\u0E45\u0E29\u0E35"], ["reu", "\u0E23\u0E36"], ["reeu", "\u0E23\u0E37\u0E2D"],
]);

rows("T\u00F6ne: Ziffern und Akzente (E10), Klasse und Silbentyp (E36), ohne Ton kein Zeichen (E37)", [
  ["maa", "\u0E21\u0E32"], ["maa4", "\u0E21\u0E49\u0E32"], ["baan3", "\u0E1A\u0E49\u0E32\u0E19"], ["bpaa2", "\u0E1B\u0E48\u0E32"], ["jaa5", "\u0E08\u0E4B\u0E32"], ["luuk3", "\u0E25\u0E39\u0E01"], ["gaas#4", "\u0E01\u0E4A\u0E32\u0E0B"],
  ["bpaa'", "\u0E1B\u0E4A\u0E32"], ["bpaa`", "\u0E1B\u0E48\u0E32"], ["bpaa^", "\u0E1B\u0E49\u0E32"], ["bpaa~", "\u0E1B\u0E4B\u0E32"], ["Kaao5", "\u0E02\u0E32\u0E27"], ["p#eung3", "\u0E1C\u0E36\u0E49\u0E07"], ["ngaai3", "\u0E07\u0E48\u0E32\u0E22"], ["Neung2", "\u0E2B\u0E19\u0E36\u0E48\u0E07"],
]);

rows("E28, E31, E38: Tonwechsel nur f\u00FCr Kleinbuchstaben ohne #; \u0E47 entf\u00E4llt bei Tonzeichen", [
  ["kaa5", "\u0E02\u0E32"], ["taa5", "\u0E16\u0E32"], ["naa2", "\u0E2B\u0E19\u0E48\u0E32"], ["Kaa5", "\u0E02\u0E32"], ["k#aa5", "\u0E02\u0E32"], ["jaa1", "\u0E08\u0E32"], ["leen3", "\u0E40\u0E25\u0E48\u0E19"], ["dek2", "\u0E40\u0E14\u0E47\u0E01"], ["dek3", "\u0E40\u0E14\u0E49\u0E01"],
]);

rows("E32: Cluster", [
  ["grung", "\u0E01\u0E23\u0E38\u0E07"], ["glaang", "\u0E01\u0E25\u0E32\u0E07"], ["gwaang3", "\u0E01\u0E27\u0E49\u0E32\u0E07"], ["kruu", "\u0E04\u0E23\u0E39"], ["Kreum5", "\u0E02\u0E23\u0E36\u0E21"], ["Klui2", "\u0E02\u0E25\u0E38\u0E48\u0E22"], ["Klang5", "\u0E02\u0E25\u0E31\u0E07"],
  ["kwaam", "\u0E04\u0E27\u0E32\u0E21"], ["bprap", "\u0E1B\u0E23\u0E31\u0E1A"], ["bplaa", "\u0E1B\u0E25\u0E32"], ["dtrong", "\u0E15\u0E23\u0E07"], ["prik", "\u0E1E\u0E23\u0E34\u0E01"], ["Plak", "\u0E1C\u0E25\u0E31\u0E01"], ["frii", "\u0E1F\u0E23\u0E35"], ["kloorng", "\u0E04\u0E25\u0E2D\u0E07"],
]);

rows("E64: sr ergibt \u0E2A\u0E23, s#r ergibt \u0E28\u0E23, s##r ergibt \u0E29\u0E23; s###r bleibt lateinisch", [
  ["srii", "\u0E2A\u0E23\u0E35"], ["sraang3", "\u0E2A\u0E23\u0E49\u0E32\u0E07"], ["s#rii", "\u0E28\u0E23\u0E35"], ["s#rii-lang-gaa", "\u0E28\u0E23\u0E35\u0E25\u0E31\u0E07\u0E01\u0E32"], ["s##ra", "\u0E29\u0E23\u0E30"], ["s###rii", "s###rii"], ["sa-ra", "\u0E2A\u0E30\u0E23\u0E30"],
]);

rows("E1, E41: - und \\ trennen, \\+ ergibt +, + ergibt \u0E46", [
  ["Sam-p##ao", "\u0E2A\u0E33\u0E40\u0E20\u0E32"], ["ra-k##ang", "\u0E23\u0E30\u0E06\u0E31\u0E07"], ["ga-ra", "\u0E01\u0E30\u0E23\u0E30"], ["ga\\ra", "\u0E01\u0E30\u0E23\u0E30"], ["g-raa", "g\u0E23\u0E32"], ["ka\\+ma", "\u0E04\u0E30+\u0E21\u0E30"], ["a\\+b", "\u0E2D\u0E30+b"], ["+", "\u0E46"], ["gin+", "\u0E01\u0E34\u0E19\u0E46"],
]);

rows("E12: Ziffern und Sonderzeichen", [
  ["123", "\u0E51\u0E52\u0E53"], ["gin 2026", "\u0E01\u0E34\u0E19" + ZW + "\u0E52\u0E50\u0E52\u0E56"], ["*", "\u0E2F"], ["$", "\u0E3F"],
]);

rows("E29, E30, E69: Leerzeichen und Satzzeichen", [
  ["gin Kaao3", "\u0E01\u0E34\u0E19" + ZW + "\u0E02\u0E49\u0E32\u0E27"], ["Pom5  gin", "\u0E1C\u0E21 \u0E01\u0E34\u0E19"], ["Pom5    gin", "\u0E1C\u0E21   \u0E01\u0E34\u0E19"], ["Pom5 gin.", "\u0E1C\u0E21" + ZW + "\u0E01\u0E34\u0E19."], ["\"Pom5\"", "\"\u0E1C\u0E21\""],
  ["'Pom5", "'\u0E1C\u0E21"], ["gin - gin", "\u0E01\u0E34\u0E19" + ZW + "-" + ZW + "\u0E01\u0E34\u0E19"], [" gin", ZW + "\u0E01\u0E34\u0E19"],
]);

rows("E42: nicht lesbare Silben bleiben lateinisch, die \u00FCbrigen werden umgewandelt", [
  ["Hello", "Hello"], ["gin xyz", "\u0E01\u0E34\u0E19" + ZW + "xyz"], ["kh sh", "kh" + ZW + "sh"], ["gin-xyz-gin", "\u0E01\u0E34\u0E19xyz\u0E01\u0E34\u0E19"], ["", ""],
]);

test("Zufallseingaben werfen nie und enthalten keinen Backslash", () => {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ#-\\+ '`^~0123456789.,*$\u00E4\u00F6\u00FC";
  let seed = 12345;
  const rnd = (n) => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % n; };
  for (let k = 0; k < 5000; k++) {
    let s = "";
    for (let j = rnd(14); j > 0; j--) s += chars[rnd(chars.length)];
    const out = thp(s);
    assert.equal(typeof out, "string", s);
    if (!s.includes("\\")) assert.ok(!out.includes("\\"), s);
  }
});
