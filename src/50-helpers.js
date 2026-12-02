/* ---------- Hilfsfunktion f\u00fcr den Live-Hinweis (auch im Web Worker genutzt) ---------- */
const MISS_LATIN = /\p{Script=Latin}/u, MISS_LETTER = /\p{L}/u;
function findMissingWords(words, id) {
  const list = [];
  if (SCHEMES[id] && SCHEMES[id].latinOut) return list;
  for (const w of words) {
    let out;
    try { out = convert(w, id); } catch (e) { continue; }
    if (MISS_LATIN.test(out) && MISS_LETTER.test(w)) list.push(w);
  }
  return list;
}

