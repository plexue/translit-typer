/* ---------- Bassa Vah ---------- */
const BV_MAP = {"n": "𖫐", "k": "𖫑", "s": "𖫒", "f": "𖫓", "mb": "𖫔", "ɓ": "𖫔", "ny": "𖫕", "g": "𖫖", "dh": "𖫗", "ɖ": "𖫗", "kp": "𖫘", "j": "𖫙", "xw": "𖫚", "w": "𖫛", "z": "𖫜", "gb": "𖫝", "d": "𖫞", "ch": "𖫟", "c": "𖫟", "hw": "𖫠", "t": "𖫡", "b": "𖫢", "v": "𖫣", "h": "𖫤", "p": "𖫥", "r": "𖫦", "a": "𖫧", "ɔ": "𖫨", "o": "𖫩", "u": "𖫪", "e": "𖫫", "ɛ": "𖫬", "i": "𖫭"};
const BV_KEYS = Object.keys(BV_MAP).sort((a, b) => b.length - a.length);
const BV_TONE = { "\u0301":"\u{16AF0}", "\u0300":"\u{16AF1}", "\u0304":"\u{16AF2}", "\u030C":"\u{16AF3}", "\u0302":"\u{16AF4}" };
SCHEMES.bass = { group:"", label:"Bassa Vah (Bassa)", type:"bassa", map: BV_MAP };
function convertBassa(text) {
  const t = text.normalize("NFD").replace(/[A-ZƐƆƁƉ]/g, c => c.toLowerCase())
    .replace(/e'/g, "ɛ").replace(/o'/g, "ɔ");
  let out = "", i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === "\\") { i++; continue; }
    if (BV_TONE[c]) { out += BV_TONE[c]; i++; continue; }
    const k = BV_KEYS.find(k => t.startsWith(k, i));
    if (k) { out += BV_MAP[k]; i += k.length; continue; }
    out += c; i++;
  }
  return out.normalize("NFC").replace(/\.(?=\s|$)/g, "\u{16AF5}");
}

