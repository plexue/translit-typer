/* ---------- Weitere südasiatische Sprachen (Devanagari-Familie und Assamesisch) ---------- */
const DEVA_LANGS = {
  mr: "Marathi", ne: "Nepalesisch", sa: "Sanskrit (Devanagari)", mai: "Maithili", doi: "Dogri (Devanagari)",
  hne: "Chhattisgarhi", anp: "Angika"
};
for (const id in DEVA_LANGS) SCHEMES[id] = Object.assign({}, SCHEMES.hi, { label: DEVA_LANGS[id] });
SCHEMES.as = buildIndic({ group:"", label:"Assamesisch", off:0x80,
  cons:{ v:"ब", w:"ब", L:"ल", y:nk("य"), Y:"य" }, conjAlt:{ y:"य" },
  extra:{ ".t":"\u09CE", r:"\u09F0", v:"\u09F1", w:"\u09F1" } });
