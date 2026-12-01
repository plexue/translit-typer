/* ---------- Arvanitisch (aat): griechische Schrift, Eingabe nach der albanischen Rechtschreibung (Entscheidungen A1 bis A35 in docs/entscheidungen-1.8.3/arvanitisch.md) ---------- */
/* Alle Zeichen ausserhalb von ASCII sind Unicode-Escapes (A32). b und d sind lateinische Buchstaben (U+0062, U+0042, U+0064, U+0044), nicht griechisch. */
const AAT_MAP = {
  a: '\u03b1', b: 'b', c: '\u03c4\u03c3', '\u00e7': '\u03c4\u03c3\u0308', d: 'd', dh: '\u03b4',
  e: '\u03b5', '\u00eb': '\u03b5\u0330', "e'": '\u03b5\u0330', f: '\u03c6',
  g: '\u03b3', gj: '\u03b3\u0307', h: '\u03c7', hj: '\u03c7\u0307', i: '\u03b9', j: '\u03f3',
  k: '\u03ba', l: '\u03bb', ll: '\u03bb\u03bb', lj: '\u03bb\u0307', m: '\u03bc', n: '\u03bd', nj: '\u03bd\u0307',
  o: '\u03bf', p: '\u03c0', q: '\u03ba\u0307', r: '\u03c1', rr: '\u03c1\u0307',
  s: '\u03c3', sh: '\u03c3\u0308', t: '\u03c4', th: '\u03b8', u: '\u0223', v: '\u03b2',
  x: 'd\u03c3', xh: 'd\u03c3\u0308', y: '\u03c5', z: '\u03b6', zh: '\u03b6\u0307'
};
SCHEMES.aat = { group: '', label: 'Arvanitisch', type: 'arvanitic', map: AAT_MAP };
REGIONS.find((r) => r.name === 'Balkan und S\u00fcdeuropa').ids.push('aat');
SCHEMES.aat.group = 'Balkan und S\u00fcdeuropa';
SCRIPTGROUPS.find((g) => g.name === 'Griechisch').ids.push('aat');
SCRIPT_OF.aat = 'Griechisch';
