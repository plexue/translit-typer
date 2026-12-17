/* ---------- Thai (Paiboon): Woerterbuch laden und nachschlagen (docs/urs/thai/thai.md E46 bis E54, E60, E65, E66, W2 bis W5, W8, W9) ---------- */
/* Datei thai-paiboon-dict.json: Format 1, Spalten schluessel, thai, haeufigkeit, variante, klassen. Nur ASCII, Zeichen als Codepoints. */
const THAI_DICT_URL = "thai-paiboon-dict.json";
let THAI_DICT = null, THAI_DICT_STATE = "none";
const TD_WAIT = [];
const TD_BASES = ["ng", "ch", "bp", "dt", "g", "k", "j", "s", "y", "d", "t", "n", "b", "p", "f", "m", "r", "l", "w", "h"];
const TD_HIGH = new Set(["ng", "ch", "k", "s", "y", "t", "n", "p", "f", "m", "r", "l", "w", "h"]);
const TD_UML = { "\u00E4": "ae", "\u00F6": "er", "\u00FC": "eu" };
const TD_TONE = { "`": "2", "^": "3", "'": "4", "~": "5" };
const TD_LONG = [[/iiao/g, "iao"], [/uuai/g, "uai"], [/eeuai/g, "euai"], [/eeri/g, "eri"], [/aaeo/g, "aeo"], [/oori/g, "ori"]];
const TD_WORD = /[A-Za-z\u00C4\u00D6\u00DC\u00E4\u00F6\u00FC#](?:\\\+|[A-Za-z\u00C4\u00D6\u00DC\u00E4\u00F6\u00FC#\\\-1-5`^'~])*(?:=[0-9]+)?/g;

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
/* Rangfolge E46, E48, E53: Hauptwort vor Variante, danach Haeufigkeit; den Gleichstand loesen tdPick und tdOrder */
function tdSort(hits) {
  const list = hits.slice();
  const fq = (e) => (e[2] > 0 ? e[2] : 0);
  const best = (l) => l.reduce((m, e) => Math.max(m, fq(e)), 0);
  const main = list.filter((e) => !e[3]), alt = list.filter((e) => e[3]);
  const altFirst = main.length > 0 && alt.length > 0 && best(main) === 0 && best(alt) > 0;
  const rank = (e) => [altFirst ? 0 : (e[3] ? 1 : 0), -fq(e), e[3] ? 1 : 0];
  const cmp = (a, b) => {
    const x = rank(a), y = rank(b);
    for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] - y[i];
    return 0;
  };
  list.sort(cmp);
  return { list, cmp };
}
/* Erster Treffer ohne Wahl: bei Gleichstand der Treffer gleich der Regelausgabe, danach die Thai-Schreibung (E46) */
function tdPick(hits, word) {
  if (hits.length === 1) return hits[0][1];
  const s = tdSort(hits), first = s.list[0];
  const tied = s.list.filter((e) => s.cmp(e, first) === 0);
  if (tied.length === 1) return tied[0][1];
  const rule = convertPaiboon(word);
  const same = tied.find((e) => e[1] === rule);
  if (same) return same[1];
  return tied.reduce((m, e) => (e[1] < m[1] ? e : m))[1];
}
/* Alle Treffer in der Reihenfolge von tdPick (E65): je Gleichstandsgruppe zuerst die Regelausgabe, danach die Thai-Schreibung */
function tdOrder(hits, word) {
  if (hits.length < 2) return hits.slice();
  const s = tdSort(hits), rule = convertPaiboon(word);
  const tie = (e) => (e[1] === rule ? 0 : 1);
  const out = [];
  let i = 0;
  while (i < s.list.length) {
    let j = i + 1;
    while (j < s.list.length && s.cmp(s.list[j], s.list[i]) === 0) j++;
    const grp = s.list.slice(i, j);
    grp.sort((a, b) => (tie(a) - tie(b)) || (a[1] < b[1] ? -1 : (a[1] > b[1] ? 1 : 0)));
    for (const e of grp) out.push(e);
    i = j;
  }
  return out;
}
/* Treffer eines Eingabeworts samt normalisiertem Wort; null ohne Datei, ohne lesbares Wort und ohne Treffer */
function tdHits(word) {
  if (!THAI_DICT) return null;
  const n = tdNormalize(word);
  if (!n) return null;
  const list = THAI_DICT.get(tdFold(n.u.replace(/[0-9]/g, "")));
  if (!list) return null;
  const hits = list.filter((e) => tdMatch(e, n));
  return hits.length ? { n, hits } : null;
}
/* Schluessel des Wortes im Fenster (E65, E66): normalisiertes Eingabewort mit Tonziffern; Grossbuchstaben am Silbenanfang bleiben gross */
function tdKey(n) {
  let k = "";
  for (let i = 0; i < n.u.length; i++) k += n.ups[i] ? n.u[i].toUpperCase() : n.u[i];
  return k;
}
/* Marke der Wahl (E66): hinter dem Wort = und eine Zahl; liefert das Wort ohne Marke und die Zahl (0 ohne Marke) */
function tdSplit(word) {
  const m = /^(.*)=([0-9]+)$/.exec(word);
  return m ? { word: m[1], num: Number(m[2]) } : { word, num: 0 };
}
/* Thai-Schreibungen in der Reihenfolge von tdOrder, jede einmal (E65) */
function tdItems(hits, word) {
  const seen = new Set(), items = [];
  for (const e of tdOrder(hits, word)) {
    if (seen.has(e[1])) continue;
    seen.add(e[1]);
    items.push({ thai: e[1], variante: !!e[3] });
  }
  return items;
}
/* Nachschlagen; die Marke waehlt den Platz in der Liste von thaiDictChoices (E66); Zahl 0 und eine Zahl hinter der Liste gelten nicht */
function thaiDictLookup(word) {
  const sp = tdSplit(word), r = tdHits(sp.word);
  if (!r) return null;
  if (sp.num >= 1) {
    const items = tdItems(r.hits, sp.word);
    if (sp.num <= items.length) return items[sp.num - 1].thai;
  }
  return tdPick(r.hits, sp.word);
}
/* Auswahlfenster (E65, E66): Schluessel, Platz der Marke (0 ohne Marke) und Treffer in der Rangfolge, jede Thai-Schreibung einmal; null ohne Treffer */
function thaiDictChoices(word) {
  const sp = tdSplit(word), r = tdHits(sp.word);
  if (!r) return null;
  return { key: tdKey(r.n), num: sp.num, items: tdItems(r.hits, sp.word) };
}
/* Wort samt Marke, an dessen Ende pos steht (E65, E60, E66); sonst null */
function thaiDictWordAt(text, pos) {
  const s = String(text == null ? "" : text);
  const re = new RegExp(TD_WORD.source, "g");
  let m;
  while ((m = re.exec(s)) !== null) {
    if (m.index + m[0].length === pos) return m[0];
    if (m.index >= pos) break;
  }
  return null;
}
/* Konverter: Woerter einzeln nachschlagen (E60), die Marke wird nie ausgegeben (E66), alles andere und ohne Treffer die Silbenregeln (W5, E52) */
function convertPaiboonDict(text, opts) {
  const s = String(text == null ? "" : text);
  if (!THAI_DICT) return convertPaiboon(s.replace(new RegExp(TD_WORD.source, "g"), (w) => tdSplit(w).word));
  const re = new RegExp(TD_WORD.source, "g");
  let out = "", last = 0, m;
  while ((m = re.exec(s)) !== null) {
    if (m.index > last) out += convertPaiboon(s.slice(last, m.index));
    const hit = thaiDictLookup(m[0]);
    out += hit !== null ? hit : convertPaiboon(tdSplit(m[0]).word);
    last = m.index + m[0].length;
  }
  if (last < s.length) out += convertPaiboon(s.slice(last));
  return out;
}
