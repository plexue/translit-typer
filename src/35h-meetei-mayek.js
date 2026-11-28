/* ---------- Meetei Mayek (Manipuri) ---------- */
const mtPoints = (start, keys) => { const o = {}; keys.forEach((k, i) => { if (k) o[k] = String.fromCodePoint(start + i); }); return o; };
const MT_CONS = Object.assign(
  mtPoints(0xABC0, ["k", "s", "l", "m", "p", "n", "c", "t", "kh", "ng", "th", "w", "y", "h", null, null, "ph", null, "g", "jh", "r", "b", "j", "d", "gh", "dh", "bh"]),
  { ch: "\uABC6" },
  mtPoints(0xAAE2, ["ç", "ñ", "ṭ", "ṭh", "ḍ", "ḍh", "ṇ", "ś", "ṣ"]));
const MT_LONSUM = { k: "\uABDB", l: "\uABDC", m: "\uABDD", p: "\uABDE", n: "\uABDF", t: "\uABE0", ng: "\uABE1" };
const MT_SIGN = { aa: "\uABE5", i: "\uABE4", u: "\uABE8", e: "\uABE6", o: "\uABE3", ou: "\uABE7", ei: "\uABE9",
  ai: "\uABE5\uABCF", aai: "\uABE5\uABCF", au: "\uABE5\uABCE", aau: "\uABE5\uABCE",
  "+ii": "\uAAEB", "+uu": "\uAAEC", "+aai": "\uAAED", "+au": "\uAAEE", "+aau": "\uAAEF", "ṅ": "\uABEA" };
const MT_LETTER = { "+e": "\uAAE0", "+o": "\uAAE1" };
const MT_INDEP = { a: "\uABD1", i: "\uABCF", u: "\uABCE" };
const MT_VKEYS = ["+aau", "+aai", "+au", "+ii", "+uu", "+e", "+o", "aau", "aai", "aa", "ai", "au", "ou", "ei", "ṅ", "a", "i", "u", "e", "o"];
const MT_CKEYS = Object.keys(MT_CONS).sort((a, b) => b.length - a.length);
const MT_KILLER = "\uABED", MT_STOP = "\uABEB";

function mtWord(w) {
  const t = w.normalize("NFC"), U = []; let i = 0;
  while (i < t.length) {
    if (t[i] === "\\") { U.push({ t: "s" }); i++; continue; }
    const v = MT_VKEYS.find((k) => t.startsWith(k, i));
    if (v) { U.push({ t: "v", k: v }); i += v.length; continue; }
    const c = MT_CKEYS.find((k) => t.startsWith(k, i));
    if (c) { U.push({ t: "c", k: c }); i += c.length; continue; }
    U.push({ t: "x", k: t[i] }); i++;
  }
  let out = "";
  U.forEach((u, n) => {
    const prev = U[n - 1], next = U[n + 1];
    if (u.t === "x") { out += u.k; return; }
    if (u.t === "c") {
      if (next && next.t === "v") { out += MT_CONS[u.k]; return; }
      out += MT_LONSUM[u.k] || (MT_CONS[u.k] + MT_KILLER); return;
    }
    if (u.t !== "v") return;
    if (MT_LETTER[u.k]) { out += MT_LETTER[u.k]; return; }
    if (u.k === "ṅ") { out += (prev && prev.t !== "s" ? "" : MT_INDEP.a) + MT_SIGN["ṅ"]; return; }
    const after = prev && prev.t === "c";
    if (u.k === "a") { out += after ? "" : MT_INDEP.a; return; }
    if (after) { out += MT_SIGN[u.k] || ""; return; }
    out += MT_INDEP[u.k] || (MT_INDEP.a + MT_SIGN[u.k]);
  });
  return out;
}

function convertMeetei(text) {
  const s = String(text).normalize("NFC").toLowerCase().normalize("NFC");
  const L = (c) => !!c && /[\p{L}\p{M}\\+]/u.test(c);
  let out = "", i = 0;
  while (i < s.length) {
    const c = s[i];
    if (L(c)) { let j = i; while (j < s.length && L(s[j])) j++; out += mtWord(s.slice(i, j)); i = j; continue; }
    if (/[0-9]/.test(c)) out += String.fromCodePoint(0xABF0 + +c);
    else if (c === "." && (!s[i + 1] || /\s/.test(s[i + 1]))) out += MT_STOP;
    else out += c;
    i++;
  }
  return out;
}

SCHEMES.mni = { group: "Südasien", label: "Meetei Mayek (Manipuri)", type: "meetei", rtl: false, noCase: true, map: Object.assign({}, MT_CONS, { a: MT_INDEP.a, i: MT_INDEP.i, u: MT_INDEP.u }, MT_LETTER) };
REGIONS.find((r) => r.name === "Südasien").ids.push("mni");
SCRIPTGROUPS.find((g) => g.name === "Indische Schriften (Brahmi)").ids.push("mni");
SCRIPT_OF.mni = "Indische Schriften (Brahmi)";
