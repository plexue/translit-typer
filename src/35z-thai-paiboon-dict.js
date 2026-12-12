/* ---------- Thai (Paiboon): Woerterbuch laden und nachschlagen (docs/urs/thai/thai.md E46 bis E54, E60, W2 bis W5, W8, W9) ---------- */
/* Datei thai-paiboon-dict.json: Format 1, Spalten schluessel, thai, haeufigkeit, variante, klassen. Nur ASCII, Zeichen als Codepoints. */
const THAI_DICT_URL = "thai-paiboon-dict.json";
let THAI_DICT = null, THAI_DICT_STATE = "none";
const TD_WAIT = [];
const TD_BASES = ["ng", "ch", "bp", "dt", "g", "k", "j", "s", "y", "d", "t", "n", "b", "p", "f", "m", "r", "l", "w", "h"];
const TD_HIGH = new Set(["ng", "ch", "k", "s", "y", "t", "n", "p", "f", "m", "r", "l", "w", "h"]);
const TD_UML = { "\u00E4": "ae", "\u00F6": "er", "\u00FC": "eu" };
const TD_TONE = { "`": "2", "^": "3", "'": "4", "~": "5" };
const TD_LONG = [[/iiao/g, "iao"], [/uuai/g, "uai"], [/eeuai/g, "euai"], [/eeri/g, "eri"], [/aaeo/g, "aeo"], [/oori/g, "ori"]];
const TD_WORD = /[A-Za-z\u00C4\u00D6\u00DC\u00E4\u00F6\u00FC#](?:\\\+|[A-Za-z\u00C4\u00D6\u00DC\u00E4\u00F6\u00FC#\\\-1-5`^'~])*/g;

function tdNotify(ok) {
  for (const fn of TD_WAIT.splice(0)) { try { fn(ok); } catch (e) {} }
}
/* Ruft fn(ok) auf, sobald das Laden beendet ist (sofort, wenn es schon beendet ist). */
function thaiDictWhenDone(fn) {
  if (THAI_DICT_STATE === "ready") fn(true);
  else if (THAI_DICT_STATE === "failed") fn(false);
  else TD_WAIT.push(fn);
}
/* Laden beim ersten Gebrauch (E52); ohne Seite oder fetch (Node) geschieht nichts. */
function thaiDictEnsure() {
  if (THAI_DICT_STATE !== "none") return;
  if (typeof fetch !== "function" || typeof location === "undefined") return;
  THAI_DICT_STATE = "loading";
  fetch(THAI_DICT_URL)
    .then((r) => { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
    .then((d) => { if (!thaiDictSet(d)) throw new Error("Format"); })
    .catch(() => { THAI_DICT_STATE = "failed"; tdNotify(false); });
}
function tdFold(s) {
  let r = s;
  for (const [re, to] of TD_LONG) r = r.replace(re, to);
  return r;
}
function thaiDictSet(data) {
  if (!data || data.format !== 1 || !Array.isArray(data.eintraege)) return false;
  const map = new Map();
  for (const e of data.eintraege) {
    if (!Array.isArray(e) || typeof e[0] !== "string" || typeof e[1] !== "string") continue;
    const k = tdFold(e[0].replace(/[-0-9]/g, ""));
    const l = map.get(k);
    if (l) l.push(e); else map.set(k, [e]);
  }
  THAI_DICT = map; THAI_DICT_STATE = "ready";
  tdNotify(true);
  return true;
}
function thaiDictReset() { THAI_DICT = null; THAI_DICT_STATE = "none"; TD_WAIT.length = 0; }

/* Eingabewort: Bindestrich und Rueckstrich ohne Bedeutung (E51), Akzente und Umlaute wie E9, E10, E19; # sucht nicht (W3) */
function tdNormalize(word) {
  let u = "";
  const ups = [];
  const push = (s, up) => { for (let i = 0; i < s.length; i++) { u += s[i]; ups.push(i === 0 && up); } };
  for (let i = 0; i < word.length; i++) {
    const c = word[i], low = c.toLowerCase(), nx = (word[i + 1] || "").toLowerCase();
    if (c === "-" || c === "\\") continue;
    if (c === "#") return null;
    if (TD_UML[low]) {
      if (nx === low) { push(TD_UML[low][0] + TD_UML[low], false); i++; } else push(TD_UML[low], false);
      continue;
    }
    if (c === "O") { if (word[i + 1] === "O") { push("oor", false); i++; } else push("or", false); continue; }
    if (TD_TONE[c]) { if (!/[a-z]$/.test(u)) return null; push(TD_TONE[c], false); continue; }
    if (c >= "1" && c <= "5") { if (!u) return null; push(c, false); continue; }
    if (!/^[A-Za-z]$/.test(c)) return null;
    if (low === "o" && nx === "o" && (word[i + 2] || "").toLowerCase() === "e") { push("eer", c !== low); i += 2; continue; }
    if (low === "o" && nx === "e") { push("er", c !== low); i++; continue; }
    push(low, c !== low);
  }
  return /[a-z]/.test(u) ? { u, ups } : null;
}
function tdBase(L) {
  for (const b of TD_BASES) if (L.startsWith(b)) return b;
  return null;
}
/* Schreibweisen einer Silbe: Diphthonge mit Glide gelten kurz und lang gleich (E3, E40) */
function tdAlts(L) {
  let m = /^([^aeiou]*)(iao|uai|euai|eri|aeo|ori)$/.exec(L);
  if (m) return [L, m[1] + m[2][0] + m[2]];
  m = /^([^aeiou]*)(iiao|uuai|eeuai|eeri|aaeo|oori)$/.exec(L);
  if (m) return [L, m[1] + m[2].slice(1)];
  return [L];
}
/* Passt ein Eintrag? Tonziffer nur, wenn angegeben (E50); Grossbuchstabe nur mit hoher Klasse (E6, E7, E54) */
function tdMatch(e, n) {
  const syl = e[0].split("-"), cls = e[4] || "";
  let pos = 0;
  for (let i = 0; i < syl.length; i++) {
    const L = syl[i].slice(0, -1), d = syl[i].slice(-1);
    let alt = null;
    for (const a of tdAlts(L)) if (n.u.startsWith(a, pos)) { alt = a; break; }
    if (alt === null) return false;
    if (n.ups[pos]) {
      const b = tdBase(L);
      if (b && TD_HIGH.has(b) && (cls.length !== syl.length || cls[i] !== "h")) return false;
    }
    pos += alt.length;
    if (pos < n.u.length && n.u[pos] >= "0" && n.u[pos] <= "9") {
      if (n.u[pos] !== d) return false;
      pos++;
    }
  }
  return pos === n.u.length;
}
/* Rangfolge E46, E48, E53: Hauptwort vor Variante, danach Haeufigkeit, danach Regelausgabe, danach Thai-Schreibung */
function tdPick(hits, word) {
  if (hits.length === 1) return hits[0][1];
  const fq = (e) => (e[2] > 0 ? e[2] : 0);
  const best = (l) => l.reduce((m, e) => Math.max(m, fq(e)), 0);
  const main = hits.filter((e) => !e[3]), alt = hits.filter((e) => e[3]);
  const altFirst = main.length > 0 && alt.length > 0 && best(main) === 0 && best(alt) > 0;
  const rank = (e) => [altFirst ? 0 : (e[3] ? 1 : 0), -fq(e), e[3] ? 1 : 0];
  const cmp = (a, b) => {
    const x = rank(a), y = rank(b);
    for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] - y[i];
    return 0;
  };
  hits.sort(cmp);
  const tied = hits.filter((e) => cmp(e, hits[0]) === 0);
  if (tied.length === 1) return tied[0][1];
  const rule = convertPaiboon(word);
  const same = tied.find((e) => e[1] === rule);
  if (same) return same[1];
  return tied.reduce((m, e) => (e[1] < m[1] ? e : m))[1];
}
function thaiDictLookup(word) {
  if (!THAI_DICT) return null;
  const n = tdNormalize(word);
  if (!n) return null;
  const list = THAI_DICT.get(tdFold(n.u.replace(/[0-9]/g, "")));
  if (!list) return null;
  const hits = list.filter((e) => tdMatch(e, n));
  return hits.length ? tdPick(hits, word) : null;
}
/* Konverter: Woerter einzeln nachschlagen (E60), alles andere und ohne Treffer die Silbenregeln (W5, E52) */
function convertPaiboonDict(text) {
  const s = String(text == null ? "" : text);
  if (!THAI_DICT) return convertPaiboon(s);
  const re = new RegExp(TD_WORD.source, "g");
  let out = "", last = 0, m;
  while ((m = re.exec(s)) !== null) {
    if (m.index > last) out += convertPaiboon(s.slice(last, m.index));
    const hit = thaiDictLookup(m[0]);
    out += hit !== null ? hit : convertPaiboon(m[0]);
    last = m.index + m[0].length;
  }
  if (last < s.length) out += convertPaiboon(s.slice(last));
  return out;
}
