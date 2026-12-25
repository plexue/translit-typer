/* ---------- Thai (Paiboon): Silbenregeln (docs/urs/thai/thai.md E1 bis E45, E49, E63 und E64, thai-zeichenliste.md) ---------- */
/* Anlaute: lc = Kleinbuchstabe, uc = Grossbuchstabe (hohe Klasse, E6); # schaltet im Kreis weiter (E23). */
const TP_INIT = {
  g: { lc: ["\u0e01"] }, k: { lc: ["\u0e04", "\u0e02", "\u0e06", "\u0e05", "\u0e03"], uc: ["\u0e02", "\u0e03"] },
  ng: { lc: ["\u0e07"], uc: ["\u0e2b\u0e07"] }, j: { lc: ["\u0e08"] },
  ch: { lc: ["\u0e0a", "\u0e09", "\u0e0c"], uc: ["\u0e09"] }, s: { lc: ["\u0e2a", "\u0e28", "\u0e29", "\u0e0b"], uc: ["\u0e2a", "\u0e28", "\u0e29"] },
  y: { lc: ["\u0e22", "\u0e0d", "\u0e2d\u0e22"], uc: ["\u0e2b\u0e22", "\u0e2b\u0e0d"] }, d: { lc: ["\u0e14", "\u0e0e"] }, dt: { lc: ["\u0e15", "\u0e0f"] },
  t: { lc: ["\u0e17", "\u0e16", "\u0e18", "\u0e11", "\u0e10", "\u0e12"], uc: ["\u0e16", "\u0e10"] }, n: { lc: ["\u0e19", "\u0e13"], uc: ["\u0e2b\u0e19"] },
  b: { lc: ["\u0e1a"] }, bp: { lc: ["\u0e1b"] }, p: { lc: ["\u0e1e", "\u0e1c", "\u0e20"], uc: ["\u0e1c"] },
  f: { lc: ["\u0e1f", "\u0e1d"], uc: ["\u0e1d"] }, m: { lc: ["\u0e21"], uc: ["\u0e2b\u0e21"] }, r: { lc: ["\u0e23"], uc: ["\u0e2b\u0e23"] },
  l: { lc: ["\u0e25", "\u0e2c"], uc: ["\u0e2b\u0e25"] }, w: { lc: ["\u0e27"], uc: ["\u0e2b\u0e27"] }, h: { lc: ["\u0e2b", "\u0e2e"], uc: ["\u0e2b"] }
};
const TP_INIT_KEYS = Object.keys(TP_INIT).sort((a, b) => b.length - a.length);
/* Cluster (E32): Anlaut und r, l oder w; # wirkt nicht, ausser bei s#r und s##r (E64) */
const TP_CLUSTER = { gr: "\u0e01\u0e23", gl: "\u0e01\u0e25", gw: "\u0e01\u0e27", kr: "\u0e04\u0e23", kl: "\u0e04\u0e25", kw: "\u0e04\u0e27", bpr: "\u0e1b\u0e23", bpl: "\u0e1b\u0e25", dtr: "\u0e15\u0e23", pr: "\u0e1e\u0e23", pl: "\u0e1e\u0e25", fr: "\u0e1f\u0e23", fl: "\u0e1f\u0e25", br: "\u0e1a\u0e23", bl: "\u0e1a\u0e25", dr: "\u0e14\u0e23", tr: "\u0e17\u0e23", sr: "\u0e2a\u0e23" };
const TP_CLUSTER_UC = { kr: "\u0e02\u0e23", kl: "\u0e02\u0e25", kw: "\u0e02\u0e27", pl: "\u0e1c\u0e25" };
const TP_CLASS_MID = "\u0e01\u0e08\u0e14\u0e15\u0e1a\u0e1b\u0e2d\u0e0e\u0e0f", TP_CLASS_HIGH = "\u0e02\u0e03\u0e09\u0e16\u0e10\u0e1c\u0e1d\u0e28\u0e29\u0e2a\u0e2b";
/* Tonwechsel (E28, E31): erster schreibbarer Kandidat */
const TP_ALT = { k: ["\u0e02", "\u0e03"], t: ["\u0e16", "\u0e10"], ch: ["\u0e09"], p: ["\u0e1c"], f: ["\u0e1d"], ng: ["\u0e2b\u0e07"], y: ["\u0e2b\u0e22"], n: ["\u0e2b\u0e19"], m: ["\u0e2b\u0e21"], r: ["\u0e2b\u0e23"], l: ["\u0e2b\u0e25"], w: ["\u0e2b\u0e27"] };
const TP_ALT_CLUSTER = { kr: "\u0e02\u0e23", kl: "\u0e02\u0e25", kw: "\u0e02\u0e27", pl: "\u0e1c\u0e25" };
/* Auslaute (E5, E16): v = Varianten, live = klingend */
const TP_FINAL = {
  ng: { v: ["\u0e07"], live: true }, ch: { v: ["\u0e0a", "\u0e09", "\u0e0c"] }, k: { v: ["\u0e01", "\u0e04", "\u0e02", "\u0e06"] },
  t: { v: ["\u0e14", "\u0e15", "\u0e17", "\u0e10", "\u0e18", "\u0e16", "\u0e0f", "\u0e12", "\u0e0e", "\u0e11"] }, p: { v: ["\u0e1a", "\u0e1b", "\u0e1e", "\u0e20"] },
  n: { v: ["\u0e19", "\u0e23", "\u0e0d", "\u0e13", "\u0e25", "\u0e2c"], live: true }, m: { v: ["\u0e21"], live: true }, j: { v: ["\u0e08"] },
  l: { v: ["\u0e25", "\u0e2c"], live: true }, f: { v: ["\u0e1f"] }, s: { v: ["\u0e2a", "\u0e0b", "\u0e28", "\u0e29"] }
};
const TP_FINAL_RE = /^(ng|ch|k|t|p|n|m|j|l|f|s)(#*)$/;
/* Vokale: o = offene Silbe, c = geschlossene Silbe, je [vorn, Zeichen ueber/unter dem Anlaut, hinten]; s = kurz, g = Gleitlaut (lebend), h = Umschalter # */
const TP_VOWELS = [
  { k: ["a"], s: 1, o: ["", "", "\u0e30"], c: ["", "\u0e31", ""], h: { ro: 1 } },
  { k: ["aa"], o: ["", "", "\u0e32"], c: ["", "", "\u0e32"] },
  { k: ["i"], s: 1, o: ["", "\u0e34", ""], c: ["", "\u0e34", ""] },
  { k: ["ii"], o: ["", "\u0e35", ""], c: ["", "\u0e35", ""] },
  { k: ["eu", "\u00fc"], s: 1, o: ["", "\u0e36", ""], c: ["", "\u0e36", ""] },
  { k: ["eeu", "\u00fc\u00fc"], o: ["", "\u0e37", "\u0e2d"], c: ["", "\u0e37", ""] },
  { k: ["u"], s: 1, o: ["", "\u0e38", ""], c: ["", "\u0e38", ""] },
  { k: ["uu"], o: ["", "\u0e39", ""], c: ["", "\u0e39", ""] },
  { k: ["e"], s: 1, o: ["\u0e40", "", "\u0e30"], c: ["\u0e40", "\u0e47", ""], h: { keep: 1 } },
  { k: ["ee"], o: ["\u0e40", "", ""], c: ["\u0e40", "", ""] },
  { k: ["ae", "\u00e4"], s: 1, o: ["\u0e41", "", "\u0e30"], c: ["\u0e41", "\u0e47", ""], h: { keep: 1 } },
  { k: ["aae", "\u00e4\u00e4"], o: ["\u0e41", "", ""], c: ["\u0e41", "", ""] },
  { k: ["o"], s: 1, o: ["\u0e42", "", "\u0e30"], c: ["", "", ""] },
  { k: ["oo"], o: ["\u0e42", "", ""], c: ["\u0e42", "", ""] },
  { k: ["or", "O"], s: 1, o: ["\u0e40", "", "\u0e32\u0e30"], c: ["", "", "\u0e2d"], h: { c: ["", "\u0e47", "\u0e2d"], closedOnly: 1 } },
  { k: ["oor", "OO"], o: ["", "", "\u0e2d"], c: ["", "", "\u0e2d"] },
  { k: ["er", "oe", "\u00f6"], s: 1, o: ["\u0e40", "", "\u0e2d\u0e30"], c: ["\u0e40", "\u0e34", ""] },
  { k: ["eer", "ooe", "\u00f6\u00f6"], o: ["\u0e40", "", "\u0e2d"], c: ["\u0e40", "\u0e34", ""] },
  { k: ["ia"], s: 1, o: ["\u0e40", "\u0e35", "\u0e22\u0e30"], c: ["\u0e40", "\u0e35", "\u0e22"] },
  { k: ["iia"], o: ["\u0e40", "\u0e35", "\u0e22"], c: ["\u0e40", "\u0e35", "\u0e22"] },
  { k: ["eua"], s: 1, o: ["\u0e40", "\u0e37", "\u0e2d\u0e30"], c: ["\u0e40", "\u0e37", "\u0e2d"] },
  { k: ["eeua"], o: ["\u0e40", "\u0e37", "\u0e2d"], c: ["\u0e40", "\u0e37", "\u0e2d"] },
  { k: ["ua"], s: 1, o: ["", "\u0e31", "\u0e27\u0e30"], c: ["", "", "\u0e27"] },
  { k: ["uua"], o: ["", "\u0e31", "\u0e27"], c: ["", "", "\u0e27"] },
  { k: ["am"], g: 1, o: ["", "", "\u0e33"], h: { fin: "\u0e21", c: ["", "\u0e31", ""], s: 1 } },
  { k: ["ai"], g: 1, o: ["\u0e44", "", ""], h: { o: ["\u0e43", "", ""] } },
  { k: ["ao"], g: 1, o: ["\u0e40", "", "\u0e32"] },
  { k: ["ay"], g: 1, o: ["", "\u0e31", "\u0e22"] },
  { k: ["aai"], g: 1, o: ["", "", "\u0e32\u0e22"] }, { k: ["aao"], g: 1, o: ["", "", "\u0e32\u0e27"] },
  { k: ["iu"], g: 1, o: ["", "\u0e34", "\u0e27"] }, { k: ["eui", "\u00fci"], g: 1, o: ["", "\u0e36", "\u0e22"] },
  { k: ["ui"], g: 1, o: ["", "\u0e38", "\u0e22"] }, { k: ["uui"], g: 1, o: ["", "\u0e39", "\u0e22"] },
  { k: ["eo"], g: 1, o: ["\u0e40", "\u0e47", "\u0e27"] }, { k: ["eeo"], g: 1, o: ["\u0e40", "", "\u0e27"] },
  { k: ["aeo", "aaeo", "\u00e4o", "\u00e4\u00e4o"], g: 1, o: ["\u0e41", "", "\u0e27"] },
  { k: ["ooi"], g: 1, o: ["\u0e42", "", "\u0e22"] },
  { k: ["ori", "oori", "Oi", "OOi"], g: 1, o: ["", "", "\u0e2d\u0e22"], h: { o: ["", "\u0e47", "\u0e2d\u0e22"] } },
  { k: ["eri", "eeri", "oei", "ooei", "\u00f6i", "\u00f6\u00f6i"], g: 1, o: ["\u0e40", "", "\u0e22"] },
  { k: ["iao", "iiao"], g: 1, o: ["\u0e40", "\u0e35", "\u0e22\u0e27"] }, { k: ["euai", "eeuai"], g: 1, o: ["\u0e40", "\u0e37", "\u0e2d\u0e22"] },
  { k: ["uai", "uuai"], g: 1, o: ["", "", "\u0e27\u0e22"] }
];
const TP_VKEYS = [];
TP_VOWELS.forEach((v) => v.k.forEach((k) => TP_VKEYS.push({ k, v })));
TP_VKEYS.sort((a, b) => b.k.length - a.k.length);
/* Ton (E10, E36, E37): Ton ohne Zeichen je Klasse und Silbentyp, Tonzeichen mai ek, tho, tri, chattawa */
const TP_TONE_KEY = { 1: "mid", 2: "low", 3: "fall", 4: "high", 5: "rise", "`": "low", "^": "fall", "'": "high", "~": "rise" };
const TP_PLAIN = { high: { live: "rise", ds: "low", dl: "low" }, mid: { live: "mid", ds: "low", dl: "low" }, low: { live: "mid", ds: "high", dl: "fall" } };
const TP_MARKS = { high: { "\u0e48": "low", "\u0e49": "fall" }, mid: { "\u0e48": "low", "\u0e49": "fall", "\u0e4a": "high", "\u0e4b": "rise" }, low: { "\u0e48": "fall", "\u0e49": "high" } };
const TP_ZWSP = "\u200b";
const TP_LETTER = /[A-Za-z#\u00e4\u00f6\u00fc\u00c4\u00d6\u00dc]/;

function tpClassOf(init) { const c = init[0]; return TP_CLASS_HIGH.includes(c) ? "high" : TP_CLASS_MID.includes(c) ? "mid" : "low"; }
function tpToneMark(cls, type, want) {
  if (TP_PLAIN[cls][type] === want) return "";
  for (const m of Object.keys(TP_MARKS[cls])) if (TP_MARKS[cls][m] === want) return m;
  return null;
}
function tpNormalize(s) { let r = ""; for (const c of s) r += c === "O" ? "O" : c.toLowerCase(); return r; }
/* Anlaut lesen: Liste moeglicher Anlaute, laengster Cluster zuerst */
function tpInitials(chunk) {
  const low = chunk.toLowerCase(), up = chunk[0] !== low[0], list = [];
  for (const base of TP_INIT_KEYS) {
    if (!low.startsWith(base)) continue;
    const nx = low[base.length];
    if (nx && "rlw".includes(nx) && TP_CLUSTER[base + nx]) {
      const ck = base + nx, str = up && TP_CLUSTER_UC[ck] ? TP_CLUSTER_UC[ck] : TP_CLUSTER[ck];
      list.push({ str, rest: tpNormalize(chunk.slice(ck.length)), cluster: ck, first: base, plain: !up });
    }
    let n = base.length, cnt = 0;
    while (chunk[n] === "#") { n++; cnt++; }
    if (base === "s" && cnt > 0 && cnt < 3 && low[n] === "r") {
      const s0 = up ? TP_INIT.s.uc : TP_INIT.s.lc;
      list.push({ str: s0[cnt % s0.length] + "\u0e23", rest: tpNormalize(chunk.slice(n + 1)), cluster: "sr#", first: "s", plain: false });
    }
    const t = TP_INIT[base], useUp = up && t.uc, vs = useUp ? t.uc : t.lc;
    list.push({ str: vs[cnt % vs.length], rest: tpNormalize(chunk.slice(n)), base, plain: !useUp && cnt === 0, cnt, first: base });
  }
  list.push({ str: "\u0e2d", rest: tpNormalize(chunk), vowelStart: true });
  return list;
}
function tpFinal(rest) {
  if (rest === "") return { str: "", live: null, key: "" };
  const m = TP_FINAL_RE.exec(rest);
  if (!m) return null;
  const f = TP_FINAL[m[1]], cnt = m[2].length;
  return { str: f.v[cnt % f.v.length], live: !!f.live, key: m[1], cnt };
}
function tpSyllable(chunk, toneChar) {
  const want = toneChar ? TP_TONE_KEY[toneChar] : null;
  for (const ini of tpInitials(chunk)) {
    if ((ini.base === "r" || ini.base === "l") && ini.cnt === 0 && (ini.rest === "eu#" || ini.rest === "eeu#")) {
      const a = ini.base === "r" ? "\u0e24" : "\u0e26";
      return ini.rest === "eeu#" ? a + "\u0e45" : a;
    }
    for (const { k, v } of TP_VKEYS) {
      if (!ini.rest.startsWith(k)) continue;
      let r2 = ini.rest.slice(k.length), hash = false;
      if (r2[0] === "#") { if (!v.h) continue; hash = true; r2 = r2.slice(1); }
      const hv = hash ? v.h : null;
      let fin = tpFinal(r2);
      if (!fin) continue;
      let spec, closed = fin.str !== "", short = !!v.s, ro = false, keep = false, finStr = fin.str, finKey = fin.key, finLive = fin.live;
      let openRo = false;
      if (hv && hv.closedOnly && !closed) continue;
      if (hv && hv.ro) { if (closed) ro = true; else openRo = true; }
      if (hv && hv.keep) keep = true;
      if (hv && hv.fin) { if (closed) continue; closed = true; finStr = hv.fin; finKey = "m"; finLive = true; short = true; }
      if (v.g && closed && !(hv && hv.fin)) continue;
      if (v.k[0] === "am" && closed && !(hv && hv.fin)) continue;
      if (closed && !v.c && !(hv && hv.c)) continue;
      spec = closed ? ((hv && hv.c) || v.c) : ((hv && hv.o) || v.o);
      if (hv && hv.fin) spec = hv.c;
      if (openRo) { spec = ["", "\u0e31", ""]; short = true; }
      if ((k === "oor" || k === "OO") && fin.key === "n" && fin.cnt === 1) { spec = ["", "", ""]; finStr = "\u0e23"; }
      const live = closed ? finLive : (!!v.g || !v.s);
      const type = live ? "live" : (short ? "ds" : "dl");
      let init = ini.str, mark = "";
      if (ro) return init + "\u0e23\u0e23" + (finKey === "n" && fin.cnt === 0 ? "" : finStr);
      if (want) {
        mark = tpToneMark(tpClassOf(init), type, want);
        if (mark === null) {
          const alt = ini.cluster ? (ini.plain ? TP_ALT_CLUSTER[ini.cluster] && [TP_ALT_CLUSTER[ini.cluster]] : null) : (ini.plain && ini.base && !ini.vowelStart ? TP_ALT[ini.base] : null);
          mark = "";
          for (const cand of alt || []) {
            const m2 = tpToneMark(tpClassOf(cand), type, want);
            if (m2 !== null) { init = cand; mark = m2; break; }
          }
        }
      }
      let marks = spec[1];
      if (marks.includes("\u0e47") && (mark || (!keep && closed && ["l", "f", "ch"].includes(finKey)))) marks = marks.replace("\u0e47", "");
      return spec[0] + init + marks + mark + spec[2] + finStr;
    }
  }
  return null;
}
function convertPaiboon(text) {
  const s = String(text == null ? "" : text);
  let out = "", i = 0, run = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === " ") { run++; out = run === 1 ? out + TP_ZWSP : run === 2 ? out.slice(0, -1) + " " : out + " "; i++; continue; }
    run = 0;
    if (c === "\\") { if (s[i + 1] === "+") { out += "+"; i += 2; } else i++; continue; }
    if (c === "-") { if (s[i - 1] === " " && s[i + 1] === " ") out += "-"; i++; continue; }
    if (TP_LETTER.test(c)) {
      let j = i;
      while (j < s.length && TP_LETTER.test(s[j])) j++;
      const chunk = s.slice(i, j), t = s[j], toneChar = t && /[1-5`^'~]/.test(t) ? t : "";
      const th = tpSyllable(chunk, toneChar);
      out += th === null ? chunk + toneChar : th;
      i = j + toneChar.length;
      continue;
    }
    if (c >= "0" && c <= "9") out += String.fromCharCode(0x0e50 + (c.charCodeAt(0) - 48));
    else if (c === "+") out += "\u0e46";
    else if (c === "*") out += "\u0e2f";
    else if (c === "$") out += "\u0e3f";
    else out += c;
    i++;
  }
  return out;
}
/* Eingabetabelle (Anlaute und Vokale) */
const TP_MAP = {};
for (const base of Object.keys(TP_INIT)) {
  const t = TP_INIT[base];
  t.lc.forEach((v, n) => { TP_MAP[base + "#".repeat(n)] = v; });
  if (t.uc) t.uc.forEach((v, n) => { TP_MAP[base[0].toUpperCase() + base.slice(1) + "#".repeat(n)] = v; });
}
for (const v of TP_VOWELS) for (const k of v.k) {
  const f = (a) => a[0] + "\u25cc" + a[1] + a[2];
  TP_MAP[k] = v.c && JSON.stringify(v.c) !== JSON.stringify(v.o) ? f(v.o) + " / " + f(v.c) : f(v.o);
  if (v.h && (v.h.o || v.h.c)) TP_MAP[k + "#"] = f(v.h.o || v.h.c);
}
TP_MAP["a#"] = "\u25cc\u0e23\u0e23";
TP_MAP["reu#"] = "\u0e24"; TP_MAP["reeu#"] = "\u0e24\u0e45"; TP_MAP["leu#"] = "\u0e26"; TP_MAP["leeu#"] = "\u0e26\u0e45";
TP_MAP["-"] = "Silbentrenner"; TP_MAP["\\"] = "Silbentrenner";
SCHEMES.thp = { group: "", label: "Thai (Paiboon)", type: "paiboon", map: TP_MAP };
REGIONS.find((r) => r.name === "S\u00fcdostasien").ids.push("thp");
SCHEMES.thp.group = "S\u00fcdostasien";
SCRIPTGROUPS.find((g) => g.name === "Festlands\u00fcdostasien").ids.push("thp");
SCRIPT_OF.thp = "Festlands\u00fcdostasien";
