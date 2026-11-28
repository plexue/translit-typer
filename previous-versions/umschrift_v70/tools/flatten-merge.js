"use strict";
const fs = require("fs"), path = require("path"), cp = require("child_process");
const root = path.join(__dirname, "..");
const srcDir = path.join(root, "src");
const enginePath = path.join(root, "engine_v70.js");
const q = JSON.stringify;
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const pick = (re) => {
  const f = fs.readdirSync(srcDir).filter((n) => re.test(n));
  if (f.length !== 1) throw new Error("Datei nicht eindeutig: " + re);
  return path.join(srcDir, f[0]);
};
const build = () => cp.execFileSync(process.execPath, [path.join(__dirname, "build-engine.js")], { stdio: "inherit" });
const load = () => { delete require.cache[enginePath]; return require(enginePath); };
const canon = (x) => Array.isArray(x) ? x.map(canon)
  : x && typeof x === "object" ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, canon(x[k])])) : x;
const snap = (E) => JSON.stringify(canon({ S: E.SCHEMES, R: E.REGIONS, G: E.SCRIPTGROUPS, O: E.SCRIPT_OF, X: E.EXAMPLES }));

const mergeP = pick(/-merge-v65\.js$/), regP = pick(/-regions\.js$/), grpP = pick(/-scriptgroups\.js$/);
const schemesP = path.join(srcDir, "33a-cyrillic-v65.js"), examplesP = path.join(srcDir, "40a-examples-v65.js");
if (fs.existsSync(schemesP) || fs.existsSync(examplesP)) throw new Error("Bereits ausgefuehrt");
const backup = new Map([mergeP, regP, grpP].map((p) => [p, fs.readFileSync(p, "utf8")]));

build();
const E0 = load();
const before = snap(E0);
const merged = { REGIONS: JSON.parse(q(E0.REGIONS)), SCRIPTGROUPS: JSON.parse(q(E0.SCRIPTGROUPS)) };
const mtext = backup.get(mergeP);
const grab = (n) => {
  const m = mtext.match(new RegExp("^\\s*const " + n + " = (.*);\\s*$", "m"));
  if (!m) throw new Error(n + " nicht gefunden");
  return JSON.parse(m[1]);
};
const ADD = grab("ADD"), EX = grab("EX");

function addIds(text, groups) {
  for (const g of groups) {
    const re = new RegExp("^(\\s*\\{ name:" + esc(q(g.name)) + ",\\s*ids:\\[)([^\\]]*)(\\])", "m");
    const m = text.match(re);
    if (!m) throw new Error("Zeile fehlt: " + g.name);
    const have = (m[2].match(/"[^"]*"/g) || []).map((x) => JSON.parse(x));
    if (have.some((id, i) => g.ids[i] !== id)) throw new Error("Reihenfolge weicht ab: " + g.name);
    const add = g.ids.slice(have.length);
    if (add.length) {
      const sep = m[2].includes('", "') ? ", " : ",";
      text = text.replace(re, (all, a, b, c) => a + b + sep + add.map((x) => q(x)).join(sep) + c);
    }
  }
  return text;
}

const ids = Object.keys(ADD);
let s = "/* ---------- Schriften aus v65 (bis v67 im Merge-Block, jetzt regulaer eingetragen) ---------- */\nObject.assign(SCHEMES, {\n";
ids.forEach((id, i) => {
  const x = ADD[id];
  const extra = Object.keys(x).filter((k) => !["group", "label", "map", "id", "rtl", "vertical"].includes(k));
  if (extra.length || x.id !== id || x.rtl !== false || x.vertical !== false) throw new Error("Unerwartete Felder: " + id);
  s += "  " + q(id) + ": { group:\"\", label:" + q(x.label) + ", map: " + q(x.map) + " }" + (i < ids.length - 1 ? "," : "") + "\n";
});
s += "});\n\n";
const eids = Object.keys(EX);
const e = "/* ---------- Beispiele der Schriften aus v65 ---------- */\nObject.assign(EXAMPLES, {\n" +
  eids.map((id) => "  " + q(id) + ": " + q(EX[id])).join(",\n") + "\n});\n\n";

let ok = false;
try {
  fs.writeFileSync(schemesP, s, "utf8");
  fs.writeFileSync(examplesP, e, "utf8");
  fs.writeFileSync(regP, addIds(backup.get(regP), merged.REGIONS), "utf8");
  fs.writeFileSync(grpP, addIds(backup.get(grpP), merged.SCRIPTGROUPS), "utf8");
  fs.unlinkSync(mergeP);
  build();
  ok = snap(load()) === before;
  if (!ok) console.error("FEHLER: Daten weichen ab");
} catch (err) { console.error("FEHLER: " + err.message); }
if (!ok) {
  for (const [p, t] of backup) fs.writeFileSync(p, t, "utf8");
  for (const p of [schemesP, examplesP]) if (fs.existsSync(p)) fs.unlinkSync(p);
  build();
  console.error("Alles zurueckgesetzt.");
  process.exit(1);
}
console.log("OK: " + ids.length + " Schemata und " + eids.length + " Beispiele uebernommen, Daten identisch. Merge-Block entfernt.");
