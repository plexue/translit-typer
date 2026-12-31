/* Regeltyp 13 (Intonationszeichen): Laufzeit fuer rules { marks, vowels, script, suppress } nach HS-W16, SS-F47 und W14 (#984) */
const R13_KLASSE = (zeichen) => "[" + Array.from(zeichen, (c) => "\\u{" + c.codePointAt(0).toString(16) + "}").join("") + "]";

function regeltyp13Tabelle(schema) {
  const r = schema.rules || {}, m = r.marks;
  const fehler = (t) => new Error("Regeltyp 13: " + t + " (Schema " + schema.id + ")");
  if (!m || typeof m !== "object" || !Object.keys(m).length) throw fehler("rules.marks fehlt oder ist leer");
  for (const k of Object.keys(m)) {
    if (Array.from(k).length !== 1 || typeof m[k] !== "string" || Array.from(m[k]).length !== 1) throw fehler("rules.marks braucht je ein Zeichen als Schluessel und als Wert");
  }
  for (const f of ["vowels", "script", "suppress"]) {
    if (typeof r[f] !== "string" || r[f] === "") throw fehler("rules." + f + " fehlt oder ist keine Zeichenkette");
  }
  if (Array.isArray(schema.variants) && schema.variants.length) throw fehler("Varianten werden noch nicht unterstuetzt");
  const zeichen = Object.keys(m);
  let wort;
  try { wort = new RegExp("(\\p{Script=" + r.script + "}+)(" + R13_KLASSE(zeichen.join("")) + ")", "gu"); }
  catch (e) { throw fehler("rules.script ist keine Schrift: " + r.script); }
  const schutz = new RegExp(R13_KLASSE(r.suppress) + "(" + R13_KLASSE(zeichen.join("")) + ")", "gu");
  return { r, zeichen, wort, schutz, vokale: Array.from(r.vowels) };
}

function convertRegeltyp13(text, sc, opts) {
  const tab = sc.r13;
  let t = String(text);
  let basis = 0xE000;
  while (tab.zeichen.some((z, i) => t.includes(String.fromCharCode(basis + i)))) basis++;
  const platz = (z) => String.fromCharCode(basis + tab.zeichen.indexOf(z));
  t = t.replace(tab.schutz, (m, z) => platz(z));
  let out = convertGeneric(t, sc.id, sc, opts || {});
  out = out.replace(tab.wort, (m, w, z) => {
    const mark = tab.r.marks[z], zeichen = Array.from(w);
    for (let i = zeichen.length - 1; i >= 0; i--) {
      if (tab.vokale.includes(zeichen[i])) {
        const j = i + 1;
        return zeichen.slice(0, j).join("") + mark + zeichen.slice(j).join("");
      }
    }
    return w + mark;
  });
  for (const z of tab.zeichen) out = out.split(platz(z)).join(z);
  return out;
}

CONVERTERS.regeltyp13 = (t, id, sc, opts) => convertRegeltyp13(t, sc, opts);

function regeltyp13Registrieren(schema) {
  const sc = Object.assign({}, schema, { type: "regeltyp13" });
  sc.r13 = regeltyp13Tabelle(schema);
  SCHEMES[schema.id] = sc;
  keysOf[schema.id] = Object.keys(sc.map || {}).sort((a, b) => b.length - a.length);
  registerSchemes();
  return SCHEMES[schema.id];
}

/* Regeltyp 13 als Nachbearbeitung eines schon registrierten Schemas (SS-F49): CTX und keysOf bleiben */
function regeltyp13Nachbearbeitung(id, schema) {
  const sc = SCHEMES[id];
  if (!sc) throw new Error("Regeltyp 13: Schema " + id + " ist nicht registriert");
  sc.r13 = regeltyp13Tabelle(schema);
  sc.type = "regeltyp13";
  registerSchemes();
  return SCHEMES[id];
}
