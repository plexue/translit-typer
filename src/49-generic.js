function convertGeneric(text, id, schemeArg, opts) {
  const sc = SCHEMES[id];
  const vt = opts && opts.variant && sc.variantTables && sc.variantTables[opts.variant];
  const { finalSigma, noCase, upper } = sc, map = vt ? vt.map : sc.map, keys = vt ? vt.keys : keysOf[id], ctx = vt ? vt.ctx : (CTX[id] || {});
  text = text.replace(/[ʻʼ’‘]/g, "'");
  text = text.replace(/[\u201C\u201D]/g, '"');
  let out = "", i = 0;

  while (i < text.length) {
    if (text[i] === "\\") { i++; continue; }

    const prev = out.slice(-1);
    const atStart = !prev || (!isLetter(prev) && prev !== "’");
    const afterVowel = !!prev && VOWELS.includes(prev.toLowerCase());

    let hit = null, res = null, fest = false;
    for (const k of keys) {
      if (text.substr(i, k.length).toLowerCase() !== k) continue;
      if (ctx[k]) {
        const r = ctx[k](atStart, afterVowel, prev, text, i, out);
        if (r === null) continue;
        if (typeof r === "object") { res = r.text; fest = true; } else res = r;
      } else {
        res = map[k];
      }
      hit = k;
      break;
    }

    if (!hit) { out += text[i++]; continue; }

    const src = text.substr(i, hit.length);
    if (!fest && upper && upper[hit] && isUpper(src[0]) && !(sc.upperMid && (i === 0 || !/\p{L}/u.test(text[i - 1])))) res = upper[hit];
    if (!fest && !noCase && isLetter(src[0]) && isUpper(src[0])) {
      const allCaps = src.length > 1 && isLetter(src[1]) && isUpper(src[1]);
      res = allCaps ? res.toUpperCase() : res.charAt(0).toUpperCase() + res.slice(1);
    }
    out += res;
    i += hit.length;
  }

  if (finalSigma) out = out.replace(/(?<=[\p{L}\p{M}])\u03c3(?!\p{M}*['\p{L}])/gu, "\u03c2");
  return out;
}

/* Trenner +: Zwischen zwei Zeichen ohne Leerraum wirkt + wie \ (docs/urs-allgemein/trenner-plus.md, T2, T9 bis T11, T14, T15) */
const PLUS_OWN = new Set(["nko", "my", "si", "bo", "mnt", "mnc", "sib", "tod", "xs", "mni", "thp"]);
const TW_BEFORE = /[\p{L}\p{M}'`\\]/u;
const TW_END = /^(?:an|in|un)(?![\p{L}\p{M}'`\\])/iu;
const TW_END_ARN = /^(?:an|in|un)(?![\p{L}\p{M}\p{N}'`\u02BB\u02BC\u02BE\u02BF\\_-])/iu;
const TANWIN_END = { fa: TW_END, ur: TW_END, ps: TW_END, ckb: TW_END, arn: TW_END_ARN };
function plusToSeparator(text, id) {
  if (text.indexOf("+") < 0 || PLUS_OWN.has(id)) return text;
  const tw = TANWIN_END[id];
  return text.replace(/\+/g, (m, i) => {
    const prev = text[i - 1], next = text[i + 1];
    if (prev === undefined || next === undefined || /\s/.test(prev) || /\s/.test(next) || prev === "+" || prev === "\\") return m;
    if (tw && TW_BEFORE.test(prev) && tw.test(text.slice(i + 1))) return m;
    return "\\";
  });
}

function convertScheme(text, id, opts) {
  const sc = SCHEMES[id];
  if (!sc) throw new Error("Unbekanntes Schema: " + id);
  const fn = CONVERTERS[sc.type] || convertGeneric;
  const roh = plusToSeparator(String(text == null ? "" : text), id);
  const schutz = sc.quotes ? quotesSchuetzen(roh) : { text: roh, platz: null };
  const r = fn(schutz.text, id, sc, opts || {});
  const post = POSTPROCESS[id];
  const out = post ? post(r) : r;
  return sc.quotes ? quotesAnwenden(out, sc.quotes, schutz.platz) : out;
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

