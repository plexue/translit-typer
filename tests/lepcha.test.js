"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, REGIONS, SCRIPTGROUPS, EXAMPLES, NOTES } = require(latest("engine"));
const lp = (t) => SCHEMES.lep.convert(t);
const check = (pairs) => { for (const [i, o] of pairs) assert.equal(lp(i), o, i); };

test("Lepcha: W\u00f6rter und Ortsnamen", () => {
  check([
    ["roong ring", "\u1c1b\u1c29\u1c35 \u1c1b\u1c27\u1c35"],
    ["mayel lyang", "\u1c15\u1c1a\u1c2c\u1c2f \u1c1c\u1c24\u1c34"],
    ["kalimpong", "\u1c00\u1c1c\u1c27\u1c2e\u1c0e\u1c28\u1c35"],
    ["sikkim", "\u1c20\u1c27\u1c2d\u1c00\u1c27\u1c2e"],
    ["gangtok", "\u1c03\u1c34\u1c0a\u1c28\u1c2d"],
    ["namchi", "\u1c0d\u1c2e\u1c07\u1c27"],
    ["pelling", "\u1c0e\u1c2c\u1c2f\u1c1c\u1c27\u1c35"],
    ["tashiding", "\u1c0a\u1c21\u1c27\u1c0c\u1c27\u1c35"],
    ["yuksom", "\u1c1a\u1c2a\u1c2d\u1c20\u1c28\u1c2e"],
  ]);
});

test("Lepcha: Vokale, Tr\u00e4ger, Medialen und Verbindungen mit l", () => {
  check([
    ["kra", "\u1c00\u1c25"],
    ["kya", "\u1c00\u1c24"],
    ["krya", "\u1c00\u1c25\u1c24"],
    ["k\\ra", "\u1c00\u1c1b"],
    ["kla", "\u1c01"],
    ["gla", "\u1c04"],
    ["pla", "\u1c0f"],
    ["fla", "\u1c12"],
    ["bla", "\u1c14"],
    ["mla", "\u1c16"],
    ["hla", "\u1c1e"],
    ["kl", "\u1c00\u1c2f"],
    ["tla", "\u1c0a\u1c1c"],
    ["kra^", "\u1c00\u1c25\u1c36"],
    ["'a", "\u1c23"],
    ["'i", "\u1c23\u1c27"],
    ["'ya", "\u1c23\u1c24"],
    ["'rya", "\u1c23\u1c25\u1c24"],
    ["'yi", "\u1c23\u1c24\u1c27"],
    ["'y", "\u1c23\u1c1a"],
    ["'yak", "\u1c23\u1c24\u1c2d"],
    ["a", "\u1c23"],
    ["i", "\u1c23\u1c27"],
    ["aa", "\u1c23\u1c26"],
    ["\u00e1", "\u1c23\u1c26"],
    ["oo", "\u1c23\u1c29"],
    ["\u00f3", "\u1c23\u1c29"],
    ["uu", "\u1c23\u1c2b"],
    ["\u00fa", "\u1c23\u1c2b"],
    ["e", "\u1c23\u1c2c"],
    ["ka", "\u1c00"],
    ["kaa", "\u1c00\u1c26"],
    ["ki", "\u1c00\u1c27"],
    ["ko", "\u1c00\u1c28"],
    ["koo", "\u1c00\u1c29"],
    ["ku", "\u1c00\u1c2a"],
    ["kuu", "\u1c00\u1c2b"],
    ["ke", "\u1c00\u1c2c"],
  ]);
});

test("Lepcha: Endzeichen, ng nach inh\u00e4rentem a und nach Vokalzeichen, Trenner", () => {
  check([
    ["kak", "\u1c00\u1c2d"],
    ["kam", "\u1c00\u1c2e"],
    ["kal", "\u1c00\u1c2f"],
    ["kan", "\u1c00\u1c30"],
    ["kap", "\u1c00\u1c31"],
    ["kar", "\u1c00\u1c32"],
    ["kat", "\u1c00\u1c33"],
    ["kang", "\u1c00\u1c34"],
    ["king", "\u1c00\u1c27\u1c35"],
    ["kong", "\u1c00\u1c28\u1c35"],
    ["mangan", "\u1c15\u1c05\u1c30"],
    ["man\\gan", "\u1c15\u1c30\u1c03\u1c30"],
    ["ka\\n", "\u1c00\u1c30"],
    ["ks", "\u1c00\u1c20"],
    ["ak", "\u1c23\u1c2d"],
  ]);
});

test("Lepcha: RAN-Zeichen steht, wo es eingegeben wird", () => {
  check([
    ["ka^", "\u1c00\u1c36"],
    ["ki^", "\u1c00\u1c27\u1c36"],
    ["ka^k", "\u1c00\u1c36\u1c2d"],
    ["kak^", "\u1c00\u1c2d\u1c36"],
    ["ang^", "\u1c23\u1c34\u1c36"],
    ["'ya^", "\u1c23\u1c24\u1c36"],
  ]);
});

test("Lepcha: Retroflexe nur gro\u00df, sonst gleiche Buchstaben klein und gro\u00df, z ist dz", () => {
  check([
    ["Ta", "\u1c4d"],
    ["Tha", "\u1c4e"],
    ["Da", "\u1c4f"],
    ["Tashi", "\u1c4d\u1c21\u1c27"],
    ["tashi", "\u1c0a\u1c21\u1c27"],
    ["KA", "\u1c00"],
    ["Kha", "\u1c02"],
    ["za", "\u1c19"],
    ["dza", "\u1c19"],
    ["tsa", "\u1c17"],
    ["tsha", "\u1c18"],
  ]);
});

test("Lepcha: Ziffern nur mit # davor", () => {
  check([
    ["#2026", "\u1c42\u1c40\u1c42\u1c46"],
    ["#0123456789", "\u1c40\u1c41\u1c42\u1c43\u1c44\u1c45\u1c46\u1c47\u1c48\u1c49"],
    ["2026", "2026"],
    ["#", "#"],
    ["#a", "#\u1c23"],
    ["a#1", "\u1c23\u1c41"],
    ["1#2", "1\u1c42"],
  ]);
});

test("Lepcha: Digraphe, Satzzeichen und Unver\u00e4ndertes", () => {
  check([
    ["n\\g", "\u1c0d\u1c03"],
    ["k\\ra", "\u1c00\u1c1b"],
    ["ts", "\u1c17"],
    ["tsh", "\u1c18"],
    ["sh", "\u1c21"],
    ["ch", "\u1c07"],
    ["th", "\u1c0b"],
    ["ph", "\u1c10"],
    ["kh", "\u1c02"],
    ["ny", "\u1c09"],
    ["ng", "\u1c05"],
    ["12, 3?", "12, 3?"],
    ["Hello World 123", "\u1c1d\u1c2c\u1c2f\u1c1c\u1c28 \u1c22\u1c28\u1c32\u1c1c\u1c0c 123"],
    ["", ""],
    [".", "."],
    ["'", "\u1c23"],
  ]);
});

test("Lepcha: Eingabetabelle (52 Eintr\u00e4ge), jeder Eintrag allein getippt, Buchstaben mit a", () => {
  const map = SCHEMES.lep.map;
  const clusters = ["kl", "gl", "pl", "fl", "bl", "ml", "hl"];
  assert.equal(Object.keys(map).length, 52);
  for (const [k, v] of Object.entries(map)) {
    if (!clusters.includes(k)) assert.equal(lp(k), v, k);
    if (/^[a-z]+$/i.test(k) && !["a", "aa", "i", "o", "oo", "u", "uu", "e"].includes(k)) assert.equal(lp(k + "a"), v, k + "a");
  }
});

test("Lepcha: Region, Schriftgruppe, Eigenschaften, Beispiele und Hinweis", () => {
  assert.ok(REGIONS.find((r) => r.name === "S\u00fcdasien").ids.includes("lep"));
  assert.ok(SCRIPTGROUPS.find((g) => g.name === "Indische Schriften (Brahmi)").ids.includes("lep"));
  assert.equal(SCHEMES.lep.group, "S\u00fcdasien");
  assert.equal(SCHEMES.lep.rtl, false);
  assert.equal(EXAMPLES.lep.length, 3);
  for (const e of EXAMPLES.lep) assert.ok(!/[A-Za-z]/.test(lp(e)), e);
  assert.match(NOTES.lep, /Nicht von Muttersprachlern gepr\u00fcft\.$/);
  assert.ok(NOTES.lep.length <= 450);
});
