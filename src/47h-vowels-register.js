/* ---------- Option vowels: Vokalzeichen ein oder aus ---------- */
CONVERTERS.perso = (t, id, sc, opts) => (opts && opts.vowels && sc.vocalize) ? convertPersoVowels(t, id) : convertPerso(t, id);
for (const id of ["fa", "ur", "ps", "ckb"]) SCHEMES[id].vocalize = true;
