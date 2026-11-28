/* ---------- New Tai Lue und Tai Tham ---------- */
const TAI_DATA = {"ntl": {"cons": {"q": "ᦀ", "Q": "ᦁ", "k": "ᦂ", "x": "ᦃ", "ng": "ᦄ", "K": "ᦅ", "X": "ᦆ", "Ng": "ᦇ", "ts": "ᦈ", "s": "ᦉ", "y": "ᦊ", "Ts": "ᦋ", "S": "ᦌ", "Y": "ᦍ", "t": "ᦎ", "th": "ᦏ", "n": "ᦐ", "T": "ᦑ", "Th": "ᦒ", "N": "ᦓ", "p": "ᦔ", "ph": "ᦕ", "m": "ᦖ", "P": "ᦗ", "Ph": "ᦘ", "M": "ᦙ", "f": "ᦚ", "v": "ᦛ", "l": "ᦜ", "F": "ᦝ", "V": "ᦞ", "L": "ᦟ", "h": "ᦠ", "d": "ᦡ", "b": "ᦢ", "H": "ᦣ", "D": "ᦤ", "B": "ᦥ", "kv": "ᦦ", "xv": "ᦧ", "Kv": "ᦨ", "Xv": "ᦩ", "sw": "ᦪ", "Sw": "ᦫ"}, "pre": {"e": "ᦵ", "ae": "ᦶ", "o": "ᦷ", "ay": "ᦺ"}, "post": {"aa": "ᦱ", "ii": "ᦲ", "i": "ᦲ", "u": "ᦳ", "uu": "ᦴ", "oa": "ᦸ", "ue": "ᦹ", "aay": "ᦻ", "uy": "ᦼ", "oy": "ᦽ", "oay": "ᦾ", "uey": "ᦿ", "iy": "ᧀ", "a": ""}, "fin": {"v": "ᧁ", "ng": "ᧂ", "n": "ᧃ", "m": "ᧄ", "k": "ᧅ", "d": "ᧆ", "b": "ᧇ"}, "tone": {"^": "ᧈ", "~": "ᧉ"}, "short": "ᦰ"}, "tth": {"cons": {"k": "ᨠ", "kh": "ᨡ", "kx": "ᨢ", "K": "ᨣ", "Kx": "ᨤ", "Kh": "ᨥ", "ng": "ᨦ", "c": "ᨧ", "ch": "ᨨ", "C": "ᨩ", "S": "ᨪ", "Ch": "ᨫ", "ny": "ᨬ", "tt": "ᨭ", "tth": "ᨮ", "dd": "ᨯ", "ddh": "ᨰ", "nn": "ᨱ", "t": "ᨲ", "th": "ᨳ", "T": "ᨴ", "Th": "ᨵ", "n": "ᨶ", "b": "ᨷ", "p": "ᨸ", "ph": "ᨹ", "f": "ᨺ", "P": "ᨻ", "F": "ᨼ", "Ph": "ᨽ", "m": "ᨾ", "y": "ᩀ", "Y": "ᨿ", "r": "ᩁ", "l": "ᩃ", "w": "ᩅ", "sh": "ᩆ", "ss": "ᩇ", "s": "ᩈ", "h": "ᩉ", "H": "ᩌ", "ll": "ᩊ", "q": "ᩋ"}, "vow": {"a": "ᩡ", "aa": "ᩣ", "aA": "ᩤ", "a'": "ᩢ", "i": "ᩥ", "ii": "ᩦ", "ue": "ᩧ", "uue": "ᩨ", "u": "ᩩ", "uu": "ᩪ", "o": "ᩫ", "oa": "ᩬ", "oA": "ᩳ", "oy": "ᩭ", "e": "ᩮ", "ae": "ᩯ", "oo": "ᩰ", "ai": "ᩱ", "ay": "ᩲ"}, "sign": {"^": "᩵", "~": "᩶", "^^": "᩷", "~~": "᩸", "@": "ᩴ", "*r": "ᩕ", "*l": "ᩖ"}, "sakot": "᩠", "dig": 6800}};
const NTL = TAI_DATA.ntl, TTH = TAI_DATA.tth;
NTL.ckeys = Object.keys(NTL.cons).sort(byLen);
NTL.vkeys = Object.keys(Object.assign({}, NTL.pre, NTL.post)).sort(byLen);
NTL.fkeys = Object.keys(NTL.fin).sort(byLen);
TTH.ckeys = Object.keys(TTH.cons).sort(byLen);
TTH.vkeys = Object.keys(TTH.vow).sort(byLen);
TTH.skeys = Object.keys(TTH.sign).sort(byLen);
SCHEMES.ntl = { group:"", label:"New Tai Lue (Tai Lü)", type:"ntl",
  map: Object.assign({}, NTL.cons, NTL.fin, NTL.tone) };
SCHEMES.tth = { group:"", label:"Tai Tham (Lanna)", type:"tham",
  map: Object.assign({}, TTH.cons, TTH.sign, { "_":TTH.sakot }) };

function convertNTL(text) {
  const t = Array.from(text.normalize("NFC"));
  const at = (list, j) => list.find(k => k.split("").every((ch, n) => t[j + n] === ch));
  const vowelAt = (j) => at(NTL.vkeys, j);
  let out = "", i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === "\\") { i++; continue; }
    if (NTL.tone[c]) { out += NTL.tone[c]; i++; continue; }
    if (/[0-9]/.test(c)) { out += String.fromCharCode(0x19D0 + Number(c)); i++; continue; }
    const k = at(NTL.ckeys, i);
    const v0 = !k ? vowelAt(i) : undefined;
    if (!k && !v0) { out += c; i++; continue; }
    let cons, j = i;
    if (k) { cons = NTL.cons[k]; j += k.length; } else cons = NTL.cons.q;
    let pre = "", post = "";
    const v = vowelAt(j);
    if (v) {
      if (NTL.pre[v] !== undefined) pre = NTL.pre[v]; else post = NTL.post[v];
      j += v.length;
    }
    let fin = "";
    const f = at(NTL.fkeys, j);
    if (f && !vowelAt(j + f.length)) { fin = NTL.fin[f]; j += f.length; }
    out += pre + cons + post + fin;
    i = j;
  }
  return out;
}

function convertTham(text) {
  const t = Array.from(text.normalize("NFC"));
  const at = (list, j) => list.find(k => k.split("").every((ch, n) => t[j + n] === ch));
  let out = "", i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === "\\") { i++; continue; }
    const s = at(TTH.skeys, i);
    if (s) { out += TTH.sign[s]; i += s.length; continue; }
    if (c === "_") {
      const k = at(TTH.ckeys, i + 1);
      if (k) { out += TTH.sakot + TTH.cons[k]; i += 1 + k.length; continue; }
      out += TTH.sakot; i++; continue;
    }
    if (/[0-9]/.test(c)) { out += String.fromCharCode(TTH.dig + Number(c)); i++; continue; }
    const k = at(TTH.ckeys, i);
    if (k) { out += TTH.cons[k]; i += k.length; continue; }
    const v = at(TTH.vkeys, i);
    if (v) { out += TTH.vow[v]; i += v.length; continue; }
    out += c; i++;
  }
  return out;
}

