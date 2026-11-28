"use strict";
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const engineFile = path.join(root, "engine.js");
const srcDir = path.join(root, "src");
const files = fs.readdirSync(srcDir).filter((f) => /^\d+[a-z]?-.*\.js$/.test(f)).sort();
const out = files.map((f) => fs.readFileSync(path.join(srcDir, f), "utf8")).join("");
if (process.argv.includes("--check")) {
  const same = fs.readFileSync(engineFile, "utf8") === out;
  console.log(same ? "OK: engine.js entspricht src/" : "ABWEICHUNG: engine.js entspricht nicht src/");
  process.exit(same ? 0 : 1);
}
fs.writeFileSync(engineFile, out, "utf8");
console.log("engine.js aus " + files.length + " Dateien gebaut (" + Buffer.byteLength(out) + " Bytes).");
