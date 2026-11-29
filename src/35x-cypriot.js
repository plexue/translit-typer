/* ---------- Kyprische Silbenschrift: rechts nach links, Silben wie bei Linear B ---------- */
/* Block U+10800 bis U+1083F, 55 Zeichen (ausserhalb der Basisebene). Nur die Silben der Tabelle, keine Aliase. */
const CYP_VOWELS = ["a", "e", "i", "o", "u"];
const CYP_ROWS = { k: 0x1080A, l: 0x1080F, m: 0x10814, n: 0x10819, p: 0x1081E, r: 0x10823, s: 0x10828, t: 0x1082D };
const CYP_MAP = {};
CYP_VOWELS.forEach((v, n) => { CYP_MAP[v] = String.fromCodePoint(0x10800 + n); });
CYP_MAP.ja = String.fromCodePoint(0x10805);
CYP_MAP.jo = String.fromCodePoint(0x10808);
for (const c in CYP_ROWS) CYP_VOWELS.forEach((v, n) => { CYP_MAP[c + v] = String.fromCodePoint(CYP_ROWS[c] + n); });
["a", "e", "i", "o"].forEach((v, n) => { CYP_MAP["w" + v] = String.fromCodePoint(0x10832 + n); });
CYP_MAP.xa = String.fromCodePoint(0x10837);
CYP_MAP.xe = String.fromCodePoint(0x10838);
CYP_MAP.za = String.fromCodePoint(0x1083C);
CYP_MAP.zo = String.fromCodePoint(0x1083F);
const CYP_KEYS = Object.keys(CYP_MAP).sort(byLen);
function convertCypriot(text) {
  const t = String(text).normalize("NFC").toLowerCase();
  let out = "", i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === "-" || c === "\\") { i++; continue; }
    const k = CYP_KEYS.find((x) => t.startsWith(x, i));
    if (k) { out += CYP_MAP[k]; i += k.length; continue; }
    const ch = String.fromCodePoint(t.codePointAt(i));
    out += ch; i += ch.length;
  }
  return out;
}
SCHEMES.cprt = { group: "Historisches Europa", label: "Kyprische Silbenschrift", type: "cprt", rtl: true, noCase: true, map: CYP_MAP };
REGIONS.find((r) => r.name === "Historisches Europa").ids.push("cprt");
SCRIPTGROUPS.find((g) => g.name === "Antike und frühe Alphabete").ids.push("cprt");
SCRIPT_OF.cprt = "Antike und frühe Alphabete";
