"use strict";
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const engineFile = path.join(root, "engine_v68.js");
const srcDir = path.join(root, "src");
const CUTS = [
  [1, "cyrillic-basis", "const CORE"],
  [88, "indic", "Indische Schriften"],
  [195, "vietnamese", "Vietnamesisch"],
  [202, "thai-lao", "Thai"],
  [258, "cyrillic-more", "Weitere kyrillische Sprachen"],
  [323, "syllabic", "Silbenschriften"],
  [379, "hangul", "Hangul"],
  [457, "kana", "Kana"],
  [535, "tifinagh", "Tifinagh"],
  [544, "nko", "N'Ko"],
  [576, "adlam", "Adlam"],
  [607, "vai", "Vai"],
  [634, "bamum", "Bamum"],
  [637, "osmanya", "Osmanya"],
  [640, "bassa", "Bassa"],
  [660, "garay", "Garay"],
  [742, "coptic", "Koptisch"],
  [745, "mende", "Mende"],
  [748, "medefaidrin", "Medefaidrin"],
  [773, "meroitic", "Meroitisch"],
  [777, "hieroglyphs", "gyptische Hieroglyphen"],
  [795, "philippine", "Philippinische"],
  [840, "nusantara", "Javanisch"],
  [898, "myanmar-khmer", "Myanmar"],
  [985, "tai", "New Tai Lue"],
  [1053, "near-east", "Naher Osten"],
  [1115, "tibetan", "Tibetisch"],
  [1228, "sinhala", "Singhalesisch"],
  [1264, "mongolian-yi", "Mongolisch"],
  [1322, "perso-arabic", "Persisch"],
  [1366, "historic-europe", "Historisches Europa"],
  [1414, "bopomofo-lisu", "Bopomofo"],
  [1482, "cyrillic-kartvelian", "kartwelische"],
  [1584, "south-asia-more", "asiatische"],
  [1593, "regions", "Regionen"],
  [1611, "scriptgroups", "Zweite Ansicht"],
  [1637, "examples-a", "const EXAMPLES"],
  [2040, "notes-a", "const INDIC_NOTE"],
  [2184, "examples-b", "Object.assign(EXAMPLES"],
  [2237, "notes-b", "Object.assign(NOTES"],
  [2257, "examples-extra", "Beispiels"],
  [2265, "context", "const VOWELS"],
  [2292, "merge-v65", "Aus v65"],
  [2333, "keysof", "for (const id in SCHEMES)"],
  [2336, "abugida-engine", "const isUpper"],
  [2414, "telex-engine", "const VI_VOW"],
  [2514, "malayalam", "const ML_CHILLU"],
  [2518, "interface", "Einheitliche"],
  [2558, "punctuation", "Sprachspezifische"],
  [2583, "generic", "function convertGeneric"],
  [2652, "helpers", "Hilfsfunktion"],
  [2664, "exports", "if (typeof module"]
];
const text = fs.readFileSync(engineFile, "utf8");
const starts = [0];
for (let i = text.indexOf("\n"); i !== -1; i = text.indexOf("\n", i + 1)) starts.push(i + 1);
const lineAt = (n) => text.slice(starts[n - 1], n < starts.length ? starts[n] : text.length);
const errors = [];
CUTS.forEach(([line, name, expect], k) => {
  if (k > 0 && line <= CUTS[k - 1][0]) errors.push("Reihenfolge: " + name);
  if (line > starts.length || !lineAt(line).includes(expect)) {
    errors.push("Zeile " + line + " (" + name + "): erwartet '" + expect + "', gefunden: " + (line <= starts.length ? lineAt(line).trim().slice(0, 70) : "(fehlt)"));
  }
});
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
if (fs.existsSync(srcDir) && fs.readdirSync(srcDir).length && !process.argv.includes("--force")) {
  console.error("src/ ist nicht leer (mit --force ueberschreiben)"); process.exit(1);
}
fs.mkdirSync(srcDir, { recursive: true });
let joined = "";
CUTS.forEach(([line, name], k) => {
  const from = starts[line - 1], to = k + 1 < CUTS.length ? starts[CUTS[k + 1][0] - 1] : text.length;
  const part = text.slice(from, to);
  joined += part;
  fs.writeFileSync(path.join(srcDir, String(k).padStart(2, "0") + "-" + name + ".js"), part, "utf8");
});
if (joined !== text) { console.error("FEHLER: Zusammensetzung weicht ab"); process.exit(1); }
console.log("OK: " + CUTS.length + " Dateien in src/, Zusammensetzung identisch.");
