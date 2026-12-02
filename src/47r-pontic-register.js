/* ---------- Pontisch: Konverter anmelden (Schluss-Sigma wie bei Tsakonisch, P9) ---------- */
CONVERTERS.pontic = (t, id, sc, opts) => convertGeneric(t, id, sc, opts).replace(/(?<=[\p{L}\p{M}])\u03c3(?![\p{L}\p{M}])/gu, '\u03c2');
