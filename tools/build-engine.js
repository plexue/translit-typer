"use strict";
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const engineFile = path.join(root, "engine.js");
const srcDir = path.join(root, "src");
const enginesDir = path.join(srcDir, "engines");
const LETZTE = "51-exports.js";
const flach = fs.readdirSync(srcDir).filter((f) => /^\d+[a-z]?-.*\.js$/.test(f)).sort();
const engines = fs.existsSync(enginesDir) ? fs.readdirSync(enginesDir).filter((f) => /^[a-z0-9-]+\.js$/.test(f)).sort() : [];
const pos = flach.indexOf(LETZTE);
if (pos < 0) { console.error("FEHLER: src/" + LETZTE + " fehlt"); process.exit(1); }
const dateien = flach.map((f) => path.join(srcDir, f));
dateien.splice(pos, 0, ...engines.map((f) => path.join(enginesDir, f)));
const out = dateien.map((f) => fs.readFileSync(f, "utf8")).join("");
if (process.argv.includes("--check")) {
  const same = fs.readFileSync(engineFile, "utf8") === out;
  console.log(same ? "OK: engine.js entspricht src/" : "ABWEICHUNG: engine.js entspricht nicht src/");
  process.exit(same ? 0 : 1);
}
fs.writeFileSync(engineFile, out, "utf8");
console.log("engine.js aus " + dateien.length + " Dateien gebaut (" + Buffer.byteLength(out) + " Bytes).");
