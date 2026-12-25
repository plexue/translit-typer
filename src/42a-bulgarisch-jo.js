/* Bulgarisch: jo und yo nach einem Konsonanten ergeben \u044c\u043e (E33 in docs/urs/akzent-vor-vokal/akzent-vor-vokal.md).
   Die Datei laeuft nach 42-slawisch-akzent.js und vor 43-keysof.js. Am Wortanfang und nach einem Vokal gibt die
   Kontextfunktion null zurueck, dann gelten die kuerzeren Schluessel j, y und o wie bisher. Nur ASCII, Zeichen als Codepoints. */
(() => {
  const VOKALE = "\u0430\u0435\u0438\u043e\u0443\u044a\u044e\u044f";
  const nachKonsonant = (atStart, afterVowel, prev) =>
    (prev && /\p{L}/u.test(prev) && !VOKALE.includes(prev.toLowerCase())) ? "\u044c\u043e" : null;
  SCHEMES.bg.map = Object.assign({}, SCHEMES.bg.map, { jo: "\u044c\u043e", yo: "\u044c\u043e" });
  const ctx = Object.assign({}, CTX.bg || {});
  ctx.jo = nachKonsonant;
  ctx.yo = nachKonsonant;
  CTX.bg = ctx;
})();
