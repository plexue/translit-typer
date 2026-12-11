/* ---------- Tsakonisch: Konverter anmelden (Schluss-Sigma nach S1 bis S4 in docs/urs-allgemein/schluss-sigma.md) ---------- */
CONVERTERS.tsakonian = (t, id, sc, opts) => convertGeneric(t, id, sc, opts).replace(/(?<=[\p{L}\p{M}])\u03c3(?!\p{M}*['\p{L}])/gu, '\u03c2');

