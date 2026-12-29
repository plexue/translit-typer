const VOWELS = "аеёиіоуыэюяәөүӣӯӕұӑӗӳӧӱӓӥ";

const ruYe = (atStart, afterVowel, prev) =>
  (atStart || afterVowel || "ьъ".includes(prev)) ? "е" : "ье";
const eStart = (atStart) => atStart ? "э" : "е";

const CTX = {
  ru: {
    e:  (atStart, afterVowel) => (atStart || afterVowel) ? "э" : "е",
    ye: ruYe,
    je: ruYe
  },
  be: {
    e:  () => "э",
    ye: ruYe,
    je: ruYe
  },
  uz: { e: eStart },
  ky: { e: eStart },
  tg: { e: eStart }
};
CTX.tt = CTX.ru;
CTX.myv = CTX.ru;
CTX.mdf = CTX.ru;
["kk","ba","cv","ce","os","av","kbd","xal","kv","udm","mhr","alt","kjh","tk","kaa","ug","krc","kum","abq","mrj","ckt","cjs"].forEach(id => { CTX[id] = { e: eStart }; });
/* Neugriechisch: b am Wortanfang μπ, sonst β (prüft den vorigen Ausgabebuchstaben selbst; Entscheidung E2) */
CTX.el = { b: (atStart, afterVowel, prev) => /\p{L}/u.test(prev || "") ? "β" : "μπ" };
/* Armenisch hy und hyw: Gro\u00dfschrift bei \u00f6 und \u00fc nur, wenn das Wort aus mindestens zwei Buchstaben besteht und alle gro\u00df sind (A19, W12) */
const hyWortGross = (text, i) => {
  if (!/\p{Lu}/u.test(text[i])) return false;
  let n = 1, a = i - 1, b = i + 1;
  while (a >= 0 && /\p{L}/u.test(text[a])) { if (!/\p{Lu}/u.test(text[a])) return false; n++; a--; }
  while (b < text.length && /\p{L}/u.test(text[b])) { if (!/\p{Lu}/u.test(text[b])) return false; n++; b++; }
  return n >= 2;
};
CTX.hy = {
  "\u00f6": (atStart, afterVowel, prev, text, i) => hyWortGross(text, i) ? "\u0545\u0548" : "\u0575\u0578",
  "\u00fc": (atStart, afterVowel, prev, text, i) => hyWortGross(text, i) ? "\u0545\u0548\u0552" : "\u0575\u0578\u0582"
};
CTX.hyw = {
  "\u00f6": (atStart, afterVowel, prev, text, i) => hyWortGross(text, i) ? "\u0537\u0555" : "\u0567\u0585",
  "\u00fc": (atStart, afterVowel, prev, text, i) => hyWortGross(text, i) ? "\u053b\u0552" : "\u056b\u0582"
};

const keysOf = {};
