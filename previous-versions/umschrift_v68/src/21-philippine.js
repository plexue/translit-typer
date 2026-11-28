/* ---------- Philippinische Schriften ---------- */
const PH_DATA = {"bay": {"cons": {"k": "ᜃ", "g": "ᜄ", "ng": "ᜅ", "t": "ᜆ", "d": "ᜇ", "n": "ᜈ", "p": "ᜉ", "b": "ᜊ", "m": "ᜋ", "y": "ᜌ", "r": "ᜍ", "l": "ᜎ", "w": "ᜏ", "s": "ᜐ", "h": "ᜑ"}, "vow": {"a": "ᜀ", "i": "ᜁ", "u": "ᜂ"}, "si": "ᜒ", "su": "ᜓ", "kill": "᜕"}, "hnn": {"cons": {"k": "ᜣ", "g": "ᜤ", "ng": "ᜥ", "t": "ᜦ", "d": "ᜧ", "n": "ᜨ", "p": "ᜩ", "b": "ᜪ", "m": "ᜫ", "y": "ᜬ", "r": "ᜭ", "l": "ᜮ", "w": "ᜯ", "s": "ᜰ", "h": "ᜱ"}, "vow": {"a": "ᜠ", "i": "ᜡ", "u": "ᜢ"}, "si": "ᜲ", "su": "ᜳ", "kill": "᜴"}, "buh": {"cons": {"k": "ᝃ", "g": "ᝄ", "ng": "ᝅ", "t": "ᝆ", "d": "ᝇ", "n": "ᝈ", "p": "ᝉ", "b": "ᝊ", "m": "ᝋ", "y": "ᝌ", "r": "ᝍ", "l": "ᝎ", "w": "ᝏ", "s": "ᝐ", "h": "ᝑ"}, "vow": {"a": "ᝀ", "i": "ᝁ", "u": "ᝂ"}, "si": "ᝒ", "su": "ᝓ", "kill": ""}, "tbw": {"cons": {"k": "ᝣ", "g": "ᝤ", "ng": "ᝥ", "t": "ᝦ", "d": "ᝧ", "n": "ᝨ", "p": "ᝩ", "b": "ᝪ", "m": "ᝫ", "y": "ᝬ", "r": "ᝧ", "l": "ᝮ", "w": "ᝯ", "s": "ᝰ", "h": null}, "vow": {"a": "ᝠ", "i": "ᝡ", "u": "ᝢ"}, "si": "ᝲ", "su": "ᝳ", "kill": ""}};
const PH_LABEL = { bay:"Baybayin (Tagalog)", hnn:"Hanunó'o (Mangyan)", buh:"Buhid (Mangyan)", tbw:"Tagbanwa" };
const PH_ALIAS = { c:"k", q:"k", f:"p", v:"b", z:"s" };
for (const id in PH_DATA) {
  const d = PH_DATA[id], map = {};
  for (const c in d.cons) for (const v of ["a", "i", "u"]) {
    if (!d.cons[c]) continue;
    map[c + (v === "a" ? "a" : v)] = d.cons[c] + (v === "i" ? d.si : v === "u" ? d.su : "");
  }
  map.a = d.vow.a; map.i = d.vow.i; map.u = d.vow.u;
  map.e = d.vow.i; map.o = d.vow.u;
  SCHEMES[id] = Object.assign({ group:"", label:PH_LABEL[id], type:"phil", map }, d);
}
function convertPhil(text, id) {
  const d = SCHEMES[id];
  const t = Array.from(text.normalize("NFC").toLowerCase().replace(/ñ/g, "ny"));
  const isV = (c) => !!c && "aeiou".includes(c);
  const vsign = (v) => (v === "i" || v === "e") ? d.si : (v === "o" || v === "u") ? d.su : "";
  const vlet = (v) => (v === "i" || v === "e") ? d.vow.i : (v === "o" || v === "u") ? d.vow.u : d.vow.a;
  let out = "", i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === "\\") { i++; continue; }
    if (isV(c)) { out += vlet(c); i++; continue; }
    let key = null;
    if (c === "n" && t[i + 1] === "g") key = "ng";
    else if (d.cons[c] !== undefined) key = c;
    else if (PH_ALIAS[c]) key = PH_ALIAS[c];
    if (key === null) {
      if (c === ",") out += "\u1735";
      else if (c === "." && (!t[i + 1] || /\s/.test(t[i + 1]))) out += "\u1736";
      else out += c;
      i++; continue;
    }
    i += (key === "ng" && c === "n") ? 2 : 1;
    const letter = d.cons[key];
    if (letter === null) continue;
    if (key === "n" && t[i] === "y" && isV(t[i + 1])) { out += letter; continue; }
    if (isV(t[i])) { out += letter + vsign(t[i]); i++; }
    else if (d.kill) out += letter + d.kill;
  }
  return out;
}

