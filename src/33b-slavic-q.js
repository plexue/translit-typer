/* Serbisch, Bosnisch und Makedonisch (sr, bs, mk): Ergaenzungen der Karten nach docs/urs/serbisch/serbisch.md (S6, S9)
   und makedonisch.md (K5, K6). Die Datei laeuft nach 33a (dort entsteht bs) und vor dem Aufbau der
   Schluesselliste (43-keysof.js). Die Karte von cnr (32-cyrillic-kartvelian.js) ist eine Kopie und bleibt unveraendert.
   Nur ASCII, Zeichen als Codepoints. */
const SLAV_QWXY = {
  qu: "\u043a\u0432", q: "\u043a\u0432", w: "\u0432", x: "\u043a\u0441",
  y: "\u0438", ya: "\u0458\u0430", ye: "\u0458\u0435", yi: "\u0458\u0438", yo: "\u0458\u043e", yu: "\u0458\u0443"
};
Object.assign(SCHEMES.sr.map, SLAV_QWXY, { tj: "\u045b", cj: "\u045b" });
Object.assign(SCHEMES.bs.map, SLAV_QWXY, { tj: "\u045b", cj: "\u045b" });
Object.assign(SCHEMES.mk.map, SLAV_QWXY, { "\u01f5": "\u0453", "\u1e31": "\u045c" });
SCHEMES.sr.type = "slavsr";
SCHEMES.bs.type = "slavsr";
SCHEMES.mk.type = "slavmk";
