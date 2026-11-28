/* ---------- Bosnisch in Arebica (Čauševićs Matufovica, historisch) ---------- */
Object.assign(PERSO, {
  bsar: { cons: {
      'b': 'ب', 'c': 'ڄ', 'č': 'چ', 'ch': 'چ', 'ć': 'ڃ', 'd': 'د', 'dž': 'ج',
      'dzh': 'ج', 'đ': 'ݗ', 'dj': 'ݗ', 'f': 'ف', 'g': 'غ', 'h': 'ح', 'j': 'ي',
      'k': 'ق', 'l': 'ل', 'lj': 'ڵ', 'm': 'م', 'n': 'ن', 'nj': 'ݩ', 'p': 'پ',
      'r': 'ر', 's': 'س', 'š': 'ش', 'sh': 'ش', 't': 'ت', 'v': 'و', 'z': 'ز',
      'ž': 'ژ', 'zh': 'ژ'
    },
    upper: {},
    vow: {
      'a': ['آ', 'ا', 'ا'], 'e': ['ە', 'ە', 'ە'],
      'i': ['ا\u0656ى', 'ا\u0656ى', 'ا\u0656ى'], 'o': ['ۉ', 'ۉ', 'ۉ'],
      'u': ['ۆ', 'ۆ', 'ۆ']
    },
    dig: '٠١٢٣٤٥٦٧٨٩' }
});
Object.assign(PERSO_LABEL, { bsar: 'Bosnisch-Arabisch (Arebica)' });
for (const id of ['bsar']) {
  const D = PERSO[id];
  D.keys = Object.keys(Object.assign({}, D.cons, D.vow)).sort(byLen);
  const map = Object.assign({}, D.cons);
  for (const k in D.upper) map[k.toUpperCase()] = D.upper[k];
  for (const k in D.vow) { const f = D.vow[k]; map[k] = [...new Set([f[0], f[1] || '\u2205', f[2]])].join(' \u00B7 '); }
  SCHEMES[id] = { group: '', label: PERSO_LABEL[id], type: 'perso', rtl: true, noCase: true, map };
}

