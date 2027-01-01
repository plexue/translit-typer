/* Bosnisch-Serbisch-Kroatisch und Makedonisch (bsc, mk): Typ und Ergaenzungen (SLAV_QWXY steht in 00-cyrillic-basis.js) nach docs/urs/serbisch/serbisch.md (S6, S9)
   und makedonisch.md (K5, K6). Die Datei laeuft nach 33a (dort entsteht bs) und vor dem Aufbau der
   Schluesselliste (43-keysof.js). Die Karte von cnr (32-cyrillic-kartvelian.js) ist eine Kopie und bleibt unveraendert.
   Nur ASCII, Zeichen als Codepoints. */
Object.assign(SCHEMES.mk.map, SLAV_QWXY, { "\u01f5": "\u0453", "\u1e31": "\u045c" });
SCHEMES.bsc.type = "slavsr";
SCHEMES.mk.type = "slavmk";
