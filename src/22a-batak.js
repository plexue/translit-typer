/* ---------- Batak (Toba): Daten für den nusa-Konverter (siehe 22-nusantara.js) ---------- */
/* Entscheidungen und Tabellen: docs/entscheidungen-1.8.0/batak.md. Block U+1BC0 bis U+1BFF. */
NU_DATA.bbc = {
  cons: { p:"ᯇ", f:"ᯇ", v:"ᯇ", b:"ᯅ", t:"ᯖ", d:"ᯑ", j:"ᯐ", z:"ᯐ", k:"ᯂ", q:"ᯂ", h:"ᯂ", g:"ᯎ", s:"ᯘ", c:"ᯚ᯦",
          m:"ᯔ", n:"ᯉ", ng:"ᯝ", ny:"ᯠ", r:"ᯒ", l:"ᯞ", w:"ᯋ", y:"ᯛ" },
  murda: {}, ind: { a:"ᯀ", i:"ᯤ", u:"ᯥ" },
  sign: { i:"ᯪ", u:"ᯮ", e:"ᯩ", "é":"ᯩ", o:"ᯬ" },
  fin: { ng:"ᯰ", h:"ᯱ" }, vir: "᯲", med: {}, dig: null, punct: {}
};
(() => {
  const d = NU_DATA.bbc;
  d.ckeys = Object.keys(d.cons).sort(byLen);
  d.vtoks = NU_ALL.filter(v => {
    const n = NU_NORM[v] || v;
    return n === "a" || d.sign[n] !== undefined;
  });
  const map = {};
  for (const k in d.cons) map[k + "a"] = d.cons[k];
  for (const v in d.ind) map[v] = d.ind[v];
  for (const k of ["k", "t", "p", "s"]) for (const v in d.sign) map[k + v] = d.cons[k] + d.sign[v];
  SCHEMES.bbc = { group:"Südostasien", label:"Batak (Toba)", type:"nusa", map };
  REGIONS.find((r) => r.name === "Südostasien").ids.push("bbc");
  SCRIPTGROUPS.find((g) => g.name === "Indonesische Schriften").ids.push("bbc");
  SCRIPT_OF.bbc = "Indonesische Schriften";
})();
