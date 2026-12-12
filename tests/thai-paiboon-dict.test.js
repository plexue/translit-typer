"use strict";
// Thai Paiboon (thp): Woerterbuch laden und nachschlagen, Entscheidungen E46 bis E54, E60, E61 (docs/urs/thai/thai.md)
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { latest } = require("./_helpers");
const { SCHEMES, thaiDictSet, thaiDictReset } = require(latest("engine"));
const thp = (t) => SCHEMES.thp.convert(t);
const ZW = "\u200B";
const MARK = "\u0E17\u0E14\u0E2A\u0E2D\u0E1A";
const MARK2 = "\u0E17\u0E14\u0E25\u0E2D\u0E07";
const MA = "\u0E21\u0E32";
const dict = (list) => ({ format: 1, spalten: ["schluessel", "thai", "haeufigkeit", "variante", "klassen"], eintraege: list });
const withDict = (list, fn) => { thaiDictReset(); assert.equal(thaiDictSet(dict(list)), true); try { fn(); } finally { thaiDictReset(); } };

test("E52, W5: ohne geladene Datei gelten die Silbenregeln", () => {
  thaiDictReset();
  assert.equal(thp("gin"), "\u0E01\u0E34\u0E19");
});

test("thaiDictSet lehnt ein falsches Format ab und aendert nichts", () => {
  thaiDictReset();
  assert.equal(thaiDictSet(null), false);
  assert.equal(thaiDictSet({ format: 2, eintraege: [] }), false);
  assert.equal(thaiDictSet({ format: 1 }), false);
  assert.equal(thp("gin"), "\u0E01\u0E34\u0E19");
});

test("Treffer ersetzt die Regelausgabe; Ton nur, wenn angegeben (E50)", () => {
  withDict([["gin1", MARK, 5, 0, "m"]], () => {
    assert.equal(thp("gin"), MARK);
    assert.equal(thp("gin1"), MARK);
    assert.notEqual(thp("gin2"), MARK);
    assert.equal(thp("gin2"), "\u0E01\u0E34\u0E48\u0E19");
  });
});

test("E51: Bindestrich und Rueckstrich bleiben beim Abgleich unberuecksichtigt", () => {
  withDict([["ga1-ra1", MARK2, 1, 0, "mm"]], () => {
    for (const w of ["gara", "ga-ra", "ga\\ra", "ga1-ra1", "ga-ra1"]) assert.equal(thp(w), MARK2, w);
    assert.notEqual(thp("ga-ra2"), MARK2);
  });
});

test("E10, E9, E19: Akzente, Umlaute und ASCII-Formen finden dasselbe Wort", () => {
  withDict([["bpaa4", MARK, 1, 0, "m"], ["deu1-ng1", MARK2, 1, 0, "mm"], ["gor1", MARK, 1, 0, "m"], ["ger1", MARK2, 1, 0, "m"], ["gaae1", MARK, 1, 0, "m"]], () => {
    assert.equal(thp("bpaa'"), MARK);
    assert.equal(thp("bpaa4"), MARK);
    assert.notEqual(thp("bpaa2"), MARK);
    assert.equal(thp("d\u00FCng"), MARK2);
    assert.equal(thp("deung"), MARK2);
    assert.equal(thp("gO"), MARK);
    assert.equal(thp("gor"), MARK);
    assert.equal(thp("goe"), MARK2);
    assert.equal(thp("ger"), MARK2);
    assert.equal(thp("g\u00E4\u00E4"), MARK);
    assert.equal(thp("gaae"), MARK);
  });
});

test("E3, E40: Diphthonge mit Glide kurz und lang gleichwertig", () => {
  withDict([["suai1", MARK, 1, 0, "h"], ["kiao1", MARK2, 1, 0, "t"]], () => {
    for (const w of ["suai", "suuai", "Suai"]) assert.equal(thp(w), MARK, w);
    for (const w of ["kiao", "kiiao"]) assert.equal(thp(w), MARK2, w);
  });
});

test("E60: Woerter einzeln; Leerzeichen, Satzzeichen und Ziffern wie in den Silbenregeln", () => {
  withDict([["gin1", MARK, 1, 0, "m"], ["ga1-ra1", MARK2, 1, 0, "mm"]], () => {
    assert.equal(thp("gin gara"), MARK + ZW + MARK2);
    assert.equal(thp("gin, gin."), MARK + "," + ZW + MARK + ".");
    assert.equal(thp("gin 2026"), MARK + ZW + "\u0E52\u0E50\u0E52\u0E56");
    assert.equal(thp("gin - gin"), MARK + ZW + "-" + ZW + MARK);
    assert.equal(thp("gin+"), MARK + "\u0E46");
    assert.equal(thp("ga\\+ra"), "\u0E01\u0E30+\u0E23\u0E30");
    assert.equal(thp(" gin"), ZW + MARK);
    assert.equal(thp(""), "");
  });
});

test("E60: kein Abgleich ueber Leerzeichen hinweg", () => {
  withDict([["ga1-ra1", MARK2, 1, 0, "mm"]], () => {
    assert.equal(thp("ga ra"), "\u0E01\u0E30" + ZW + "\u0E23\u0E30");
  });
});

test("W3: Woerter mit # werden nicht nachgeschlagen", () => {
  thaiDictReset();
  const plain = thp("gin#");
  withDict([["gin1", MARK, 1, 0, "m"]], () => assert.equal(thp("gin#"), plain));
});

test("E42, W5: Woerter ohne Treffer und nicht lesbare Silben bleiben wie in den Silbenregeln", () => {
  withDict([["gin1", MARK, 1, 0, "m"]], () => {
    assert.equal(thp("Hello"), "Hello");
    assert.equal(thp("gin xyz"), MARK + ZW + "xyz");
    assert.equal(thp("gin-xyz-gin"), "\u0E01\u0E34\u0E19xyz\u0E01\u0E34\u0E19");
  });
});

test("E46: Hauptwort vor Variante, danach absteigende Haeufigkeit", () => {
  withDict([["maa1", "\u0E01", 100, 1, "m"], ["maa1", "\u0E02", 10, 0, "m"], ["maa1", "\u0E03", 50, 0, "m"]], () => {
    assert.equal(thp("maa"), "\u0E03");
  });
});

test("E48, E53: Hauptwort ohne Haeufigkeit hinter der Variante mit Haeufigkeit; Zaehler 0 zaehlt als keine", () => {
  withDict([["maa1", "\u0E01", 7, 1, "m"], ["maa1", "\u0E02", 0, 0, "m"]], () => assert.equal(thp("maa"), "\u0E01"));
  withDict([["maa1", "\u0E01", 7, 1, "m"], ["maa1", "\u0E02", 3, 0, "m"]], () => assert.equal(thp("maa"), "\u0E02"));
});

test("E46: bei Gleichstand gewinnt der Treffer gleich der Regelausgabe, danach die Thai-Schreibung", () => {
  withDict([["maa1", "\u0E01", 3, 0, "m"], ["maa1", MA, 3, 0, "m"]], () => assert.equal(thp("maa"), MA));
  withDict([["maa1", "\u0E03", 0, 0, "m"], ["maa1", "\u0E02", 0, 0, "m"]], () => assert.equal(thp("maa"), "\u0E02"));
});

test("E6, E7, E54: Grossbuchstabe filtert nach hoher Klasse; ohne Klasse trifft er nicht", () => {
  withDict([
    ["kaao1", "\u0E02\u0E32\u0E27", 1, 0, "h"], ["kaao1", "\u0E04\u0E32\u0E27", 2, 0, "t"],
    ["baan1", MARK, 1, 0, "m"], ["kuu1", MARK2, 1, 0, ""]
  ], () => {
    assert.equal(thp("kaao"), "\u0E04\u0E32\u0E27");
    assert.equal(thp("Kaao"), "\u0E02\u0E32\u0E27");
    assert.equal(thp("Baan"), MARK);
    assert.equal(thp("kuu"), MARK2);
    assert.equal(thp("Kuu"), "\u0E02\u0E39");
  });
});

test("E7: Grossbuchstabe mitten in einer Silbe zaehlt wie ein Kleinbuchstabe, je Silbe wirkt er einzeln", () => {
  withDict([["kaao1", MARK2, 1, 0, "t"], ["ka1-sa1", MARK, 1, 0, "hh"], ["ka1-sa1", "\u0E01", 9, 0, "tt"]], () => {
    assert.equal(thp("kaAo"), MARK2);
    assert.equal(thp("Ka-Sa"), MARK);
    assert.equal(thp("Ka-sa"), MARK);
    assert.equal(thp("ka-sa"), "\u0E01");
  });
});

test("Zufallseingaben werfen mit geladenem Woerterbuch nie", () => {
  withDict([["gin1", MARK, 1, 0, "m"], ["ga1-ra1", MARK2, 1, 0, "mm"], ["suai1", MA, 1, 0, "h"]], () => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ#-\\+ '`^~0123456789.,*$\u00E4\u00F6\u00FC";
    let seed = 4321;
    const rnd = (n) => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % n; };
    for (let k = 0; k < 5000; k++) {
      let s = "";
      for (let j = rnd(14); j > 0; j--) s += chars[rnd(chars.length)];
      assert.equal(typeof thp(s), "string", s);
    }
  });
});

test("E61: mit der echten Datei steht ไทย vor ไท bei tai1", () => {
  const data = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "thai-paiboon-dict.json"), "utf8"));
  const TAI = "\u0E44\u0E17", THAI = "\u0E44\u0E17\u0E22";
  const row = data.eintraege.find((e) => e[0] === "tai1" && e[1] === TAI);
  assert.ok(row, "Eintrag tai1 fehlt");
  assert.equal(row[2], 0);
  thaiDictReset();
  assert.equal(thaiDictSet(data), true);
  try {
    assert.equal(thp("tai1"), THAI);
    assert.equal(thp("puut3 tai1 dai3"), "\u0E1E\u0E39\u0E14" + ZW + THAI + ZW + "\u0E44\u0E14\u0E49");
  } finally { thaiDictReset(); }
});
