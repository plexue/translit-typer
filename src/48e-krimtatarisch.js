/* Krimtatarisch (Kyrillisch): Umwandler fuer die Regeln E5 bis E8 (docs/urs/krimtatarisch/krimtatarisch.md).
   Die Datei laeuft nach 47-interface.js (CONVERTERS) und vor 49-generic.js. Der lateinische Text wird wortweise
   vorbereitet, danach gilt die Zuordnung SCHEMES.crh.map in convertGeneric.
   E5: y ergibt vor a, e, o, u (auch o- und u-Umlaut) je ya, ye, yo, yu; sonst U+0419 neben einem Vokalbuchstaben
       oder vor dem Trenner, sonst U+044B. yy: am Wortanfang und nach Vokal U+0419 und U+044B, nach Konsonant U+044B und U+0419.
   E7: o- und u-Umlaut als U+043E und U+0443, wenn sie das erste Vokalzeichen im Wort sind und davor Wortanfang oder b, c, g, k, m, p, s-Hatschek stehen.
   E8 (2): e am Wortanfang und nach Vokal wird U+044D (Kontextfunktion unten).
   E8 (4): U+044C nach U+043B (nach e, i, o-Umlaut, u-Umlaut), nach U+0437, U+0447, U+0440, U+0441, U+0442, U+043F, U+043D hinter einem zu U+043E oder U+0443 gewordenen Umlaut.
   Ein vom Nutzer gesetztes ' oder ein Trenner unmittelbar danach verhindert das automatische U+044C (E9).
   Grossschreibung: Neben einem Grossbuchstaben werden U+041A U+044A, U+0413 U+044A, U+041D U+044A und U+0414 U+0436 ganz gross
   geschrieben (Q, G-Breve, N-Tilde und C ergeben je zwei Buchstaben; wie bei gag und cnr in 48a und 48d).
   Nur ASCII, Zeichen als Codepoints. */
(() => {
  const VOW = "aeiou\u0131\u00f6\u00fc\u00e2";
  const lc = (c) => (c === undefined ? "" : (c === "\u0130" ? "i" : c.toLowerCase()));
  const isV = (c) => { const l = lc(c); return l.length === 1 && VOW.includes(l); };
  const isUp = (c) => c !== c.toLowerCase() && c === c.toUpperCase();
  const isL = (c) => c !== undefined && /\p{L}/u.test(c);
  const put = (c, base) => (isUp(c) ? base.toUpperCase() : base);
  const WORD = /[\p{L}\p{M}'\\]+/gu;

  /* E7: steht vor dem Umlaut an Position k der Wortanfang oder eines von b, c, g, k, m, p, s-Hatschek (auch sh)? */
  const okBefore = (ch, k) => {
    if (k === 0) return true;
    const p = lc(ch[k - 1]);
    if (p === "g") return lc(ch[k - 2]) !== "n";
    if (p === "h") return lc(ch[k - 2]) === "s";
    return p === "\u015f" || (p.length === 1 && "bcmkp".includes(p));
  };

  const crhWord = (w) => {
    const ch = Array.from(w), n = ch.length;
    let fv = -1;
    for (let i = 0; i < n; i++) if (isV(ch[i])) { fv = i; break; }
    const letters = ch.filter(isL);
    const caps = letters.length > 1 && letters.every(isUp);
    const o = ch.slice(), soft = new Array(n).fill(false), ins = new Array(n).fill(false);

    for (let k = 0; k < n; k++) {
      const c = lc(ch[k]);
      if (c !== "\u00f6" && c !== "\u00fc") continue;
      const plain = c === "\u00f6" ? "o" : "u";
      if (k > 0 && lc(ch[k - 1]) === "y") o[k] = put(ch[k], plain);
      else if (k === fv && okBefore(ch, k)) { o[k] = put(ch[k], plain); soft[k] = true; }
    }

    /* E8 (4b): erster Endkonsonant hinter weichem Umlaut, der o oder u wurde */
    if (fv >= 0 && soft[fv]) {
      const j = fv + 1, c1 = lc(ch[j]), c2 = lc(ch[j + 1]), c3 = lc(ch[j + 2]);
      let len = 0;
      if (c1 === "\u00e7" || c1 === "r" || c1 === "p") len = 1;
      else if (c1 === "z") len = c2 === "h" ? 0 : 1;
      else if (c1 === "s") len = (c2 === "h" || (c2 === "c" && c3 === "h")) ? 0 : 1;
      else if (c1 === "t") len = c2 === "s" ? 0 : 1;
      else if (c1 === "n") len = c2 === "g" ? 0 : 1;
      else if (c1 === "c" && c2 === "h") len = 2;
      if (len) {
        const nx = ch[j + len], nl = lc(nx);
        const stop = nx !== undefined && (nl === "'" || nl === "\\" || isV(nx) || nl === "y" || (len === 1 && nl === c1));
        if (!stop) ins[j + len - 1] = true;
      }
    }

    /* E8 (4a): U+043B nach e, i, o-Umlaut, u-Umlaut in Silbenendstellung */
    for (let i = 1; i < n; i++) {
      if (lc(ch[i]) !== "l") continue;
      const pv = lc(ch[i - 1]);
      if (!(pv === "e" || pv === "i" || pv === "\u00f6" || pv === "\u00fc")) continue;
      const nx = ch[i + 1], nl = lc(nx);
      if (nx !== undefined && (nl === "'" || nl === "\\" || nl === "l" || nl === "y" || isV(nx))) continue;
      ins[i] = true;
    }

    const soften = caps ? "\u042c" : "\u044c";
    const J = (c) => (isUp(c) ? "\u0419" : "\u0439");
    let out = "";
    for (let i = 0; i < n; i++) {
      const c = ch[i];
      if (lc(c) === "y") {
        const nl = lc(ch[i + 1]), prevV = i > 0 && isV(ch[i - 1]);
        const pair = nl === "y" && lc(ch[i + 2]) !== "y" && (i === 0 || lc(ch[i - 1]) !== "y") && !"aeou\u00f6\u00fc".includes(lc(ch[i + 2]) || "-");
        if (pair) {
          if (i === 0 || prevV) out += J(c) + ch[i + 1];
          else out += c + J(ch[i + 1]);
          i++;
        } else if (nl.length === 1 && "aeou\u00f6\u00fc".includes(nl)) out += c;
        else if (nl === "\\" || isV(ch[i + 1]) || prevV) out += J(c);
        else out += c;
        continue;
      }
      out += o[i];
      if (ins[i]) out += soften;
    }
    return out;
  };

  const crhPre = (t) => String(t).normalize("NFC").replace(/\u0130/g, "I").replace(/[\u02bb\u02bc\u2019\u2018]/g, "'").replace(WORD, crhWord);

  CONVERTERS.crh = (t, id) => convertGeneric(crhPre(t), id);
  const GROSS = [["\u041a\u044a", "\u041a\u042a"], ["\u0413\u044a", "\u0413\u042a"], ["\u041d\u044a", "\u041d\u042a"], ["\u0414\u0436", "\u0414\u0416"]];
  POSTPROCESS.crh = (s) => GROSS.reduce((r, [a, b]) => r.split(a).length === 1 ? r : r.replace(
    new RegExp("(?<=\\p{Lu})" + a + "|" + a + "(?=\\p{Lu})", "gu"), b), s);
  CTX.crh = { e: (atStart, afterVowel) => ((atStart || afterVowel) ? "\u044d" : "\u0435") };
})();
