/* ---------- Varianten-Schalter: Auswahlliste je Schema ---------- */
/* Ein Schema nennt variantTitle und variants [{ key, label }, ...]; der erste Eintrag ist der Standard. */
function pickVariant(id, key) {
  const sc = SCHEMES[id], list = sc && sc.variants;
  if (!list || !list.length) return "";
  return list.some((v) => v.key === key) ? key : list[0].key;
}

function convOptions(id, vowels, variantKey) {
  const sc = SCHEMES[id], opts = {};
  if (sc && sc.vocalize && vowels) opts.vowels = true;
  const v = pickVariant(id, variantKey);
  if (v && v !== sc.variants[0].key) opts.variant = v;
  return opts;
}
