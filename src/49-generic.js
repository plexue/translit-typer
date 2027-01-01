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
const TANWIN_END = { fa: TW_END, ur: TW_END, ps: TW_END, ckb: TW_END, ar: TW_END_ARN };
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

/* Arabische Satzzeichen (docs/urs/arabisch/arabisch-schema.md, A10 bis A12): , ; ? ergeben U+060C, U+061B, U+061F; \, \; \? ergeben , ; ? */
const AR_PUNCT = { ",": "\u060C", ";": "\u061B", "?": "\u061F" };
const AR_KEEP = "\uE010\uE011\uE012";
let arabTiefe = 0;
function arabPunctVor(text) {
  return text.replace(/\\([,;?])/g, (m, c) => AR_KEEP[",;?".indexOf(c)]);
}
function arabPunctNach(text) {
  let r = text.replace(/[,;?]/g, (c) => AR_PUNCT[c]);
  if (arabTiefe === 0) r = r.replace(/[\uE010-\uE012]/g, (c) => ",;?"[AR_KEEP.indexOf(c)]);
  return r;
}

/* Ziffern (docs/urs-allgemein/eingabe-regeln.md, ER-Z1, ER-Z3, ER-Z17): # vor einer Ziffernfolge ergibt westliche Ziffern, das # entfaellt. Ein Schema hat eigene Ziffern, wenn es in OWN_DIGITS steht oder map die Schluessel 0 bis 9 hat. */
const OWN_DIGITS = new Set(["hi", "bn", "pa", "gu", "or", "ta", "te", "kn", "ml", "mr", "ne", "sa", "mai", "doi", "hne", "anp", "as", "new", "th", "lo", "fa", "ur", "ps", "ckb", "sd", "pnb", "bsar", "ar", "arn", "bear", "ota", "otm", "wol", "hau", "jawi", "pegj", "pegs", "my", "km", "ntl", "tth", "jv", "ban", "sun", "bo", "nko", "adlm", "gara", "med", "mni", "thp", "si", "ks", "kkar", "shi", "sw", "xej", "ugar", "vai", "osm", "mnd", "mnt", "mnc", "sib", "tod", "olck"]);
const DIG_KEEP = "\uE020\uE021\uE022\uE023\uE024\uE025\uE026\uE027\uE028\uE029";
let ziffernTiefe = 0;
function hatEigeneZiffern(id) {
  if (OWN_DIGITS.has(id)) return true;
  const m = SCHEMES[id] && SCHEMES[id].map;
  return !!m && "0123456789".split("").every((d) => Object.prototype.hasOwnProperty.call(m, d));
}
function ziffernVor(text, id) {
  if (text.indexOf("#") < 0) return text;
  return text.replace(/#([0-9]+)/g, (m, z, i) => {
    if (id === "thp" && i > 0 && /[A-Za-z\u00C4\u00D6\u00DC\u00E4\u00F6\u00FC]/.test(text[i - 1])) return m;
    return Array.from(z, (d) => DIG_KEEP[+d]).join("");
  });
}
const ZIFFERN_NULL = { si: 0x0DE6, ks: 0x06F0, kkar: 0x06F0, ugar: 0x06F0, shi: 0x0660, sw: 0x0660, xej: 0x0660 };
function ziffernNach(text, id) {
  if (ziffernTiefe > 0) return text;
  const z = ZIFFERN_NULL[id];
  const t = z === undefined ? text : text.replace(/[0-9]/g, (d) => String.fromCodePoint(z + Number(d)));
  return t.replace(/[\uE020-\uE029]/g, (c) => String(c.charCodeAt(0) - 0xE020));
}

function convertScheme(text, id, opts) {
  const sc = SCHEMES[id];
  if (!sc) throw new Error("Unbekanntes Schema: " + id);
  const fn = CONVERTERS[sc.type] || convertGeneric;
  const arab = SCRIPT_OF[id] === "Arabische Schrift";
  const roh0 = plusToSeparator(String(text == null ? "" : text), id);
  const zif = hatEigeneZiffern(id);
  const roh1 = arab ? arabPunctVor(roh0) : roh0;
  const roh = zif ? ziffernVor(roh1, id) : roh1;
  const schutz = sc.quotes ? quotesSchuetzen(roh) : { text: roh };
  let r;
  if (arab) arabTiefe++;
  if (zif) ziffernTiefe++;
  try { r = fn(schutz.text, id, sc, opts || {}); } finally { if (arab) arabTiefe--; if (zif) ziffernTiefe--; }
  const post = POSTPROCESS[id];
  let out = post ? post(r) : r;
  if (arab) out = arabPunctNach(out);
  if (zif) out = ziffernNach(out, id);
  return sc.quotes ? quotesAnwenden(out, sc.quotes, schutz) : out;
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

