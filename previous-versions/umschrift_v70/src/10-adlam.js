/* ---------- Adlam (rechts nach links) ---------- */
const AD_KEYS = { a:0, d:1, l:2, m:3, b:4, s:5, p:6, bh:7, "ɓ":7, r:8, e:9, f:10, i:11, o:12, dh:13, "ɗ":13,
  yh:14, "ƴ":14, w:15, n:16, k:17, y:18, u:19, j:20, c:21, ch:21, h:22, q:23, g:24, ny:25, "ɲ":25,
  t:26, nh:27, "ŋ":27, v:28, kh:29, gb:30, z:31, kp:32, sh:33 };
const AD_SORTED = Object.keys(AD_KEYS).sort((a, b) => b.length - a.length);
const AD_VOWELS = { a:0x1E944, e:0x1E945, i:0x1E945, o:0x1E945, u:0x1E945 };
SCHEMES.adlm = { group:"", label:"Adlam (Fulfulde)", type:"adlam", rtl:true,
  map: Object.fromEntries(Object.entries(AD_KEYS).map(([k, i]) => [k, String.fromCodePoint(0x1E900 + i, 0x1E922 + i)])) };
function convertAdlam(text) {
  const src = text.normalize("NFC");
  const t = Array.from(src).map(c => c.toLowerCase()).join("");
  const srcA = Array.from(src), tA = Array.from(t);
  let out = "", i = 0;
  while (i < tA.length) {
    const c = tA[i];
    if (c === "\\") { i++; continue; }
    if (/[0-9]/.test(c)) { out += String.fromCodePoint(0x1E950 + Number(c)); i++; continue; }
    const k = AD_SORTED.find(k => { const a = Array.from(k); return a.every((ch, j) => tA[i + j] === ch); });
    if (k) {
      const n = Array.from(k).length, idx = AD_KEYS[k];
      const upper = srcA[i] !== srcA[i].toLowerCase();
      out += String.fromCodePoint((upper ? 0x1E900 : 0x1E922) + idx);
      i += n;
      if (n === 1 && AD_VOWELS[k] && tA[i] === k) { out += String.fromCodePoint(AD_VOWELS[k]); i++; }
      continue;
    }
    out += srcA[i]; i++;
  }
  return out;
}

