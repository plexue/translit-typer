/* ---------- Alttuerkisch (Orkhon): rechts nach links, harte und weiche Reihen, Ligaturen ---------- */
/* Entscheidungen und Tabellen: docs/entscheidungen-1.8.0/alttuerkisch.md. Block U+10C00 bis U+10C4F (ausserhalb der Basisebene). */
const OTK_VOW = {
  a: [0x10C00, "h"], ae: [0x10C00, "s"], "\u00e4": [0x10C00, "s"], i: [0x10C03, "s"], ii: [0x10C03, "h"], "\u0131": [0x10C03, "h"],
  o: [0x10C06, "h"], u: [0x10C06, "h"], oe: [0x10C07, "s"], "\u00f6": [0x10C07, "s"], ue: [0x10C07, "s"], "\u00fc": [0x10C07, "s"],
  e: [0x10C05, "s"]
};
const OTK_PAIR = {
  b: [0x10C09, 0x10C0B], d: [0x10C11, 0x10C13], g: [0x10C0D, 0x10C0F], gh: [0x10C0D, 0x10C0F], l: [0x10C1E, 0x10C20],
  n: [0x10C23, 0x10C24], r: [0x10C3A, 0x10C3C], s: [0x10C3D, 0x10C3E], t: [0x10C43, 0x10C45], y: [0x10C16, 0x10C18],
  j: [0x10C16, 0x10C18], k: [0x10C34, 0x10C1A], q: [0x10C34, 0x10C1A]
};
const OTK_SINGLE = {
  ch: 0x10C32, "\u010d": 0x10C32, sh: 0x10C41, "\u0161": 0x10C41, ng: 0x10C2D, "\u014b": 0x10C2D, ny: 0x10C2A,
  z: 0x10C14, m: 0x10C22, p: 0x10C2F
};
const OTK_LIG = {
  ich: [0x10C31, "s"], "i\u010d": [0x10C31, "s"], chi: [0x10C31, "s"], "\u010di": [0x10C31, "s"],
  iiq: [0x10C36, "h"], qii: [0x10C36, "h"], "\u0131q": [0x10C36, "h"], "q\u0131": [0x10C36, "h"],
  nch: [0x10C28, "b"], "n\u010d": [0x10C28, "b"], lt: [0x10C21, "b"], nt: [0x10C26, "b"],
  ash: [0x10C3F, "h"], "a\u0161": [0x10C3F, "h"], ot: [0x10C47, "h"], ut: [0x10C47, "h"], bash: [0x10C48, "h"], "ba\u0161": [0x10C48, "h"],
  oq: [0x10C38, "h"], uq: [0x10C38, "h"], oek: [0x10C1C, "s"], uek: [0x10C1C, "s"], "\u00f6k": [0x10C1C, "s"], "\u00fck": [0x10C1C, "s"]
};
const OTK_KEYS = [...Object.keys(OTK_VOW), ...Object.keys(OTK_PAIR), ...Object.keys(OTK_SINGLE), ...Object.keys(OTK_LIG)]
  .sort((a, b) => b.length - a.length);
const OTK_FIRST_VOWEL = /ae|oe|ue|\u00e4|\u00f6|\u00fc|ii|\u0131|a|o|u|i|e/;
const otkCh = (cp) => String.fromCodePoint(cp);

function otkWord(src) {
  const low = Array.from(src).map((c) => { const l = c.toLowerCase(); return l.length === c.length ? l : c; }).join("");
  const probe = low.replace(/\\/g, "|").replace(/~/g, "_").match(OTK_FIRST_VOWEL);
  const cls = probe && OTK_VOW[probe[0]][1] === "s" ? "s" : "h";
  let out = "", i = 0;
  while (i < src.length) {
    if (src[i] === "\\") { i++; continue; }
    const k = OTK_KEYS.find((x) => {
      if (!low.startsWith(x, i)) return false;
      const l = OTK_LIG[x];
      return !l || l[1] === "b" || l[1] === cls;
    });
    if (!k) { const cp = String.fromCodePoint(src.codePointAt(i)); out += cp; i += cp.length; continue; }
    i += k.length;
    if (OTK_LIG[k]) out += otkCh(OTK_LIG[k][0]);
    else if (OTK_VOW[k]) out += otkCh(OTK_VOW[k][0]);
    else if (OTK_PAIR[k]) {
      const soft = src[i] === "~" || cls === "s";
      if (src[i] === "~") i++;
      out += otkCh(OTK_PAIR[k][soft ? 1 : 0]);
    } else out += otkCh(OTK_SINGLE[k]);
  }
  return out;
}
function convertOldTurkic(text) {
  return String(text).normalize("NFC").replace(/[\p{L}\p{M}\\~]+|[^\p{L}\p{M}\\~]/gu, (m) => (m === " " ? "\u205A" : /^[\p{L}\p{M}\\~]/u.test(m) ? otkWord(m) : m));
}
const OTK_MAP = {};
Object.keys(OTK_VOW).forEach((k) => { OTK_MAP[k] = otkCh(OTK_VOW[k][0]); });
Object.keys(OTK_PAIR).forEach((k) => { OTK_MAP[k] = otkCh(OTK_PAIR[k][0]); });
Object.keys(OTK_SINGLE).forEach((k) => { OTK_MAP[k] = otkCh(OTK_SINGLE[k]); });
Object.keys(OTK_LIG).forEach((k) => { OTK_MAP[k] = otkCh(OTK_LIG[k][0]); });
SCHEMES.otk = { group: "Zentralasien", label: "Alttürkisch (Orkhon)", type: "otk", rtl: true, map: OTK_MAP };
REGIONS.find((r) => r.name === "Zentralasien").ids.push("otk");
SCRIPTGROUPS.find((g) => g.name === "Runen und Ogham").ids.push("otk");
SCRIPT_OF.otk = "Runen und Ogham";
