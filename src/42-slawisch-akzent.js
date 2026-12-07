/* Akzente bei ru, be, uk, bg und mk nach docs/urs-1.8.4/akzent-slawisch.md (E13 bis E30) und
   akzent-slawisch-zeichenliste.md. Die Datei laeuft nach 41-context.js (CTX) und vor 43-keysof.js (Schluesselliste).
   Karten und CTX-Eintraege werden ersetzt statt veraendert, damit tt, myv und mdf unberuehrt bleiben (E13).
   Das Zeichen U+00B4 (und bei bg und mk der Backtick) wird nur hinter einem Vokal zum Kombinationszeichen
   (E18), sonst bleibt es ein loses Zeichen (E24). Nur ASCII, Zeichen als Codepoints. */
(() => {
  const ACUTE = "\u0301", GRAVE = "\u0300", TOTTASTE = "\u00b4";
  const grave = (extra) => Object.assign({
    "\u00e0": "\u0430", "\u00e8": "\u0435", "\u00ec": "\u0438", "\u00f2": "\u043e", "\u00f9": "\u0443",
    "\u00e1": "\u0430", "\u00e9": "\u0435", "\u00ed": "\u0438", "\u00f3": "\u043e", "\u00fa": "\u0443"
  }, extra);
  const be = {
    "\u00e1": "\u0430", "\u00e9": "\u044d", "\u00ed": "\u0456", "\u00f3": "\u043e", "\u00fa": "\u0443", "\u00fd": "\u044b"
  };
  for (const p of ["i", "j", "y"]) {
    be[p + "\u00e9"] = "\u0435"; be[p + "\u00e1"] = "\u044f"; be[p + "\u00fa"] = "\u044e"; be[p + "\u00f3"] = "\u0451";
  }
  const AKZENT = {
    ru: { vowels: "\u0430\u0435\u0451\u0438\u043e\u0443\u044b\u044d\u044e\u044f", mark: ACUTE, backtick: false,
      keys: { "\u00e1": "\u0430", "\u00e9": "\u0435", "\u00ed": "\u0438", "\u00f3": "\u043e", "\u00fa": "\u0443", "\u00fd": "\u044b" } },
    be: { vowels: "\u0430\u0435\u0451\u0456\u043e\u0443\u044b\u044d\u044e\u044f", mark: ACUTE, backtick: false, keys: be },
    uk: { vowels: "\u0430\u0435\u0454\u0438\u0456\u0457\u043e\u0443\u044e\u044f", mark: ACUTE, backtick: false,
      keys: { "\u00e1": "\u0430", "\u00e9": "\u0435", "\u00ed": "\u0456", "\u00f3": "\u043e", "\u00fa": "\u0443", "\u00fd": "\u0438" } },
    bg: { vowels: "\u0430\u0435\u0438\u043e\u0443\u044a\u044e\u044f", mark: GRAVE, backtick: true,
      keys: grave({ "\u1ef3": "\u044a", "\u00fd": "\u044a" }) },
    mk: { vowels: "\u0430\u0435\u0438\u043e\u0443\u0440\u043b", mark: GRAVE, backtick: true,
      keys: grave({ "\u0155": "\u0440", "\u013a": "\u043b" }) }
  };
  for (const id of Object.keys(AKZENT)) {
    const z = AKZENT[id];
    const add = {};
    add[TOTTASTE] = z.mark;
    if (z.backtick) add["`"] = z.mark;
    for (const k of Object.keys(z.keys)) add[k] = z.keys[k] + z.mark;
    SCHEMES[id].map = Object.assign({}, SCHEMES[id].map, add);
    const onVowel = (atStart, afterVowel, prev) => (prev && z.vowels.includes(prev.toLowerCase())) ? z.mark : null;
    const ctx = Object.assign({}, CTX[id] || {});
    ctx[TOTTASTE] = onVowel;
    if (z.backtick) ctx["`"] = onVowel;
    CTX[id] = ctx;
  }
  /* Jotierte Vokale (#306, docs/urs-1.8.5/akzent-jotiert.md, J1 bis J4). Neue Schluessel ia, iu, io, ie (ru) und je, ia, iu (uk)
     sowie vorkomponierte Akzentformen. Bei ru folgen ie und die Formen mit e dem Kontext je (ruYe). */
  const PRE = { a: "\u00e1", e: "\u00e9", i: "\u00ed", o: "\u00f3", u: "\u00fa" };
  const YA = "\u044f", YU = "\u044e", YE = "\u0435", YO = "\u0451", UE = "\u0454", UI = "\u0457";
  const JOT = {
    ru: {
      plain: { ia: YA, iu: YU, io: YO, ie: YE },
      acc: { ja: YA, ju: YU, ya: YA, yu: YU, ia: YA, iu: YU, io: YO },
      ye: true
    },
    uk: {
      plain: { je: UE, ia: YA, iu: YU },
      acc: { ja: YA, ju: YU, ya: YA, yu: YU, ia: YA, iu: YU, ji: UI, yi: UI, je: UE, ye: UE, ie: UE }
    }
  };
  for (const id of Object.keys(JOT)) {
    const j = JOT[id];
    const map = Object.assign({}, SCHEMES[id].map, j.plain);
    const ctx = Object.assign({}, CTX[id] || {});
    for (const k of Object.keys(j.acc)) map[k.slice(0, -1) + PRE[k.slice(-1)]] = j.acc[k] + ACUTE;
    if (j.ye) {
      const base = ctx.je;
      ctx.ie = base;
      for (const p of ["j", "y", "i"]) {
        map[p + PRE.e] = YE + ACUTE;
        ctx[p + PRE.e] = (atStart, afterVowel, prev) => base(atStart, afterVowel, prev) + ACUTE;
      }
    }
    SCHEMES[id].map = map;
    CTX[id] = ctx;
  }
})();
