/* ---------- Pontisch (pnt): griechische Schrift mit Hacek (Entscheidungen P1 bis P9 in docs/entscheidungen-1.8.3/pontisch.md) ---------- */
/* Eingabe wie Neugriechisch (el) mit den Abweichungen P2, P4, P5. Alle Zeichen ausserhalb von ASCII sind Unicode-Escapes. */
const PNT_EXTRA = {
  sh: '\u03c7\u030c', tzh: '\u03c4\u03b6\u030c', tsh: '\u03c4\u03c3\u030c',
  ia: '\u03b9\u03b1', io: '\u03b9\u03bf',
  u: '\u03c5', "u'": '\u03cd'
};
SCHEMES.pnt = { group: '', label: 'Pontisch', type: 'pontic', map: Object.assign({}, SCHEMES.el.map, PNT_EXTRA) };
REGIONS.find((r) => r.name === 'Balkan und S\u00fcdeuropa').ids.push('pnt');
SCHEMES.pnt.group = 'Balkan und S\u00fcdeuropa';
SCRIPTGROUPS.find((g) => g.name === 'Griechisch').ids.push('pnt');
SCRIPT_OF.pnt = 'Griechisch';
