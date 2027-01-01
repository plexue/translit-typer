/* Kabardinisch (kbd, Kyrillisch): Tastenzuordnung nach docs/urs/kabardinisch/kabardinisch.md (K1 bis K19).
   Ersetzt die alte Karte aus 04-cyrillic-more.js nach 41-context.js und vor 43-keysof.js.
   e ergibt immer U+0435 (K19): der Eintrag in CTX entfaellt.
   Palochka: vorerst immer U+04CF; die Form nach K15 (U+04C0, Dropdown, #170) und die
   Grossschreibung nach K18 folgen in einem eigenen Schritt.
   Nur ASCII, Zeichen als Codepoints. */
SCHEMES.kbd.map = {
  "a": "\u044d", "aa": "\u0430", "eh": "\u044d", "b": "\u0431", "v": "\u0432",
  "g": "\u0433", "gh": "\u0433\u044a", "d": "\u0434", "dj": "\u0434\u0436",
  "e": "\u0435", "je": "\u0435", "ja": "\u0435", "jo": "\u0451", "ju": "\u044e", "jaa": "\u044f",
  "zh": "\u0436", "zh`": "\u0436\u044c", "z": "\u0437",
  "i": "\u0438", "jy": "\u0438", "yj": "\u0438", "j": "\u0439",
  "k": "\u043a", "q": "\u043a\u044a", "kx": "\u043a\u0445\u044a", "k'": "\u043a\u04cf",
  "l": "\u043b", "lh": "\u043b\u044a", "l'": "\u043b\u04cf", "lh'": "\u043b\u04cf",
  "m": "\u043c", "n": "\u043d", "o": "\u043e", "p": "\u043f", "p'": "\u043f\u04cf",
  "r": "\u0440", "s": "\u0441", "t": "\u0442", "t'": "\u0442\u04cf",
  "u": "\u0443", "w": "\u0443", "f": "\u0444", "f'": "\u0444\u04cf",
  "x": "\u0445", "kh": "\u0445", "xh": "\u0445\u044a", "h": "\u0445\u044c",
  "ts": "\u0446", "c": "\u0446", "ts'": "\u0446\u04cf", "c'": "\u0446\u04cf",
  "ch": "\u0447", "ch'": "\u0447\u04cf", "sh": "\u0448",
  "sh`": "\u0449", "sh'": "\u0449\u04cf", "sh`'": "\u0449\u04cf",
  "\"": "\u044a", "`": "\u044c", "y": "\u044b", "\u0131": "\u044b", "\u0259": "\u044b",
  "'": "\u04cf", "|": "\u04cf"
};
delete CTX.kbd;
