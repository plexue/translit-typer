/* ---------- Medefaidrin ---------- */
const MD_KEYS = { m:0, s:1, v:2, w:3, atiu:4, z:5, kp:6, p:7, t:8, g:9, f:10, i:11, k:12, a:13, j:14, e:15,
  b:16, c:17, u:18, yu:19, l:20, q:21, hp:22, ny:23, x:24, d:25, oe:26, n:27, r:28, o:29, ai:30, y:31 };
const MD_SORTED = Object.keys(MD_KEYS).sort((a, b) => b.length - a.length);
SCHEMES.med = { group:"", label:"Medefaidrin", type:"medef",
  map: Object.fromEntries(Object.entries(MD_KEYS).map(([k, i]) => [k, String.fromCodePoint(0x16E60 + i, 0x16E40 + i)])) };
function convertMedef(text) {
  const src = Array.from(text.normalize("NFC"));
  const t = src.map(c => c.toLowerCase());
  let out = "", i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === "\\") { i++; continue; }
    if (/[0-9]/.test(c)) { out += String.fromCodePoint(0x16E80 + Number(c)); i++; continue; }
    const k = MD_SORTED.find(k => k.split("").every((ch, j) => t[i + j] === ch));
    if (k) {
      const upper = src[i] !== t[i];
      out += String.fromCodePoint((upper ? 0x16E40 : 0x16E60) + MD_KEYS[k]);
      i += k.length; continue;
    }
    out += src[i]; i++;
  }
  return out.replace(/,(?=\s|$)/g, "\u{16E97}").replace(/\.(?=\s|$)/g, "\u{16E98}");
}

