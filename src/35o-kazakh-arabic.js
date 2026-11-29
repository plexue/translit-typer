/* ---------- Kasachisch (China) in arabischer Schrift (ASCII-Eingabe mit Digraphen) ---------- */
/* Quellen: Library of Congress (Kazakh in Arabic Script, 2012), Wikipedia (Kazakh alphabets). Regeln: TODO-1.8.0.md */
const KZ_LET = {
  a: "\u0627", ae: "\u0627", b: "\u0628", v: "\u06C6", g: "\u06AF", gh: "\u0639", d: "\u062F", e: "\u06D5", zh: "\u062C", z: "\u0632",
  iy: "\u064A", k: "\u0643", q: "\u0642", l: "\u0644", m: "\u0645", n: "\u0646", ng: "\u06AD", p: "\u067E",
  r: "\u0631", s: "\u0633", t: "\u062A", w: "\u06CB", u: "\u06C7", ue: "\u06C7", f: "\u0641", x: "\u062E", h: "\u06BE", H: "\u062D",
  ch: "\u0686", sh: "\u0634", y: "\u0649", i: "\u0649", iyw: "\u064A\u06CB", iya: "\u064A\u0627", o: "\u0648", oe: "\u0648"
};
const KZ_ACCENT = { "\u00E4": "ae", "\u00F6": "oe", "\u00FC": "ue", "\u011F": "gh", "\u00F1": "ng", "\u015F": "sh", "\u00E7": "ch" };
const KZ_KEYS = Object.keys(Object.assign({}, KZ_LET, KZ_ACCENT)).sort((a, b) => b.length - a.length);
const KZ_FRONT = new Set(["ae", "oe", "ue", "i"]), KZ_BACKV = new Set(["a", "o", "u", "y"]);
const KZ_BACKC = new Set(["q", "gh"]), KZ_SOFT = new Set(["e", "k", "g"]);
const KZ_MARK = "\u0674";

function kzMatch(w, i) {
  for (const k of KZ_KEYS) {
    const s = w.substr(i, k.length);
    if (s.length !== k.length) continue;
    if (k === "H") { if (s === "H") return k; continue; }
    if (k === "h") { if (s === "h") return k; continue; }
    if (s.toLowerCase() === k) return k;
  }
  return null;
}

function kzWord(w) {
  const toks = [];
  let force = false, suppress = false, i = 0;
  while (i < w.length) {
    const c = w[i];
    if (c === "~") { force = true; i++; continue; }
    if (c === "\\") { if (!toks.length) suppress = true; i++; continue; }
    if (c === "'") { i++; continue; }
    const hit = kzMatch(w, i);
    if (!hit) { toks.push({ lit: c }); i++; continue; }
    toks.push({ k: KZ_ACCENT[hit] || hit });
    i += hit.length;
  }
  const keys = toks.filter((t) => t.k).map((t) => t.k);
  const auto = keys.some((k) => KZ_FRONT.has(k)) && !keys.some((k) => KZ_BACKV.has(k) || KZ_BACKC.has(k) || KZ_SOFT.has(k));
  const mark = force || (auto && !suppress);
  return (mark ? KZ_MARK : "") + toks.map((t) => (t.lit !== undefined ? t.lit : KZ_LET[t.k])).join("");
}

function convertKazakhChina(text) {
  return String(text).normalize("NFC").replace(/[\u2018\u2019\u02BC]/g, "'")
    .replace(/[\p{L}\p{M}'\\~]+/gu, kzWord);
}

SCHEMES.kkar = {
  group: "Zentralasien", label: "Kasachisch, China (arabisch)", type: "kkar", rtl: true, noCase: true,
  map: Object.assign({}, KZ_LET, Object.fromEntries(Object.entries(KZ_ACCENT).map(([k, v]) => [k, KZ_LET[v]])))
};
REGIONS.find((r) => r.name === "Zentralasien").ids.push("kkar");
SCRIPTGROUPS.find((g) => g.name === "Arabische Schrift").ids.push("kkar");
SCRIPT_OF.kkar = "Arabische Schrift";
