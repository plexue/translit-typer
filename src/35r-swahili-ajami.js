/* ---------- Swahili Ajami (arabische Schrift, Variante B) ---------- */
/* Quelle: Wikipedia (Swahili Ajami, Rechtschreibung von Yahya Ali Omar, Mombasa 1997). Regeln: docs/entscheidungen-1.8.0/swahili.md */
const SW_CONS = {
  b: "\u0628", p: "\u067E", t: "\u062A", "t~": "\u0679", T: "\u0637", th: "\u062B", j: "\u062C", ch: "\u0686", kh: "\u062E",
  d: "\u062F", "d~": "\u0688", D: "\u0636", dh: "\u0630", r: "\u0631", z: "\u0632", Z: "\u0638", zh: "\u0698", "`": "\u0639",
  s: "\u0633", S: "\u0635", sh: "\u0634", gh: "\u063A", f: "\u0641", v: "\u06A4", k: "\u0643", g: "\u06A0", q: "\u0642",
  l: "\u0644", m: "\u0645", n: "\u0646", "ng'": "\u0646\u075D", ny: "\u0646\u0652\u064A", w: "\u0648", h: "\u0647", H: "\u062D", y: "\u064A",
  "p'": "\u067E\u0652\u06BE", "t'": "\u062A\u0652\u06BE", "t~'": "\u0679\u06BE", "k'": "\u0643\u06BE", "ch'": "\u0686\u06BE",
  mb: "\u0646\u0652\u0628", nd: "\u0646\u0652\u062F", "nd~": "\u0646\u0652\u0688", ng: "\u0646\u0652\u06A0", nj: "\u0646\u0652\u062C", "m\\b": "\u0645\u0652\u0628"
};
const SW_VOW = { a: "\u064E", e: "\u0656", i: "\u0650", o: "\u0657", u: "\u064F" };
const SW_INIT = { a: "\u0623", e: "\u0625", i: "\u0625", o: "\u0623", u: "\u0623" };
const SW_CARRIER = { a: "\u0623", e: "\u0626", i: "\u0626", o: "\u0624", u: "\u0624" };
const SW_CAPS = new Set(["T", "D", "S", "Z", "H"]), SW_LOW = new Set(["t", "d", "s", "z", "h"]);
const SW_KEYS = [...Object.keys(SW_CONS), ...Object.keys(SW_VOW)].sort((a, b) => b.length - a.length);

function swMatch(w, i) {
  for (const k of SW_KEYS) {
    const s = w.substr(i, k.length);
    if (s.length !== k.length) continue;
    if (SW_CAPS.has(k) || SW_LOW.has(k)) { if (s === k) return k; continue; }
    if (s.toLowerCase() === k) return k;
  }
  return null;
}

function swWord(w, marks) {
  const toks = [];
  let i = 0;
  while (i < w.length) {
    const k = swMatch(w, i);
    if (k) { toks.push({ k }); i += k.length; continue; }
    const c = w[i];
    if (c !== "\\" && c !== "'") toks.push({ lit: c });
    i++;
  }
  let out = "", prev = null;
  toks.forEach((t, n) => {
    if (t.lit !== undefined) { out += t.lit; prev = null; return; }
    const v = SW_VOW[t.k];
    if (!v) { out += SW_CONS[t.k]; prev = null; return; }
    const m = marks ? v : "";
    if (n === 0) out += SW_INIT[t.k] + m;
    else if (prev) out += SW_CARRIER[t.k === "a" ? prev : t.k] + m;
    else out += m;
    prev = t.k;
  });
  return out;
}

function convertSwahili(text, opts) {
  const marks = !!(opts && opts.vowels);
  return String(text).normalize("NFC").replace(/[\u2018\u2019\u02BC]/g, "'")
    .replace(/[\p{L}\p{M}`'\\~]+/gu, (w) => swWord(w, marks));
}

const SW_SHOW = (k) => SW_INIT[k] + SW_VOW[k] + " \u00B7 \u25CC" + SW_VOW[k];
SCHEMES.sw = {
  group: "Afrika", label: "Swahili Ajami (arabisch)", type: "sw", rtl: true, noCase: true, vocalize: true, vowelsDefault: true,
  map: Object.assign({}, SW_CONS, Object.fromEntries(Object.keys(SW_VOW).map((k) => [k, SW_SHOW(k)])))
};
REGIONS.find((r) => r.name === "Afrika").ids.push("sw");
SCRIPTGROUPS.find((g) => g.name === "Arabische Schrift").ids.push("sw");
SCRIPT_OF.sw = "Arabische Schrift";
