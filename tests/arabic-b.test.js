"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, EXAMPLES, NOTES } = require(latest("engine"));

/* Eingaben und Ausgaben als \u-Escapes; alle Schreibungen gepr\u00FCft (Arabisch, Umschrift, 1.6.0) */
const PLAIN = [
  ["kit\u0101b", "\u0643\u062A\u0627\u0628"],
  ["al-kit\u0101b", "\u0627\u0644\u0643\u062A\u0627\u0628"],
  ["ash-shams", "\u0627\u0644\u0634\u0645\u0633"],
  ["an-n\u016Br", "\u0627\u0644\u0646\u0648\u0631"],
  ["mad\u012Bnah", "\u0645\u062F\u064A\u0646\u0629"],
  ["mad\u012Bna\u1E97", "\u0645\u062F\u064A\u0646\u0629"],
  ["mad\u012Bnat_", "\u0645\u062F\u064A\u0646\u0629"],
  ["\u02BFal\u00E2", "\u0639\u0644\u0649"],
  ["hud\u00E1", "\u0647\u062F\u0649"],
  ["\u02BFa\u1E63\u0101", "\u0639\u0635\u0627"],
  ["mu\u1E25ammad", "\u0645\u062D\u0645\u062F"],
  ["kataba", "\u0643\u062A\u0628"],
  ["qur\u02BE\u0101n", "\u0642\u0631\u0622\u0646"],
  ["mas\u0101\u02BEil", "\u0645\u0633\u0627\u0626\u0644"],
  ["sam\u0101\u02BE", "\u0633\u0645\u0627\u0621"],
  ["su\u02BE\u0101l", "\u0633\u0624\u0627\u0644"],
  ["mu'min", "\u0645\u0624\u0645\u0646"],
  ["ra'\u012Bs", "\u0631\u0626\u064A\u0633"],
  ["burr\u012B'", "\u0628\u0631\u064A\u0621"],
  ["wa-l-kit\u0101b", "\u0648\u0627\u0644\u0643\u062A\u0627\u0628"],
  ["li-l-kit\u0101b", "\u0644\u0644\u0643\u062A\u0627\u0628"],
  ["bi-l-qalam", "\u0628\u0627\u0644\u0642\u0644\u0645"],
  ["kit\u0101b+an", "\u0643\u062A\u0627\u0628\u064B\u0627"],
  ["sam\u0101\u02BE+an", "\u0633\u0645\u0627\u0621\u064B"],
  ["All\u0101h", "\u0627\u0644\u0644\u0647"],
  ["bayt", "\u0628\u064A\u062A"],
  ["kattaba", "\u0643\u062A\u0628"],
  ["\u012Bm\u0101n", "\u0625\u064A\u0645\u0627\u0646"],
  ["\u016Bl\u00E2", "\u0623\u0648\u0644\u0649"],
  ["Sal\u0101m", "\u0635\u0644\u0627\u0645"],
  ["Sh\u0101h", "\u0634\u0627\u0647"],
  ["kayfa 7aaluka y\u0101 \u1E63ad\u012Bq\u012B", "\u0643\u064A\u0641 \u062D\u0627\u0644\u0643 \u064A\u0627 \u0635\u062F\u064A\u0642\u064A"],
  ["2024", "\u0662\u0660\u0662\u0664"],
  ["6'ahr", "\u0638\u0647\u0631"],
  ["3'ayn", "\u063A\u064A\u0646"],
  ["9ba7", "\u0635\u0628\u062D"],
  ["\u1E6Fumma", "\u062B\u0645"],
  ["\u01E7am\u012Bl", "\u062C\u0645\u064A\u0644"],
  ["\u1E2Bubz", "\u062E\u0628\u0632"],
  ["\u1E0Fahab", "\u0630\u0647\u0628"]
];
const MARKED = [
  ["kit\u0101b", "\u0643\u0650\u062A\u064E\u0627\u0628"],
  ["al-kit\u0101b", "\u0627\u0644\u0652\u0643\u0650\u062A\u064E\u0627\u0628"],
  ["ash-shams", "\u0627\u0644\u0634\u0651\u064E\u0645\u0652\u0633"],
  ["mad\u012Bnah", "\u0645\u064E\u062F\u0650\u064A\u0646\u064E\u0629"],
  ["kataba", "\u0643\u064E\u062A\u064E\u0628\u064E"],
  ["bayt", "\u0628\u064E\u064A\u0652\u062A"],
  ["kattaba", "\u0643\u064E\u062A\u0651\u064E\u0628\u064E"],
  ["All\u0101h", "\u0627\u0644\u0644\u0651\u064E\u0647"],
  ["qur\u02BE\u0101n", "\u0642\u064F\u0631\u0652\u0622\u0646"],
  ["wa-l-kit\u0101b", "\u0648\u064E\u0627\u0644\u0652\u0643\u0650\u062A\u064E\u0627\u0628"],
  ["ya\u02BEkul", "\u064A\u064E\u0623\u0652\u0643\u064F\u0644"],
  ["sam\u0101\u02BE+an", "\u0633\u064E\u0645\u064E\u0627\u0621\u064B"],
  ["mar\u1E25ab\u0101 bikum", "\u0645\u064E\u0631\u0652\u062D\u064E\u0628\u064E\u0627 \u0628\u0650\u0643\u064F\u0645"]
];
const arn = (text, vowels) => SCHEMES.arn.convert(text, vowels ? { vowels: true } : {});

test("Arabisch (Umschrift): Grundf\u00E4lle ohne Vokalzeichen", () => {
  for (const [input, want] of PLAIN) assert.equal(arn(input, false), want, input);
});

test("Arabisch (Umschrift): Grundf\u00E4lle mit Vokalzeichen", () => {
  for (const [input, want] of MARKED) assert.equal(arn(input, true), want, input);
});

test("Arabisch (Umschrift): Ohne Vokalzeichen sind die Buchstaben dieselben wie mit", () => {
  for (const [input] of MARKED) {
    const stripped = arn(input, true).replace(/[\u064E-\u0652]/g, "");
    assert.equal(stripped, arn(input, false), input);
  }
});

test("Arabisch (Umschrift): Alternativen f\u00FCr \u0649 und \u0629 sind gleichwertig", () => {
  for (const x of ["\u02BFal\u00E2", "\u02BFal\u00E1", "\u02BFal\u00FD", "\u02BFaly_"]) assert.equal(arn(x, false), "\u0639\u0644\u0649", x);
  for (const x of ["mad\u012Bna\u1E97", "mad\u012Bnat_", "mad\u012Bnah"]) assert.equal(arn(x, false), "\u0645\u062F\u064A\u0646\u0629", x);
  assert.equal(arn("\u02BFa\u1E63\u0101", false), arn("\u02BFa\u1E63aa", false));
});

test("Arabisch (Umschrift): Arabizi gilt nur im Wort, reine Zahlen werden arabisch-indisch", () => {
  assert.equal(arn("3arabi", false), arn("\u02BFarabi", false));
  assert.equal(arn("7abib", false), arn("\u1E25abib", false));
  assert.equal(arn("2024", false), "\u0662\u0660\u0662\u0664");
});

test("Arabisch (Umschrift): Registrierung, Beispiele und Hinweis", () => {
  assert.equal(SCHEMES.arn.rtl, true);
  assert.equal(SCHEMES.arn.vocalize, true);
  assert.equal(EXAMPLES.arn.length, 3);
  for (const e of EXAMPLES.arn) assert.doesNotMatch(arn(e, true), /[A-Za-z]/, e);
  assert.ok(NOTES.arn.length <= 460, "Hinweis zu lang: " + NOTES.arn.length);
});
