/* Montenegrinisch (cnr): Ergaenzungen der Karte nach docs/urs/montenegrinisch/montenegrinisch.md (M6, M11, M12).
   Die Karte in 32-cyrillic-kartvelian.js bleibt unveraendert; diese Datei ergaenzt sie vor dem Aufbau der
   Schluesselliste (43-keysof.js). Nur ASCII, Zeichen als Codepoints. */
Object.assign(SCHEMES.cnr.map, {
  sj: "\u0441\u0301", zj: "\u0437\u0301"
});
SCHEMES.cnr.type = "cnr";
