"use strict";
// Schreibt den aktuellen Ist-Zustand als Referenz neu. Nur nach bewusster Änderung ausführen: npm run golden
const fs = require("fs"), path = require("path");
const dir = path.join(__dirname, "..");
const f = fs.readdirSync(dir).filter((x) => /^engine_v\d+\.js$/.test(x)).sort().pop();
const { SCHEMES, EXAMPLES } = require(path.join(dir, f));
const PROBES = ["Hello World 123", "Äpfel öl über ß", "kh sh ch ng ny th", "a e i o u", ""];
const out = {};
for (const id of Object.keys(SCHEMES)) out[id] = [...(EXAMPLES[id] || []), ...PROBES].map((x) => SCHEMES[id].convert(x));
fs.writeFileSync(path.join(__dirname, "..", "tests", "golden.json"), JSON.stringify(out, null, 1));
console.log("golden.json geschrieben:", Object.keys(out).length, "Schemata");
