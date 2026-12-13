/* Tsesisch (ddo, Kyrillisch): Karte, Kontext und Palochka nach docs/urs/tsesisch/ (E1 bis E15, F1 bis F8).
   Die alte Karte in 33a-cyrillic-v65.js bleibt unveraendert; diese Datei ersetzt sie nach 41-context.js (CTX)
   und vor dem Aufbau der Schluesselliste (43-keysof.js), wie 42d-awarisch.js.
   Palochka (E9, palochka.md B3, Standard): U+04C0, wenn direkt danach ein Grossbuchstabe folgt oder das Wortende
   eines komplett grossgeschriebenen Wortes erreicht ist, sonst U+04CF.
   Nur ASCII, Zeichen als Codepoints. */
SCHEMES.ddo.map = {
  "a": "\u0430", "aa": "\u0430\u0304", "\u0101": "\u0430\u0304", "b": "\u0431", "v": "\u0432", "w": "\u0432",
  "g": "\u0433", "gh": "\u0433\u044a", "h": "\u0433\u044c", "g'": "\u0433\u04cf",
  "d": "\u0434", "e": "\u0435", "ye": "\u0435", "yo": "\u0451",
  "zh": "\u0436", "z": "\u0437", "i": "\u0438", "j": "\u0439",
  "k": "\u043a", "q'": "\u043a\u044a", "tl'": "\u043a\u044c", "k'": "\u043a\u04cf",
  "l": "\u043b", "tl": "\u043b\u04cf", "lh": "\u043b\u044a",
  "m": "\u043c", "n": "\u043d", "o": "\u043e", "p": "\u043f", "p'": "\u043f\u04cf", "r": "\u0440",
  "s": "\u0441", "t": "\u0442", "t'": "\u0442\u04cf", "u": "\u0443", "f": "\u0444",
  "x": "\u0445", "kh": "\u0445", "qx": "\u0445\u044a", "xh": "\u0445\u04cf",
  "c": "\u0446", "ts": "\u0446", "c'": "\u0446\u04cf", "ts'": "\u0446\u04cf",
  "ch": "\u0447", "ch'": "\u0447\u04cf", "sh": "\u0448", "shch": "\u0449", "sch": "\u0449",
  "``": "\u044a", "`": "\u044c", "y": "\u044b", "eh": "\u044d", "yu": "\u044e", "ya": "\u044f",
  "jo": "\u0439\u043e", "ju": "\u0439\u0443", "ja": "\u0439\u0430", "je": "\u0439\u0435",
  "'": "\u04cf", "''": "'"
};
(() => {
  const P = "\u04cf", PU = "\u04c0";
  const istBuchstabe = (ch) => !!ch && /[\p{L}\p{M}]/u.test(ch);
  const istGross = (ch) => !!ch && /\p{Lu}/u.test(ch);
  const wortendeGross = (text, i, len) => {
    if (istBuchstabe(text[i + len])) return false;
    if (!/^\p{Lu}+$/u.test(text.substr(i, len).replace(/[^\p{L}]/gu, ""))) return false;
    for (let j = i - 1; j >= 0 && /\p{L}/u.test(text[j]); j--) if (!istGross(text[j])) return false;
    return true;
  };
  const palochka = (key) => (atStart, afterVowel, prev, text, i) => {
    const gross = istGross(text[i + key.length]) || wortendeGross(text, i, key.length);
    return SCHEMES.ddo.map[key].split(P).join(gross ? PU : P);
  };
  CTX.ddo = Object.assign({}, CTX.ddo, { e: (atStart) => atStart ? "\u044d" : "\u0435" });
  for (const key of Object.keys(SCHEMES.ddo.map)) {
    if (SCHEMES.ddo.map[key].indexOf(P) >= 0) CTX.ddo[key] = palochka(key);
  }
})();
