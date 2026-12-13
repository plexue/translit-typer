"use strict";
// Thai Paiboon (thp): Auswahl sekundaerer Woerterbucheintraege, Entscheidung E65 (docs/urs/thai/thai.md)
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, thaiDictSet, thaiDictReset, thaiDictChoices, thaiDictWordAt } = require(latest("engine"));
const thp = (t, opts) => SCHEMES.thp.convert(t, opts);
const ZW = "\u200B";
const A = "\u0E01", B = "\u0E02", C = "\u0E03", MA = "\u0E21\u0E32";
const KHAO = "\u0E02\u0E32\u0E27", KAO = "\u0E04\u0E32\u0E27";
const dict = (list) => ({ format: 1, spalten: ["schluessel", "thai", "haeufigkeit", "variante", "klassen"], eintraege: list });
const withDict = (list, fn) => { thaiDictReset(); assert.equal(thaiDictSet(dict(list)), true); try { fn(); } finally { thaiDictReset(); } };
const thais = (r) => r.items.map((i) => i.thai);

test("E65: Trefferliste in der Rangfolge nach E46, Varianten gekennzeichnet", () => {
  withDict([["maa1", A, 100, 1, "m"], ["maa1", B, 10, 0, "m"], ["maa1", C, 50, 0, "m"]], () => {
    const r = thaiDictChoices("maa");
    assert.deepEqual(thais(r), [C, B, A]);
    assert.deepEqual(r.items.map((i) => i.variante), [false, false, true]);
  });
});

test("E65: bei Gleichstand zuerst der Treffer gleich der Regelausgabe, danach die Thai-Schreibung", () => {
  withDict([["maa1", A, 3, 0, "m"], ["maa1", MA, 3, 0, "m"]], () => assert.deepEqual(thais(thaiDictChoices("maa")), [MA, A]));
  withDict([["maa1", C, 0, 0, "m"], ["maa1", B, 0, 0, "m"]], () => assert.deepEqual(thais(thaiDictChoices("maa")), [B, C]));
});

test("E65: der erste Eintrag der Liste ist der Treffer ohne Wahl", () => {
  const dicts = [
    [["maa1", A, 100, 1, "m"], ["maa1", B, 10, 0, "m"], ["maa1", C, 50, 0, "m"]],
    [["maa1", A, 3, 0, "m"], ["maa1", MA, 3, 0, "m"]],
    [["maa1", C, 0, 0, "m"], ["maa1", B, 0, 0, "m"]],
    [["maa1", A, 7, 1, "m"], ["maa1", B, 0, 0, "m"]]
  ];
  for (const d of dicts) withDict(d, () => assert.equal(thaiDictChoices("maa").items[0].thai, thp("maa")));
});

test("E65: gleiche Thai-Schreibung erscheint nur einmal; ohne Treffer und ohne Datei gibt es keine Liste", () => {
  thaiDictReset();
  assert.equal(thaiDictChoices("maa"), null);
  withDict([["maa1", A, 5, 0, "m"], ["maa1", A, 2, 0, "m"], ["maa1", B, 1, 0, "m"]], () => {
    assert.deepEqual(thais(thaiDictChoices("maa")), [A, B]);
    assert.equal(thaiDictChoices("zzz"), null);
    assert.equal(thaiDictChoices("gin#"), null);
  });
  withDict([["maa1", A, 5, 0, "m"], ["maa1", A, 2, 0, "m"]], () => assert.equal(thaiDictChoices("maa").items.length, 1));
});

test("E65: Wahl ersetzt den ersten Treffer, gilt fuer alle gleichen Woerter und nur fuer diesen Schluessel", () => {
  withDict([["maa1", A, 100, 0, "m"], ["maa1", B, 10, 0, "m"], ["maa2", C, 1, 0, "m"]], () => {
    const wahl = { maa: B };
    assert.equal(thp("maa"), A);
    assert.equal(thp("maa", { thpWahl: wahl }), B);
    assert.equal(thp("maa maa", { thpWahl: wahl }), B + ZW + B);
    assert.equal(thp("maa1", { thpWahl: wahl }), A);
    assert.equal(thp("maa2", { thpWahl: wahl }), C);
  });
});

test("E65: eine Wahl, die unter den Treffern fehlt, und leere Optionen aendern nichts", () => {
  withDict([["maa1", A, 100, 0, "m"], ["maa1", B, 10, 0, "m"]], () => {
    assert.equal(thp("maa", { thpWahl: { maa: C } }), A);
    assert.equal(thp("maa", { thpWahl: {} }), A);
    assert.equal(thp("maa", { thpWahl: null }), A);
    assert.equal(thp("maa", {}), A);
  });
  thaiDictReset();
  assert.equal(thp("maa", { thpWahl: { maa: B } }), thp("maa"));
});

test("E65: Grossbuchstaben gehoeren zum Schluessel", () => {
  withDict([["kaao1", KHAO, 1, 0, "h"], ["kaao1", KAO, 2, 0, "t"]], () => {
    const klein = thaiDictChoices("kaao"), gross = thaiDictChoices("Kaao");
    assert.deepEqual(thais(klein), [KAO, KHAO]);
    assert.deepEqual(thais(gross), [KHAO]);
    assert.equal(klein.key, "kaao");
    assert.equal(gross.key, "Kaao");
    assert.equal(thp("kaao", { thpWahl: { kaao: KHAO } }), KHAO);
    assert.equal(thp("Kaao", { thpWahl: { kaao: KAO } }), KHAO);
  });
});

test("E65, E60: Wort, an dessen Ende der Cursor steht", () => {
  assert.equal(thaiDictWordAt("gin gara", 3), "gin");
  assert.equal(thaiDictWordAt("gin gara", 8), "gara");
  assert.equal(thaiDictWordAt("gin gara", 2), null);
  assert.equal(thaiDictWordAt("gin gara", 4), null);
  assert.equal(thaiDictWordAt("gin gara", 0), null);
  assert.equal(thaiDictWordAt("gin, gara", 3), "gin");
  assert.equal(thaiDictWordAt("gin\u200Bgara", 3), "gin");
  assert.equal(thaiDictWordAt("ga-ra1", 6), "ga-ra1");
  assert.equal(thaiDictWordAt("Gin", 3), "Gin");
  assert.equal(thaiDictWordAt("", 0), null);
  assert.equal(thaiDictWordAt("gin 2026", 8), null);
});

test("Zufallseingaben werfen mit Wahl und Fenster nie", () => {
  withDict([["gin1", A, 1, 0, "m"], ["gin1", B, 1, 0, "m"], ["ga1-ra1", C, 1, 0, "mm"]], () => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ#-\\+ '`^~0123456789.,*$\u00E4\u00F6\u00FC";
    let seed = 987;
    const rnd = (n) => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % n; };
    for (let k = 0; k < 3000; k++) {
      let s = "";
      for (let j = rnd(14); j > 0; j--) s += chars[rnd(chars.length)];
      const w = thaiDictWordAt(s, s.length);
      assert.ok(w === null || typeof w === "string", s);
      if (w !== null) { const r = thaiDictChoices(w); assert.ok(r === null || Array.isArray(r.items), s); }
      assert.equal(typeof thp(s, { thpWahl: { gin: B, Gin: A } }), "string", s);
    }
  });
});
