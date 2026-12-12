/* Awarisch (av, Kyrillisch): Karte, Kontext und Palochka nach docs/urs/awarisch/ (AV1 bis AV9).
   Die alte Karte in 04-cyrillic-more.js bleibt unveraendert (kbd nutzt dieselbe Zeile); diese Datei ersetzt sie nach
   41-context.js (CTX, e am Wortanfang ergibt U+044D, sonst U+0435) und vor dem Aufbau der Schluesselliste (43-keysof.js).
   Palochka (AV4, palochka.md B3, Standard): U+04C0, wenn direkt danach ein Grossbuchstabe folgt oder das Wortende eines
   komplett grossgeschriebenen Wortes erreicht ist, sonst U+04CF. Das Dropdown (Nur gross, Nur klein) folgt mit #170.
   Nur ASCII, Zeichen als Codepoints. */
SCHEMES.av.map = {
  "a": "\u0430", "b": "\u0431", "v": "\u0432", "w": "\u0432",
  "g": "\u0433", "gh": "\u0433\u044a", "h": "\u0433\u044c", "g'": "\u0433\u04cf",
  "d": "\u0434", "e": "\u0435", "ye": "\u0435", "yo": "\u0451",
  "zh": "\u0436", "z": "\u0437", "i": "\u0438", "j": "\u0439",
  "k": "\u043a", "q'": "\u043a\u044a", "tl'": "\u043a\u044c", "k'": "\u043a\u04cf",
  "kk": "\u043a\u043a", "kk'": "\u043a\u04cf\u043a\u04cf",
  "l": "\u043b", "tl": "\u043b\u04cf", "lh": "\u043b\u044a", "llh": "\u043b\u044a\u043b\u044a",
  "m": "\u043c", "n": "\u043d", "o": "\u043e", "p": "\u043f", "r": "\u0440",
  "s": "\u0441", "ss": "\u0441\u0441", "t": "\u0442", "t'": "\u0442\u04cf",
  "u": "\u0443", "f": "\u0444",
  "x": "\u0445", "xx": "\u0445\u0445", "qx": "\u0445\u044a", "x'": "\u0445\u044c",
  "xx'": "\u0445\u044c\u0445\u044c", "xh": "\u0445\u04cf",
  "c": "\u0446", "cc": "\u0446\u0446", "c'": "\u0446\u04cf", "cc'": "\u0446\u04cf\u0446\u04cf",
  "ch": "\u0447", "cch": "\u0447\u0447", "ch'": "\u0447\u04cf", "cch'": "\u0447\u04cf\u0447\u04cf",
  "sh": "\u0448", "shch": "\u0449", "sch": "\u0449",
  "``": "\u044a", "`": "\u044c",
  "y": "\u044b", "eh": "\u044d", "yu": "\u044e", "ya": "\u044f"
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
    return SCHEMES.av.map[key].split(P).join(gross ? PU : P);
  };
  CTX.av = Object.assign({}, CTX.av);
  for (const key of Object.keys(SCHEMES.av.map)) {
    if (SCHEMES.av.map[key].indexOf(P) >= 0) CTX.av[key] = palochka(key);
  }
})();
