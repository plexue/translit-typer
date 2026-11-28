function convertGeneric(text, id) {
  const sc = SCHEMES[id];
  const { map, finalSigma, noCase, upper } = sc, keys = keysOf[id], ctx = CTX[id] || {};
  text = text.replace(/[ʻʼ’‘]/g, "'");
  let out = "", i = 0;

  while (i < text.length) {
    if (text[i] === "\\") { i++; continue; }

    const prev = out.slice(-1);
    const atStart = !prev || (!isLetter(prev) && prev !== "’");
    const afterVowel = !!prev && VOWELS.includes(prev.toLowerCase());

    let hit = null, res = null;
    for (const k of keys) {
      if (text.substr(i, k.length).toLowerCase() !== k) continue;
      if (ctx[k]) {
        const r = ctx[k](atStart, afterVowel, prev);
        if (r === null) continue;
        res = r;
      } else {
        res = map[k];
      }
      hit = k;
      break;
    }

    if (!hit) { out += text[i++]; continue; }

    const src = text.substr(i, hit.length);
    if (upper && upper[hit] && isUpper(src[0]) && !(sc.upperMid && (i === 0 || !/\p{L}/u.test(text[i - 1])))) res = upper[hit];
    if (!noCase && isLetter(src[0]) && isUpper(src[0])) {
      const allCaps = src.length > 1 && isLetter(src[1]) && isUpper(src[1]);
      res = allCaps ? res.toUpperCase() : res.charAt(0).toUpperCase() + res.slice(1);
    }
    out += res;
    i += hit.length;
  }

  if (finalSigma) out = out.replace(/(?<=\p{L})σ(?!\p{L})/gu, "ς");
  return out;
}

function convertScheme(text, id, opts) {
  const sc = SCHEMES[id];
  if (!sc) throw new Error("Unbekanntes Schema: " + id);
  const fn = CONVERTERS[sc.type] || convertGeneric;
  const r = fn(String(text == null ? "" : text), id, sc, opts || {});
  const post = POSTPROCESS[id];
  return post ? post(r) : r;
}

function registerSchemes() {
  for (const id of Object.keys(SCHEMES)) {
    const sc = SCHEMES[id];
    sc.id = id;
    sc.rtl = !!sc.rtl;
    sc.vertical = !!sc.vertical;
    sc.convert = (text, opts) => convertScheme(text, id, opts);
  }
}
registerSchemes();

function convert(text, id, opts) {
  const sc = SCHEMES[id];
  if (!sc) throw new Error("Unbekanntes Schema: " + id);
  return sc.convert(text, opts);
}

