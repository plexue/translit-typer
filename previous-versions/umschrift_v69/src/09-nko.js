/* ---------- N'Ko (rechts nach links) ---------- */
const NKO_MAP = { a:"ߊ", e:"ߋ", "ɛ":"ߍ", i:"ߌ", o:"ߏ", "ɔ":"ߐ", u:"ߎ",
  b:"ߓ", p:"ߔ", t:"ߕ", j:"ߖ", ch:"ߗ", c:"ߗ", d:"ߘ", r:"ߙ", rr:"ߚ", s:"ߛ", gb:"ߜ", g:"ߜ",
  f:"ߝ", v:"ߝ", k:"ߞ", l:"ߟ", m:"ߡ", ny:"ߢ", "ɲ":"ߢ", h:"ߤ", w:"ߥ", y:"ߦ", "ŋ":"ߒ", z:"ߖ" };
const NKO_TONE = { "\u0301":"߫", "\u0300":"߬", "\u030C":"߭", "\u0302":"߮", "\u0304":"߯" };
const NKO_PUNCT = { ",":"߸", "!":"߹", "?":"؟", ";":"؛" };
const NKO_KEYS = Object.keys(NKO_MAP).sort((a, b) => b.length - a.length);
SCHEMES.nko = { group:"", label:"N'Ko (Manding)", type:"nko", rtl:true,
  map: Object.assign({}, NKO_MAP, { n:"ߣ", "n'":"ߒ" }) };
function convertNko(text) {
  const t = text.normalize("NFD").replace(/[A-ZƐƆƝŊ]/g, c => c.toLowerCase());
  let out = "", i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === "\\") { i++; continue; }
    if (NKO_TONE[c]) { out += NKO_TONE[c]; i++; continue; }
    if (/[0-9]/.test(c)) { out += String.fromCharCode(0x7C0 + Number(c)); i++; continue; }
    if (NKO_PUNCT[c]) { out += NKO_PUNCT[c]; i++; continue; }
    if (c === "n") {
      const n1 = t[i + 1];
      if (n1 === "'" || n1 === "’") { out += "ߒ"; i += 2; continue; }
      if (n1 === "y") { out += "ߢ"; i += 2; continue; }
      if (n1 && /[aeiouɛɔ]/.test(n1)) { out += "ߣ"; i++; continue; }
      out += "ߒ"; i++; continue;
    }
    const k = NKO_KEYS.find(k => t.startsWith(k, i));
    if (k) { out += NKO_MAP[k]; i += k.length; continue; }
    out += c; i++;
  }
  return out.normalize("NFC");
}

