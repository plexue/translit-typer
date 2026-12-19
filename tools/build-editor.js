"use strict";
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const entry = path.join(__dirname, "editor", "main.js");
const outFile = path.join(root, "editor-bundle.js");
let esbuild;
try { esbuild = require("esbuild"); }
catch (e) { console.error("esbuild fehlt. Zuerst npm ci ausf\u00fchren."); process.exit(2); }
const res = esbuild.buildSync({
  entryPoints: [entry],
  bundle: true,
  format: "iife",
  charset: "ascii",
  target: "es2020",
  legalComments: "none",
  logLevel: "warning",
  write: false
});
const out = res.outputFiles[0].text.replace(/[^\x00-\x7f]/g, (c) => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0"));
const norm = (s) => s.replace(/\r\n/g, "\n");
if (process.argv.includes("--check")) {
  const same = fs.existsSync(outFile) && norm(fs.readFileSync(outFile, "utf8")) === norm(out);
  console.log(same ? "OK: editor-bundle.js entspricht tools/editor/" : "ABWEICHUNG: editor-bundle.js entspricht nicht tools/editor/");
  process.exit(same ? 0 : 1);
}
fs.writeFileSync(outFile, out, "utf8");
console.log("editor-bundle.js gebaut (" + Buffer.byteLength(out) + " Bytes).");
