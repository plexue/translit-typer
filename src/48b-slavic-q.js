/* Serbisch, Bosnisch und Makedonisch (sr, bs, mk): Konverter und Nachbearbeitung nach docs/urs/serbisch/serbisch.md (S6)
   und makedonisch.md (K5, K8). Die Konverter haengen am Typ (siehe 33b-slavic-q.js), die Nachbearbeitung an der Schema-Id.
   lJ, nJ und dZ-caron (nur der zweite Buchstabe gross) werden vor der Umwandlung zu Lj, Nj und Dz-caron;
   bei Makedonisch auch gJ, kJ und dZ zu Gj, Kj und Dz.
   Kc und Kv (aus X und Q) neben einem Grossbuchstaben werden KC und KV (XEROX, QATAR).
   Nur ASCII, Zeichen als Codepoints. */
const SLAV_PRE = [[/lJ/g, "Lj"], [/nJ/g, "Nj"], [/d\u017d/g, "D\u017e"]];
const SLAV_PRE_MK = SLAV_PRE.concat([[/gJ/g, "Gj"], [/kJ/g, "Kj"], [/dZ/g, "Dz"]]);
const slavPre = (list, t) => list.reduce((s, [re, to]) => s.replace(re, to), t);
CONVERTERS.slavsr = (t, id) => convertGeneric(slavPre(SLAV_PRE, t), id);
CONVERTERS.slavmk = (t, id) => convertGeneric(slavPre(SLAV_PRE_MK, t), id);
const SLAV_POST = (s) => s
  .replace(/(?<=\p{Lu})\u041A\u0441|\u041A\u0441(?=\p{Lu})/gu, "\u041A\u0421")
  .replace(/(?<=\p{Lu})\u041A\u0432|\u041A\u0432(?=\p{Lu})/gu, "\u041A\u0412");
POSTPROCESS.sr = SLAV_POST;
POSTPROCESS.bs = SLAV_POST;
POSTPROCESS.mk = SLAV_POST;
