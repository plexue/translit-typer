/* ---------- Tsakonisch: Digraphen (tsa) und Costakis (tsc), Eingabe wie Neugriechisch ---------- */
const TSA_DIGRAPH = { sh: 'σχ', tsh: 'τσχ', "t'": 'τθ', "k'": 'κχ', "p'": 'πφ', "tz'": 'τζ' };
const TSA_COSTAKIS = { sh: 'σ\u030C', tsh: 'σ\u0313', "t'": 'τ\u0314', "k'": 'κ\u0314', "p'": 'π\u0314', "tz'": 'τζ\u030C', nn: 'ν\u0307', ll: 'λ\u0323' };
SCHEMES.tsa = { group: '', label: 'Tsakonisch (Digraphen)', type: 'tsakonian', map: Object.assign({}, SCHEMES.el.map, TSA_DIGRAPH) };
SCHEMES.tsc = { group: '', label: 'Tsakonisch (Costakis)', type: 'tsakonian', map: Object.assign({}, SCHEMES.el.map, TSA_COSTAKIS) };
REGIONS.find((r) => r.name === 'Balkan und Südeuropa').ids.push('tsa', 'tsc');
SCHEMES.tsa.group = 'Balkan und Südeuropa'; SCHEMES.tsc.group = 'Balkan und Südeuropa';
SCRIPTGROUPS.find((g) => g.name === 'Griechisch').ids.push('tsa', 'tsc');
SCRIPT_OF.tsa = 'Griechisch'; SCRIPT_OF.tsc = 'Griechisch';

