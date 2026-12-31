/* ---------- Westarmenisch (Eingabe nach der Aussprache, BGN/PCGN-Westarmenisch) ---------- */
SCHEMES.hyw = { group: '', label: 'Westarmenisch', map: {
  a: 'ա', b: 'պ', p: 'բ', "p'": 'փ', ph: 'փ', d: 'տ', t: 'դ', "t'": 'թ', th: 'թ',
  g: 'կ', k: 'գ', "k'": 'ք', q: 'ք', z: 'զ', zh: 'ժ', i: 'ի', l: 'լ', kh: 'խ', x: 'խ',
  dz: 'ծ', ts: 'ձ', "ts'": 'ց', c: 'ց', ch: 'ջ', "ch'": 'չ', j: 'ճ', gh: 'ղ', h: 'հ',
  m: 'մ', y: 'յ', n: 'ն', sh: 'շ', o: 'ո', oh: 'օ', 'ô': 'օ', e: 'ե', ye: 'ե', eh: 'է', 'ē': 'է',
  "e'": 'ը', 'ë': 'ը', 'ə': 'ը', r: 'ր', rr: 'ռ', s: 'ս', v: 'վ', w: 'ւ', f: 'ֆ', u: 'ու', '&': 'և',
  '\u00f6': '\u0567\u0585', '\u00fc': '\u056b\u0582'
} };
REGIONS.find((r) => r.name === 'Kaukasus').ids.push('hyw');
SCHEMES.hyw.group = 'Kaukasus';
SCRIPTGROUPS.find((g) => g.name === 'Georgisch und Armenisch').ids.push('hyw');
SCRIPT_OF.hyw = 'Georgisch und Armenisch';

