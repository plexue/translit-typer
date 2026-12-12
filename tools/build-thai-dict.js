"use strict";
/* Erzeugt die Woerterbuchdatei fuer Thai (Paiboon) aus den kaikki.org-Rohdaten (docs/urs/thai/thai.md: E14 bis E21, E46 bis E55, E61, W1 bis W10).
   Aufruf im Wurzelverzeichnis:
     node tools/build-thai-dict.js --raw=<raw-wiktextract-data.jsonl[.gz]> --freq=<wordfreq.csv> --dump=<JJJJ-MM-TT> [--out=thai-paiboon-dict.json] [--utf8] [--h-tsv=datei.tsv]
   Voraussetzung: engine.js ist aus src/ gebaut (npm run build); die Anlaut-Tabelle kommt aus SCHEMES.thp.map.
   Ohne --utf8 stehen Nicht-ASCII-Zeichen in der Ausgabe als \uXXXX. */
const fs = require("fs"), zlib = require("zlib"), readline = require("readline"), path = require("path");
const root = path.join(__dirname, "..");
const arg = (n) => { const a = process.argv.find((x) => x.startsWith("--" + n + "=")); return a ? a.slice(n.length + 3) : null; };
const C = (c, s) => "\x1b[" + c + "m" + s + "\x1b[0m";
const RAW = arg("raw"), FREQ = arg("freq"), DUMP = arg("dump");
const OUT = path.resolve(arg("out") || path.join(root, "thai-paiboon-dict.json"));
const UTF8 = process.argv.includes("--utf8");
const H_TSV = arg("h-tsv");
if (!RAW || !FREQ || !DUMP) {
  console.error("Aufruf: node tools/build-thai-dict.js --raw=<jsonl[.gz]> --freq=<csv> --dump=<JJJJ-MM-TT> [--out=datei.json] [--utf8] [--h-tsv=datei.tsv]");
  process.exit(2);
}
if (!/^\d{4}-\d{2}-\d{2}$/.test(DUMP)) { console.error("--dump braucht das Format JJJJ-MM-TT (Datum des Dumps, E17)."); process.exit(2); }
let SCHEMES;
try { ({ SCHEMES } = require(path.join(root, "engine.js"))); } catch (e) { console.error("engine.js nicht ladbar: " + e.message); process.exit(2); }
if (!SCHEMES || !SCHEMES.thp || !SCHEMES.thp.map) { console.error("Schema thp mit Eingabetabelle fehlt in engine.js (npm run build?)."); process.exit(2); }

const MIN_CHARS = 2;
const LIMIT = 2000;
const STRICT = new Set(["obsolete", "archaic", "dated", "rare", "misspelling", "nonstandard", "proscribed", "alt-of"]);
const TONES = { "\u0300": "2", "\u0302": "3", "\u0301": "4", "\u030c": "5" };
const BASES = ["g", "k", "ng", "j", "ch", "s", "y", "d", "dt", "t", "n", "b", "bp", "p", "f", "m", "r", "l", "w", "h"];
const BASES_BY_LENGTH = BASES.slice().sort((a, b) => b.length - a.length);
const MID = "\u0e01\u0e08\u0e14\u0e15\u0e1a\u0e1b\u0e2d\u0e0e\u0e0f", HIGH = "\u0e02\u0e03\u0e09\u0e16\u0e10\u0e1c\u0e1d\u0e28\u0e29\u0e2a\u0e2b";
const isCons = (c) => c >= "\u0e01" && c <= "\u0e2e";
const classOf = (c) => (HIGH.includes(c) ? "h" : MID.includes(c) ? "m" : "t");
const nfc = (s) => String(s).normalize("NFC");

/* Kandidaten fuer den ersten Thai-Buchstaben je Anlaut aus der Eingabetabelle der Engine */
const cap = (b) => b[0].toUpperCase() + b.slice(1);
const CAND = {};
BASES.forEach((b) => { CAND[b] = new Set(); });
for (const [k, v] of Object.entries(SCHEMES.thp.map)) {
  if (!/^[A-Za-z]+#*$/.test(k) || !/^[\u0e01-\u0e2e]+$/.test(v)) continue;
  const stem = k.replace(/#+$/, "");
  for (const b of BASES) if (stem === b || stem === cap(b)) CAND[b].add(v);
}
const empty = BASES.filter((b) => CAND[b].size === 0);
if (empty.length) { console.error("Keine Anlaut-Kandidaten in engine.js fuer: " + empty.join(", ")); process.exit(2); }
const CAND_LIST = {};
BASES.forEach((b) => { CAND_LIST[b] = [...CAND[b]].map((x) => [...x]); });
const VOWEL_START = [["\u0e2d"]];
function initCands(syl) {
  const s = syl.replace(/\d+$/, "");
  for (const b of BASES_BY_LENGTH) if (s.startsWith(b)) return CAND_LIST[b];
  return VOWEL_START;
}
/* Ein Anlaut passt, wenn alle Zeichen eines Kandidaten ab Position p stehen (das vorangestellte H der Thai-Schrift, U+0E2B, nur mit dem zweiten Buchstaben) */
const matches = (chars, p, list) => list.some((cs) => cs.every((c, i) => chars[p + i] === c));
/* Vorvokale: der Konsonant dahinter beginnt immer eine Silbe */
const LEADING = "\u0e40\u0e41\u0e42\u0e43\u0e44";
/* H-Regel (E58): U+0E2B vor ng, ny, n, m, y, r, l, w (Vorlaut-H) beginnt immer eine Silbe */
const LEAD_H = "\u0e2b", SONORANT = "\u0e07\u0e0d\u0e19\u0e21\u0e22\u0e23\u0e25\u0e27";
/* Ausnahme zu E58: in Woertern mit diesen Folgen gilt die H-Regel nicht (Sanskrit-Lehnwoerter: U+0E1E U+0E23 U+0E2B U+0E21 und U+0E1E U+0E23 U+0E32 U+0E2B U+0E21 U+0E13 U+0E4C) */
const H_EXCEPT = ["\u0e1e\u0e23\u0e2b\u0e21", "\u0e1e\u0e23\u0e32\u0e2b\u0e21\u0e13\u0e4c"];
const hRuleFor = (word) => !H_EXCEPT.some((x) => word.includes(x));
/* Einzelkorrekturen der Haeufigkeit (E61, W10): Schluessel, Thai-Wort, neuer Zaehler, Grund. Zaehler 0 zaehlt als keine Haeufigkeit (E53). */
const FREQ_FIX = [
  ["tai1", "\u0e44\u0e17", 0, "Phupha zaehlt U+0E44 U+0E17 (18164540) haeufiger als U+0E44 U+0E17 U+0E22 (17043465)"]
];
const FIX_MAP = new Map(FREQ_FIX.map((x) => [x[0] + "\t" + x[1], x]));

function syllable(s) {
  let tone = "1", out = "";
  for (const ch of s.normalize("NFD")) { if (TONES[ch]) { tone = TONES[ch]; continue; } out += ch; }
  out = out.normalize("NFC").toLowerCase()
    .replace(/\u0289\u0289/g, "eeu").replace(/\u0289/g, "eu").replace(/\u025b\u025b/g, "aae").replace(/\u025b/g, "ae")
    .replace(/\u0254\u0254/g, "oor").replace(/\u0254/g, "or").replace(/\u0259\u0259/g, "eer").replace(/\u0259/g, "er");
  return out + tone;
}
const keyOf = (roman) => roman.split(/[-\u2013\u2014\s]+/).filter(Boolean).map(syllable).join("-");
const VALID = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/* Klasse je Silbe (E54): alle zulaessigen Zuordnungen der Silbenanlaute zu den Thai-Buchstaben */
function classesFor(word, sylls, hRule) {
  const chars = [...word];
  const cons = [];
  chars.forEach((c, i) => { if (isCons(c)) cons.push(i); });
  if (!cons.length) return { cls: "", status: "keine" };
  const forced = cons.filter((p) => (p > 0 && LEADING.includes(chars[p - 1])) || (hRule && chars[p] === LEAD_H && SONORANT.includes(chars[p + 1] || " ")));
  const cands = sylls.map(initCands);
  const found = new Set();
  const chosen = [];
  let count = 0, over = false;
  function dfs(si, from, acc) {
    if (over) return;
    if (si === sylls.length) {
      if (forced.every((p) => chosen.includes(p))) { found.add(acc); if (++count > LIMIT) over = true; }
      return;
    }
    const prev = chosen.length ? chosen[chosen.length - 1] : -1;
    const positions = si === 0 ? [cons[0]] : cons.filter((p) => p >= from);
    for (const p of positions) {
      if (forced.some((f) => f > prev && f < p)) break;
      if (!matches(chars, p, cands[si])) continue;
      chosen.push(p);
      dfs(si + 1, p + 1, acc + classOf(chars[p]));
      chosen.pop();
    }
  }
  dfs(0, 0, "");
  if (over) return { cls: "", status: "limit" };
  if (found.size === 0) return { cls: "", status: "keine" };
  if (found.size > 1) return { cls: "", status: "mehrdeutig" };
  return { cls: [...found][0], status: "eindeutig" };
}

async function lines(file, fn) {
  const input = file.endsWith(".gz") ? fs.createReadStream(file).pipe(zlib.createGunzip()) : fs.createReadStream(file);
  const rl = readline.createInterface({ input, crlfDelay: Infinity });
  for await (const l of rl) fn(l);
}
const today = () => { const d = new Date(), p = (x) => String(x).padStart(2, "0"); return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()); };
const esc = (s) => (UTF8 ? s : s.replace(/[\u0080-\uffff]/g, (c) => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0")));

async function main() {
  const freq = new Map();
  let first = true, freqRows = 0, freqZero = 0;
  await lines(FREQ, (l) => {
    if (first) { first = false; return; }
    const i = l.lastIndexOf(",");
    if (i < 0) return;
    const v = parseInt(l.slice(i + 1), 10);
    if (isNaN(v)) return;
    freqRows++;
    if (v > 0) freq.set(nfc(l.slice(0, i)), v); else freqZero++;
  });

  const words = new Map();
  let thLines = 0, short = 0;
  await lines(RAW, (l) => {
    if (!l || !/"lang_code":\s*"th"/.test(l)) return;
    let e; try { e = JSON.parse(l); } catch (x) { return; }
    if (e.lang_code !== "th" || !e.word) return;
    thLines++;
    const romans = (e.sounds || []).filter((s) => s.roman && (s.raw_tags || []).includes("Paiboon")).map((s) => s.roman);
    if (!romans.length) return;
    const w = nfc(e.word);
    if ([...w].length < MIN_CHARS) { short++; return; }
    const d = words.get(w) || { romans: new Set(), variant: true };
    romans.forEach((r) => d.romans.add(r));
    const ss = e.senses || [];
    if (!ss.length) d.variant = false;
    for (const s of ss) {
      const st = !!(s.alt_of && s.alt_of.length) || (s.tags || []).some((t) => STRICT.has(t));
      if (!st) d.variant = false;
    }
    words.set(w, d);
  });

  const entries = [], seen = new Set();
  const st = { invalid: 0, invalidEx: [], status: { eindeutig: 0, mehrdeutig: 0, keine: 0, limit: 0 }, ex: { mehrdeutig: [], keine: [], limit: [] } };
  let withFreq = 0, variants = 0;
  const fixUsed = new Set();
  const moves = {}, moveEx = {}, tsv = [];
  for (const [w, d] of words) {
    const f0 = freq.get(w) || 0;
    for (const r of d.romans) {
      const key = keyOf(r);
      if (!VALID.test(key)) { st.invalid++; if (st.invalidEx.length < 10) st.invalidEx.push(r); continue; }
      const id = key + "\t" + w;
      if (seen.has(id)) continue;
      seen.add(id);
      const fx = FIX_MAP.get(id);
      if (fx) fixUsed.add(id);
      const f = fx ? fx[2] : f0;
      const sy = key.split("-");
      const cl = classesFor(w, sy, hRuleFor(w));
      const b = classesFor(w, sy, false);
      if (b.status !== cl.status || b.cls !== cl.cls) {
        const mv = b.status + " > " + cl.status;
        moves[mv] = (moves[mv] || 0) + 1;
        const ex = moveEx[mv] || (moveEx[mv] = []);
        if (ex.length < 8) ex.push(w + "  " + key + "  " + (b.cls || "-") + " > " + (cl.cls || "-"));
        tsv.push([mv, w, key, b.cls, cl.cls].join("\t"));
      }
      st.status[cl.status]++;
      if (st.ex[cl.status] && st.ex[cl.status].length < 8) st.ex[cl.status].push(w + "  " + key);
      if (f > 0) withFreq++;
      if (d.variant) variants++;
      entries.push([key, w, f, d.variant ? 1 : 0, cl.cls]);
    }
  }
  entries.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0));

  const head = JSON.stringify({
    format: 1,
    quelle: "Wiktionary ueber kaikki.org (raw-wiktextract-data), Paiboon aus sounds[].roman",
    dump: DUMP,
    haeufigkeit: "Phupha: Thai Word Frequency Dataset (CC0)",
    erzeugt: today(),
    lizenz: "CC BY-SA 4.0, siehe LICENSE-thai-paiboon-dict.md",
    spalten: ["schluessel", "thai", "haeufigkeit", "variante", "klassen"]
  });
  const text = esc(head.slice(0, -1)) + ',"eintraege":[\n' + entries.map((e) => esc(JSON.stringify(e))).join(",\n") + "\n]}\n";
  fs.writeFileSync(OUT, text, "utf8");

  const n = entries.length, pc = (x) => x + " (" + (n ? (100 * x / n).toFixed(1) : "0.0") + " %)";
  console.log(C("1;36", "== Thai (Paiboon): Woerterbuchdatei =="));
  console.log("Haeufigkeiten gelesen: " + freqRows + " (Zaehler 0 zaehlt als keine Haeufigkeit, E53: " + freqZero + ")");
  console.log("Thai-Zeilen: " + thLines + ", Woerter mit Paiboon (mindestens " + MIN_CHARS + " Zeichen): " + words.size + ", ausgelassen wegen Einzelzeichen (E47): " + short + " Zeilen");
  console.log("Eintraege: " + n + ", davon mit Haeufigkeit: " + pc(withFreq) + ", Varianten (E55): " + pc(variants));
  console.log(C("1;36", "Haeufigkeitskorrekturen (E61):") + " " + fixUsed.size + " von " + FREQ_FIX.length + " angewandt");
  for (const x of FREQ_FIX) if (!fixUsed.has(x[0] + "\t" + x[1])) console.log(C("1;33", "  Warnung: kein Eintrag fuer Schluessel " + x[0] + " und Wort " + [...x[1]].map((c) => "U+" + c.codePointAt(0).toString(16).toUpperCase().padStart(4, "0")).join(" ")));
  console.log("Schluessel unlesbar (ausgelassen): " + st.invalid + (st.invalidEx.length ? "  z. B. " + st.invalidEx.join(" | ") : ""));
  console.log(C("1;36", "Klasse je Silbe (E54):"));
  for (const k of ["eindeutig", "mehrdeutig", "keine", "limit"]) console.log("  " + k + ": " + pc(st.status[k]));
  for (const k of ["mehrdeutig", "keine", "limit"]) if (st.ex[k].length) console.log("  Beispiele " + k + ": " + st.ex[k].join(" | "));
  console.log(C("1;36", "H-Regel (E58), Aenderungen gegenueber ohne Regel:"));
  const ks = Object.keys(moves).sort();
  if (!ks.length) console.log("  keine Aenderung");
  for (const k of ks) console.log("  " + k + ": " + moves[k] + "  z. B. " + moveEx[k].join(" | "));
  if (H_TSV) {
    fs.writeFileSync(path.resolve(H_TSV), "uebergang\tthai\tschluessel\tklasse_ohne\tklasse_mit\n" + tsv.join("\n") + "\n", "utf8");
    console.log("Aenderungen geschrieben: " + path.resolve(H_TSV) + " (" + tsv.length + " Zeilen)");
  }
  console.log("Geschrieben: " + OUT + " (" + Buffer.byteLength(text) + " Bytes" + (UTF8 ? ", UTF-8" : ", ASCII mit \\uXXXX") + ")");
}
main().catch((e) => { console.error(e); process.exit(1); });
