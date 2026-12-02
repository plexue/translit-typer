/* ---------- Option vowels: Vokalzeichen ein oder aus ---------- */
/* Madda und Hamza-Tr\u00e4ger (nicht Sorani) gelten immer; Vokalzeichen, Schadda, Sukun und Tanwin nur mit der Option. */
CONVERTERS.perso = (t, id, sc, opts) => sc.vocalize ? convertPersoVowels(t, id, !!(opts && opts.vowels)) : convertPerso(t, id);
for (const id of ["fa", "ur", "ps", "ckb"]) SCHEMES[id].vocalize = true;
