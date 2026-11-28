/* ---------- Arabisch B: Hocharabisch aus gängiger Umschrift (DIN 31635 mit ASCII-Ersatz und Arabizi) ---------- */
/* Eingabe: ā ī ū (oder aa ii uu, ee oo), ṯ ǧ ḥ ḫ ḏ š ṣ ḍ ṭ ẓ ʿ ġ ʾ sowie th j kh dh sh gh; S T D Z H = ص ط ض ظ ح.
   Kurze Vokale stehen nur mit der Option vowels (Fatha, Kasra, Damma, Sukun, Schadda); Doppelkonsonant = ein Buchstabe.
   Vokal am Wortanfang = Hamza-Träger (أ إ), ʾā = آ. Artikel al- (ال), ash-shams: Schadda auf dem Sonnenbuchstaben.
   Wortende: â á ý y_ = ى, ẗ t_ ah = ة. Arabizi: 2 ء, 3 ع, 3' غ, 5 خ, 6 ط, 6' ظ, 7 ح, 8 ق, 9 ص, 9' ض (nur im Wort). */
const convertArabicB = (() => {
  const nf = (s) => s.normalize("NFC");
  const FATHA = "\u064E", KASRA = "\u0650", DAMMA = "\u064F", SHADDA = "\u0651", SUKUN = "\u0652";
  const TANWIN = { an: "\u064B", in: "\u064D", un: "\u064C" };
  const KIND = { [FATHA]: "a", [KASRA]: "i", [DAMMA]: "u" };
  const RANK = { a: 1, u: 2, i: 3 };
  const SEAT = { a: "\u0623", u: "\u0624", i: "\u0626" };
  const SUN = new Set([..."\u062A\u062B\u062F\u0630\u0631\u0632\u0633\u0634\u0635\u0636\u0637\u0638\u0644\u0646"]);
  const CONS = {
    "b": "\u0628", "t": "\u062A", "\u1E6F": "\u062B", "th": "\u062B", "\u01E7": "\u062C", "j": "\u062C", "\u1E25": "\u062D",
    "\u1E2B": "\u062E", "kh": "\u062E", "x": "\u062E", "d": "\u062F", "\u1E0F": "\u0630", "dh": "\u0630", "r": "\u0631", "z": "\u0632",
    "s": "\u0633", "\u0161": "\u0634", "sh": "\u0634", "\u1E63": "\u0635", "\u1E0D": "\u0636", "\u1E6D": "\u0637", "\u1E93": "\u0638",
    "\u02BF": "\u0639", "`": "\u0639", "\u02BB": "\u0639", "\u0121": "\u063A", "gh": "\u063A", "f": "\u0641", "q": "\u0642", "k": "\u0643",
    "l": "\u0644", "m": "\u0645", "n": "\u0646", "h": "\u0647", "w": "\u0648", "y": "\u064A",
    "3": "\u0639", "3'": "\u063A", "5": "\u062E", "6": "\u0637", "6'": "\u0638", "7": "\u062D", "8": "\u0642", "9": "\u0635", "9'": "\u0636"
  };
  const HAMZA = new Set(["'", "\u02BC", "\u02BE", "2"]);
  const UPPER = { s: "\u0635", t: "\u0637", d: "\u0636", z: "\u0638", h: "\u062D" };
  const LONG = { "\u0101": "a", "aa": "a", "\u012B": "i", "ii": "i", "ee": "i", "\u016B": "u", "uu": "u", "oo": "u" };
  const SHORT = { a: FATHA, i: KASRA, u: DAMMA, e: KASRA, o: DAMMA };
  const MAQ = new Set(["\u00E2", "\u00E1", "\u00FD", "y_"]);
  const MARB = new Set(["\u1E97", "t_"]);
  const KEYS = [...Object.keys(CONS), ...HAMZA, ...Object.keys(LONG), ...Object.keys(SHORT), ...MAQ, ...MARB]
    .map(nf).sort((a, b) => b.length - a.length);
  const DIG = "\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669";
  const PUNCT = { ",": "\u060C", ";": "\u061B", "?": "\u061F" };
  const WORD = /([\p{L}\p{M}\p{N}'`\u02BB\u02BC\u02BE\u02BF\\_\-]+(?:\+(?:an|in|un)(?![\p{L}\p{M}\p{N}'`\\_\-]))?)/iu;
  const ALLAH = new Set(["all\u0101h", "allah", "allaah"]);

  function tokens(w) {
    const out = [];
    for (let i = 0; i < w.length;) {
      if (w[i] === "\\") { out.push({ sep: true }); i++; continue; }
      let k = null;
      for (const key of KEYS) if (w.substr(i, key.length).toLowerCase() === key) { k = key; break; }
      if (!k) { out.push({ lit: w[i], at: i }); i++; continue; }
      out.push({ k, up: w[i] !== w[i].toLowerCase(), at: i, end: i + k.length === w.length });
      i += k.length;
    }
    return out.filter((t) => !t.sep);
  }

  const takes = (p) => p && (p.kind === "c" || p.kind === "h") && !p.mark;

  function build(seg, pieces) {
    const toks = tokens(seg);
    for (let n = 0; n < toks.length; n++) {
      const t = toks[n];
      if (t.lit !== undefined) { pieces.push({ kind: "x", text: t.lit }); continue; }
      const k = t.k, last = pieces[pieces.length - 1];
      if (k === "a" && seg.slice(t.at).toLowerCase() === "ah" && takes(last) && last.kind === "c") {
        last.mark = FATHA; pieces.push({ kind: "c", text: "\u0629", k: "\u0629" }); n++; continue;
      }
      if (MARB.has(k)) { pieces.push({ kind: "c", text: "\u0629", k: "\u0629" }); continue; }
      if (MAQ.has(k) && (t.end || k === "\u00FD" || k === "y_")) {
        if (takes(last)) last.mark = FATHA;
        pieces.push({ kind: "m", text: "\u0649", vk: "a" }); continue;
      }
      if (HAMZA.has(k)) { pieces.push({ kind: "h", text: null, init: pieces.length === 0 }); continue; }
      if (LONG[k] || MAQ.has(k)) {
        const vk = LONG[k] || "a", mark = vk === "a" ? FATHA : vk === "i" ? KASRA : DAMMA;
        const letter = vk === "a" ? "\u0627" : vk === "i" ? "\u064A" : "\u0648";
        if (!pieces.length) {
          if (vk === "a") { pieces.push({ kind: "m", text: "\u0622", vk: "a", madda: true }); continue; }
          pieces.push({ kind: "h", text: vk === "i" ? "\u0625" : "\u0623", init: true, mark });
        } else if (takes(last)) last.mark = mark;
        pieces.push({ kind: "m", text: letter, vk });
        continue;
      }
      if (SHORT[k]) {
        if (!pieces.length) pieces.push({ kind: "h", text: SHORT[k] === KASRA ? "\u0625" : "\u0623", init: true, mark: SHORT[k] });
        else if (takes(last)) last.mark = SHORT[k];
        continue;
      }
      const ch = (t.up && UPPER[k] && k.length === 1) ? UPPER[k] : CONS[k];
      if (last && last.kind === "c" && !last.mark && last.k === ch && ch !== "\u0629") { last.shadda = true; continue; }
      pieces.push({ kind: "c", text: ch, k: ch });
    }
  }

  function resolveHamza(pieces) {
    for (let i = 0; i < pieces.length; i++) {
      const p = pieces[i];
      if (p.kind !== "h" || p.text) continue;
      const nx = pieces[i + 1], pv = pieces[i - 1];
      const nk = p.mark ? KIND[p.mark] : null;
      if (p.init) {
        if (nx && nx.kind === "m" && nx.vk === "a" && nk === "a") { p.text = "\u0622"; p.mark = ""; p.madda = true; nx.skip = true; }
        else p.text = nk === "i" ? "\u0625" : nk ? "\u0623" : "\u0621";
        continue;
      }
      if (nx && nx.kind === "m" && nx.vk === "a" && nk === "a" && !(pv && pv.kind === "m")) {
        const pk = pv && pv.mark ? KIND[pv.mark] : null;
        if (!pk || pk === "a") { p.text = "\u0622"; p.mark = ""; nx.skip = true; continue; }
      }
      if (pv && pv.kind === "m") { p.text = nk === "i" ? "\u0626" : "\u0621"; continue; }
      const pk = pv && pv.mark ? KIND[pv.mark] : null;
      const best = (RANK[pk] || 0) >= (RANK[nk] || 0) ? pk : nk;
      p.text = best ? SEAT[best] : "\u0621";
    }
  }

  function word(w, marks) {
    let tan = null;
    const m = /\+(an|in|un)$/i.exec(w);
    if (m && m.index > 0) { tan = m[1].toLowerCase(); w = w.slice(0, m.index); }
    const parts = w.split("-");
    if (parts.length === 1 && ALLAH.has(w.toLowerCase())) {
      const r = marks ? "\u0627\u0644\u0644\u0651\u064E\u0647" : "\u0627\u0644\u0644\u0647";
      return tan ? addTanwin(r, tan) : r;
    }
    const pieces = [];
    for (let j = 0; j < parts.length; j++) {
      const part = nf(parts[j]), low = part.toLowerCase();
      if (!part) { if (j > 0 && j < parts.length - 1) pieces.push({ kind: "x", text: "-" }); continue; }
      if (/^\p{N}+$/u.test(part)) { pieces.push({ kind: "x", text: part.replace(/[0-9]/g, (d) => DIG[+d]) }); continue; }
      const nextPart = parts[j + 1] ? nf(parts[j + 1]) : "";
      let art = null;
      if (nextPart) {
        if (low === "al" || low === "l") art = { sun: null };
        else if (/^a./.test(low) && low.length <= 4) {
          const key = low.slice(1), nl = nextPart.toLowerCase();
          if (CONS[key] && SUN.has(CONS[key]) && nl.startsWith(key)) art = { sun: true };
        }
      }
      if (art) {
        const prev = parts[j - 1] ? nf(parts[j - 1]).toLowerCase() : "";
        if (!(prev === "li")) pieces.push({ kind: "m", text: "\u0627", vk: "w", art: true });
        pieces.push({ kind: "c", text: "\u0644", k: "\u0644", art: true });
        continue;
      }
      build(part, pieces);
    }
    resolveHamza(pieces);
    for (let i = 0; i < pieces.length; i++) {
      const p = pieces[i];
      if (p.art && p.kind === "c") {
        const nx = pieces.slice(i + 1).find((q) => !q.skip);
        p.noSukun = true;
        if (nx && nx.kind !== "x" && SUN.has(nx.text && nx.text[0])) nx.shadda = true; else p.mark = SUKUN;
      }
    }
    const live = pieces.filter((p) => !p.skip);
    let out = "";
    for (let i = 0; i < live.length; i++) {
      const p = live[i], nx = live[i + 1];
      out += p.text;
      if (!marks) continue;
      if (p.shadda) out += SHADDA;
      if (p.mark) out += p.mark;
      else if (!p.shadda && (p.kind === "c" || p.kind === "h") && i > 0 && nx && (nx.kind === "c" || nx.kind === "h") && !p.noSukun && p.text !== "\u0621" && p.text !== "\u0626" && p.text !== "\u0629" && p.text !== "\u0622") out += SUKUN;
    }
    return tan ? addTanwin(out, tan) : out;
  }

  function addTanwin(s, t) {
    if (t === "an") {
      const last = s[s.length - 1];
      if ("\u0627\u0629\u0621\u0649".includes(last)) return s + TANWIN.an;
      return s + TANWIN.an + "\u0627";
    }
    return s + TANWIN[t];
  }

  const fn = function (text, marks = false) {
    const parts = nf(text).split(WORD);
    return parts.map((p, n) => n % 2 ? (/^[-_\\]+$/.test(p) ? p : word(p, marks))
      : p.replace(/[0-9]/g, (d) => DIG[+d]).replace(/[,;?]/g, (c) => PUNCT[c])).join("");
  };
  const map = {};
  for (const k in CONS) map[k] = CONS[k];
  for (const k in UPPER) map[k.toUpperCase()] = UPPER[k];
  for (const k of HAMZA) map[k] = "\u0621";
  for (const k in LONG) map[k] = LONG[k] === "a" ? "\u0627" : LONG[k] === "i" ? "\u064A" : "\u0648";
  for (const k of ["a", "i", "u", "e", "o"]) map[k] = "\u25CC" + SHORT[k];
  for (const k of MAQ) map[k] = "\u0649";
  for (const k of MARB) map[k] = "\u0629";
  map["ah"] = "\u0629"; map["al-"] = "\u0627\u0644";
  for (const t in TANWIN) map["+" + t] = TANWIN[t];
  fn.map = map;
  return fn;
})();
SCHEMES.arn = { group: "", label: "Arabisch, Umschrift (DIN 31635)", type: "arabb", rtl: true, noCase: true, map: convertArabicB.map };
