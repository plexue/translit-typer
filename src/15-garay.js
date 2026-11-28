/* ---------- Garay (Wolof, rechts nach links) ---------- */
const GA_BASE = 0x10D40;
const GA_CONS = { c:1, m:2, k:3, b:4, j:5, s:6, w:7, l:8, g:9, d:10, x:11, y:12, t:13, r:14, "ñ":15, f:16, n:17, p:18, h:19 };
const GA_VOWELS = ["aa","ee","éé","ëë","ii","oo","óó","uu","a","e","é","ë","i","o","ó","u"];
const GA_VSEQ = { a:[0x4A], i:[0x4B], "o":[0x4C], "ó":[0x4C, 0x4D], u:[0x4D, 0x4C], "ë":[0x4D, 0x4A] };
function gaVowel(v, ctx) {
  const long = v.length === 2 && v[0] === v[1];
  const k = long ? v[0] : v;
  let seq;
  if (k === "e") seq = ctx === "alt" ? [0x4D] : ctx === "q" || ctx === "init" ? [0x4D, 0x69] : [0x69];
  else if (k === "é") seq = ctx === "alt" ? [0x4D, 0x4D] : ctx === "q" || ctx === "init" ? [0x4D, 0x69, 0x4D] : [0x69, 0x4D];
  else seq = GA_VSEQ[k];
  return long ? seq.concat([0x4E]) : seq;
}
function convertGaray(text) {
  const src = Array.from(text.normalize("NFC").replace(/e'/g, "é").replace(/o'/g, "ó").replace(/e:/g, "ë").replace(/ny/gi, "ñ"));
  const t = src.map(c => c.toLowerCase());
  const isUp = (i) => src[i] !== t[i];
  const letter = (idx, cap) => String.fromCodePoint((cap ? 0x10D50 : 0x10D70) + idx);
  const cp = (arr) => String.fromCodePoint(...arr.map(x => 0x10D00 + x));
  let out = "", i = 0, C = null;
  const emitC = (vowelSeq) => {
    if (!C) return;
    let s = C.base.map(ix => letter(ix, C.cap)).join("") + cp(C.marks);
    if (C.pre) s += cp([0x69]);
    let seq = vowelSeq || [];
    if (C.gem) {
      if (seq[0] === 0x69) s += cp([0x69, 0x6A].concat(seq.slice(1)));
      else s += cp([0x6A].concat(seq));
    } else s += cp(seq);
    out += s; C = null;
  };
  const vowelAt = (j) => GA_VOWELS.find(v => v.split("").every((ch, n) => t[j + n] === ch));
  while (i < t.length) {
    const c = t[i];
    if (c === "\\") { emitC(); i++; continue; }
    const v = vowelAt(i);
    if (v) {
      if (C) {
        const alt = !C.marks.length && C.last && [4, 5, 9, 10].includes(C.last) || C.z;
        emitC(gaVowel(v, C.q ? "q" : alt ? "alt" : "def"));
      } else {
        out += letter(0, isUp(i)) + cp(gaVowel(v, "init"));
      }
      i += v.length; continue;
    }
    emitC();
    if (/[0-9]/.test(c)) { out += String.fromCodePoint(GA_BASE + Number(c)); i++; continue; }
    if (c === ",") { out += "،"; i++; continue; }
    if (c === ";") { out += "؛"; i++; continue; }
    if (c === "?") { out += "؟"; i++; continue; }
    const pre = ["mb", "nd", "nj", "ng"].find(p => t[i] === p[0] && t[i + 1] === p[1]);
    if (pre && vowelAt(i + 2)) {
      const idx = GA_CONS[pre[1]];
      C = { base:[idx], marks:[], pre:true, cap:isUp(i), last:idx, gem:false };
      i += 2;
      if (t[i] === pre[1] && vowelAt(i + 1)) { C.gem = true; i++; }
      continue;
    }
    let spec = null, n = 1;
    if (c === "q") spec = { base:[11, 0], marks:[], q:true, last:null };
    else if (c === "v") spec = { base:[0, 7], marks:[], last:null };
    else if (c === "s" && t[i + 1] === "h") { spec = { base:[0, 6], marks:[], last:null }; n = 2; }
    else if (c === "z") spec = { base:[6], marks:[0x6C], z:true, last:6 };
    else if (c === "ŋ") spec = { base:[9], marks:[0x6B], last:9 };
    else if (GA_CONS[c] !== undefined) spec = { base:[GA_CONS[c]], marks:[], last:GA_CONS[c] };
    if (spec) {
      C = Object.assign({ pre:false, gem:false, cap:isUp(i) }, spec);
      i += n;
      if (n === 1 && t[i] === c && GA_CONS[c] !== undefined && c !== "c" && !spec.q) { C.gem = true; i++; }
      continue;
    }
    out += src[i]; i++;
  }
  emitC();
  return out;
}
function letter0(ix) { return String.fromCodePoint(0x10D70 + ix, 0x10D50 + ix); }
SCHEMES.gara = { group:"", label:"Garay (Wolof)", type:"garay", rtl:true,
  map: Object.assign(Object.fromEntries(Object.entries(GA_CONS).map(([k, ix]) => [k, letter0(ix)])),
    { q:"𐵛𐵰", v:"𐵰𐵷", sh:"𐵰𐵶", z:"𐵶𐵬", "ŋ":"𐵹𐵫", mb:"𐵴𐵩", nd:"𐵺𐵩", nj:"𐵵𐵩", ng:"𐵹𐵩" }) };

