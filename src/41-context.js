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
["kk","ba","cv","ce","os","av","kbd","xal","kv","udm","mhr","alt","kjh","tk","kaa","ug","krc","kum","evn","abq","mrj","ckt","cjs"].forEach(id => { CTX[id] = { e: eStart }; });
/* Neugriechisch: b am Wortanfang μπ, sonst β (prüft den vorigen Ausgabebuchstaben selbst; Entscheidung E2) */
CTX.el = { b: (atStart, afterVowel, prev) => /\p{L}/u.test(prev || "") ? "β" : "μπ" };

const keysOf = {};
