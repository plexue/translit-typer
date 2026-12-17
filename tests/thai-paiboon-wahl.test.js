"use strict";
// Thai Paiboon (thp): Auswahl sekundaerer Woerterbucheintraege, Entscheidungen E65 und E66 (docs/urs/thai/thai.md)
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

test("E66: die Marke = und Zahl waehlt den Platz in der Rangfolge, ohne Marke gilt der erste Treffer", () => {
  withDict([["maa1", A, 100, 0, "m"], ["maa1", B, 10, 0, "m"], ["maa2", C, 1, 0, "m"]], () => {
    assert.equal(thp("maa"), A);
    assert.equal(thp("maa=1"), A);
    assert.equal(thp("maa=2"), B);
    assert.equal(thp("maa=3"), C);
    assert.equal(thp("maa maa=2"), A + ZW + B);
    assert.equal(thp("maa=2 maa=3"), B + ZW + C);
    assert.equal(thp("maa1=2"), B);
    assert.equal(thp("maa2=2"), C);
  });
});

test("E66: Zahl 0, Zahl hinter der Liste und lange Zahlen waehlen den ersten Treffer", () => {
  withDict([["maa1", A, 100, 0, "m"], ["maa1", B, 10, 0, "m"]], () => {
    for (const z of ["0", "00", "3", "99", "99999999999999999999999"]) assert.equal(thp("maa=" + z), A, z);
    assert.equal(thp("maa=02"), B);
  });
});

test("E66: die Marke erscheint nie in der Ausgabe, auch ohne Datei, ohne Treffer und bei # im Wort", () => {
  thaiDictReset();
  assert.equal(thp("maa=2"), thp("maa"));
  assert.equal(thp("maa gin=3"), thp("maa gin"));
  withDict([["maa1", A, 1, 0, "m"]], () => {
    assert.equal(thp("zzz=2"), thp("zzz"));
    assert.equal(thp("gin#=2"), thp("gin#"));
    assert.equal(thp("maa=2"), A);
  });
});

test("E66: Grossbuchstaben bleiben bei der Marke, der Schluessel gilt fuer das Wort ohne Marke", () => {
  withDict([["kaao1", KHAO, 1, 0, "h"], ["kaao1", KAO, 2, 0, "t"]], () => {
    const klein = thaiDictChoices("kaao"), gross = thaiDictChoices("Kaao");
    assert.deepEqual(thais(klein), [KAO, KHAO]);
    assert.deepEqual(thais(gross), [KHAO]);
    assert.equal(klein.key, "kaao");
    assert.equal(gross.key, "Kaao");
    assert.equal(thaiDictChoices("kaao=2").key, "kaao");
    assert.equal(thp("kaao=1"), KAO);
    assert.equal(thp("kaao=2"), KHAO);
    assert.equal(thp("Kaao=2"), KHAO);
  });
});

test("E66: das Fenster kennt die Marke", () => {
  withDict([["maa1", A, 100, 0, "m"], ["maa1", B, 10, 0, "m"], ["maa2", C, 1, 0, "m"]], () => {
    const r = thaiDictChoices("maa=2");
    assert.deepEqual(thais(r), [A, B, C]);
    assert.equal(r.num, 2);
    assert.equal(r.key, "maa");
    assert.equal(thaiDictChoices("maa").num, 0);
    assert.equal(thaiDictChoices("maa=0").num, 0);
    assert.equal(thaiDictChoices("zzz=2"), null);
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

test("E66, E60: die Marke gehoert zum Wort, ein = ohne Zahl nicht", () => {
  assert.equal(thaiDictWordAt("gin=2", 5), "gin=2");
  assert.equal(thaiDictWordAt("gin=2", 3), null);
  assert.equal(thaiDictWordAt("gin=", 4), null);
  assert.equal(thaiDictWordAt("gin=2 gara", 5), "gin=2");
  assert.equal(thaiDictWordAt("ga-ra1=12", 9), "ga-ra1=12");
});

test("Zufallseingaben werfen mit Marke und Fenster nie", () => {
  withDict([["gin1", A, 1, 0, "m"], ["gin1", B, 1, 0, "m"], ["ga1-ra1", C, 1, 0, "mm"]], () => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ#-\\+ '`^~0123456789.,*$=\u00E4\u00F6\u00FC";
    let seed = 987;
    const rnd = (n) => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % n; };
    for (let k = 0; k < 3000; k++) {
      let s = "";
      for (let j = rnd(14); j > 0; j--) s += chars[rnd(chars.length)];
      const w = thaiDictWordAt(s, s.length);
      assert.ok(w === null || typeof w === "string", s);
      if (w !== null) { const r = thaiDictChoices(w); assert.ok(r === null || Array.isArray(r.items), s); }
      assert.equal(typeof thp(s), "string", s);
    }
  });
});
