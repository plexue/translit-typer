"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, REGIONS, SCRIPTGROUPS, EXAMPLES, NOTES } = require(latest("engine"));
const V = { vowels: true };
const on = (t) => SCHEMES.sw.convert(t, V);
const off = (t) => SCHEMES.sw.convert(t);

test("Swahili Ajami: W\u00f6rter mit Vokalzeichen", () => {
  assert.equal(on("kiswahili"), "\u0643\u0650\u0633\u0648\u064E\u0647\u0650\u0644\u0650");
  assert.equal(on("mbazi"), "\u0646\u0652\u0628\u064E\u0632\u0650");
  assert.equal(on("tanga"), "\u062A\u064E\u0646\u0652\u06A0\u064E");
  assert.equal(on("Tanga"), "\u0637\u064E\u0646\u0652\u06A0\u064E");
  assert.equal(on("ngoma"), "\u0646\u0652\u06A0\u0657\u0645\u064E");
});

test("Swahili Ajami: ohne Vokalzeichen (Standard der Engine) keine Diakritika", () => {
  assert.equal(off("kiswahili"), "\u0643\u0633\u0648\u0647\u0644");
  assert.equal(off("tanga"), "\u062A\u0646\u0652\u06A0");
  assert.equal(SCHEMES.sw.convert("tanga", { vowels: false }), off("tanga"));
  for (const t of ["kuandika", "shairi", "kupoa", "kutia", "tai"]) assert.equal(on(t).replace(/[\u064E\u0650\u064F\u0656\u0657]/g, ""), off(t), t);
});

test("Swahili Ajami: Vokal am Wortanfang", () => {
  assert.equal(on("a"), "\u0623\u064E");
  assert.equal(on("e"), "\u0625\u0656");
  assert.equal(on("i"), "\u0625\u0650");
  assert.equal(on("o"), "\u0623\u0657");
  assert.equal(on("u"), "\u0623\u064F");
  assert.equal(off("a"), "\u0623");
  assert.equal(off("e"), "\u0625");
  assert.equal(off("i"), "\u0625");
  assert.equal(on("aa"), "\u0623\u064E\u0623\u064E");
});

test("Swahili Ajami: Vokalfolgen mit Hamza-Tr\u00e4ger", () => {
  assert.equal(on("kuandika"), "\u0643\u064F\u0624\u064E\u0646\u0652\u062F\u0650\u0643\u064E");
  assert.equal(on("shairi"), "\u0634\u064E\u0626\u0650\u0631\u0650");
  assert.equal(on("kupoa"), "\u0643\u064F\u067E\u0657\u0624\u064E");
  assert.equal(on("kutia"), "\u0643\u064F\u062A\u0650\u0626\u064E");
  assert.equal(on("tai"), "\u062A\u064E\u0626\u0650");
  assert.equal(off("kuandika"), "\u0643\u0624\u0646\u0652\u062F\u0643");
  assert.equal(off("shairi"), "\u0634\u0626\u0631");
  assert.equal(off("tai"), "\u062A\u0626");
});

test("Swahili Ajami: Konsonanten", () => {
  const t = { t: "\u062A", "t~": "\u0679", T: "\u0637", d: "\u062F", "d~": "\u0688", D: "\u0636", dh: "\u0630", th: "\u062B", kh: "\u062E", gh: "\u063A", g: "\u06A0", k: "\u0643", v: "\u06A4", q: "\u0642", zh: "\u0698", "`": "\u0639", H: "\u062D", h: "\u0647", S: "\u0635", Z: "\u0638", z: "\u0632", "ng'": "\u0646\u075D", ny: "\u0646\u0652\u064A" };
  for (const [k, v] of Object.entries(t)) assert.equal(off(k), v, k);
});

test("Swahili Ajami: Aspirierte, Vorgenasale, Trenner und Unver\u00e4ndertes", () => {
  assert.equal(off("p'"), "\u067E\u0652\u06BE");
  assert.equal(off("t'"), "\u062A\u0652\u06BE");
  assert.equal(off("t~'"), "\u0679\u06BE");
  assert.equal(off("k'"), "\u0643\u06BE");
  assert.equal(off("ch'"), "\u0686\u06BE");
  assert.equal(off("mb"), "\u0646\u0652\u0628");
  assert.equal(off("nd"), "\u0646\u0652\u062F");
  assert.equal(off("nd~"), "\u0646\u0652\u0688");
  assert.equal(off("ng"), "\u0646\u0652\u06A0");
  assert.equal(off("nj"), "\u0646\u0652\u062C");
  assert.equal(off("m\\b"), "\u0645\u0652\u0628");
  assert.equal(off("n\\d"), "\u0646\u062F");
  assert.equal(off("n\\g"), "\u0646\u06A0");
  assert.equal(off("t\\h"), "\u062A\u0647");
  assert.equal(off("'"), "");
  assert.equal(off("12, 3?"), "12, 3?");
  assert.equal(off(""), "");
});

test("Swahili Ajami: Eingabetabelle (52 Eintr\u00e4ge), Region, Schriftgruppe, Schalter, Beispiele", () => {
  const map = SCHEMES.sw.map;
  assert.equal(Object.keys(map).length, 52);
  for (const [key, v] of Object.entries(map)) {
    if (["a", "e", "i", "o", "u"].includes(key)) continue;
    assert.equal(off(key), v, key);
  }
  assert.ok(REGIONS.find((r) => r.name === "Afrika").ids.includes("sw"));
  assert.ok(SCRIPTGROUPS.find((g) => g.name === "Arabische Schrift").ids.includes("sw"));
  assert.equal(SCHEMES.sw.group, "Afrika");
  assert.equal(SCHEMES.sw.rtl, true);
  assert.equal(SCHEMES.sw.vocalize, true);
  assert.equal(SCHEMES.sw.vowelsDefault, true);
  assert.equal(EXAMPLES.sw.length, 3);
  for (const e of EXAMPLES.sw) {
    assert.ok(!/[A-Za-z]/.test(on(e)), e);
    assert.ok(!/[A-Za-z]/.test(off(e)), e);
  }
  assert.match(NOTES.sw, /Nicht von Muttersprachlern gepr\u00fcft/);
});
