/* ---------- Javanisch, Balinesisch, Sundanesisch, Rejang, Lontara ---------- */
const NU_DATA = {"jv": {"cons": {"k": "ꦏ", "g": "ꦒ", "ng": "ꦔ", "c": "ꦕ", "j": "ꦗ", "ny": "ꦚ", "t": "ꦠ", "d": "ꦢ", "n": "ꦤ", "p": "ꦥ", "b": "ꦧ", "m": "ꦩ", "y": "ꦪ", "r": "ꦫ", "l": "ꦭ", "w": "ꦮ", "s": "ꦱ", "h": "ꦲ", "dh": "ꦝ", "th": "ꦛ"}, "murda": {"k": "ꦑ", "g": "ꦓ", "c": "ꦖ", "ny": "ꦘ", "t": "ꦡ", "n": "ꦟ", "p": "ꦦ", "b": "ꦨ", "s": "ꦯ"}, "ind": {"a": "ꦄ", "i": "ꦆ", "u": "ꦈ", "é": "ꦌ", "o": "ꦎ", "ai": "ꦍ", "ii": "ꦇ"}, "sign": {"i": "ꦶ", "ii": "ꦷ", "u": "ꦸ", "uu": "ꦹ", "é": "ꦺ", "o": "ꦺꦴ", "e": "ꦼ", "aa": "ꦴ", "ai": "ꦻ"}, "fin": {"ng": "ꦁ", "r": "ꦂ", "h": "ꦃ"}, "vir": "꧀", "med": {"y": "ꦾ", "r": "ꦿ"}, "dig": 43472, "punct": {",": "꧈", ".": "꧉"}, "indE": ["ꦄ", "ꦼ"]}, "ban": {"cons": {"k": "ᬓ", "g": "ᬕ", "ng": "ᬗ", "c": "ᬘ", "j": "ᬚ", "ny": "ᬜ", "t": "ᬢ", "d": "ᬤ", "n": "ᬦ", "p": "ᬧ", "b": "ᬩ", "m": "ᬫ", "y": "ᬬ", "r": "ᬭ", "l": "ᬮ", "w": "ᬯ", "s": "ᬲ", "h": "ᬳ", "kh": "ᬔ", "gh": "ᬖ", "ch": "ᬙ", "jh": "ᬛ", "th": "ᬣ", "dh": "ᬥ", "ph": "ᬨ", "bh": "ᬪ", "ś": "ᬰ", "ṣ": "ᬱ", "ṭ": "ᬝ", "ḍ": "ᬟ", "ṇ": "ᬡ"}, "murda": {}, "ind": {"a": "ᬅ", "aa": "ᬆ", "i": "ᬇ", "ii": "ᬈ", "u": "ᬉ", "uu": "ᬊ", "é": "ᬏ", "ai": "ᬐ", "o": "ᬑ"}, "sign": {"aa": "ᬵ", "i": "ᬶ", "ii": "ᬷ", "u": "ᬸ", "uu": "ᬹ", "é": "ᬾ", "ai": "ᬿ", "o": "ᭀ", "e": "ᭂ"}, "fin": {"ng": "ᬂ", "r": "ᬃ", "h": "ᬄ"}, "vir": "᭄", "med": {}, "dig": 6992, "punct": {",": "᭞", ".": "᭟"}, "indE": ["ᬅ", "ᭂ"]}, "sun": {"cons": {"k": "ᮊ", "g": "ᮌ", "ng": "ᮍ", "c": "ᮎ", "j": "ᮏ", "ny": "ᮑ", "t": "ᮒ", "d": "ᮓ", "n": "ᮔ", "p": "ᮕ", "b": "ᮘ", "m": "ᮙ", "y": "ᮚ", "r": "ᮛ", "l": "ᮜ", "w": "ᮝ", "s": "ᮞ", "h": "ᮠ", "q": "ᮋ", "f": "ᮖ", "v": "ᮗ", "z": "ᮐ", "x": "ᮟ", "kh": "ᮮ", "sy": "ᮯ"}, "murda": {}, "ind": {"a": "ᮃ", "i": "ᮄ", "u": "ᮅ", "é": "ᮆ", "o": "ᮇ", "e": "ᮈ", "eu": "ᮉ"}, "sign": {"i": "ᮤ", "u": "ᮥ", "é": "ᮦ", "o": "ᮧ", "e": "ᮨ", "eu": "ᮩ"}, "fin": {"ng": "ᮀ", "r": "ᮁ", "h": "ᮂ"}, "vir": "᮪", "med": {"y": "ᮡ", "r": "ᮢ", "l": "ᮣ"}, "dig": 7088, "punct": {}}};
const nuPoints = (start, keys) => { const o = {}; keys.forEach((k, i) => { if (k) o[k] = String.fromCodePoint(start + i); }); return o; };
NU_DATA.rej = { cons: nuPoints(0xA930, ["k", "g", "ng", "t", "d", "n", "p", "b", "m", "c", "j", "ny", "s", "r", "l", "y", "w", "h", "mb", "ngg", "nd", "nj"]), murda: {}, ind: { a: "\uA946" }, sign: { i: "\uA947", u: "\uA948", e: "\uA949", "é": "\uA949", o: "\uA94B", ai: "\uA94A", au: "\uA94C", eu: "\uA94D", ea: "\uA94E" }, fin: { ng: "\uA94F", n: "\uA950", r: "\uA951", h: "\uA952" }, vir: "\uA953", med: {}, dig: null, punct: {} };
NU_DATA.bug = { cons: nuPoints(0x1A00, ["k", "g", "ng", "ngk", "p", "b", "m", "mp", "t", "d", "n", "nr", "c", "j", "ny", "nc", "y", "r", "l", "w", "s", null, "h"]), murda: {}, ind: { a: "\u1A15" }, sign: { i: "\u1A17", u: "\u1A18", "é": "\u1A19", o: "\u1A1A", e: "\u1A1B" }, fin: {}, vir: "", dropCoda: true, med: {}, dig: null, punct: { ",": "\u1A1E", ".": "\u1A1E" } };
const NU_LABEL = { jv:"Javanisch (Hanacaraka)", ban:"Balinesisch", sun:"Sundanesisch", rej:"Rejang", bug:"Lontara (Bugis)" };
const NU_ALL = ["au","ea","eu","ai","aa","ii","uu","ā","ī","ū","a","i","u","é","è","ê","e","o"];
const NU_NORM = { "ā":"aa", "ī":"ii", "ū":"uu", "è":"é", "ê":"e" };
for (const id in NU_DATA) {
  const d = NU_DATA[id];
  d.ckeys = Object.keys(d.cons).sort(byLen);
  d.vtoks = NU_ALL.filter(v => {
    const n = NU_NORM[v] || v;
    return n === "a" || d.sign[n] !== undefined || (n === "e" && d.indE);
  });
  const map = {};
  for (const k in d.cons) map[k + "a"] = d.cons[k];
  for (const v in d.ind) map[v] = d.ind[v];
  for (const k of ["k", "t", "p", "s"]) if (d.cons[k]) for (const v in d.sign) map[k + v] = d.cons[k] + d.sign[v];
  SCHEMES[id] = { group:"", label:NU_LABEL[id], type:"nusa", map };
}
function convertNusa(text, id) {
  const d = NU_DATA[id];
  const src = Array.from(text.normalize("NFC"));
  const t = src.map(c => c.toLowerCase());
  const isUp = (i) => src[i] !== t[i];
  const vowelAt = (j) => d.vtoks.find(v => v.split("").every((ch, n) => t[j + n] === ch));
  const medAt = (j) => d.med[t[j]] !== undefined && vowelAt(j + 1) !== undefined;
  const vsign = (v) => { const n = NU_NORM[v] || v; return n === "a" ? "" : (d.sign[n] || ""); };
  let out = "", i = 0, prevSyl = false;
  while (i < t.length) {
    const c = t[i];
    if (c === "\\") { i++; prevSyl = false; continue; }
    const v = vowelAt(i);
    if (v) {
      const n = NU_NORM[v] || v;
      if (d.ind[n]) out += d.ind[n];
      else if (n === "e" && d.indE) out += d.indE.join("");
      else out += (d.ind.a || "") + (d.sign[n] || "");
      i += v.length; prevSyl = true; continue;
    }
    const key = d.ckeys.find(k => k.split("").every((ch, n) => t[i + n] === ch));
    if (key) {
      let j = i + key.length;
      if (d.fin[key] && prevSyl && !vowelAt(j) && !medAt(j)) { out += d.fin[key]; i = j; prevSyl = false; continue; }
      const letter = (isUp(i) && d.murda[key]) ? d.murda[key] : d.cons[key];
      let med = "";
      if (medAt(j)) { med = d.med[t[j]]; j++; }
      const w = vowelAt(j);
      if (w) { out += letter + med + vsign(w); i = j + w.length; prevSyl = true; }
      else if (d.dropCoda) { i = j; prevSyl = false; }
      else { out += letter + d.vir; i = j; prevSyl = false; }
      continue;
    }
    prevSyl = false;
    if (d.dig != null && /[0-9]/.test(c)) { out += String.fromCodePoint(d.dig + Number(c)); i++; continue; }
    if (d.punct[c] && (c === "," || !t[i + 1] || /\s/.test(t[i + 1]))) { out += d.punct[c]; i++; continue; }
    out += src[i]; i++;
  }
  return out;
}

