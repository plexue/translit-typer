/* Akzente bei ru, be, uk, bg und mk nach docs/urs/akzent-slawisch/akzent-slawisch.md (E13 bis E30) und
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
  /* Jotierung bei ru und uk (#306, #313, docs/urs/akzent-slawisch/akzent-slawisch.md, J1 bis J10).
     ru: ia, io, iu, ie nach J11 (E5, E6), j nach Konsonant ergibt \u044c nach E8. uk: ia und iu ergeben ja und ju (J14), io ist kein Schluessel mehr (J5); je ergibt das Zeichen fuer je,
     ie ergibt i und e getrennt, ii ergibt i und das Zeichen fuer ji (J9). Die Formen mit Akzent (ja, ju, jo, je, ji)
     werden vorkomponiert zerlegt; bei ru folgen je und ye dem Kontext je (ruYe). */
  const PRE = { a: "\u00e1", e: "\u00e9", i: "\u00ed", o: "\u00f3", u: "\u00fa" };
  const YA = "\u044f", YU = "\u044e", YE = "\u0435", YO = "\u0451", UE = "\u0454", UI = "\u0457";
  const JOT = {
    ru: {
      plain: { ia: "\u0438\u0430", io: "\u0438\u043e", iu: "\u0438\u0443", ie: "\u0438\u0435" },
      acc: { ja: YA, ju: YU, ya: YA, yu: YU, jo: YO, yo: YO },
      ye: true,
      iot: true,
      softJ: true
    },
    uk: {
      plain: { je: UE, ie: "\u0456\u0435", ii: "\u0456\u0457" },
      acc: { ja: YA, ju: YU, ya: YA, yu: YU, ia: YA, iu: YU, ji: UI, yi: UI, je: UE, ye: UE }
    }
  };
  for (const id of Object.keys(JOT)) {
    const j = JOT[id];
    const map = Object.assign({}, SCHEMES[id].map, j.plain);
    const ctx = Object.assign({}, CTX[id] || {});
    for (const k of Object.keys(j.acc)) map[k.slice(0, -1) + PRE[k.slice(-1)]] = j.acc[k] + ACUTE;
    if (j.ye) {
      const base = ctx.je;
      for (const p of ["j", "y"]) {
        map[p + PRE.e] = YE + ACUTE;
        ctx[p + PRE.e] = (atStart, afterVowel, prev) => base(atStart, afterVowel, prev) + ACUTE;
      }
    }
    if (j.iot) {
      const IOT = { a: [YA, "\u0438\u0430"], o: [YO, "\u0438\u043e"], u: [YU, "\u0438\u0443"], e: [YE, "\u0438\u0435"] };
      for (const v of Object.keys(IOT)) {
        const jot = IOT[v][0], sep = IOT[v][1];
        const pick = (atStart, afterVowel, prev) => (atStart || afterVowel || "\u044c\u044a".includes(prev)) ? jot : sep;
        ctx["i" + v] = pick;
        map["i" + PRE[v]] = sep + ACUTE;
        ctx["i" + PRE[v]] = (atStart, afterVowel, prev) => pick(atStart, afterVowel, prev) + ACUTE;
      }
    }
    if (j.softJ) {
      const KONS = "\u0431\u0432\u0433\u0434\u0436\u0437\u043a\u043b\u043c\u043d\u043f\u0440\u0441\u0442\u0444\u0445\u0446\u0447\u0448\u0449";
      ctx.j = (atStart, afterVowel, prev) => (prev && KONS.includes(prev.toLowerCase())) ? "\u044c" : "\u0439";
    }
    SCHEMES[id].map = map;
    CTX[id] = ctx;
  }
  /* uk: jo und yo (J8, J10). Wortanfang und nach Vokal: j plus o. Nach dem Weichheitszeichen nur o. Nach einem anderen
     Konsonanten: Weichheitszeichen plus o. Nach j-Zeichen, Hartzeichen und anderen Zeichen: j plus o. Mit Akzent steht
     U+0301 immer hinter dem o. */
  const UK_VOWELS = "\u0430\u0435\u0454\u0438\u0456\u0457\u043e\u0443\u044e\u044f";
  const JO = "\u0439\u043e", SOFT_O = "\u044c\u043e", ONLY_O = "\u043e";
  const ukJo = (atStart, afterVowel, prev) => {
    const p = (prev || "").toLowerCase();
    if (atStart || UK_VOWELS.includes(p)) return JO;
    if (p === "\u044c") return ONLY_O;
    return (/\p{L}/u.test(p) && p !== "\u0439" && p !== "\u044a") ? SOFT_O : JO;
  };
  const ukMap = Object.assign({}, SCHEMES.uk.map);
  const ukCtx = Object.assign({}, CTX.uk);
  for (const p of ["j", "y"]) {
    ukMap[p + "o"] = JO;
    ukCtx[p + "o"] = ukJo;
    ukMap[p + PRE.o] = JO + ACUTE;
    ukCtx[p + PRE.o] = (atStart, afterVowel, prev) => ukJo(atStart, afterVowel, prev) + ACUTE;
  }
  /* uk: yy vor a, u, e, i mit Akzent (E11, J13): Akut hinter dem ganzen Ergebnis (E21). */
  const YY = { a: "\u0438\u044f", u: "\u0438\u044e", e: "\u0438\u0454", i: "\u0438\u0457" };
  for (const v of Object.keys(YY)) ukMap["yy" + PRE[v]] = YY[v] + ACUTE;
  SCHEMES.uk.map = ukMap;
  CTX.uk = ukCtx;
})();
