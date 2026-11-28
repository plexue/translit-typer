const fs = require("fs"), vm = require("vm");

function load(file) {
  const src = fs.readFileSync(file, "utf8");
  const ctx = { console, module: { exports: {} } };
  vm.createContext(ctx);
  try { vm.runInContext(src, ctx, { filename: file }); }
  catch (e) { console.error("FEHLER beim Laden von " + file + ": " + e.message); process.exit(1); }
  const ex = ctx.module.exports;
  if (!ex || !ex.SCHEMES) { console.error("Kein SCHEMES-Export in " + file); process.exit(1); }
  return ex;
}

function keyOf(e) {
  if (Array.isArray(e)) return typeof e[0] === "string" ? e[0] : null;
  if (e && typeof e === "object") {
    for (const k of ["id", "key", "label", "name", "title"]) if (typeof e[k] === "string") return e[k];
    for (const v of Object.values(e)) if (typeof v === "string") return v;
  }
  return null;
}
function isRec(a) { return Array.isArray(a) && typeof a[0] === "string" && a.length > 1 && typeof a[1] === "object"; }
function merge(t, s) {
  const allStr = (a) => a.every((x) => typeof x === "string");
  if (Array.isArray(t) && Array.isArray(s)) {
    if (allStr(t) && allStr(s)) { for (const x of s) if (!t.includes(x)) t.push(x); return; }
    if (isRec(t) && isRec(s)) {
      for (let i = 1; i < s.length; i++) { if (i < t.length) merge(t[i], s[i]); else t.push(s[i]); }
      return;
    }
    for (const e of s) {
      const k = keyOf(e), m = k === null ? null : t.find((x) => keyOf(x) === k);
      if (m) merge(m, e); else t.push(e);
    }
    return;
  }
  if (t && s && typeof t === "object" && typeof s === "object" && !Array.isArray(t) && !Array.isArray(s)) {
    for (const k of Object.keys(s)) {
      if (!(k in t)) t[k] = s[k];
      else if (t[k] && s[k] && typeof t[k] === "object" && typeof s[k] === "object") merge(t[k], s[k]);
    }
  }
}

const [, , f65, f66, fOut] = process.argv;
const E65 = load(f65), E66 = load(f66);
const S65 = E65.SCHEMES, S66 = E66.SCHEMES;
const added = Object.keys(S65).filter((k) => !(k in S66));
const only66 = Object.keys(S66).filter((k) => !(k in S65));
console.log("Zu übernehmen [" + added.length + "]: " + added.join(" "));
console.log("Nur in v66 [" + only66.length + "]: " + only66.join(" "));

const clone = (x) => JSON.parse(JSON.stringify(x === undefined ? null : x));
const ADD = {}, EX = {};
for (const id of added) { ADD[id] = clone(S65[id]); if (E65.EXAMPLES && E65.EXAMPLES[id]) EX[id] = clone(E65.EXAMPLES[id]); }
const SRC = { REGIONS: clone(E65.REGIONS), SCRIPTGROUPS: clone(E65.SCRIPTGROUPS), SCRIPT_OF: clone(E65.SCRIPT_OF) };

const block =
"/* ---------- Aus v65 übernommen (Merge v67) ---------- */\n" +
"(function () {\n" +
"  const ADD = " + JSON.stringify(ADD) + ";\n" +
"  const EX = " + JSON.stringify(EX) + ";\n" +
"  const SRC = " + JSON.stringify(SRC) + ";\n" +
"  " + keyOf.toString() + "\n  " + isRec.toString() + "\n  " + merge.toString() + "\n" +
"  Object.assign(SCHEMES, ADD);\n" +
"  for (const id in EX) EXAMPLES[id] = EX[id];\n" +
"  const T = { REGIONS: () => REGIONS, SCRIPTGROUPS: () => SCRIPTGROUPS, SCRIPT_OF: () => SCRIPT_OF };\n" +
"  for (const n in T) { try { merge(T[n](), SRC[n]); } catch (e) { /* nach dieser Stelle definiert */ } }\n" +
"})();\n\n";

let src = fs.readFileSync(f66, "utf8").replace(/v66/g, "v67");
const minPos = src.indexOf("const EXAMPLES");
const m = /^for \(const id in SCHEMES\)/m.exec(src.slice(minPos));
if (minPos < 0 || !m) { console.error("Einfügestelle nicht gefunden."); process.exit(1); }
const pos = minPos + m.index;
fs.writeFileSync(fOut, src.slice(0, pos) + block + src.slice(pos), "utf8");
console.log("Geschrieben: " + fOut + " (eingefügt bei Zeile " + (src.slice(0, pos).split("\n").length) + ")");

const E67 = load(fOut), S67 = E67.SCHEMES;
const has = (o, id) => JSON.stringify(o || null).includes('"' + id + '"');
let bad = 0;
for (const id of [...added, ...only66]) {
  const p = [];
  if (!S67[id]) p.push("Schema fehlt");
  else {
    if (typeof S67[id].convert !== "function") p.push("kein convert");
    if (!S67[id].group) p.push("keine Gruppe");
  }
  if (!has(E67.REGIONS, id)) p.push("nicht in REGIONS");
  if (E67.SCRIPT_OF && !(id in E67.SCRIPT_OF)) p.push("nicht in SCRIPT_OF");
  if (!(E67.EXAMPLES && E67.EXAMPLES[id])) p.push("keine EXAMPLES");
  if (p.length) { bad++; console.log("  PROBLEM " + id + ": " + p.join(", ")); }
}
console.log("Schriften v67: " + Object.keys(S67).length + ", Probleme: " + bad);