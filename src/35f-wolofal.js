/* ---------- Wolofal (Wolof in arabischer Schrift) ---------- */
const WO_CONS = { b: "ب", c: "ݖ", d: "د", f: "ف", g: "گ", h: "ه", j: "ج", k: "ک", l: "ل", m: "م", n: "ن", "ñ": "ݧ", "ŋ": "ݝ", p: "ݒ", q: "ق", r: "ر", s: "س", t: "ت", w: "و", x: "خ", y: "ي" };
const WO_VOW = { a: "\u064E", "à": "\u08F5", e: "\u08F9", "é": "\u08FA", "ë": "\u08F4", i: "\u0650", o: "\u08F7", "ó": "\u08F8", u: "\u064F" };
const WO_LONG = { a: "ا", "à": "ا", e: "ي", "é": "ي", "ë": "ع", i: "ي", o: "و", "ó": "و", u: "و" };
const WO_NASAL = new Set(["m", "n", "ñ", "ŋ"]);
const WO_STOP = new Set(["b", "d", "g", "j", "p", "c", "k", "q"]);
const WO_PUNCT = { ",": "،", ";": "؛", "?": "؟" };
const WO_DIGITS = "٠١٢٣٤٥٦٧٨٩";
const WO_SHADDA = "\u0651", WO_SUKUN = "\u0652";

function woLongTail(k) { return k === "ë" ? "ع" + WO_VOW[k] : WO_LONG[k]; }

function woWord(w) {
  const U = [], ch = Array.from(w);
  for (let i = 0; i < ch.length; i++) {
    const c = ch[i];
    if (c === "\\") { U.push({ t: "s" }); continue; }
    if (WO_VOW[c]) { const long = ch[i + 1] === c; if (long) i++; U.push({ t: "v", k: c, long }); continue; }
    if (WO_CONS[c]) { const gem = ch[i + 1] === c; if (gem) i++; U.push({ t: "c", k: c, gem }); continue; }
    U.push({ t: "x", k: c });
  }
  let out = "";
  U.forEach((u, i) => {
    const prev = U[i - 1], next = U[i + 1];
    if (u.t === "x") { out += u.k; return; }
    if (u.t === "v") {
      if (prev && prev.t === "c") out += WO_VOW[u.k] + (u.long ? woLongTail(u.k) : "");
      else if (u.long && u.k === "a") out += "آ";
      else out += "ا" + WO_VOW[u.k] + (u.long ? woLongTail(u.k) : "");
      return;
    }
    if (u.t !== "c") return;
    out += WO_CONS[u.k] + (u.gem ? WO_SHADDA : "");
    if (next && next.t === "v") return;
    if (u.gem) return;
    if (WO_NASAL.has(u.k) && next && next.t === "c" && WO_STOP.has(next.k)) return;
    out += WO_SUKUN;
  });
  return out;
}

function convertWolofal(text) {
  const s = String(text).normalize("NFC").toLowerCase().normalize("NFC");
  const L = (c) => !!c && /[\p{L}\p{M}\\]/u.test(c);
  let out = "", i = 0;
  while (i < s.length) {
    const c = s[i];
    if (L(c)) { let j = i; while (j < s.length && L(s[j])) j++; out += woWord(s.slice(i, j)); i = j; continue; }
    out += /[0-9]/.test(c) ? WO_DIGITS[+c] : (WO_PUNCT[c] || c); i++;
  }
  return out;
}

SCHEMES.wol = { group: "Afrika", label: "Wolofal (Wolof)", type: "wolofal", rtl: true, noCase: true, map: Object.assign({}, WO_CONS, WO_VOW) };
REGIONS.find((r) => r.name === "Afrika").ids.push("wol");
SCRIPTGROUPS.find((g) => g.name === "Arabische Schrift").ids.push("wol");
SCRIPT_OF.wol = "Arabische Schrift";
