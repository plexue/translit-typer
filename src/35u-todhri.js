/* ---------- Todhri: Eingabe nach dem modernen albanischen Alphabet, 52 Buchstaben (U+105C0 bis U+105F3) ---------- */
/* Entscheidungen und Tabellen: docs/entscheidungen-1.8.0/todhri.md. Ausgabe ausserhalb der Basisebene (codePoint). */
const TODHRI_CP = {
  a: 0x105C0, "as~": 0x105C1, b: 0x105C2, mb: 0x105C3, c: 0x105C4, "c~": 0x105C5, "\u00e7": 0x105C5, d: 0x105C6, nd: 0x105C7,
  dh: 0x105C8, e: 0x105C9, "e~": 0x105CA, "\u00eb": 0x105CA, f: 0x105CB, g: 0x105CC, ng: 0x105CD, gj: 0x105CE, ngj: 0x105CF,
  h: 0x105D0, hj: 0x105D1, i: 0x105D2, j: 0x105D3, k: 0x105D4, l: 0x105D5, ll: 0x105D6, m: 0x105D7, n: 0x105D8, nj: 0x105D9,
  o: 0x105DA, p: 0x105DB, q: 0x105DC, r: 0x105DD, rr: 0x105DE, s: 0x105DF, sh: 0x105E0, sht: 0x105E1, t: 0x105E2, th: 0x105E3,
  u: 0x105E4, v: 0x105E5, x: 0x105E6, nx: 0x105E7, xh: 0x105E8, nxh: 0x105E9, y: 0x105EA, jy: 0x105EB, z: 0x105EC, zh: 0x105ED,
  "\u03b3": 0x105EE, st: 0x105EF, "\u03db": 0x105EF, sk: 0x105F0, "\u03be": 0x105F0, "\u03c7": 0x105F1, ps: 0x105F2, "\u03c8": 0x105F2,
  "\u03c9": 0x105F3
};
const TODHRI_KEYS = Object.keys(TODHRI_CP).sort((a, b) => b.length - a.length);
function convertTodhri(text) {
  const s = String(text).normalize("NFC");
  const low = Array.from(s).map((c) => { const l = c.toLowerCase(); return l.length === c.length ? l : c; }).join("");
  let out = "", i = 0;
  while (i < s.length) {
    if (s[i] === "\\") { i++; continue; }
    const k = TODHRI_KEYS.find((x) => low.startsWith(x, i));
    if (k) { out += String.fromCodePoint(TODHRI_CP[k]); i += k.length; continue; }
    const cp = String.fromCodePoint(s.codePointAt(i));
    out += cp; i += cp.length;
  }
  return out;
}
const TODHRI_MAP = {};
Object.keys(TODHRI_CP).forEach((k) => { TODHRI_MAP[k] = String.fromCodePoint(TODHRI_CP[k]); });
SCHEMES.todr = { group: "Historisches Europa", label: "Todhri (Albanisch)", type: "todhri", rtl: false, map: TODHRI_MAP };
REGIONS.find((r) => r.name === "Historisches Europa").ids.push("todr");
SCRIPTGROUPS.find((g) => g.name === "Weitere Schriften").ids.push("todr");
SCRIPT_OF.todr = "Weitere Schriften";
