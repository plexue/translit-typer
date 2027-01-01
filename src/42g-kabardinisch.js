/* Kabardinisch (kbd, Kyrillisch): Tastenzuordnung nach docs/urs/kabardinisch/kabardinisch.md (K1 bis K19).
   Ersetzt die alte Karte aus 04-cyrillic-more.js nach 41-context.js und vor 43-keysof.js.
   e ergibt immer U+0435 (K19): der Eintrag in CTX entfaellt.
   Palochka nach K15 und K20 (docs/urs-1.8.8/palochka.md B3, Standard): U+04C0, wenn direkt danach ein Grossbuchstabe
   folgt oder das Wortende eines komplett grossgeschriebenen Wortes erreicht ist, sonst U+04CF. Das Dropdown
   (Nur gross, Nur klein) folgt mit #170. Die Grossschreibung bei mehrzeichiger Ausgabe (K18) regelt die Engine.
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
    return SCHEMES.kbd.map[key].split(P).join(gross ? PU : P);
  };
  CTX.kbd = {};
  for (const key of Object.keys(SCHEMES.kbd.map)) {
    if (SCHEMES.kbd.map[key].indexOf(P) >= 0) CTX.kbd[key] = palochka(key);
  }
  const grossMehr = (key) => (atStart, afterVowel, prev, text, i) => {
    const res = SCHEMES.kbd.map[key];
    if (!istGross(text[i])) return res;
    const alles = istGross(text[i + 1]) || wortendeGross(text, i, 1);
    return { text: alles ? res.toUpperCase() : res.charAt(0).toUpperCase() + res.slice(1) };
  };
  for (const key of ["h", "q"]) CTX.kbd[key] = grossMehr(key);
})();
