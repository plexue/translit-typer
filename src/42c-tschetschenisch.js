/* Tschetschenisch (ce, Kyrillisch) und Inguschisch (inh): Karte, Kontext und Beispiele nach docs/urs/tschetschenisch/ (T1 bis T17)
   und docs/urs/inguschisch/ (I3, I9). Die alte Karte in 04-cyrillic-more.js bleibt unveraendert; diese Datei ersetzt sie nach
   41-context.js (CTX) und vor dem Aufbau der Schluesselliste (43-keysof.js). inh uebernimmt die neue Karte von ce ohne Ausnahme (I9).
   Entfallen gegenueber der alten Karte: ja, jo, ju, je, eh, ts, sch und der Apostroph allein (der Backtick ergibt U+044C, T11).
   Palochka: jede einzelne Palochka ergibt U+04C0 (T9); der Umgebungsmodus (Button) folgt separat.
   e (T5): U+044D am Wortanfang, nach einem Vokal und nach einem Nicht-Buchstaben, sonst U+0435; ie ergibt immer U+0435.
   Nur ASCII, Zeichen als Codepoints. */
SCHEMES.ce.map = {
  "a": "\u0430", "b": "\u0431", "v": "\u0432",
  "g": "\u0433", "d": "\u0434", "e": "\u0435",
  "z": "\u0437", "i": "\u0438", "y": "\u0439",
  "k": "\u043a", "l": "\u043b", "m": "\u043c",
  "n": "\u043d", "o": "\u043e", "p": "\u043f",
  "r": "\u0440", "s": "\u0441", "t": "\u0442",
  "u": "\u0443", "f": "\u0444", "x": "\u0445",
  "c": "\u0446", "q": "\u043a\u0445", "h": "\u0445\u04c0",
  "j": "\u04c0", "\u0131": "\u044b",
  "zh": "\u0436", "\u01b6": "\u0436", "ch": "\u0447",
  "\u00e7": "\u0447", "sh": "\u0448", "\u015f": "\u0448",
  "shch": "\u0449", "\u015f\u00e7": "\u0449",
  "ae": "\u0430\u044c", "\u00e4": "\u0430\u044c", "oe": "\u043e\u044c",
  "\u00f6": "\u043e\u044c", "ueoe": "\u043e\u044c", "\u00fc\u00f6": "\u043e\u044c",
  "ue": "\u0443\u044c", "\u00fc": "\u0443\u044c",
  "gh": "\u0433\u04c0", "\u0121": "\u0433\u04c0", "kh": "\u043a\u04c0",
  "ph": "\u043f\u04c0", "th": "\u0442\u04c0", "xh": "\u0445\u044c",
  "\u1e8b": "\u0445\u044c", "q'": "\u043a\u044a", "q\u0307": "\u043a\u044a",
  "c'": "\u0446\u04c0", "\u010b": "\u0446\u04c0", "ch'": "\u0447\u04c0",
  "\u00e7\u0307": "\u0447\u04c0", "|": "\u04c0",
  "ie": "\u0435", "uo": "\u043e", "ii": "\u0438\u0439",
  "qq": "\u043a\u043a\u0445", "qq'": "\u043a\u043a\u044a", "`": "\u044c",
  "``": "\u044a",
  "ya": "\u0439\u0430", "yu": "\u0439\u0443", "yo": "\u0439\u043e",
  "ye": "\u0439\u0435", "yae": "\u0439\u0430\u044c", "y\u00e4": "\u0439\u0430\u044c",
  "yue": "\u0439\u0443\u044c", "y\u00fc": "\u0439\u0443\u044c", "ya_": "\u044f",
  "yu_": "\u044e", "yo_": "\u0451", "yae_": "\u044f\u044c",
  "y\u00e4_": "\u044f\u044c", "yue_": "\u044e\u044c", "y\u00fc_": "\u044e\u044c"
};
(() => {
  const eKontext = (atStart, afterVowel) => (atStart || afterVowel) ? "\u044d" : "\u0435";
  CTX.ce = { e: eKontext };
  SCHEMES.inh.map = Object.assign({}, SCHEMES.ce.map);
  CTX.inh = { e: eKontext };
  EXAMPLES.ce = ["Marsha doghiila! Noxchiin mott \u2014 Barkalla.",
  "Marsha doghiila, Noxchiin mott! Barkalla, Noxchiin mott.",
  "gh kh ph th c' ch' q q' h xh, ae oe ue, ya_ yae_ ii"];
  EXAMPLES.inh = ["Ghalghay mott \u2014 Magas.",
  "Nazran`, Malgobek, Ingushetiya_.",
  "q q' xh x gh kh ph th c' ch' ae yae_ ii"];
})();
