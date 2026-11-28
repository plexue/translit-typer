/* ---------- Belarussisch in arabischer Schrift (Kitab, Arabica): Eingabe in der Łacinka ---------- */
const KT_PLAIN = { b: 'ب', p: 'پ', f: 'ف', m: 'م', l: 'ل', 'ł': 'ل', n: 'ن', 'ń': 'ن', r: 'ر', h: 'ه', g: 'غ', ch: 'ح',
  'č': 'چ', 'š': 'ش', 'ž': 'ژ', 'dž': 'ج', d: 'د', dz: 'ࢮ', 'dź': 'ࢮ', v: 'و', w: 'و', 'ŭ': 'و',
  'ś': 'ث', 'ź': 'ز', 'ć': 'س', tj: 'ت', kj: 'ك', j: 'ی', y: 'ی', o: 'و', u: 'و', "'": 'ع', '\u2019': 'ع' };
const KT_PAIR = { z: ['ض', 'ز'], s: ['ص', 'ث'], t: ['ط', 'ت'], c: ['ࢯ', 'س'], k: ['ق', 'ك'] };
const KT_DIGRAPHS = ['dž', 'dź', 'dz', 'ch', 'tj', 'kj'];
const KT_VOWELS = 'aeiouy';
function ktUnits(w) {
  const us = []; let sep = false;
  for (let i = 0; i < w.length;) {
    if (w[i] === '\\') { sep = true; i++; continue; }
    const two = w.substr(i, 2);
    const u = KT_DIGRAPHS.includes(two) ? two : w[i];
    us.push({ u, sep }); sep = false; i += u.length;
  }
  return us;
}
function ktWord(w) {
  const us = ktUnits(w);
  let out = '';
  us.forEach((x, k) => {
    const u = x.u, prev = us[k - 1], next = us[k + 1];
    const nextU = next && !next.sep ? next.u : '';
    if (u === 'a' || u === 'e') { out += (k === 0 || x.sep) ? 'ا' : ''; return; }
    if (u === 'i') {
      const soft = prev && !x.sep && !KT_VOWELS.includes(prev.u) && prev.u !== 'j' && prev.u !== "'" && nextU !== '' && 'aeou'.includes(nextU);
      out += soft ? '' : 'ی'; return;
    }
    if (Object.prototype.hasOwnProperty.call(KT_PAIR, u)) { out += KT_PAIR[u][nextU === 'i' ? 1 : 0]; return; }
    out += Object.prototype.hasOwnProperty.call(KT_PLAIN, u) ? KT_PLAIN[u] : u;
  });
  return out;
}
function convertKitab(text) {
  const DIG = '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669';
  const PUNCT = { ',': '\u060C', ';': '\u061B', '?': '\u061F' };
  const parts = text.normalize('NFC').split(/([\p{L}\p{M}'\u2019`\\]+)/u);
  return parts.map((p, n) => n % 2 ? ktWord(p.toLowerCase())
    : p.replace(/[0-9]/g, d => DIG[+d]).replace(/[,;?]/g, c => PUNCT[c])).join('');
}
const KT_KEYS = ['b', 'p', 'v', 'f', 'm', 'l', 'ł', 'n', 'ń', 'r', 'h', 'g', 'ch', 'č', 'š', 'ž', 'dž', 'd', 'dz', 'dź',
  'z', 'ź', 's', 'ś', 't', 'tj', 'c', 'ć', 'k', 'kj', 'j', 'ŭ', "'", 'a', 'e', 'i', 'o', 'u', 'y', 'ja', 'je', 'ju', 'jo'];
SCHEMES.bear = { group: '', label: 'Belarussisch-Arabisch (Kitab)', type: 'kitab', rtl: true, noCase: true,
  map: Object.fromEntries(KT_KEYS.map(k => [k, ktWord(k)])) };

