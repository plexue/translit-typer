/* ---------- Lepcha (Róng): eigener Konverter mit Endzeichen, Medialen und Verbindungen ---------- */
/* Entscheidungen und Tabellen: docs/entscheidungen-1.8.0/lepcha.md. Block U+1C00 bis U+1C4F. */
const LEP_CONS = {
  k:"ᰀ", kl:"ᰁ", kh:"ᰂ", g:"ᰃ", gl:"ᰄ", ng:"ᰅ", c:"ᰆ", ch:"ᰇ", j:"ᰈ", ny:"ᰉ", t:"ᰊ",
  th:"ᰋ", d:"ᰌ", n:"ᰍ", p:"ᰎ", pl:"ᰏ", ph:"ᰐ", f:"ᰑ", fl:"ᰒ", b:"ᰓ", bl:"ᰔ", m:"ᰕ", ml:"ᰖ",
  ts:"ᰗ", tsh:"ᰘ", dz:"ᰙ", z:"ᰙ", y:"ᰚ", r:"ᰛ", l:"ᰜ", h:"ᰝ", hl:"ᰞ", v:"ᰟ", s:"ᰠ", sh:"ᰡ",
  w:"ᰢ", T:"ᱍ", Th:"ᱎ", D:"ᱏ"
};
const LEP_VOW = { a:"", aa:"ᰦ", "á":"ᰦ", i:"ᰧ", o:"ᰨ", oo:"ᰩ", "ó":"ᰩ", u:"ᰪ", uu:"ᰫ", "ú":"ᰫ", e:"ᰬ" };
const LEP_FINAL = { k:"ᰭ", m:"ᰮ", l:"ᰯ", n:"ᰰ", p:"ᰱ", r:"ᰲ", t:"ᰳ" };
const LEP_CLUSTER = new Set(["kl", "gl", "pl", "fl", "bl", "ml", "hl"]);
const LEP_CARRIER = "ᰣ", LEP_MED_Y = "ᰤ", LEP_MED_R = "ᰥ", LEP_NYIN = "ᰴ", LEP_KANG = "ᰵ", LEP_RAN = "ᰶ";
const LEP_CAPS = ["Th", "T", "D"];
const LEP_KEYS = [...Object.keys(LEP_CONS).filter((k) => !LEP_CAPS.includes(k)).map((k) => ["c", k]), ...Object.keys(LEP_VOW).map((k) => ["v", k])]
  .sort((a, b) => b[1].length - a[1].length);

function lepTokens(s) {
  const T = []; let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (ch === "\\") { T.push({ t: "sep" }); i++; continue; }
    if (ch === "^") { T.push({ t: "ran" }); i++; continue; }
    if (ch === "'") { T.push({ t: "q" }); i++; continue; }
    if (ch === "#" && /[0-9]/.test(s[i + 1] || "")) {
      let j = i + 1, o = "";
      while (j < s.length && /[0-9]/.test(s[j])) { o += String.fromCharCode(0x1C40 + +s[j]); j++; }
      T.push({ t: "raw", s: o }); i = j; continue;
    }
    let hit = null;
    for (const k of LEP_CAPS) if (s.startsWith(k, i)) { hit = { t: "c", k }; break; }
    if (!hit) for (const [t, k] of LEP_KEYS) if (s.substr(i, k.length).toLowerCase() === k) { hit = { t, k }; break; }
    if (hit) { T.push(hit); i += hit.k.length; continue; }
    const cp = String.fromCodePoint(s.codePointAt(i));
    T.push({ t: "raw", s: cp }); i += cp.length;
  }
  return T;
}

function convertLepcha(text) {
  const T = lepTokens(String(text).normalize("NFC"));
  let out = "", prev = null, i = 0;
  const isV = (x) => !!x && x.t === "v";
  const isC = (x, k) => !!x && x.t === "c" && x.k === k;
  while (i < T.length) {
    const x = T[i];
    if (x.t === "raw") { out += x.s; prev = null; i++; continue; }
    if (x.t === "sep") { i++; continue; }
    if (x.t === "ran") { out += LEP_RAN; i++; continue; }
    if (x.t === "v") { out += LEP_CARRIER + LEP_VOW[x.k]; prev = { inherent: LEP_VOW[x.k] === "", fin: false }; i++; continue; }
    if (x.t === "q") {
      let j = i + 1, med = "";
      if (isC(T[j], "r")) { med += LEP_MED_R; j++; }
      if (isC(T[j], "y")) { med += LEP_MED_Y; j++; }
      if (isV(T[j])) {
        const v = LEP_VOW[T[j].k];
        out += LEP_CARRIER + med + v; prev = { inherent: v === "", fin: false }; i = j + 1; continue;
      }
      out += LEP_CARRIER; prev = { inherent: true, fin: false }; i++; continue;
    }
    let j = i + 1, med = "";
    if (isC(T[j], "r")) { med += LEP_MED_R; j++; }
    if (isC(T[j], "y")) { med += LEP_MED_Y; j++; }
    if (isV(T[j])) {
      const v = LEP_VOW[T[j].k];
      out += LEP_CONS[x.k] + med + v; prev = { inherent: v === "", fin: false }; i = j + 1; continue;
    }
    if (LEP_CLUSTER.has(x.k)) { T.splice(i, 1, { t: "c", k: x.k[0] }, { t: "c", k: x.k[1] }); continue; }
    if (prev && !prev.fin && (LEP_FINAL[x.k] || x.k === "ng")) {
      out += x.k === "ng" ? (prev.inherent ? LEP_NYIN : LEP_KANG) : LEP_FINAL[x.k];
      prev.fin = true; i++; continue;
    }
    out += LEP_CONS[x.k]; prev = { inherent: true, fin: false }; i++;
  }
  return out;
}

const LEP_MAP = Object.assign({}, LEP_CONS, { "^": LEP_RAN, "'": LEP_CARRIER });
Object.keys(LEP_VOW).forEach((k) => { LEP_MAP[k] = LEP_CARRIER + LEP_VOW[k]; });
SCHEMES.lep = { group: "Südasien", label: "Lepcha (Róng)", type: "lepcha", rtl: false, map: LEP_MAP };
REGIONS.find((r) => r.name === "Südasien").ids.push("lep");
SCRIPTGROUPS.find((g) => g.name === "Indische Schriften (Brahmi)").ids.push("lep");
SCRIPT_OF.lep = "Indische Schriften (Brahmi)";
