/* ---------- IPA aus X-SAMPA: Eingabe in X-SAMPA (J. C. Wells), Ausgabe in IPA ---------- */
const XS_BASE = {
  a: 'a', b: 'b', 'b_<': 'ɓ', c: 'c', d: 'd', 'd`': 'ɖ', 'd_<': 'ɗ', e: 'e', f: 'f', g: 'ɡ', 'g_<': 'ɠ', h: 'h', 'h\\': 'ɦ',
  i: 'i', j: 'j', 'j\\': 'ʝ', k: 'k', l: 'l', 'l`': 'ɭ', 'l\\': 'ɺ', m: 'm', n: 'n', 'n`': 'ɳ', o: 'o', p: 'p', 'p\\': 'ɸ',
  q: 'q', r: 'r', 'r`': 'ɽ', 'r\\': 'ɹ', 'r\\`': 'ɻ', s: 's', 's`': 'ʂ', 's\\': 'ɕ', t: 't', 't`': 'ʈ', u: 'u', v: 'v',
  'v\\': 'ʋ', w: 'w', x: 'x', 'x\\': 'ɧ', y: 'y', z: 'z', 'z`': 'ʐ', 'z\\': 'ʑ',
  A: 'ɑ', B: 'β', 'B\\': 'ʙ', C: 'ç', D: 'ð', E: 'ɛ', F: 'ɱ', G: 'ɣ', 'G\\': 'ɢ', 'G\\_<': 'ʛ', H: 'ɥ', 'H\\': 'ʜ',
  I: 'ɪ', 'I\\': 'ᵻ', J: 'ɲ', 'J\\': 'ɟ', 'J\\_<': 'ʄ', K: 'ɬ', 'K\\': 'ɮ', L: 'ʎ', 'L\\': 'ʟ', M: 'ɯ', 'M\\': 'ɰ',
  N: 'ŋ', 'N\\': 'ɴ', O: 'ɔ', 'O\\': 'ʘ', P: 'ʋ', Q: 'ɒ', R: 'ʁ', 'R\\': 'ʀ', S: 'ʃ', T: 'θ', U: 'ʊ', 'U\\': 'ᵿ',
  V: 'ʌ', W: 'ʍ', X: 'χ', 'X\\': 'ħ', Y: 'ʏ', Z: 'ʒ',
  '.': '.', '"': 'ˈ', '%': 'ˌ', "'": 'ʲ', ':': 'ː', ':\\': 'ˑ', '@': 'ə', '@\\': 'ɘ', '@`': 'ɚ',
  '{': 'æ', '}': 'ʉ', '1': 'ɨ', '2': 'ø', '3': 'ɜ', '3\\': 'ɞ', '4': 'ɾ', '5': 'ɫ', '6': 'ɐ', '7': 'ɤ', '8': 'ɵ', '9': 'œ',
  '&': 'ɶ', '?': 'ʔ', '?\\': 'ʕ', '<\\': 'ʢ', '>\\': 'ʡ', '^': 'ꜛ', '!': 'ꜜ', '!\\': 'ǃ',
  '|': '|', '|\\': 'ǀ', '||': '‖', '|\\|\\': 'ǁ', '=\\': 'ǂ', '-\\': '‿'
};
const XS_DIAC = {
  '_"': '\u0308', '_+': '\u031F', '_-': '\u0320', '_/': '\u030C', '_R': '\u030C', '_0': '\u0325', '=': '\u0329', '_=': '\u0329',
  '_>': '\u02BC', '_?\\': '\u02E4', '_\\': '\u0302', '_F': '\u0302', '_^': '\u032F', '_}': '\u031A', '`': '\u02DE',
  '~': '\u0303', '_~': '\u0303', '_A': '\u0318', '_a': '\u033A', '_B': '\u030F', '_B_L': '\u1DC5', '_c': '\u031C',
  '_d': '\u032A', '_e': '\u0334', '_G': '\u02E0', '_H': '\u0301', '_H_T': '\u1DC4', '_h': '\u02B0', '_j': '\u02B2',
  '_k': '\u0330', '_L': '\u0300', '_l': '\u02E1', '_M': '\u0304', '_m': '\u033B', '_N': '\u033C', '_n': '\u207F',
  '_O': '\u0339', '_o': '\u031E', '_q': '\u0319', '_r': '\u031D', '_R_F': '\u1DC8', '_T': '\u030B', '_t': '\u0324',
  '_v': '\u032C', '_w': '\u02B7', '_X': '\u0306', '_x': '\u033D'
};
const XS_TONELETTER = { T: '\u02E5', H: '\u02E6', M: '\u02E7', L: '\u02E8', B: '\u02E9' };
const XS_PROSODY = { '<R>': '\u2197', '</>': '\u2197', '<F>': '\u2198', '<\\>': '\u2198', '<^>': 'ꜛ', '<!>': 'ꜜ' };
const XS_ALL = Object.assign({ '-': '' }, XS_BASE, XS_DIAC, XS_PROSODY);
const XS_KEYS = Object.keys(XS_ALL).sort((a, b) => b.length - a.length);
function convertXsampa(text) {
  let out = '', i = 0;
  while (i < text.length) {
    if (text[i] === '<') {
      const m = /^<([TMHLB]+)>/.exec(text.slice(i, i + 40));
      if (m) { out += Array.from(m[1], (c) => XS_TONELETTER[c]).join(''); i += m[0].length; continue; }
    }
    let hit = null;
    for (const k of XS_KEYS) if (text.startsWith(k, i)) { hit = k; break; }
    if (hit !== null) { out += XS_ALL[hit]; i += hit.length; continue; }
    if (text[i] === '_' && /[1-6]/.test(text[i + 1] || '')) { out += text.substr(i, 2); i += 2; continue; }
    if (text[i] === '_' && /[A-Za-z]/.test(text[i + 1] || '')) { out += '\u0361'; i++; continue; }
    out += text[i++];
  }
  return out;
}
const XS_MAP = {};
(() => {
  const show = (v) => /\p{M}/u.test(v) ? '\u25CC' + v : v;
  for (const src of [XS_BASE, XS_DIAC, XS_PROSODY]) for (const k of Object.keys(src)) XS_MAP[k] = show(src[k]);
  for (const k of Object.keys(XS_TONELETTER)) XS_MAP['<' + k + '>'] = XS_TONELETTER[k];
})();
SCHEMES.xs = { group: '', label: 'IPA (Eingabe in X-SAMPA)', type: 'xsampa', noCase: true, latinOut: true, map: XS_MAP };
REGIONS.push({ name: 'Phonetik', ids: ['xs'] });
SCHEMES.xs.group = 'Phonetik';
SCRIPTGROUPS.find((g) => g.name === 'Weitere Schriften').ids.push('xs');
SCRIPT_OF.xs = 'Weitere Schriften';

