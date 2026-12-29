/* ---------- Bopomofo (Zhuyin) aus Pinyin und Lisu ---------- */
const BP_INIT = { b:"ㄅ", p:"ㄆ", m:"ㄇ", f:"ㄈ", d:"ㄉ", t:"ㄊ", n:"ㄋ", l:"ㄌ", g:"ㄍ", k:"ㄎ", h:"ㄏ",
  j:"ㄐ", q:"ㄑ", x:"ㄒ", zh:"ㄓ", ch:"ㄔ", sh:"ㄕ", r:"ㄖ", z:"ㄗ", c:"ㄘ", s:"ㄙ" };
const BP_FIN = { a:"ㄚ", o:"ㄛ", e:"ㄜ", "ê":"ㄝ", ai:"ㄞ", ei:"ㄟ", ao:"ㄠ", ou:"ㄡ", an:"ㄢ", en:"ㄣ", ang:"ㄤ", eng:"ㄥ", er:"ㄦ",
  i:"ㄧ", ia:"ㄧㄚ", io:"ㄧㄛ", ie:"ㄧㄝ", iai:"\u3127\u311e", iao:"ㄧㄠ", iu:"ㄧㄡ", iou:"ㄧㄡ", ian:"ㄧㄢ", in:"ㄧㄣ", iang:"ㄧㄤ", ing:"ㄧㄥ", iong:"ㄩㄥ",
  u:"ㄨ", ua:"ㄨㄚ", uo:"ㄨㄛ", uai:"ㄨㄞ", ui:"ㄨㄟ", uei:"ㄨㄟ", uan:"ㄨㄢ", un:"ㄨㄣ", uen:"ㄨㄣ", uang:"ㄨㄤ", ong:"ㄨㄥ", ueng:"ㄨㄥ",
  "ü":"ㄩ", "üe":"ㄩㄝ", "üan":"ㄩㄢ", "ün":"ㄩㄣ" };
const BP_TONE = { 2:"ˊ", 3:"ˇ", 4:"ˋ" };
function bpSyllable(s) {
  let ini = "", fin = "";
  if (/^y/.test(s)) { const r = s.slice(1); if (/^i/.test(r)) fin = r; else if (/^[uü]/.test(r)) fin = "ü" + r.slice(1); else fin = "i" + r; }
  else if (/^w/.test(s)) { const r = s.slice(1); fin = /^u/.test(r) ? r : "u" + r; }
  else {
    const m = /^(zh|ch|sh|[bpmfdtnlgkhjqxrzcs])/.exec(s);
    if (m) ini = m[1];
    fin = s.slice(ini.length);
    if (fin === "i" && /^(zh|ch|sh|r|z|c|s)$/.test(ini)) return BP_INIT[ini];
    if (ini === "j" || ini === "q" || ini === "x") fin = fin.replace(/^u/, "ü");
    if (fin === "ue" && (ini === "n" || ini === "l")) return null;
    if (ini && !fin) return BP_INIT[ini];
  }
  if (fin === "ueng") fin = "ong";
  if (!BP_FIN[fin]) return null;
  if (ini && fin === "er") return null;
  return (ini ? BP_INIT[ini] : "") + BP_FIN[fin];
}
function convertBopomofo(text) {
  const src = text.normalize("NFD");
  const TM = { "\u0304":1, "\u0301":2, "\u030C":3, "\u0300":4 };
  let out = "", i = 0;
  while (i < src.length) {
    const ch = src[i];
    if (/[A-Za-z]/.test(ch)) {
      let w = ""; const tones = [];
      while (i < src.length) {
        const c = src[i];
        if (/[A-Za-z]/.test(c)) w += c.toLowerCase();
        else if (TM[c]) tones.push({ pos:w.length, t:TM[c] });
        else if (c === "\u0308") w = w.replace(/u$/, "ü");
        else if (c === "\u0302") w = w.replace(/e$/, "ê");
        else if (c === ":" && /u$/.test(w) && /^[A-Za-z]/.test(src[i + 1] || "") === false) w = w.replace(/u$/, "ü");
        else break;
        i++;
      }
      if (/[0-5]/.test(src[i] || "")) { tones.push({ pos:w.length, t:Number(src[i]) }); i++; }
      w = w.replace(/v/g, "ü");
      let start = 0, res = "";
      while (start < w.length) {
        let hit = null;
        for (let n = Math.min(w.length - start, 6); n >= 1; n--) { const p = bpSyllable(w.slice(start, start + n)); if (p) { hit = [n, p]; break; } }
        if (!hit) { res += w.slice(start); break; }
        const tn = tones.find(x => x.pos > start && x.pos <= start + hit[0]);
        const t = tn ? tn.t : 0;
        res += (t === 5 ? "˙" : "") + hit[1] + (BP_TONE[t] || "");
        start += hit[0];
      }
      out += res; continue;
    }
    if (ch === "'" || ch === "\\") { i++; continue; }
    out += ch; i++;
  }
  return out.normalize("NFC").replace(/,(?=\s|$)/g, "，").replace(/\.(?=\s|$)/g, "。").replace(/\?(?=\s|$)/g, "？").replace(/!(?=\s|$)/g, "！").replace(/;(?=\s|$)/g, "；");
}
SCHEMES.bopo = { group:"", label:"Bopomofo (Zhuyin, aus Pinyin)", type:"bopomofo", map: Object.assign({}, BP_INIT, BP_FIN) };
SCHEMES.lisu = { group:"", label:"Lisu (Fraser)", noCase:true, map: {"b": "ꓐ", "p": "ꓑ", "ph": "ꓒ", "d": "ꓓ", "t": "ꓔ", "th": "ꓕ", "g": "ꓖ", "k": "ꓗ", "kh": "ꓘ", "j": "ꓙ", "c": "ꓚ", "ch": "ꓛ", "dz": "ꓜ", "ts": "ꓝ", "tsh": "ꓞ", "m": "ꓟ", "n": "ꓠ", "l": "ꓡ", "s": "ꓢ", "zh": "ꓣ", "z": "ꓤ", "ng": "ꓥ", "h": "ꓦ", "x": "ꓧ", "hh": "ꓨ", "f": "ꓩ", "w": "ꓪ", "sh": "ꓫ", "y": "ꓬ", "gh": "ꓭ", "a": "ꓮ", "ae": "ꓯ", "e": "ꓰ", "eu": "ꓱ", "i": "ꓲ", "o": "ꓳ", "u": "ꓴ", "ue": "ꓵ", "uh": "ꓶ", "oe": "ꓷ", "^1": "ꓸ", "^2": "ꓹ", "^3": "ꓺ", "^4": "ꓻ", "^5": "ꓼ", "^6": "ꓽ", ",": "꓾", ".": "꓿"} };

SCHEMES.ko = { group:"", label:"Hangul (Koreanisch)", type:"hangul", map: Object.assign({}, HG_VOWEL_JAMO, HG_JAMO) };

