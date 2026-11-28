"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, REGIONS, SCRIPTGROUPS, EXAMPLES } = require(latest("engine"));
const m = (t) => SCHEMES.mni.convert(t);

test("Meetei Mayek: Buchstabennamen und Wortbeispiele aus Wikipedia, Omniglot und Unicode", () => {
  const W = {
    mit: "\uABC3\uABE4\uABE0", huk: "\uABCD\uABE8\uABDB", chil: "\uABC6\uABE4\uABDC", yaang: "\uABCC\uABE5\uABE1",
    ngou: "\uABC9\uABE7", lai: "\uABC2\uABE5\uABCF", wai: "\uABCB\uABE5\uABCF", un: "\uABCE\uABDF",
    khou: "\uABC8\uABE7", thou: "\uABCA\uABE7", til: "\uABC7\uABE4\uABDC", sam: "\uABC1\uABDD", kok: "\uABC0\uABE3\uABDB"
  };
  for (const [k, v] of Object.entries(W)) assert.equal(m(k), v, k);
});

test("Meetei Mayek: Name der Schrift in beiden Schreibungen und die ersten Buchstabennamen", () => {
  assert.equal(m("meitei mayek"), "\uABC3\uABE9\uABC7\uABE9 \uABC3\uABCC\uABE6\uABDB");
  assert.equal(m("mitei mayek"), "\uABC3\uABE4\uABC7\uABE9 \uABC3\uABCC\uABE6\uABDB");
  assert.equal(m("kok sam lai mayek"), "\uABC0\uABE3\uABDB \uABC1\uABDD \uABC2\uABE5\uABCF \uABC3\uABCC\uABE6\uABDB");
});

test("Meetei Mayek: Anfangsvokale, Endbuchstaben, Apun Iyek, Nung", () => {
  assert.equal(m("a"), "\uABD1");
  assert.equal(m("e"), "\uABD1\uABE6");
  assert.equal(m("baa"), "\uABD5\uABE5");
  assert.equal(m("tak"), "\uABC7\uABDB");
  assert.equal(m("sar"), "\uABC1\uABD4\uABED");
  assert.equal(m("ka\u1e45"), "\uABC0\uABEA");
});

test("Meetei Mayek: Erweiterungsblock", () => {
  assert.equal(m("+e +o"), "\uAAE0 \uAAE1");
  assert.equal(m("k+ii k+uu"), "\uABC0\uAAEB \uABC0\uAAEC");
  assert.equal(m("k+aai k+au k+aau"), "\uABC0\uAAED \uABC0\uAAEE \uABC0\uAAEF");
  assert.equal(m("\u1e6da\u1e47a"), "\uAAE4\uAAE8");
  assert.equal(m("\u00e7a \u00f1a \u015ba \u1e63a"), "\uAAE2 \uAAE3 \uAAE9 \uAAEA");
});

test("Meetei Mayek: Ziffern, Punkt am Satzende, Großschreibung, leere Eingabe", () => {
  assert.equal(m("12 3."), "\uABF1\uABF2 \uABF3\uABEB");
  assert.equal(m("MIT"), m("mit"));
  assert.equal(m(""), "");
});

test("Meetei Mayek steht in Südasien und bei den indischen Schriften, links nach rechts, drei Beispiele", () => {
  assert.ok(REGIONS.find((r) => r.name === "S\u00fcdasien").ids.includes("mni"));
  assert.ok(SCRIPTGROUPS.find((g) => g.name === "Indische Schriften (Brahmi)").ids.includes("mni"));
  assert.equal(SCHEMES.mni.group, "S\u00fcdasien");
  assert.equal(SCHEMES.mni.rtl, false);
  assert.equal(EXAMPLES.mni.length, 3);
});
