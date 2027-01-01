/* ---------- Vokalzeichen (Harakat) für Persisch, Urdu, Paschto und Sorani ----------
   Mit marks (Option vowels) setzt der Konverter Fatha, Kasra und Damma für kurze Vokale, Schadda bei
   doppeltem Konsonanten und Sukun bei Konsonant vor Konsonant (nicht am Wortanfang).
   Ab 1.4.0 gelten auch ohne marks: Tanwin mit Markierung (+an, +in, +un am Wortende), Madda und
   Hamza-Träger (أ إ ؤ ئ) für den Apostroph in Persisch, Urdu und Paschto (nicht Sorani). Ohne marks
   entfallen Fatha, Kasra, Damma, Schadda, Sukun und das Sukun auf dem Hamza-Träger.
   Hamza am Wortanfang: أ bei a und u, إ bei i. In der Wortmitte und am Wortende gilt der stärkere
   Vokal von Hamza und vorangehendem Vokal (Kasra vor Damma vor Fatha): ئ, ؤ, أ; ohne Vokal steht ء.
   Madda آ steht, wenn auf den Apostroph langes â/ā/aa folgt und kein Kasra oder Damma davorsteht. */
const convertPersoVowels = (() => {
  const FATHA = "\u064E", KASRA = "\u0650", DAMMA = "\u064F", SHADDA = "\u0651", SUKUN = "\u0652";
  const TANWIN = { an: "\u064B", in: "\u064D", un: "\u064C" };
  const SHORT = {
    fa: { a: FATHA, e: KASRA, o: DAMMA },
    ur: { a: FATHA, i: KASRA, u: DAMMA },
    ps: { a: FATHA, i: KASRA, u: DAMMA },
    ckb: { i: KASRA }
  };
  const NO_SUKUN = new Set(["\u0621", "\u0626"]);
  const AZ_IDS = new Set(["fa", "ur", "ps", "ckb"]);
  const APOS = new Set(["'", "\u02BC"]);
  const MADDA = new Set(["â", "ā", "aa"]);
  const WORD_FA = /([\p{L}\p{M}\p{N}'`\\]+(?:\+(?:an|in|un)(?![\p{L}\p{M}\p{N}'`\\]))?)/iu;
  const WORD = /([\p{L}\p{M}'`\\]+(?:\+(?:an|in|un)(?![\p{L}\p{M}'`\\]))?)/iu;
  const kind = (k) => /^[ieîīê]/.test(k) ? "i" : /^[uoûū]/.test(k) ? "u" : "a";
  const RANK = { a: 1, u: 2, i: 3 };
  const rank = (k) => (k ? RANK[k] : 0);
  const CARRIER = { a: "\u0623", u: "\u0624", i: "\u0626" };

  function ezafe(c, z, id, marks, silent) {
    const b = c[0], zer = marks ? KASRA : "";
    if (id === "ur") {
      if (b === "\u06D2") return "\u06D3";
      if (b === "\u0627" || b === "\u0648") return c + "\u0626\u06D2";
      if (b === "\u06C1" && z === "\uE001") return "\u06C2" + c.slice(1);
      return c + zer;
    }
    if (silent) return z === "\uE001" ? c + "\u200C\u06CC" : c + "\u0654";
    if (z === "\uE001") return c + "\u06CC" + zer;
    return c + zer;
  }

  function addTanwin(s, t) {
    if (t === "an") {
      const last = s[s.length - 1];
      if (last === "\u0627" || last === "\u0629" || last === "\u0621") return s + TANWIN.an;
      return s + TANWIN.an + "\u0627";
    }
    return s + TANWIN[t];
  }

  function word(w, D, id, marks) {
    let tan = null;
    const m = /\+(an|in|un)$/i.exec(w);
    if (m && m.index > 0) { tan = m[1].toLowerCase(); w = w.slice(0, m.index); }
    const hamza = id !== "ckb";
    const toks = [];
    for (let i = 0; i < w.length;) {
      if (w[i] === "\\") { toks.push({ sep: true }); i++; continue; }
      let k = null;
      for (const key of D.keys) if (w.substr(i, key.length).toLowerCase() === key) { k = key; break; }
      if (!k) { toks.push({ lit: w[i] }); i++; continue; }
      toks.push({ k, up: w[i] !== w[i].toLowerCase() });
      i += k.length;
    }
    const real = toks.filter((t) => !t.sep), short = SHORT[id] || {};
    const pieces = [];
    let prevShort = null;
    for (let j = 0; j < real.length; j++) {
      const t = real[j], first = j === 0, last = j === real.length - 1;
      if (t.lit !== undefined) { pieces.push({ kind: "lit", text: AZ_IDS.has(id) && /^[0-9]$/.test(t.lit) ? D.dig[+t.lit] : t.lit }); prevShort = null; continue; }
      const v = D.vow[t.k];
      if (v) {
        let s = first ? v[0] : last ? v[2] : v[1];
        prevShort = null;
        if (short[t.k] && (first || !last)) { if (marks) s += short[t.k]; prevShort = t.k; }
        pieces.push({ kind: "v", text: s });
        continue;
      }
      if (hamza && APOS.has(t.k)) {
        const nx = real[j + 1], nv = nx && nx.k && D.vow[nx.k] ? nx.k : null;
        const pk = prevShort ? kind(prevShort) : null, nk = nv ? kind(nv) : null;
        if (nv && MADDA.has(nv) && (!pk || pk === "a")) { pieces.push({ kind: "h", text: "\u0622" }); j++; prevShort = null; continue; }
        let text = "\u0621", sukun = false;
        if (first) { if (nv) text = nk === "i" ? "\u0625" : "\u0623"; }
        else {
          const best = rank(pk) >= rank(nk) ? pk : nk;
          if (best) text = CARRIER[best];
          sukun = !nv && !!nx && nx.k !== undefined;
        }
        pieces.push({ kind: "h", text, sukun });
        prevShort = null;
        continue;
      }
      prevShort = null;
      pieces.push({ kind: "c", k: t.k, text: (t.up && D.upper[t.k]) || D.cons[t.k] });
    }
    const out = [];
    for (let i = 0; i < pieces.length; i++) {
      const p = pieces[i], nx = pieces[i + 1];
      if (p.kind === "h" && p.sukun && marks && p.text !== "\u0621") { out.push(p.text + SUKUN); continue; }
      if (p.kind !== "c" || !marks) { out.push(p.text); continue; }
      let s = p.text;
      if (nx && nx.kind === "c" && nx.k === p.k) { s += SHADDA; i++; }
      else if (i > 0 && nx && (nx.kind === "c" || nx.kind === "h") && !NO_SUKUN.has(p.text)) s += SUKUN;
      out.push(s);
    }
    const res = out.join("");
    const lastPiece = pieces[pieces.length - 1];
    const silent = !!lastPiece && lastPiece.kind === "v" && lastPiece.text === "\u0647";
    const base = tan ? addTanwin(res, tan) : res;
    return silent ? base + "\uE002" : base;
  }

  return function (text, id, marks = true) {
    const D = PERSO[id];
    let src = text.normalize("NFC");
    if (id === "fa" || id === "ur") {
      src = src.replace(/-e(?![\p{L}'`\\])/gu, "\uE000").replace(/-ye(?![\p{L}'`\\])/gu, "\uE001");
    }
    if (id === "fa") src = src.replace(/(?<=[\p{L}\p{M}'`])-(?=[\p{L}\p{M}'`])/gu, "\u200C");
    const parts = src.split(AZ_IDS.has(id) ? WORD_FA : WORD);
    const PUNCT = { ",": "\u060C", ";": "\u061B", "?": "\u061F" };
    return parts.map((p, n) => n % 2 && !(AZ_IDS.has(id) && /^\p{N}+$/u.test(p)) ? ((id === "fa" || id === "ur") && /^va$/i.test(p) ? "\u0648" : word(p, D, id, marks))
      : p.replace(/[0-9]/g, (d) => D.dig[+d]).replace(/[,;?]/g, (c) => PUNCT[c])).join("")
      .replace(/([^\uE000\uE001\uE002][\u064B-\u0652]*)(\uE002?)([\uE000\uE001])/gu, (m, c, s, z) => ezafe(c, z, id, marks, !!s)).replace(/[\uE000-\uE002]/g, "");
  };
})();

/* Arabizi in Persisch, Urdu, Paschto, Sorani, Sindhi und Shahmukhi (docs/urs/persisch/persisch.md, P1 bis P3; docs/urs/sindhi-shahmukhi/sindhi-shahmukhi.md, S1): Ziffern im Wort sind Buchstaben */
(() => {
  const AZ = { "2": "\u0621", "3": "\u0639", "3'": "\u063A", "5": "\u062E", "6": "\u0637", "6'": "\u0638", "7": "\u062D", "9": "\u0635", "9'": "\u0636" };
  for (const id of ["fa", "ur", "ps", "ckb", "sd", "pnb"]) {
    const D = PERSO[id];
    Object.assign(D.cons, AZ);
    D.keys = Object.keys(Object.assign({}, D.cons, D.vow)).sort(byLen);
    Object.assign(SCHEMES[id].map, AZ);
  }
})();
