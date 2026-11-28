/* ---------- Altungarisch: q w x y, Ligaturen und Zahlzeichen (ab 1.7.0) ---------- */
/* Ergänzt SCHEMES.hung aus 35j-old-hungarian.js. q = k, w = v, x = k + sz, y = i (ohne die Sonderformen Q, W, X, Y der
   Szekler-Rovás-Schriftgemeinschaft, die Unicode nicht kodiert). Die Ligaturen AMB, ENC, AND, AK, UNK, EMP, ENT, ECH (= ch)
   und US sind eigene Unicode-Zeichen und gelten automatisch; ein Backslash trennt (a\k, u\s). Zahlzeichen nur mit Vorsatzzeichen #:
   1 5 10 50 100 1000 (U+10CFA bis U+10CFF), Einer und Zehner additiv, ab 2 Hundertern und Tausendern mit dem Faktor davor. */
const hungExtra = (() => {
  const CAP = (cp) => String.fromCodePoint(cp), SM = (cp) => String.fromCodePoint(cp + 0x40);
  const S = SCHEMES.hung;
  const LIG = { amb: 0x10C83, enc: 0x10C85, and: 0x10C88, ak: 0x10C94, unk: 0x10C95, emp: 0x10CA1, ent: 0x10CA7, ch: 0x10CA9, us: 0x10CB2 };
  for (const k in LIG) { S.map[k] = SM(LIG[k]); S.upper[k] = CAP(LIG[k]); }
  S.map.q = SM(0x10C93); S.upper.q = CAP(0x10C93);
  S.map.w = SM(0x10CAE); S.upper.w = CAP(0x10CAE);
  S.map.x = SM(0x10C93) + SM(0x10CA5); S.upper.x = CAP(0x10C93) + SM(0x10CA5);
  S.map.y = SM(0x10C90); S.upper.y = CAP(0x10C90);
  S.type = "hungarian";

  const ONE = "\u{10CFA}", FIVE = "\u{10CFB}", TEN = "\u{10CFC}", FIFTY = "\u{10CFD}", HUNDRED = "\u{10CFE}", THOUSAND = "\u{10CFF}";
  const digit = (d, one, five) => (d >= 5 ? five + one.repeat(d - 5) : one.repeat(d));
  function number(n) {
    if (n >= 1000) {
      const t = Math.floor(n / 1000);
      return (t === 1 ? "" : number(t)) + THOUSAND + number(n % 1000);
    }
    const h = Math.floor(n / 100);
    return (h ? (h === 1 ? "" : digit(h, ONE, FIVE)) + HUNDRED : "") + digit(Math.floor(n / 10) % 10, TEN, FIFTY) + digit(n % 10, ONE, FIVE);
  }
  function prepare(text) {
    return text
      .replace(/#(\d+)/g, (m, d) => { const n = parseInt(d, 10); return n >= 1 && n <= 999999 ? number(n) : m; })
      .replace(/(u)(s)(?=z)/gi, "$1\\$2")
      .replace(/(en)(t)(?=y)/gi, "$1\\$2")
      .replace(/(en)(c)(?=s)/gi, "$1\\$2");
  }
  return { prepare, number };
})();
