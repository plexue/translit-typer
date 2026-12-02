/* ---------- Arabisch B: Konverter und Option vowels ---------- */
/* Ohne die Option fehlen Fatha, Kasra, Damma, Sukun und Schadda; Tanwin, Hamza-Tr\u00e4ger und Madda gelten immer. */
CONVERTERS.arabb = (t, id, sc, opts) => convertArabicB(t, !!(opts && opts.vowels));
SCHEMES.arn.vocalize = true;
