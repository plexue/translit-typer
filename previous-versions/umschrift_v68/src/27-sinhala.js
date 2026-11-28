/* ---------- Singhalesisch ---------- */
const SI_DATA = {"cons": {"k": "ක", "kh": "ඛ", "g": "ග", "gh": "ඝ", "ṅ": "ඞ", "ng": "ඟ", "c": "ච", "ch": "ඡ", "j": "ජ", "jh": "ඣ", "ny": "ඤ", "gn": "ඥ", "nj": "ඦ", "T": "ට", "Th": "ඨ", "D": "ඩ", "Dh": "ඪ", "N": "ණ", "nD": "ඬ", "t": "ත", "th": "ථ", "d": "ද", "dh": "ධ", "n": "න", "nd": "ඳ", "p": "ප", "ph": "ඵ", "b": "බ", "bh": "භ", "m": "ම", "mb": "ඹ", "y": "ය", "r": "ර", "l": "ල", "v": "ව", "w": "ව", "sh": "ශ", "Sh": "ෂ", "s": "ස", "h": "හ", "L": "ළ", "f": "ෆ"}, "ind": {"a": "අ", "aa": "ආ", "ae": "ඇ", "aae": "ඈ", "i": "ඉ", "ii": "ඊ", "u": "උ", "uu": "ඌ", "ru": "ඍ", "ruu": "ඎ", "e": "එ", "ee": "ඒ", "ai": "ඓ", "o": "ඔ", "oo": "ඕ", "au": "ඖ"}, "sign": {"a": "", "aa": "ා", "ae": "ැ", "aae": "ෑ", "i": "ි", "ii": "ී", "u": "ු", "uu": "ූ", "ru": "ෘ", "ruu": "ෲ", "e": "ෙ", "ee": "ේ", "ai": "ෛ", "o": "ො", "oo": "ෝ", "au": "ෞ"}, "hal": "්", "anu": "ං", "vis": "ඃ"};
const SI_CK = Object.keys(SI_DATA.cons).sort(byLen);
const SI_VK = Object.keys(SI_DATA.ind).sort(byLen);
SCHEMES.si = { group:"", label:"Singhalesisch (Sinhala)", type:"sinhala",
  map: Object.assign({}, SI_DATA.cons, SI_DATA.ind, { M:SI_DATA.anu, H:SI_DATA.vis, "+":"\u200D" }) };

function convertSinhala(text) {
  const t = Array.from(text.normalize("NFC"));
  const at = (list, j) => list.find(k => Array.from(k).every((ch, n) => t[j + n] === ch));
  let out = "", i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === "\\") { i++; continue; }
    if (c === "M") { out += SI_DATA.anu; i++; continue; }
    if (c === "H") { out += SI_DATA.vis; i++; continue; }
    const k = at(SI_CK, i);
    if (k) {
      let j = i + Array.from(k).length;
      const v = at(SI_VK, j);
      if (v) { out += SI_DATA.cons[k] + SI_DATA.sign[v]; i = j + v.length; continue; }
      let zwj = false;
      if (t[j] === "+") { zwj = true; j++; }
      const k2 = at(SI_CK, j);
      out += SI_DATA.cons[k] + SI_DATA.hal;
      if (k2 && (zwj || k2 === "r" || k2 === "y")) out += "\u200D";
      i = j;
      continue;
    }
    const v = at(SI_VK, i);
    if (v) { out += SI_DATA.ind[v]; i += v.length; continue; }
    out += c; i++;
  }
  return out;
}

