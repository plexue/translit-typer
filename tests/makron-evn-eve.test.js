"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, EXAMPLES, NOTES } = require(latest("engine"));
const M = "\u0304";
const evn = (t) => SCHEMES.evn.convert(t);
const eve = (t) => SCHEMES.eve.convert(t);
const check = (fn, cases) => { for (const [k, v] of cases) assert.equal(fn(k), v, k); };

test("Evenki: Verdoppelung ergibt Vokal plus Makron (L7, L9)", () => {
  check(evn, [["aa", "\u0430" + M], ["ee", "\u044d" + M], ["ii", "\u0438" + M], ["oo", "\u043e" + M], ["uu", "\u0443" + M], ["yy", "\u044b" + M],
    ["yaa", "\u044f" + M], ["jaa", "\u044f" + M], ["yee", "\u0435" + M], ["jee", "\u0435" + M], ["yuu", "\u044e" + M], ["juu", "\u044e" + M], ["yoo", "\u0451" + M], ["joo", "\u0451" + M]]);
});

test("Evenki: Makron nach dem Vokal wird durchgereicht (L1, L4, L5)", () => {
  check(evn, [["a" + M, "\u0430" + M], ["eh" + M, "\u044d" + M], ["e" + M, "\u044d" + M], ["ye" + M, "\u0435" + M], ["y" + M, "\u044b" + M], ["i" + M, "\u0438" + M]]);
});

test("Evenki: e, y und die j-Formen (L3, L8)", () => {
  check(evn, [["y", "\u044b"], ["ja", "\u044f"], ["je", "\u0435"], ["ju", "\u044e"], ["jo", "\u0451"], ["e", "\u044d"], ["bega", "\u0431\u044d\u0433\u0430"], ["ye", "\u0435"]]);
});

test("Evenki: Grossschreibung und Trenner (L10)", () => {
  check(evn, [["Aa", "\u0410" + M], ["AA", "\u0410" + M], ["a\\a", "\u0430\u0430"]]);
});

test("Evenki: Lehnwortbuchstaben bleiben erreichbar (L6)", () => {
  check(evn, [["shch", "\u0449"], ["\"", "\u044a"], ["'", "\u044c"]]);
});

test("Ewenisch: gleiche Vokalregeln wie Evenki (L12)", () => {
  check(eve, [["e", "\u044d"], ["ee", "\u044d" + M], ["ye", "\u0435"], ["yee", "\u0435" + M], ["aa", "\u0430" + M], ["ja", "\u044f"], ["je", "\u0435"], ["Aa", "\u0410" + M]]);
});

test("Ewenisch: \u014d, langes \u04e9 und kein \u04eb (L11, L13)", () => {
  check(eve, [["\u014d", "\u043e" + M], ["o" + M, "\u043e" + M], ["\u00f6\u00f6", "\u04e9" + M], ["oeoe", "\u04e9" + M], ["\u00f6" + M, "\u04e9" + M], ["oe" + M, "\u04e9" + M]]);
  assert.ok(!Object.values(SCHEMES.eve.map).some((v) => v.includes("\u04eb")));
});

test("Evenki und Ewenisch: keine vorkomponierten Zeichen mit Makron (L1)", () => {
  for (const id of ["evn", "eve"]) {
    const bad = Object.values(SCHEMES[id].map).filter((v) => /[\u04e2\u04e3\u04ee\u04ef]/.test(v));
    assert.deepEqual(bad, [], id);
  }
});

test("Evenki und Ewenisch: jeder Eintrag der Eingabetabelle ergibt allein getippt sein Zeichen", () => {
  for (const id of ["evn", "eve"]) {
    const fails = [];
    for (const [k, v] of Object.entries(SCHEMES[id].map)) {
      const got = SCHEMES[id].convert(k);
      if (got !== v) fails.push(k + " -> " + got + " statt " + v);
    }
    assert.deepEqual(fails, [], id);
  }
});

test("Evenki und Ewenisch: Beispiele ohne Lateinreste, Beispiel 3 mit den neuen Tasten", () => {
  for (const id of ["evn", "eve"]) {
    assert.equal(EXAMPLES[id].length, 3, id);
    for (const x of EXAMPLES[id]) assert.ok(!/[A-Za-z]/.test(SCHEMES[id].convert(x)), id + ": " + x);
  }
  assert.equal(evn(EXAMPLES.evn[2]), "\u04c8 \u04c8 \u044f \u044e \u0451 \u044d \u0435 \u0430" + M + " \u044d" + M + " \u0438" + M + " \u044f" + M + " \u0435" + M + " \u044b" + M + " \u0430\u0430");
  assert.equal(eve(EXAMPLES.eve[2]), "\u04c8 \u04c8 \u04e9 \u04e9 \u043e" + M + " \u044d \u0430" + M + " \u044d" + M + " \u044f" + M + " \u0435" + M + " \u04e9" + M + " \u04e9" + M);
});

test("Evenki und Ewenisch: Hinweistext vorhanden, kurz und ohne den alten Wortanfang-Satz", () => {
  for (const id of ["evn", "eve"]) {
    assert.equal(typeof NOTES[id], "string", id);
    assert.ok(NOTES[id].length <= 700, id);
    assert.ok(NOTES[id].includes(M), id);
    assert.ok(!NOTES[id].includes("am Wortanfang"), id);
  }
});

test("Evenki und Ewenisch: w und W ergeben \u0432 und \u0412 (L19)", () => {
  for (const fn of [evn, eve]) check(fn, [["w", "\u0432"], ["W", "\u0412"], ["wa", "\u0432\u0430"]]);
});

test("Evenki und Ewenisch: Hinweistext nennt w (L20)", () => {
  for (const id of ["evn", "eve"]) assert.ok(NOTES[id].includes("w \u2192 \u0432"), id);
});
