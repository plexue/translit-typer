/* ---------- Jawi (Malaiisch) und Pegon (Javanisch, Sundanesisch) ---------- */
const JP_ARAB = { 's_': 'ث', 'ṡ': 'ث', 'ẕ': 'ذ', 'z_': 'ذ', 'ḥ': 'ح', 'h.': 'ح', 'kh': 'خ', 'ṣ': 'ص', 's.': 'ص',
  'ḍ': 'ض', 'd.': 'ض', 'ṭ': 'ط', 't.': 'ط', 'ẓ': 'ظ', 'z.': 'ظ', 'ʿ': 'ع', '`': 'ع', 'gh': 'غ', 'ġ': 'غ',
  'q': 'ق', "'": 'ء', 'ʾ': 'ء', 'sy': 'ش', 'š': 'ش' };
const JP_DEF = {
  jawi: {
    cons: Object.assign({ b: 'ب', p: 'ڤ', t: 'ت', c: 'چ', j: 'ج', d: 'د', r: 'ر', z: 'ز', s: 'س', f: 'ف', k: 'ک', g: 'ݢ',
      l: 'ل', m: 'م', n: 'ن', w: 'و', h: 'ه', y: 'ي', v: 'ۏ', ng: 'ڠ', ny: 'ڽ' }, JP_ARAB),
    digits: '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669', punct: { ',': '\u060C', ';': '\u061B', '?': '\u061F' }
  },
  pegj: {
    cons: Object.assign({ b: 'ب', p: 'ڤ', t: 'ت', c: 'چ', j: 'ج', d: 'د', r: 'ر', z: 'ز', s: 'س', f: 'ف', k: 'ك', g: 'ڮ',
      l: 'ل', m: 'م', n: 'ن', w: 'و', h: 'ه', y: 'ي', v: 'ۏ', ng: 'ڠ', ny: 'ۑ', dh: 'ڎ', th: 'ڟ' }, JP_ARAB),
    digits: '٠١٢٣٤٥٦٧٨٩', punct: { ',': '،', ';': '؛', '?': '؟' }
  },
  pegs: {
    cons: Object.assign({ b: 'ب', p: 'ف', t: 'ت', c: 'چ', j: 'ج', d: 'د', r: 'ر', z: 'ز', s: 'س', f: 'ف', k: 'ك', g: 'ڮ',
      l: 'ل', m: 'م', n: 'ن', w: 'و', h: 'ه', y: 'ي', v: 'ۏ', ng: 'ڠ', ny: 'ۑ' }, JP_ARAB),
    digits: '٠١٢٣٤٥٦٧٨٩', punct: { ',': '،', ';': '؛', '?': '؟' }
  }
};
const JP_VOWELS = ['ai', 'au', 'oi', 'eu', 'é', 'è', 'ê', 'a', 'e', 'i', 'o', 'u'];
const JP_KEYS = {};
for (const id in JP_DEF) JP_KEYS[id] = Object.keys(JP_DEF[id].cons).concat(JP_VOWELS).sort((a, b) => b.length - a.length);
const JW_EXC = { ada: 'اد', di: 'د', dia: 'دي', dan: 'دان', ia: 'اي', jika: 'جک', juga: 'جوݢ', lima: 'ليم', ke: 'ک',
  kita: 'کيت', mereka: 'مريک', ini: 'اين', itu: 'ايت', pada: 'ڤد', suka: 'سوک', tiga: 'تيݢ' };
const JW_LAST_A = new Set(['b', 't', 'p', 's', 'g', 'n', 'ny', 'c', 'k', 'j', 'm', 'y']);

function jpUnits(w, id) {
  const D = JP_DEF[id], keys = JP_KEYS[id], units = []; let sep = false;
  for (let i = 0; i < w.length;) {
    if (w[i] === '\\') { sep = true; i++; continue; }
    const k = sep ? null : keys.find((x) => w.startsWith(x, i));
    const u = k || w[i];
    units.push({ u, v: JP_VOWELS.includes(u), c: Object.prototype.hasOwnProperty.call(D.cons, u) });
    i += u.length; sep = false;
  }
  return units;
}

function jawiWord(w) {
  if (Object.prototype.hasOwnProperty.call(JW_EXC, w)) return JW_EXC[w];
  if (/^[ks]e[aeiouéè]/.test(w)) {
    const r = jawiWord(w.slice(2)), c = w[0] === 'k' ? 'ک' : 'س';
    if (r.startsWith('اي')) return c + 'ئ' + r.slice(2);
    if (r[0] === 'ا' && r[1] !== 'ء') return c + 'ئ' + r.slice(1);
  }
  const D = JP_DEF.jawi, U = jpUnits(w, 'jawi'), n = U.length;
  const nv = U.filter((x) => x.v).length;
  const open = (i) => !U[i + 1] ? false : U[i + 1].v ? true : (U[i + 1].c && !!U[i + 2] && U[i + 2].v);
  let out = '';
  U.forEach((x, i) => {
    const first = i === 0, last = i === n - 1;
    if (!x.v) { out += x.c ? D.cons[x.u] : x.u; return; }
    switch (x.u) {
      case 'a': {
        if (first) { out += 'ا'; break; }
        if (U[i - 1].u === 'a') { out += 'ء' + (!last && open(i) ? 'ا' : ''); break; }
        if (last) {
          const two = nv === 2 && n === 4 && U[0].c && U[1].u === 'a' && U[2].c;
          out += two && JW_LAST_A.has(U[2].u) ? '' : 'ا'; break;
        }
        const keep = open(i) ||
          (U[0].u === 'w' && nv === 1) ||
          (i >= 3 && U[i - 1].u === 'w' && ['e', 'é', 'è', 'ê'].includes(U[i - 2].u) && nv === 2);
        out += keep ? 'ا' : ''; break;
      }
      case 'e': out += first ? 'ا' : last ? 'ى' : ''; break;
      case 'é': case 'è': out += first ? 'اي' : 'ي'; break;
      case 'ê': case 'eu': out += first ? 'ا' : last ? 'ى' : ''; break;
      case 'i': out += first ? 'اي' : (i > 0 && U[i - 1].u === 'u' ? 'ءي' : 'ي'); break;
      case 'o': case 'u': out += first ? 'او' : 'و'; break;
      case 'ai': out += first ? 'اءي' : last ? 'اي' : open(i) ? 'اي' : 'اءي'; break;
      case 'au': out += first ? 'اءو' : last ? 'او' : open(i) ? 'او' : 'اءو'; break;
      case 'oi': out += first ? 'اوي' : last ? 'وي' : open(i) ? 'وي' : 'وءي'; break;
    }
  });
  return out;
}

function pegonWord(w, id) {
  const D = JP_DEF[id], U = jpUnits(w, id), n = U.length;
  const nasal = new Set(['m', 'n', 'ng', 'ny']);
  const stop = new Set(['b', 'd', 'g', 'j', 'p', 't', 'k', 'c', 'dh', 'th']);
  let out = '', skipPepet = -1;
  if (n > 1 && U[0].c && U[1].c) {
    if (nasal.has(U[0].u) && stop.has(U[1].u)) out += 'اَ';
    else skipPepet = 0;
  }
  U.forEach((x, i) => {
    const first = i === 0;
    if (x.c) { out += D.cons[x.u]; if (i === skipPepet) out += 'ۤ'; return; }
    if (!x.v) { out += x.u; return; }
    const prev = i > 0 ? U[i - 1].u : '';
    switch (x.u) {
      case 'a': out += first ? 'أ' : (prev === 'i' ? 'يا' : prev === 'u' ? 'وا' : 'ا'); break;
      case 'i': out += first ? 'إ' : (prev === 'é' || prev === 'è' || prev === 'o' ? 'ِ' : 'ي'); break;
      case 'u': out += first ? 'أو' : 'و'; break;
      case 'é': out += first ? 'إي' : 'َي'; break;
      case 'è': out += first ? 'أي' : prev === 'a' ? 'ٰي' : 'َي'; break;
      case 'o': out += first ? 'او' : 'َو'; break;
      case 'e': case 'ê': case 'eu': out += first ? 'اۤ' : 'ۤ'; break;
      case 'ai': out += first ? 'أي' : 'اي'; break;
      case 'au': out += first ? 'أو' : 'او'; break;
      case 'oi': out += first ? 'اوِ' : 'َوِ'; break;
    }
  });
  return out;
}

function convertJawiPegon(text, id) {
  const D = JP_DEF[id];
  const s = String(text).normalize('NFC').replace(/[ʻ‘]/g, 'ʿ').replace(/[ʼ’]/g, "'").toLowerCase().normalize('NFC');
  const L = (c) => !!c && /[\p{L}\p{M}]/u.test(c);
  const wordFn = id === 'jawi' ? jawiWord : (w) => pegonWord(w, id);
  let out = '', i = 0;
  while (i < s.length) {
    const c = s[i];
    if (L(c) || ("`'ʿʾ".includes(c) && L(s[i + 1]))) {
      let j = i;
      while (j < s.length) {
        const d = s[j];
        if (L(d) || d === '\\') { j++; continue; }
        if ("`'ʿʾ".includes(d) && L(s[j + 1])) { j++; continue; }
        if (d === '_' && j > i && L(s[j - 1])) { j++; continue; }
        if (d === '.' && j > i && L(s[j - 1]) && L(s[j + 1])) { j++; continue; }
        break;
      }
      out += wordFn(s.slice(i, j)); i = j; continue;
    }
    if (c === '2' && i > 0 && L(s[i - 1])) { out += '٢'; i++; continue; }
    out += /[0-9]/.test(c) ? D.digits[+c] : (D.punct[c] || c); i++;
  }
  return out;
}

const JP_MAP = {
  jawi: Object.assign({}, JP_DEF.jawi.cons, { a: 'ا', e: 'ا', 'é': 'ي', i: 'ي', o: 'و', u: 'و' }),
  pegj: Object.assign({}, JP_DEF.pegj.cons, { a: 'ا', e: 'ۤ', 'é': 'َي', i: 'ي', o: 'َو', u: 'و' }),
  pegs: Object.assign({}, JP_DEF.pegs.cons, { a: 'ا', e: 'ۤ', 'é': 'َي', i: 'ي', o: 'َو', u: 'و' })
};
const JP_LABEL = { jawi: 'Jawi (Malaiisch)', pegj: 'Pegon (Javanisch)', pegs: 'Pegon (Sundanesisch)' };
for (const id of ['jawi', 'pegj', 'pegs']) {
  SCHEMES[id] = { group: 'Südostasien', label: JP_LABEL[id], type: 'jawipegon', rtl: true, noCase: true, map: Object.assign({}, JP_MAP[id]) };
  REGIONS.find((r) => r.name === 'Südostasien').ids.push(id);
  SCRIPTGROUPS.find((g) => g.name === 'Arabische Schrift').ids.push(id);
  SCRIPT_OF[id] = 'Arabische Schrift';
}
