/* ---------- Uigurisch in arabischer Schrift (Eingabe in ULY) ---------- */
/* Quellen: r12a (Uighur orthography notes), Wikipedia (Uyghur Latin alphabet). Regeln: TODO-1.8.0.md */
const UG_CONS = { b: "\u0628", p: "\u067E", t: "\u062A", j: "\u062C", ch: "\u0686", x: "\u062E", d: "\u062F", r: "\u0631", z: "\u0632", zh: "\u0698", s: "\u0633", sh: "\u0634", gh: "\u063A", f: "\u0641", q: "\u0642", k: "\u0643", g: "\u06AF", ng: "\u06AD", l: "\u0644", m: "\u0645", n: "\u0646", h: "\u06BE", w: "\u06CB", y: "\u064A" };
const UG_VOW = { a: "\u0627", e: "\u06D5", "\u00E9": "\u06D0", "\u00EB": "\u06D0", ee: "\u06D0", i: "\u0649", o: "\u0648", "\u00F6": "\u06C6", oe: "\u06C6", u: "\u06C7", "\u00FC": "\u06C8", ue: "\u06C8" };
const UG_KEYS = Object.keys(Object.assign({}, UG_CONS, UG_VOW)).sort((a, b) => b.length - a.length);
const UG_HAMZA = "\u0626";

function ugWord(w) {
  let out = "", i = 0, started = false, prevVowel = false, plain = false;
  while (i < w.length) {
    const c = w[i];
    if (c === "\\") { plain = true; i++; continue; }
    if (c === "'") { i++; continue; }
    const hit = UG_KEYS.find((k) => w.substr(i, k.length).toLowerCase() === k);
    if (!hit) { out += c; started = true; prevVowel = false; plain = false; i++; continue; }
    if (UG_VOW[hit]) {
      out += ((!started || prevVowel) && !plain ? UG_HAMZA : "") + UG_VOW[hit];
      prevVowel = true;
    } else {
      out += UG_CONS[hit];
      prevVowel = false;
    }
    started = true; plain = false; i += hit.length;
  }
  return out;
}

function convertUyghur(text) {
  return String(text).normalize("NFC").replace(/[\u2018\u2019\u02BC]/g, "'")
    .replace(/[\p{L}\p{M}'\\]+/gu, ugWord);
}

SCHEMES.ugar = {
  group: "Zentralasien", label: "Uigurisch (arabisch)", type: "ugar", rtl: true, noCase: true,
  map: Object.assign({}, UG_CONS, UG_VOW)
};
REGIONS.find((r) => r.name === "Zentralasien").ids.push("ugar");
SCRIPTGROUPS.find((g) => g.name === "Arabische Schrift").ids.push("ugar");
SCRIPT_OF.ugar = "Arabische Schrift";
