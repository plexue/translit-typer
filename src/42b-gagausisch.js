/* Gagausisch (gag, Kyrillisch): Karte und Kontext nach docs/urs/gagausisch/ (F1 bis F5, Abschnitte B und C, Version 1.8.5).
   Die alte Karte in 33a-cyrillic-v65.js bleibt unveraendert; diese Datei ersetzt sie nach 41-context.js (CTX)
   und vor dem Aufbau der Schluesselliste (43-keysof.js). Konverter und Nachbearbeitung: 48d-gagausisch.js.
   y (F4): j-Laut (U+0439), wenn ein Vokalbuchstabe davor oder danach steht, sonst U+044B; yy am Wortanfang oder nach Vokal = U+0439 U+044B,
   nach Konsonant = U+044B U+0439. Nur ASCII, Zeichen als Codepoints. */
SCHEMES.gag.map = {
  "a": "\u0430", "b": "\u0431", "v": "\u0432", "d": "\u0434",
  "e": "\u0435", "z": "\u0437", "k": "\u043a", "l": "\u043b",
  "m": "\u043c", "n": "\u043d", "o": "\u043e", "p": "\u043f",
  "r": "\u0440", "s": "\u0441", "t": "\u0442", "u": "\u0443",
  "f": "\u0444", "g": "\u0433", "h": "\u0445", "i": "\u0438",
  "j": "\u0436", "zh": "\u0436", "\u0131": "\u044b", "y": "\u0439",
  "yy": "\u0439\u044b", "ya": "\u0439\u0430", "yu": "\u0439\u0443", "yo": "\u0439\u043e",
  "ya_": "\u044f", "yu_": "\u044e", "yo_": "\u0451", "ye": "\u0435",
  "\u00e4": "\u04d3", "ae": "\u04d3", "\u00f6": "\u04e7", "oe": "\u04e7",
  "\u00fc": "\u04f1", "ue": "\u04f1", "c": "\u04c2", "dj": "\u04c2",
  "dzh": "\u04c2", "\u00e7": "\u0447", "ch": "\u0447", "\u015f": "\u0448",
  "\u0219": "\u0448", "sh": "\u0448", "shch": "\u0449", "\u015f\u00e7": "\u0449",
  "\u0219\u00e7": "\u0449", "\u0163": "\u0446", "\u021b": "\u0446", "tz": "\u0446",
  "\u00ea": "\u044d", "e_": "\u044d", "\"": "\u044a", "'": "\u044c",
  "w": "\u0432", "q": "\u043a", "qu": "\u043a\u0432", "x": "\u043a\u0441"
};
SCHEMES.gag.type = "gag";
(() => {
  const VOKAL_NACH = /[aeiou\u0131\u0130\u00e4\u00f6\u00fc\u00ea]/i;
  CTX.gag = {
    y: (atStart, afterVowel, prev, text, i) =>
      (afterVowel || VOKAL_NACH.test((text || "").charAt((i || 0) + 1))) ? "\u0439" : "\u044b",
    yy: (atStart, afterVowel) => (atStart || afterVowel) ? "\u0439\u044b" : "\u044b\u0439"
  };
})();
