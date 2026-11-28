/* ---------- Vokalzeichen (Harakat) für Persisch, Urdu, Paschto und Sorani ----------
   Nur aktiv mit der Option vowels. Setzt Fatha, Kasra und Damma für kurze Vokale, Schadda bei
   doppeltem Konsonanten und Sukun bei Konsonant vor Konsonant (nicht am Wortanfang). */
const convertPersoVowels = (() => {
  const FATHA = "\u064E", KASRA = "\u0650", DAMMA = "\u064F", SHADDA = "\u0651", SUKUN = "\u0652";
  const SHORT = {
    fa: { a: FATHA, e: KASRA, o: DAMMA },
    ur: { a: FATHA, i: KASRA, u: DAMMA },
    ps: { a: FATHA, i: KASRA, u: DAMMA },
    ckb: { i: KASRA }
  };
  const NO_SUKUN = new Set(["\u0621", "\u0626"]);

  function word(w, D, id) {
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
    let idx = 0;
    for (const t of real) {
      const first = idx === 0, last = idx === real.length - 1;
      idx++;
      if (t.lit !== undefined) { pieces.push({ kind: "lit", text: t.lit }); continue; }
      const v = D.vow[t.k];
      if (v) {
        let s = first ? v[0] : last ? v[2] : v[1];
        if (short[t.k] && (first || !last)) s += short[t.k];
        pieces.push({ kind: "v", text: s });
        continue;
      }
      pieces.push({ kind: "c", k: t.k, text: (t.up && D.upper[t.k]) || D.cons[t.k] });
    }
    const out = [];
    for (let i = 0; i < pieces.length; i++) {
      const p = pieces[i], nx = pieces[i + 1];
      if (p.kind !== "c") { out.push(p.text); continue; }
      let s = p.text;
      if (nx && nx.kind === "c" && nx.k === p.k) { s += SHADDA; i++; }
      else if (i > 0 && nx && nx.kind === "c" && !NO_SUKUN.has(p.text)) s += SUKUN;
      out.push(s);
    }
    return out.join("");
  }

  return function (text, id) {
    const D = PERSO[id];
    let src = text.normalize("NFC");
    if (id === "fa") src = src.replace(/-e(?![\p{L}'`\\])/gu, "\uE000").replace(/-ye(?![\p{L}'`\\])/gu, "\uE001");
    const parts = src.split(/([\p{L}\p{M}'`\\]+)/u);
    const PUNCT = { ",": "\u060C", ";": "\u061B", "?": "\u061F" };
    return parts.map((p, n) => n % 2 ? word(p, D, id)
      : p.replace(/[0-9]/g, (d) => D.dig[+d]).replace(/[,;?]/g, (c) => PUNCT[c])).join("")
      .replace(/\uE000/g, KASRA).replace(/\uE001/g, "\u06CC" + KASRA);
  };
})();
