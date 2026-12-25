/* Montenegrinisch (cnr): Ergaenzungen der Karte nach docs/urs/montenegrinisch/montenegrinisch.md (M6, M11, M12).
   Die Karte in 32-cyrillic-kartvelian.js bleibt unveraendert; diese Datei ergaenzt sie vor dem Aufbau der
   Schluesselliste (43-keysof.js). Nur ASCII, Zeichen als Codepoints. */
Object.assign(SCHEMES.cnr.map, {
  sj: "\u0441\u0301", zj: "\u0437\u0301", tj: "\u045b", cj: "\u045b",
  qu: "\u043a\u0432", q: "\u043a\u0432", w: "\u0432", x: "\u043a\u0441",
  y: "\u0438", ya: "\u0458\u0430", ye: "\u0458\u0435", yi: "\u0458\u0438", yo: "\u0458\u043e", yu: "\u0458\u0443"
});
SCHEMES.cnr.type = "cnr";
