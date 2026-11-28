/* ---------- Hausa Ajami (Warsh, Kano-Stil) ---------- */
const HA_CONS = { b: "ب", "ɓ": "ݑ", t: "ت", d: "د", "ɗ": "ط", c: "ث", j: "ج", k: "ک", "ƙ": "ࢼ", g: "غ", "ʼ": "ع", f: "ࢻ", s: "س", z: "ز", h: "ح", m: "م", n: "ࢽ", w: "و", r: "ر", l: "ل", y: "ی", "ƴ": "ۑ", sh: "ش", ts: "ڟ", kw: "ݣ", gw: "ࣃ", "ƙw": "ࣄ" };
const HA_KEYS = Object.keys(HA_CONS).sort((a, b) => b.length - a.length);
const HA_VOW = { a: "\u064E", e: "\u065C", i: "\u0650", o: "\u064F", u: "\u064F" };
const HA_LONG = { a: "ا", e: "ی", i: "ی", o: "و", u: "و" };
const HA_PUNCT = { ",": "،", ";": "؛", "?": "؟" };
const HA_DIGITS = "٠١٢٣٤٥٦٧٨٩";
const HA_SHADDA = "\u0651", HA_SUKUN = "\u0652";

function haWord(w) {
  const U = [], ch = Array.from(w);
  for (let i = 0; i < ch.length;) {
    const c = ch[i];
    if (c === "\\") { U.push({ t: "s" }); i++; continue; }
    if (HA_VOW[c]) {
      if (c === "a" && (ch[i + 1] === "i" || ch[i + 1] === "u") && ch[i + 2] !== ch[i + 1]) { U.push({ t: "d", k: ch[i + 1] === "i" ? "ی" : "و" }); i += 2; continue; }
      const long = ch[i + 1] === c; U.push({ t: "v", k: c, long }); i += long ? 2 : 1; continue;
    }
    const key = HA_KEYS.find((k) => k.split("").every((x, n) => ch[i + n] === x));
    if (key) {
      i += key.length;
      const gem = key.split("").every((x, n) => ch[i + n] === x);
      if (gem) i += key.length;
      U.push({ t: "c", k: key, gem }); continue;
    }
    U.push({ t: "x", k: c }); i++;
  }
  let out = "";
  U.forEach((u, i) => {
    const prev = U[i - 1], next = U[i + 1], after = prev && prev.t === "c";
    if (u.t === "x") { out += u.k; return; }
    if (u.t === "d") { out += (after ? "" : "ا") + HA_VOW.a + u.k + HA_SUKUN; return; }
    if (u.t === "v") { out += (after ? "" : "ا") + HA_VOW[u.k] + (u.long ? HA_LONG[u.k] : ""); return; }
    if (u.t !== "c") return;
    out += HA_CONS[u.k] + (u.gem ? HA_SHADDA : "");
    if (next && (next.t === "v" || next.t === "d")) return;
    if (!u.gem) out += HA_SUKUN;
  });
  return out;
}

function convertHausa(text) {
  const s = String(text).normalize("NFC").toLowerCase()
    .replace(/([bdk])['ʼ’]/g, (m, c) => ({ b: "ɓ", d: "ɗ", k: "ƙ" })[c])
    .replace(/['ʼ’]y/g, "ƴ").replace(/['ʼ’]/g, "ʼ").normalize("NFC");
  const L = (c) => !!c && /[\p{L}\p{M}\\ʼ]/u.test(c);
  let out = "", i = 0;
  while (i < s.length) {
    const c = s[i];
    if (L(c)) { let j = i; while (j < s.length && L(s[j])) j++; out += haWord(s.slice(i, j)); i = j; continue; }
    out += /[0-9]/.test(c) ? HA_DIGITS[+c] : (HA_PUNCT[c] || c); i++;
  }
  return out;
}

SCHEMES.hau = { group: "Afrika", label: "Hausa Ajami", type: "hausa", rtl: true, noCase: true, map: Object.assign({}, HA_CONS, HA_VOW) };
REGIONS.find((r) => r.name === "Afrika").ids.push("hau");
SCRIPTGROUPS.find((g) => g.name === "Arabische Schrift").ids.push("hau");
SCRIPT_OF.hau = "Arabische Schrift";
