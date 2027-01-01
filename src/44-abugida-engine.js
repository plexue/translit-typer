const isUpper  = c => c !== c.toLowerCase();
const isLetter = c => c.toLowerCase() !== c.toUpperCase();

const ASPIRATE_OF = { kh:"k", gh:"g", chh:"ch", Ch:"ch", jh:"j", Th:"T", Dh:"D", th:"t", dh:"d", ph:"p", bh:"b" };
const SHORT_VOWEL = new Set(["a", "i", "u"]);

function convertAbugida(text, id) {
  const s = SCHEMES[id], keys = keysOf[id];
  let out = "", pending = false, i = 0, lastShort = false, lastKey = null, lastStr = "";
  const inRange = (ch) => {
    if (!ch) return false;
    const n = ch.charCodeAt(0);
    return n >= s.range[0] && n <= s.range[1];
  };
  const closeWord = () => {
    if (pending && s.finalVirama) out += s.virama;
    pending = false; lastKey = null;
  };

  while (i < text.length) {
    const ch = text[i];
    if (ch === "\\") { pending = false; lastKey = null; i++; continue; }

    let hit = null;
    for (const k of keys) if (text.startsWith(k, i)) { hit = k; break; }
    if (!hit && s.dig != null && ch >= "0" && ch <= "9") { closeWord(); out += String.fromCodePoint(s.dig + (ch.charCodeAt(0) - 48)); i++; continue; }
    if (!hit) { closeWord(); out += ch; i++; continue; }
    i += hit.length;

    if (hit === "^") {
      if (pending) { out += s.virama; pending = false; }
      lastKey = null;
      continue;
    }
    if (s.cons[hit] !== undefined) {
      let str = s.cons[hit];
      const doubled = pending && s.addak && lastKey &&
        (lastKey === hit || ASPIRATE_OF[hit] === lastKey) &&
        out.length > lastStr.length && inRange(out.charAt(out.length - lastStr.length - 1));
      if (doubled) {
        out = out.slice(0, out.length - lastStr.length) + s.addak + str;
        lastKey = hit; lastStr = str; lastShort = true;
        continue;
      }
      if (pending) {
        out += s.virama;
        if (s.conjAlt[hit]) str = s.conjAlt[hit];
      }
      out += str;
      pending = true; lastKey = hit; lastStr = str; lastShort = true;
      continue;
    }
    lastKey = null;
    if (s.vow[hit]) {
      const [independent, matra] = s.vow[hit];
      if (pending) { out += matra; pending = false; }
      else out += independent;
      lastShort = SHORT_VOWEL.has(hit);
      continue;
    }
    if (s.signs[hit] !== undefined) {
      if (s.startAlt[hit] && !inRange(out.slice(-1))) {
        if (pending) out += s.virama;
        out += s.startAlt[hit];
        pending = true; lastKey = hit; lastStr = s.startAlt[hit]; lastShort = true;
        continue;
      }
      const useTippi = s.tippi && (hit === ".n" || hit === "M") && (pending || lastShort);
      pending = false;
      out += useTippi ? s.tippi : s.signs[hit];
      continue;
    }
    closeWord();
    out += s.punct[hit];
  }
  closeWord();
  return out;
}

