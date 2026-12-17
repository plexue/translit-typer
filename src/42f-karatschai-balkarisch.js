/* Karatschai-Balkarisch (krc, Kyrillisch): Karte, Kontext und Beispiele nach docs/urs/karatschai-balkarisch/ (E6 bis E11, E19, E20; Issue #453).
   Die alte Karte in 32-cyrillic-kartvelian.js bleibt unveraendert; diese Datei ersetzt sie nach 41-context.js (CTX)
   und vor dem Aufbau der Schluesselliste (43-keysof.js). Eine Schreibweise nach der Zeitung (E19).
   Entfallen gegenueber der alten Karte: ja, jo, ju, je (j ergibt jetzt U+0436, E6/E11).
   y (E7): U+0439, wenn ein Vokalbuchstabe davor oder danach steht, sonst U+044B; yy am Wortanfang oder nach Vokal = U+0439 U+044B,
   nach Konsonant = U+044B U+0439. e (E8, F7 Option A): U+044D am Wortanfang und nach Nicht-Buchstaben (auch Bindestrich), sonst U+0435.
   w zaehlt nicht als Vokalbuchstabe (E7); kyrillische Vokalbuchstaben zaehlen nach F6 (davor und danach).
   Nur ASCII, Zeichen als Codepoints. */
SCHEMES.krc.map = {
  "a": "\u0430", "b": "\u0431", "v": "\u0432", "g": "\u0433",
  "d": "\u0434", "e": "\u0435", "z": "\u0437", "i": "\u0438",
  "k": "\u043a", "l": "\u043b", "m": "\u043c", "n": "\u043d",
  "o": "\u043e", "p": "\u043f", "r": "\u0440", "s": "\u0441",
  "t": "\u0442", "u": "\u0443", "f": "\u0444", "h": "\u0445",
  "x": "\u0445", "kh": "\u0445", "gh": "\u0433\u044a", "\u011f": "\u0433\u044a",
  "c": "\u0434\u0436", "dj": "\u0434\u0436", "j": "\u0436", "zh": "\u0436",
  "y": "\u044b", "yy": "\u0439\u044b", "\u0131": "\u044b", "q": "\u043a\u044a",
  "\u00f1": "\u043d\u0433", "w": "\u0443", "ts": "\u0446", "\u00e7": "\u0447",
  "ch": "\u0447", "sh": "\u0448", "\u015f": "\u0448", "shch": "\u0449",
  "sch": "\u0449", "ya": "\u0439\u0430", "yu": "\u0439\u0443", "yo": "\u0439\u043e",
  "ye": "\u0435", "ya_": "\u044f", "yu_": "\u044e", "yo_": "\u0451",
  "\u00fc": "\u044e", "ue": "\u044e", "\u00e4": "\u044f", "ae": "\u044f",
  "\u00f6": "\u0451", "oe": "\u0451", "eh": "\u044d", "\"": "\u044a",
  "'": "\u044c"
};
(() => {
  const VOKAL_NACH = /[aeiou\u0131\u0130\u00e4\u00f6\u00fc\u0430\u0435\u0451\u0438\u043e\u0443\u044b\u044d\u044e\u044f]/i;
  const davor = (afterVowel, text, i) => {
    let j = (i || 0) - 1;
    while (j >= 0 && text.charAt(j) === "\\") j--;
    return afterVowel && !(j >= 0 && /w/i.test(text.charAt(j)));
  };
  CTX.krc = {
    e: (atStart) => atStart ? "\u044d" : "\u0435",
    y: (atStart, afterVowel, prev, text, i) =>
      (davor(afterVowel, text, i) || VOKAL_NACH.test((text || "").charAt((i || 0) + 1))) ? "\u0439" : "\u044b",
    yy: (atStart, afterVowel, prev, text, i) => (atStart || davor(afterVowel, text, i)) ? "\u0439\u044b" : "\u044b\u0439"
  };
  EXAMPLES.krc = ["Adamla erkin bolub tuwad\u0131la.",
  "C\u0131l, colda, curtnu, quwan\u00e7.",
  "c gh q \u00f1 \u011f \u015f \u00e7 \u0131 w, ya_ yu_ yo_, yy"];
})();
