/* Akzent vor dem Vokal bei bg und mk (E32 in docs/urs/akzent-vor-vokal/akzent-vor-vokal.md).
   Ein loses U+00B4 oder ein loses Backtick vor einem Vokal der Ausgabe wird zu Vokal plus U+0300.
   Die Datei laeuft nach 48b-slavic-q.js (POSTPROCESS.mk) und verkettet mit dem vorhandenen Eintrag.
   Nur ASCII, Zeichen als Codepoints. */
(() => {
  const VOR = {
    bg: "\u0430\u0435\u0438\u043e\u0443\u044a\u044e\u044f",
    mk: "\u0430\u0435\u0438\u043e\u0443\u0440\u043b"
  };
  for (const id of Object.keys(VOR)) {
    const v = VOR[id];
    const re = new RegExp("[\\u00b4`]([" + v + v.toUpperCase() + "])", "g");
    const vorher = POSTPROCESS[id];
    POSTPROCESS[id] = (s) => (vorher ? vorher(s) : s).replace(re, "$1\u0300");
  }
})();
