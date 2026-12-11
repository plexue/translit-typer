/* Gagausisch (gag), F4, Abschnitt C: Konverter und Nachbearbeitung (docs/urs/gagausisch/).
   Grosses I mit Punkt (U+0130) wird vor der Umwandlung zu I (ergibt wie i den Buchstaben U+0418).
   Kc und Kv (aus X und Q) neben einem Grossbuchstaben werden KC und KV (XEROX, QATAR).
   Nur ASCII, Zeichen als Codepoints. */
CONVERTERS.gag = (t, id) => convertGeneric(t.replace(/\u0130/g, "I"), id);
POSTPROCESS.gag = (s) => s
  .replace(/(?<=\p{Lu})\u041A\u0441|\u041A\u0441(?=\p{Lu})/gu, "\u041A\u0421")
  .replace(/(?<=\p{Lu})\u041A\u0432|\u041A\u0432(?=\p{Lu})/gu, "\u041A\u0412");
