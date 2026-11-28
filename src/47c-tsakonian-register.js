/* ---------- Tsakonisch: Konverter anmelden (Schluss-Sigma auch nach Zeichen mit Akzent) ---------- */
CONVERTERS.tsakonian = (t, id, sc, opts) => convertGeneric(t, id, sc, opts).replace(/(?<=[\p{L}\p{M}])σ(?![\p{L}\p{M}])/gu, 'ς');

