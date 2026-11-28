/* ---------- Ottomanisches Türkisch: Umschrift (ota) und modernes Türkisch (otm) ---------- */
const OT_CONS = {
  b: 'ب', p: 'پ', t: 'ت', 'ṡ': 'ث', 's_': 'ث', c: 'ج', 'ç': 'چ', 'ḥ': 'ح', 'h.': 'ح', 'ḫ': 'خ', x: 'خ',
  d: 'د', 'ẕ': 'ذ', 'z_': 'ذ', r: 'ر', z: 'ز', j: 'ژ', s: 'س', 'ş': 'ش', 'ṣ': 'ص', 's.': 'ص',
  'ḍ': 'ض', 'ż': 'ض', 'd.': 'ض', 'ṭ': 'ط', 't.': 'ط', 'ẓ': 'ظ', 'z.': 'ظ', 'ʿ': 'ع', '`': 'ع',
  'ġ': 'غ', 'ğ': 'غ', f: 'ف', 'ḳ': 'ق', 'k.': 'ق', q: 'ق', k: 'ك', g: 'گ', 'ñ': 'ڭ', 'n~': 'ڭ',
  l: 'ل', m: 'م', n: 'ن', v: 'و', w: 'و', h: 'ه', y: 'ي', "'": 'ء', 'ʾ': 'ء'
};
const OT_VOWEL = { a: 'a', e: 'a', 'ı': 'a', i: 'a', 'ā': 'A', 'â': 'A', 'ī': 'I', 'î': 'I', 'ū': 'U', 'û': 'U', o: 'u', 'ö': 'u', u: 'u', 'ü': 'u' };
const OT_KEYS = Object.keys(OT_CONS).concat(Object.keys(OT_VOWEL)).sort((a, b) => b.length - a.length);
const OT_DIG = '٠١٢٣٤٥٦٧٨٩', OT_PUNCT = { ',': '،', ';': '؛', '?': '؟' };
function otWord(w, modern) {
  const units = []; let sep = false;
  for (let i = 0; i < w.length;) {
    if (w[i] === '\\') { sep = true; i++; continue; }
    const k = sep ? null : OT_KEYS.find((x) => w.startsWith(x, i));
    const u = k || w[i];
    units.push(u); i += u.length; sep = false;
  }
  let out = '';
  units.forEach((u, n) => {
    const first = n === 0, last = n === units.length - 1;
    if (Object.prototype.hasOwnProperty.call(OT_CONS, u)) { out += OT_CONS[u]; return; }
    if (!Object.prototype.hasOwnProperty.call(OT_VOWEL, u)) { out += u; return; }
    const v = OT_VOWEL[u];
    if (v === 'a') out += first ? 'ا' : (modern && last ? ('ae'.includes(u) ? 'ه' : 'ي') : '');
    else if (v === 'A') out += first ? 'آ' : 'ا';
    else if (v === 'I') out += 'ي';
    else if (v === 'U') out += 'و';
    else out += first ? 'او' : 'و';
  });
  return out;
}
function convertOttoman(text, id) {
  const modern = id === 'otm';
  const s = String(text).normalize('NFC').replace(/İ/g, 'i').replace(/I/g, 'ı').replace(/[ʻ‘]/g, 'ʿ').replace(/[ʼ’]/g, "'").toLowerCase().normalize('NFC');
  const L = (c) => !!c && /[\p{L}\p{M}]/u.test(c);
  let out = '', i = 0;
  while (i < s.length) {
    const c = s[i];
    if (L(c) || ("`'ʿʾ".includes(c) && L(s[i + 1]))) {
      let j = i;
      while (j < s.length) {
        const d = s[j];
        if (L(d) || d === '\\') { j++; continue; }
        if ("`'ʿʾ".includes(d) && L(s[j + 1])) { j++; continue; }
        if ((d === '_' || d === '~') && j > i && L(s[j - 1])) { j++; continue; }
        if (d === '.' && j > i && L(s[j - 1]) && L(s[j + 1])) { j++; continue; }
        break;
      }
      out += otWord(s.slice(i, j), modern); i = j; continue;
    }
    out += /[0-9]/.test(c) ? OT_DIG[+c] : (OT_PUNCT[c] || c); i++;
  }
  return out;
}
const OT_MAP = Object.assign({}, OT_CONS, { a: 'ا', e: 'ا', 'ı': 'ا', i: 'ا', 'ā': 'ا', 'â': 'ا', 'ī': 'ي', 'î': 'ي', 'ū': 'و', 'û': 'و', o: 'و', 'ö': 'و', u: 'و', 'ü': 'و' });
SCHEMES.ota = { group: '', label: 'Ottomanisch (Umschrift)', type: 'ottoman', rtl: true, noCase: true, map: Object.assign({}, OT_MAP) };
SCHEMES.otm = { label: 'Ottomanisch (modernes Türkisch)', group: '', type: 'ottoman', rtl: true, noCase: true, map: Object.assign({}, OT_MAP) };
REGIONS.find((r) => r.name === 'Naher Osten').ids.push('ota', 'otm');
SCHEMES.ota.group = 'Naher Osten'; SCHEMES.otm.group = 'Naher Osten';
SCRIPTGROUPS.find((g) => g.name === 'Arabische Schrift').ids.push('ota', 'otm');
SCRIPT_OF.ota = 'Arabische Schrift'; SCRIPT_OF.otm = 'Arabische Schrift';

