const VI_VOW = "aăâeêioôơuưy";
const LETTER_RE = /\p{L}/u;

function renderViWord(word, tone) {
  const n = word.length;
  const isV = (i) => {
    const b = word[i].b;
    if (!VI_VOW.includes(b)) return false;
    if (b === "u" && i > 0 && word[i-1].b === "q") return false;
    if (b === "i" && i > 0 && word[i-1].b === "g" && i + 1 < n && VI_VOW.includes(word[i+1].b)) return false;
    return true;
  };
  let tIdx = -1;
  if (tone) {
    let s = -1, e = -1;
    for (let i = 0; i < n; i++) {
      if (isV(i)) { if (s < 0) s = i; e = i; }
      else if (s >= 0) break;
    }
    if (s >= 0) {
      const marked = [];
      for (let i = s; i <= e; i++) if ("ăâêôơư".includes(word[i].b)) marked.push(i);
      if (marked.length) tIdx = marked[marked.length - 1];
      else if (e === s) tIdx = s;
      else if (e - s === 1) {
        if (e < n - 1) tIdx = e;
        else tIdx = ["oa","oe","uy"].includes(word[s].b + word[e].b) ? e : s;
      } else tIdx = s + 1;
    }
  }
  let out = "";
  for (let i = 0; i < n; i++) {
    let ch = word[i].up ? word[i].b.toUpperCase() : word[i].b;
    if (i === tIdx) ch += TONES[tone];
    out += ch;
  }
  return out.normalize("NFC");
}

function convertTelex(text) {
  let out = "", word = [], tone = "", i = 0;
  const flush = () => { if (word.length) out += renderViWord(word, tone); word = []; tone = ""; };
  const hasV = () => word.some(w => VI_VOW.includes(w.b));
  const lastV = () => {
    for (let k = word.length - 1; k >= 0; k--) if (VI_VOW.includes(word[k].b)) return k;
    return -1;
  };
  const lit = (c) => word.push({ b: c.toLowerCase(), up: c !== c.toLowerCase() });

  while (i < text.length) {
    const c = text[i], lc = c.toLowerCase(), up = c !== lc;

    if (c === "\\") {
      i++;
      if (i < text.length) {
        const d = text[i];
        if (LETTER_RE.test(d)) lit(d); else { flush(); out += d; }
        i++;
      }
      continue;
    }
    if (!LETTER_RE.test(c)) { flush(); out += c; i++; continue; }
    i++;

    if ("sfrxjz".includes(lc) && hasV()) {
      if (lc === "z") { if (tone) { tone = ""; continue; } lit(c); continue; }
      if (tone === lc) { tone = ""; lit(c); continue; }
      tone = lc; continue;
    }
    if (lc === "w") {
      const li = lastV();
      if (li >= 0) {
        const v = word[li].b;
        if (v === "a") { word[li].b = "ă"; continue; }
        if (v === "o") {
          if (li > 0 && (word[li-1].b === "u" || word[li-1].b === "ư")) { word[li-1].b = "ư"; word[li].b = "ơ"; }
          else word[li].b = "ơ";
          continue;
        }
        if (v === "u") { word[li].b = "ư"; continue; }
        if (v === "ă" || v === "ơ" || v === "ư") {
          word[li].b = { "ă":"a", "ơ":"o", "ư":"u" }[v];
          lit(c); continue;
        }
      }
      word.push({ b:"ư", up }); continue;
    }
    if (lc === "d" && word.length && word[word.length-1].b === "d") { word[word.length-1].b = "đ"; continue; }
    if (lc === "d" && word.length && word[word.length-1].b === "đ") { word[word.length-1].b = "d"; lit(c); continue; }
    if ("aeo".includes(lc) && word.length) {
      const last = word[word.length-1], mod = { a:"â", e:"ê", o:"ô" }[lc];
      if (last.b === lc) { last.b = mod; continue; }
      if (last.b === mod) { last.b = lc; lit(c); continue; }
    }
    word.push({ b: lc, up });
  }
  flush();
  return out;
}

