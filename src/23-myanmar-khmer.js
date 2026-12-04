/* ---------- Myanmar (Birmanisch) und Khmer ---------- */
const SEA_DATA = {"my": {"cons": {"k": "က", "kh": "ခ", "g": "ဂ", "gh": "ဃ", "ng": "င", "c": "စ", "ch": "ဆ", "j": "ဇ", "jh": "ဈ", "ny": "ဉ", "nny": "ည", "tt": "ဋ", "tth": "ဌ", "dd": "ဍ", "ddh": "ဎ", "nn": "ဏ", "t": "တ", "th": "ထ", "d": "ဒ", "dh": "ဓ", "n": "န", "p": "ပ", "ph": "ဖ", "b": "ဗ", "bh": "ဘ", "m": "မ", "y": "ယ", "r": "ရ", "l": "လ", "w": "ဝ", "s": "သ", "h": "ဟ", "ll": "ဠ", "a": "အ"}, "vow": {"aa": "ာ", "ii": "ီ", "uu": "ူ", "au": "ော", "aw": "ော", "ai": "ဲ", "i": "ိ", "u": "ု", "e": "ေ", "o": "ို", "a": ""}, "fin": {"ng": "င", "ny": "ည", "k": "က", "c": "စ", "t": "တ", "n": "န", "p": "ပ", "m": "မ", "s": "သ"}}, "km": {"cons": {"k": "ក", "kh": "ខ", "ch": "ច", "chh": "ឆ", "dd": "ដ", "tth": "ឋ", "t": "ត", "th": "ថ", "b": "ប", "ph": "ផ", "s": "ស", "h": "ហ", "ll": "ឡ", "q": "អ", "ng": "ង", "K": "គ", "Kh": "ឃ", "Ng": "ង", "J": "ជ", "Jh": "ឈ", "Ny": "ញ", "Dd": "ឌ", "Tth": "ឍ", "Nn": "ណ", "T": "ទ", "Th": "ធ", "N": "ន", "P": "ព", "Ph": "ភ", "M": "ម", "Y": "យ", "R": "រ", "L": "ល", "V": "វ"}, "vow": {"aa": "ា", "i": "ិ", "ii": "ី", "oe": "ឹ", "oee": "ឺ", "u": "ុ", "uu": "ូ", "ua": "ួ", "aoe": "ើ", "oea": "ឿ", "ie": "ៀ", "e": "េ", "ae": "ែ", "ai": "ៃ", "ao": "ោ", "au": "ៅ", "a": "", "o": ""}, "sign": {"@": "ំ", ":": "ះ", "'": "់", "`": "៉", "^": "៊", "~": "៍"}}};
const MY = SEA_DATA.my, KM = SEA_DATA.km;
MY.ckeys = Object.keys(MY.cons).sort(byLen);
MY.vkeys = Object.keys(MY.vow).sort(byLen);
MY.fkeys = Object.keys(MY.fin).sort(byLen);
KM.ckeys = Object.keys(KM.cons).sort(byLen);
KM.vkeys = Object.keys(KM.vow).sort(byLen);
SCHEMES.my = { group:"", label:"Myanmar (Birmanisch)", type:"myanmar",
  map: Object.assign({}, MY.cons, { H:"\u103E", M:"\u1036", "'":"\u1037", ":":"\u1038", "+":"\u1039" }) };
SCHEMES.km = { group:"", label:"Khmer", type:"khmer",
  map: Object.assign({}, KM.cons, { "_":"\u17D2" }, KM.sign) };

function convertMyanmar(text) {
  const src = Array.from(text.normalize("NFC"));
  const t = src.map(c => c.toLowerCase());
  const at = (list, j) => list.find(k => k.split("").every((ch, n) => t[j + n] === ch));
  const vowelAt = (j) => at(MY.vkeys, j);
  const medialAt = (j) => t[j] === "y" || t[j] === "r" || t[j] === "w" || (src[j] === "H");
  const MEDIAL = { y:"\u103B", r:"\u103C", w:"\u103D", h:"\u103E" };
  const ROUND = "ခဂငဒပဝ";
  let out = "", i = 0, prev = false;
  while (i < t.length) {
    const c = t[i];
    if (c === "\\") { if (t[i + 1] === "+") { out += "+"; i += 2; prev = false; continue; } i++; continue; }
    if (src[i] === "M" && prev) { out += "\u1036"; i++; continue; }
    if (c === "'" && prev) { out += "\u1037"; i++; continue; }
    if (c === ":" && prev) { out += "\u1038"; i++; continue; }
    if (c === "+" && prev) { out += "\u1039"; i++; prev = false; continue; }
    if (/[0-9]/.test(c)) { out += String.fromCharCode(0x1040 + Number(c)); i++; prev = false; continue; }
    if (c === ",") { out += "\u104A"; i++; prev = false; continue; }
    if (c === "." && (!t[i + 1] || /\s/.test(t[i + 1]))) { out += "\u104B"; i++; prev = false; continue; }
    let key = MY.ckeys.find(k => k.split("").every((ch, n) => t[i + n] === ch) && !(k.length > 1 && src.slice(i + 1, i + k.length).includes("H")));
    const v0 = vowelAt(i);
    if (v0 && (!key || key === "a")) key = null;
    if (!key && !v0) { out += src[i]; i++; prev = false; continue; }
    let initial, med = [], vs = "";
    if (key) { initial = MY.cons[key]; i += key.length; }
    else { initial = "အ"; }
    if (key) {
      while (i < t.length && medialAt(i)) {
        const m = src[i] === "H" ? "h" : t[i];
        med.push(MEDIAL[m]); i++;
      }
      med.sort();
    }
    const v = vowelAt(i);
    if (v !== undefined) {
      vs = MY.vow[v]; i += v.length;
      if (v === "aa" && !med.length && ROUND.includes(initial)) vs = "\u102B";
    }
    let fin = "";
    const f = at(MY.fkeys, i);
    if (f) {
      const j = i + f.length;
      if (!vowelAt(j) && !medialAt(j)) { fin = MY.fin[f] + "\u103A"; i = j; }
    }
    out += initial + med.join("") + vs + fin;
    prev = true;
  }
  return out;
}

function convertKhmer(text) {
  const t = Array.from(text.normalize("NFC"));
  const at = (list, j) => list.find(k => k.split("").every((ch, n) => t[j + n] === ch));
  let out = "", i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === "\\") { i++; continue; }
    if (c === "_") {
      const k = at(KM.ckeys, i + 1);
      if (k) { out += "\u17D2" + KM.cons[k]; i += 1 + k.length; continue; }
      out += c; i++; continue;
    }
    if (KM.sign[c]) { out += KM.sign[c]; i++; continue; }
    if (/[0-9]/.test(c)) { out += String.fromCharCode(0x17E0 + Number(c)); i++; continue; }
    if (c === "." && (!t[i + 1] || /\s/.test(t[i + 1]))) { out += "\u17D4"; i++; continue; }
    const k = at(KM.ckeys, i);
    if (k) { out += KM.cons[k]; i += k.length; continue; }
    const v = at(KM.vkeys, i);
    if (v) { out += KM.vow[v]; i += v.length; continue; }
    out += c; i++;
  }
  return out;
}

