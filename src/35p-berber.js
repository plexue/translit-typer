/* ---------- Berber (Tashelhit) in arabischer Schrift ---------- */
/* Quellen: Wikipedia (Berber Arabic alphabet), Saadouni 2019. Regeln: TODO-1.8.0.md */
const BW_CONS = {
  b: "\u0628", t: "\u062A", j: "\u062C", x: "\u062E", d: "\u062F", r: "\u0631", z: "\u0632", s: "\u0633", sh: "\u0634",
  gh: "\u063A", f: "\u0641", q: "\u0642", k: "\u0643", g: "\u0763", l: "\u0644", m: "\u0645", n: "\u0646", h: "\u0647",
  w: "\u0648", y: "\u064A", c: "\u0634", "\u0161": "\u0634", "\u017E": "\u0698", "\u1E5B": "\u0631",
  "\u0263": "\u063A", "\u03B3": "\u063A", "\u025B": "\u0639", "\u03B5": "\u0639", "`": "\u0639",
  "\u1E63": "\u0635", "\u1E6D": "\u0637", "\u1E0D": "\u0636", "\u1E25": "\u062D", "\u1E93": "\u069E"
};
const BW_UP = { S: "\u0635", T: "\u0637", D: "\u0636", H: "\u062D", Z: "\u069E", "Z~": "\u0638" };
const BW_VOW = { a: ["\u0627", "", "\u0627"], aa: ["\u0627", "\u0627", "\u0627"], i: ["\u0627\u064A", "\u064A", "\u064A"], u: ["\u0627\u0648", "\u0648", "\u0648"] };
const BW_EXACT = new Set(["s", "t", "d", "h", "z"]);
const BW_KEYS = [...Object.keys(BW_UP), ...Object.keys(BW_CONS), ...Object.keys(BW_VOW)].sort((a, b) => b.length - a.length);

function bwMatch(w, i) {
  for (const k of BW_KEYS) {
    const s = w.substr(i, k.length);
    if (s.length !== k.length) continue;
    if (k in BW_UP || BW_EXACT.has(k)) { if (s === k) return k; continue; }
    if (s.toLowerCase() === k) return k;
  }
  return null;
}

function bwWord(w) {
  const toks = [];
  let i = 0;
  while (i < w.length) {
    const c = w[i];
    if (c === "\\" || c === "'") { i++; continue; }
    const k = bwMatch(w, i);
    if (!k) { toks.push({ lit: c }); i++; continue; }
    toks.push({ k });
    i += k.length;
  }
  return toks.map((t, n) => {
    if (t.lit !== undefined) return t.lit;
    const v = BW_VOW[t.k];
    if (v) return n === 0 ? v[0] : n === toks.length - 1 ? v[2] : v[1];
    return BW_UP[t.k] || BW_CONS[t.k];
  }).join("");
}

function convertBerber(text) {
  return String(text).normalize("NFC").replace(/[\u2018\u2019\u02BC]/g, "'")
    .replace(/[\p{L}\p{M}`'\\~]+/gu, bwWord);
}

SCHEMES.shi = {
  group: "Afrika", label: "Berber, Tashelhit (arabisch)", type: "shi", rtl: true, noCase: true,
  map: Object.assign({}, BW_CONS, BW_UP, Object.fromEntries(Object.entries(BW_VOW).map(([k, f]) => [k, [...new Set([f[0], f[1] || "\u2205", f[2]])].join(" \u00B7 ")])))
};
REGIONS.find((r) => r.name === "Afrika").ids.push("shi");
SCRIPTGROUPS.find((g) => g.name === "Arabische Schrift").ids.push("shi");
SCRIPT_OF.shi = "Arabische Schrift";
