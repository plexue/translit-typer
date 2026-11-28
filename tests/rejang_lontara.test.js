"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, REGIONS, SCRIPTGROUPS, EXAMPLES } = require(latest("engine"));
const rej = (t) => SCHEMES.rej.convert(t), bug = (t) => SCHEMES.bug.convert(t);

test("Rejang: Konsonanten, Vokalzeichen und Vokalfolgen", () => {
  assert.equal(rej("ka"), "\uA930");
  assert.equal(rej("kai"), "\uA930\uA94A");
  assert.equal(rej("kau"), "\uA930\uA94C");
  assert.equal(rej("kea"), "\uA930\uA94E");
  assert.equal(rej("keu"), "\uA930\uA94D");
  assert.equal(rej("ke ki ku ko"), "\uA930\uA949 \uA930\uA947 \uA930\uA948 \uA930\uA94B");
  assert.equal(rej("a"), "\uA946");
  assert.equal(rej("u"), "\uA946\uA948");
  assert.equal(rej("ai"), "\uA946\uA94A");
});

test("Rejang: Nasalverbindungen, Endkonsonanten und Virama", () => {
  assert.equal(rej("tangga"), "\uA933\uA943");
  assert.equal(rej("kandang"), "\uA930\uA944\uA94F");
  assert.equal(rej("bangsa"), "\uA937\uA94F\uA93C");
  assert.equal(rej("kan"), "\uA930\uA950");
  assert.equal(rej("kar"), "\uA930\uA951");
  assert.equal(rej("kah"), "\uA930\uA952");
  assert.equal(rej("pak"), "\uA936\uA930\uA953");
  assert.equal(rej("ke\\ng"), "\uA930\uA949\uA932\uA953");
});

test("Rejang: Ziffern und Satzzeichen bleiben lateinisch", () => {
  assert.equal(rej("12"), "12");
  assert.equal(rej("a, b."), "\uA946, \uA937\uA953.");
  assert.equal(rej(""), "");
});

test("Lontara: Konsonanten, Nasalbuchstaben und Vokalzeichen", () => {
  assert.equal(bug("mpa"), "\u1A07");
  assert.equal(bug("ngka"), "\u1A03");
  assert.equal(bug("nca"), "\u1A0F");
  assert.equal(bug("nra"), "\u1A0B");
  assert.equal(bug("ugi"), "\u1A15\u1A18\u1A01\u1A17");
  assert.equal(bug("bugis"), "\u1A05\u1A18\u1A01\u1A17");
  assert.equal(bug("pale"), "\u1A04\u1A12\u1A1B");
  assert.equal(bug("pal\u00e9"), "\u1A04\u1A12\u1A19");
  assert.equal(bug("a"), "\u1A15");
  assert.equal(bug("i"), "\u1A15\u1A17");
});

test("Lontara: Endkonsonanten und Verdopplungen werden weggelassen", () => {
  assert.equal(bug("lapa"), "\u1A12\u1A04");
  assert.equal(bug("lappa"), "\u1A12\u1A04");
  assert.equal(bug("jajiangngi"), "\u1A0D\u1A0D\u1A17\u1A15\u1A02\u1A17");
  assert.equal(bug("anak"), "\u1A15\u1A0A");
  assert.equal(bug("k"), "");
  assert.equal(bug(""), "");
});

test("Lontara: Komma und Punkt, Ziffern bleiben lateinisch", () => {
  assert.equal(bug("a, b."), "\u1A15\u1A1E \u1A1E");
  assert.equal(bug("12"), "12");
});

test("Rejang und Lontara stehen in Suedostasien und bei den Indonesischen Schriften, von links nach rechts", () => {
  for (const id of ["rej", "bug"]) {
    assert.ok(REGIONS.find((r) => r.name === "S\u00fcdostasien").ids.includes(id));
    assert.ok(SCRIPTGROUPS.find((g) => g.name === "Indonesische Schriften").ids.includes(id));
    assert.equal(SCHEMES[id].group, "S\u00fcdostasien");
    assert.equal(SCHEMES[id].rtl, false);
    assert.equal(EXAMPLES[id].length, 3);
  }
});

test("Javanisch, Balinesisch und Sundanesisch bleiben unver\u00e4ndert (Ziffern, Endzeichen)", () => {
  assert.equal(SCHEMES.jv.convert("12"), "\uA9D1\uA9D2");
  assert.equal(SCHEMES.ban.convert("1"), "\u1B51");
  assert.equal(SCHEMES.sun.convert("1"), "\u1BB1");
});
