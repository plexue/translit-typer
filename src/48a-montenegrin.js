/* Montenegrinisch (cnr), M9 (F9) und M13: Konverter und Nachbearbeitung (docs/urs/montenegrinisch/montenegrinisch.md).
   lJ, nJ und dZ-caron (nur der zweite Buchstabe gross) werden vor der Umwandlung zu Lj, Nj und Dz-caron.
   Kc und Kv (aus X und Q) neben einem Grossbuchstaben werden KC und KV (XEROX, QATAR).
   Nur ASCII, Zeichen als Codepoints. */
const CNR_PRE = [[/lJ/g, "Lj"], [/nJ/g, "Nj"], [/d\u017d/g, "D\u017e"]];
CONVERTERS.cnr = (t, id) => convertGeneric(CNR_PRE.reduce((s, [re, to]) => s.replace(re, to), t), id);
POSTPROCESS.cnr = (s) => s
  .replace(/(?<=\p{Lu})\u041A\u0441|\u041A\u0441(?=\p{Lu})/gu, "\u041A\u0421")
  .replace(/(?<=\p{Lu})\u041A\u0432|\u041A\u0432(?=\p{Lu})/gu, "\u041A\u0412");
