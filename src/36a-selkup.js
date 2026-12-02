/* ---------- Selkupisch (sel): Eingabe nach S5 bis S12 (docs/entscheidungen-1.8.2/selkupisch-runde-3.md) ---------- */
/* Ueberschreibt und ergaenzt die Zeile sel in src/33a-cyrillic-v65.js. Alle Zeichen ausserhalb von ASCII sind Unicode-Escapes. */
const SEL_NEW = { ng: '\u04c8', q: '\u04c4', '\u0259': '\u04d9', '\u00fc': '\u04f1', ue: '\u04f1', '\u00e4': '\u04d3', ae: '\u04d3', '\u00ef': '\u0456', 'i:': '\u0456', 'o:': '\u04e9' };
const SEL_LONG = { a: '\u0430', '\u00e4': '\u04d3', ae: '\u04d3', e: '\u0435', ye: '\u0435', je: '\u0435', '\u0259': '\u04d9', yo: '\u0451', jo: '\u0451', i: '\u0438', '\u00ef': '\u0456', 'i:': '\u0456', o: '\u043e', 'o:': '\u04e9', '\u00f6': '\u04e7', oe: '\u04e7', u: '\u0443', '\u00fc': '\u04f1', ue: '\u04f1', y: '\u044b', eh: '\u044d', yu: '\u044e', ju: '\u044e', ya: '\u044f', ja: '\u044f' };
for (const k of Object.keys(SEL_LONG)) SEL_NEW[k + '='] = SEL_LONG[k] + '\u0304';
Object.assign(SCHEMES.sel.map, SEL_NEW);
