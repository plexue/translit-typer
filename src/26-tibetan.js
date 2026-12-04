/* ---------- Tibetisch (Wylie) ---------- */
const TB_DATA = {"cons": {"k": "ཀ", "kh": "ཁ", "g": "ག", "ng": "ང", "c": "ཅ", "ch": "ཆ", "j": "ཇ", "ny": "ཉ", "t": "ཏ", "th": "ཐ", "d": "ད", "n": "ན", "p": "པ", "ph": "ཕ", "b": "བ", "m": "མ", "ts": "ཙ", "tsh": "ཚ", "dz": "ཛ", "w": "ཝ", "zh": "ཞ", "z": "ཟ", "'": "འ", "y": "ཡ", "r": "ར", "l": "ལ", "sh": "ཤ", "s": "ས", "h": "ཧ", "a": "ཨ", "T": "ཊ", "Th": "ཋ", "D": "ཌ", "N": "ཎ", "Sh": "ཥ"}, "sub": {"k": "ྐ", "kh": "ྑ", "g": "ྒ", "ng": "ྔ", "c": "ྕ", "ch": "ྖ", "j": "ྗ", "ny": "ྙ", "t": "ྟ", "th": "ྠ", "d": "ྡ", "n": "ྣ", "p": "ྤ", "ph": "ྥ", "b": "ྦ", "m": "ྨ", "ts": "ྩ", "tsh": "ྪ", "dz": "ྫ", "w": "ྭ", "zh": "ྮ", "z": "ྯ", "'": "ྰ", "y": "ྱ", "r": "ྲ", "l": "ླ", "sh": "ྴ", "s": "ྶ", "h": "ྷ", "a": "ྸ", "T": "ྚ", "Th": "ྛ", "D": "ྜ", "N": "ྞ", "Sh": "ྵ"}, "vow": {"i": "ི", "u": "ུ", "e": "ེ", "o": "ོ", "ai": "ཻ", "au": "ཽ", "A": "ཱ", "I": "ཱི", "U": "ཱུ", "a": ""}, "sign": {"M": "ཾ", "H": "ཿ"}, "tsheg": "་", "shad": "།", "nyis": "༎", "dig": 3872, "marks": {"@": "༄", "#": "༅", "_": " "}};
const TB_CK = Object.keys(TB_DATA.cons).sort(byLen);
const TB_VK = Object.keys(TB_DATA.vow).filter(k => k !== "a").concat(["a"]).sort(byLen);
const TB_PREFIX = new Set(["g", "d", "b", "m", "'"]);
const TB_SUPER = {
  r: new Set("k g ng j ny t d n b m ts dz".split(" ")),
  l: new Set("k g ng c j t d p b h".split(" ")),
  s: new Set("k g ng ny t d n p b m ts".split(" "))
};
const TB_SUB = {
  y: new Set("k kh g p ph b m".split(" ")),
  r: new Set("k kh g t th d p ph b m s h".split(" ")),
  l: new Set("k g b r s z".split(" ")),
  w: new Set("k kh g c ny t d ts tsh zh z r l sh s h".split(" "))
};
SCHEMES.bo = { group:"", label:"Tibetisch (Wylie)", type:"tibetan",
  map: Object.assign({}, TB_DATA.cons, TB_DATA.vow, TB_DATA.sign, { "/":TB_DATA.shad, "//":TB_DATA.nyis, "+":"(Stapel)" }) };

function tbParseOnset(P) {
  for (let r = 0; r < P.length; r++) {
    const root = P[r], subs = P.slice(r + 1);
    if (!subs.every(s => TB_SUB[s] && TB_SUB[s].has(root))) continue;
    const before = P.slice(0, r);
    if (before.length === 0) return { pre:null, sup:null, root, subs };
    if (before.length === 1) {
      const b = before[0];
      if (TB_SUPER[b] && TB_SUPER[b].has(root)) return { pre:null, sup:b, root, subs };
      if (TB_PREFIX.has(b)) return { pre:b, sup:null, root, subs };
    }
    if (before.length === 2 && TB_PREFIX.has(before[0]) && TB_SUPER[before[1]] && TB_SUPER[before[1]].has(root))
      return { pre:before[0], sup:before[1], root, subs };
  }
  return null;
}

function tbSyllable(s) {
  const t = Array.from(s), toks = [];
  let i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === "+") { toks.push({ k:"+", t:"plus" }); i++; continue; }
    if (c === ".") { toks.push({ k:".", t:"dot" }); i++; continue; }
    const v = TB_VK.find(k => k.split("").every((ch, n) => t[i + n] === ch));
    const k = TB_CK.find(k => k.split("").every((ch, n) => t[i + n] === ch));
    if (v && !(k && k.length > v.length)) { toks.push({ k:v, t:"v" }); i += v.length; continue; }
    if (k) { toks.push({ k, t:"c" }); i += k.length; continue; }
    if (TB_DATA.sign[c]) { toks.push({ k:c, t:"s" }); i++; continue; }
    toks.push({ k:c, t:"x" }); i++;
  }
  const base = (k) => TB_DATA.cons[k], sub = (k) => TB_DATA.sub[k];
  if (toks.some(x => x.t === "plus")) {
    let out = "", stack = false;
    for (const x of toks) {
      if (x.t === "plus") { stack = true; continue; }
      if (x.t === "dot") { stack = false; continue; }
      if (x.t === "c") { out += stack ? sub(x.k) : base(x.k); stack = false; }
      else if (x.t === "v") out += TB_DATA.vow[x.k];
      else if (x.t === "s") out += TB_DATA.sign[x.k];
      else out += x.k;
    }
    return out;
  }
  const vi = toks.findIndex(x => x.t === "v");
  const head = vi === -1 ? toks : toks.slice(0, vi);
  const tail = vi === -1 ? [] : toks.slice(vi + 1);
  if (head.some(x => x.t !== "c" && x.t !== "dot")) return toks.map(x => x.t === "c" ? base(x.k) : x.t === "v" ? TB_DATA.vow[x.k] : x.t === "s" ? TB_DATA.sign[x.k] : x.k).join("");
  const P = head.filter(x => x.t === "c").map(x => x.k);
  const horizontal = head.some(x => x.t === "dot");
  let out = "";
  if (P.length === 0) out += base("a");
  else if (horizontal) out += P.map(base).join("");
  else {
    const o = tbParseOnset(P);
    if (o) {
      if (o.pre) out += base(o.pre);
      if (o.sup) out += base(o.sup) + sub(o.root); else out += base(o.root);
      out += o.subs.map(sub).join("");
    } else out += P.map(base).join("");
  }
  if (vi !== -1) out += TB_DATA.vow[toks[vi].k];
  for (const x of tail) {
    if (x.t === "c") out += base(x.k);
    else if (x.t === "s") out += TB_DATA.sign[x.k];
    else if (x.t === "v") out += TB_DATA.vow[x.k];
    else if (x.t !== "dot") out += x.k;
  }
  return out;
}

function convertTibetan(text) {
  const src = text.normalize("NFC").replace(/\\\+/g, "\uE000");
  const parts = src.match(/[A-Za-z'+.]+|\/\/|\/|\s+|[0-9]|[@#_]|[\s\S]/g) || [];
  let out = "", prevSyl = false;
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    if (/^[A-Za-z'+.]+$/.test(p)) { out += tbSyllable(p); prevSyl = true; continue; }
    if (/^\s+$/.test(p)) {
      const next = parts[i + 1];
      if (prevSyl && next && /^[A-Za-z'+.]+$/.test(next) && !/\n/.test(p)) out += TB_DATA.tsheg;
      else out += p;
      prevSyl = false; continue;
    }
    prevSyl = false;
    if (p === "//") out += TB_DATA.nyis;
    else if (p === "/") out += TB_DATA.shad;
    else if (/^[0-9]$/.test(p)) out += String.fromCharCode(TB_DATA.dig + Number(p));
    else if (TB_DATA.marks[p]) out += TB_DATA.marks[p];
    else if (p === "\uE000") out += "+";
    else if (p === "\\") continue;
    else out += p;
  }
  return out;
}

