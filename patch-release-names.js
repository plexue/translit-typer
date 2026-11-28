"use strict";
// Korrigiert zwei Stellen, die noch auf Dateinamen mit Versionsnummer pruefen (kann mehrfach ausgefuehrt werden).
const fs = require("fs"), path = require("path");
const root = process.cwd();
function fix(rel, from, to) {
  const p = path.join(root, rel);
  const t = fs.readFileSync(p, "utf8");
  if (t.includes(to)) { console.log("schon angepasst: " + rel); return; }
  if (!t.includes(from)) { console.error("Stelle nicht gefunden in " + rel); process.exitCode = 1; return; }
  fs.writeFileSync(p, t.replace(from, to), "utf8");
  console.log("angepasst: " + rel);
}
fix("tools/make-golden.js",
  'const f = fs.readdirSync(dir).filter((x) => /^engine_v\\d+\\.js$/.test(x)).sort().pop();',
  'const f = "engine.js";');
fix("tests/ui-smoke.test.js",
  "ok(/^worker_v\\d+\\.js$/.test(FakeWorker.made[0]), 'Worker mit versioniertem Namen erzeugt: ' + FakeWorker.made[0]);",
  "ok(FakeWorker.made[0] === 'worker.js', 'Worker ohne Versionsnummer erzeugt: ' + FakeWorker.made[0]);");
const left = [];
(function scan(d) {
  for (const name of fs.readdirSync(d)) {
    if (["node_modules", ".git", "previous-versions"].includes(name)) continue;
    const p = path.join(d, name);
    if (fs.statSync(p).isDirectory()) { scan(p); continue; }
    if (/\.(jpg|png)$|^(golden\.json|CHANGES\.md|README\.md|NOTICE\.md|TODO\.md)$|^(install|patch)-/.test(name)) continue;
    fs.readFileSync(p, "utf8").split("\n").forEach((l, i) => { if (/_v\\?d|_v\d|\bv70\b/.test(l)) left.push(path.relative(root, p) + ":" + (i + 1) + ": " + l.trim().slice(0, 140)); });
  }
})(root);
console.log(left.length ? "Weitere Stellen mit Versionsnummer:\n" + left.join("\n") : "Keine weiteren Stellen mit Versionsnummer.");
