/* ---------- Kaschmiri in arabischer Schrift (Eingabe nach den Entscheidungen 1.8.0) ---------- */
/* Quellen: Library of Congress (Kashmiri romanization table), r12a (Kashmiri Arabic orthography notes), Wikipedia. Tabelle: docs/entscheidungen-1.8.0/kaschmiri.md */
const KS_CONS = {
  p: "\u067E", b: "\u0628", t: "\u062A", d: "\u062F", k: "\u06A9", g: "\u06AF", j: "\u062C", s: "\u0633", z: "\u0632", sh: "\u0634",
  h: "\u0647", m: "\u0645", n: "\u0646", w: "\u0648", r: "\u0631", l: "\u0644",
  tt: "\u0679", dd: "\u0688", rr: "\u0691", ts: "\u0698", ch: "\u0686",
  ph: "\u067E\u06BE", th: "\u062A\u06BE", tth: "\u0679\u06BE", kh: "\u06A9\u06BE", tsh: "\u0698\u06BE", chh: "\u0686\u06BE",
  q: "\u0642", x: "\u062E", f: "\u0641", gh: "\u063A", "`": "\u0639",
  S: "\u0635", T: "\u0637", D: "\u0636", Z: "\u0638", H: "\u062D", "s~": "\u062B", "z~": "\u0630"
};
const KS_VOW = {
  a: ["\u0627\u064E", "\u064E", "\u064E"], aa: ["\u0622", "\u0627", "\u0627"],
  i: ["\u0627\u0650", "\u0650", "\u0650"], ii: ["\u0627\u06CC\u0656", "\u06CC\u0656", "\u06CC"],
  y: ["\u0625", "\u0655", "\u0655"], yy: ["\u0627\u065F", "\u065F", "\u065F"],
  u: ["\u0627\u064F", "\u064F", "\u064F"], uu: ["\u0627\u0648\u0657", "\u0648\u0657", "\u0648\u0657"],
  e: ["\u0627\u06CC\u065A", "\u06CC\u065A", "\u06D2\u065A"], ee: ["\u0627\u06CC", "\u06CC", "\u06D2"],
  o: ["\u0627\u0648\u065A", "\u0648\u065A", "\u0648\u065A"], oo: ["\u0627\u0648", "\u0648", "\u0648"],
  ae: ["\u0623", "\u0654", "\u0654"], aae: ["\u0672", "\u0672", "\u0672"],
  oe: ["\u0627\u06C4", "\u06C4", "\u06C4"], ooe: ["\u0627\u06C4\u0627", "\u06C4\u0627", "\u06C4\u0627"]
};
const KS_PAL = "\u0620", KS_SEMI = "\u06CC", KS_NASAL_MID = "\u0646\u0652", KS_NASAL_END = "\u06BA";
const KS_CAPS = new Set(["S", "T", "D", "Z", "H"]), KS_LOW = new Set(["s", "t", "d", "z", "h"]);
const KS_KEYS = [...Object.keys(KS_CONS), ...Object.keys(KS_VOW)].sort((a, b) => b.length - a.length);

function ksMatch(w, i) {
  for (const k of KS_KEYS) {
    const s = w.substr(i, k.length);
    if (s.length !== k.length) continue;
    if (KS_CAPS.has(k) || KS_LOW.has(k) || k === "s~" || k === "z~") { if (s === k) return k; continue; }
    if (s.toLowerCase() === k) return k;
  }
  return null;
}

function ksWord(w) {
  const toks = [];
  let i = 0;
  const prev = () => toks[toks.length - 1];
  while (i < w.length) {
    const c = w[i];
    if (c === "\\") { toks.push({ sep: true }); i++; continue; }
    if (c === "'") {
      const p = prev();
      if (p && p.k && !KS_VOW[p.k]) toks.push({ pal: true });
      i++; continue;
    }
    if (c === "~") {
      const p = prev();
      if (p && p.k && KS_VOW[p.k]) toks.push({ nasal: true }); else toks.push({ lit: c });
      i++; continue;
    }
    const k = ksMatch(w, i);
    if (!k) { toks.push({ lit: c }); i++; continue; }
    toks.push({ k });
    i += k.length;
  }
  toks.forEach((t, n) => {
    const nx = toks[n + 1];
    if (t.k === "y" && nx && nx.k && KS_VOW[nx.k]) t.semi = true;
  });
  const real = toks.filter((t) => !t.sep);
  return real.map((t, n) => {
    if (t.lit !== undefined) return t.lit;
    if (t.pal) return KS_PAL;
    if (t.nasal) return n === real.length - 1 ? KS_NASAL_END : KS_NASAL_MID;
    if (t.semi) return KS_SEMI;
    const v = KS_VOW[t.k];
    if (v) return n === 0 ? v[0] : n === real.length - 1 ? v[2] : v[1];
    return KS_CONS[t.k];
  }).join("");
}

function convertKashmiri(text) {
  return String(text).normalize("NFC").replace(/[\u2018\u2019\u02BC]/g, "'")
    .replace(/[\p{L}\p{M}`'\\~]+/gu, ksWord);
}

const KS_SHOW = (f) => (/^[\u064B-\u065F\u0670]+$/.test(f) ? "\u25CC" + f : f);
SCHEMES.ks = {
  group: "S\u00FCdasien", label: "Kaschmiri (arabisch)", type: "ks", rtl: true, noCase: true,
  map: Object.assign({}, KS_CONS, {
    "'": KS_PAL, "~": KS_NASAL_MID + " \u00B7 " + KS_NASAL_END
  }, Object.fromEntries(Object.entries(KS_VOW).map(([k, f]) => [k, [...new Set(f.map(KS_SHOW))].join(" \u00B7 ")])))
};
REGIONS.find((r) => r.name === "S\u00FCdasien").ids.push("ks");
SCRIPTGROUPS.find((g) => g.name === "Arabische Schrift").ids.push("ks");
SCRIPT_OF.ks = "Arabische Schrift";
