/* ---------- Arvanitisch: Konverter anmelden (A25, A31, A33 bis A35) ---------- */
/* Eingabe nach NFC (A31), Ausgabe nicht. Kleines sigma (U+03C3) wird zu U+03C2, wenn im selben Wort davor ein Buchstabe steht (A34) und danach, nach den Kombinationszeichen U+0307, U+0308, U+0330, kein Buchstabe und kein weiteres Kombinationszeichen folgt (A33, A35). Das grosse Sigma bleibt. */
CONVERTERS.arvanitic = (t, id, sc, opts) => convertGeneric(String(t).normalize('NFC'), id, sc, opts)
  .replace(/(?<=[\p{L}\p{M}])\u03c3(?=[\u0307\u0308\u0330]*(?:[^\p{L}\p{M}]|$))/gu, '\u03c2');
