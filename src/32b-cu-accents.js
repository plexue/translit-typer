/* ---------- Kirchenslawisch (cu): Akzente und Zeichen \u00fcber dem Wort (E10 bis E15, E23, E24, E27, E39, E47) ---------- */
/* Nur neue Schl\u00fcssel; die Tabelle in 32-cyrillic-kartvelian.js bleibt unver\u00e4ndert (E5). Kombinationszeichen als \u-Escapes. */
(function () {
  const M = SCHEMES.cu.map;
  const add = (keys, value) => { for (const k of keys) M[k] = value; };

  /* Einzelsymbole (E10) */
  add(["/"], "\u0301");
  add(["<"], "\u0300");
  add([">"], "\u0311");
  add(["\u00b0"], "\u0486");
  add(["="], "\u0483");

  /* Pr\u00e4fix ~ oder + mit einem Buchstaben (E11, E12) */
  const PREFIX = {
    o:"\u0301", v:"\u0300", k:"\u0311", p:"\u0486", t:"\u0483", d:"\u0485",
    i:"\u0486\u0301", a:"\u0486\u0300", g:"\u0486\u0311", e:"\u030F"
  };
  for (const [l, v] of Object.entries(PREFIX)) add(["~" + l, "+" + l], v);

  /* Namen in Klammern, Gruppe 1: Akzente und Hauchzeichen (E27) */
  add(["{oksia}", "{acute}", "{akut}"], "\u0301");
  add(["{varia}", "{grave}", "{gravis}"], "\u0300");
  add(["{kamora}", "{inverted-breve}"], "\u0311");
  add(["{psili}", "{psili-pneumata}"], "\u0486");
  add(["{dasia}", "{dasia-pneumata}"], "\u0485");
  add(["{kendema}", "{double-grave}", "{doppelgravis}"], "\u030F");
  add(["{iso}"], "\u0486\u0301");
  add(["{apostrof}", "{apostrophe}"], "\u0486\u0300");
  add(["{grosser-apostrof}", "{great-apostrophe}"], "\u0486\u0311");

  /* Gruppe 2: weitere Zeichen \u00fcber dem Wort (E23) */
  add(["{titlo}"], "\u0483");
  add(["{titlo-left}", "{titlo-links}"], "\uFE2E");
  add(["{titlo-right}", "{titlo-rechts}"], "\uFE2F");
  add(["{pokrytie}"], "\u0487");
  add(["{vzmet}"], "\uA66F");
  add(["{kavyka}"], "\uA67C");
  add(["{payerok}"], "\uA67D");
  add(["{palatalization}", "{palatalisierung}"], "\u0484");

  /* Gruppe 3: Zahlzeichen (E24) */
  add(["{10000}", "{enclosing-circle}", "{zehntausend}"], "\u20DD");
  add(["{100000}", "{hundred-thousands}", "{hunderttausend}"], "\u0488");
  add(["{1000000}", "{millions}", "{million}"], "\u0489");
  add(["{10000000}", "{ten-millions}", "{zehn-millionen}"], "\uA670");
  add(["{100000000}", "{hundred-millions}", "{hundert-millionen}"], "\uA671");
  add(["{1000000000}", "{thousand-millions}", "{milliarde}"], "\uA672");

  /* Gruppe 4: 42 kombinierende Buchstaben, nur Unicode-Namen (E39) */
  const SUP = {
    "letter-be":0x2DE0, "letter-ve":0x2DE1, "letter-ghe":0x2DE2,
    "letter-de":0x2DE3, "letter-zhe":0x2DE4, "letter-ze":0x2DE5,
    "letter-ka":0x2DE6, "letter-el":0x2DE7, "letter-em":0x2DE8,
    "letter-en":0x2DE9, "letter-o":0x2DEA, "letter-pe":0x2DEB,
    "letter-er":0x2DEC, "letter-es":0x2DED, "letter-te":0x2DEE,
    "letter-ha":0x2DEF, "letter-tse":0x2DF0, "letter-che":0x2DF1,
    "letter-sha":0x2DF2, "letter-shcha":0x2DF3, "letter-fita":0x2DF4,
    "letter-es-te":0x2DF5, "letter-a":0x2DF6, "letter-ie":0x2DF7,
    "letter-djerv":0x2DF8, "letter-monograph-uk":0x2DF9, "letter-yat":0x2DFA,
    "letter-yu":0x2DFB, "letter-iotified-a":0x2DFC, "letter-little-yus":0x2DFD,
    "letter-big-yus":0x2DFE, "letter-iotified-big-yus":0x2DFF, "letter-ukrainian-ie":0xA674,
    "letter-i":0xA675, "letter-yi":0xA676, "letter-u":0xA677,
    "letter-hard-sign":0xA678, "letter-yeru":0xA679, "letter-soft-sign":0xA67A,
    "letter-omega":0xA67B, "letter-ef":0xA69E, "letter-iotified-e":0xA69F,
  };
  for (const [n, cp] of Object.entries(SUP)) M["{" + n + "}"] = String.fromCodePoint(cp);
})();
