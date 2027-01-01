/* Lader fuer Schemadateien (#653; docs/urs/editor/editor.md E11, E12, E78 bis E85).
   Holt src/schemes/<id>.json und traegt das Schema in SCHEMES ein. */
const SCHEMA_VERSION_MAX = 1;
const SCHEMA_ORDNER = "src/schemes/";
const geladeneSchemas = new Map();
let schemaManifest = null;

/* Schriften, die aus der Schemadatei laden und den Code-Eintrag ersetzen (E87, E88, E94; docs/urs/lisu/lisu.md E12; docs/urs/westarmenisch/westarmenisch.md W16; docs/urs/georgisch/georgisch.md G11; docs/urs/mingrelisch/mingrelisch.md M7; docs/urs/swanisch/swanisch.md S16); armi bleibt im Code */
const SCHEMA_AUS_DATEI = ["uk", "thaa", "lisu", "hyw", "hy", "ka", "xmf", "sva"];

function schemaAusDatei(id) {
  return SCHEMA_AUS_DATEI.includes(id);
}

function schemaDateiHolen(url) {
  return fetch(url).then((res) => {
    if (!res.ok) throw new Error(url + ": HTTP " + res.status);
    return res.json();
  });
}

const LADER_REGELTYPEN = [10, 11, 13, 15, 16];

/* ruleType als Zahl oder als Liste (SS-F49; erlaubt: 13 und 15 sowie 10, 13 und 15) */
function regeltypenPruefen(def, id) {
  const fehler = (text) => new Error("Schema " + id + ": " + text);
  const nichtUnterstuetzt = (t) => fehler("Regeltyp " + t + " wird vom Lader noch nicht unterstuetzt");
  if (def.ruleType === undefined) return;
  if (!Array.isArray(def.ruleType)) {
    if (!LADER_REGELTYPEN.includes(def.ruleType)) throw nichtUnterstuetzt(def.ruleType);
    return;
  }
  const liste = def.ruleType;
  if (liste.length < 2 || liste.some((t, i) => !Number.isInteger(t) || (i > 0 && t <= liste[i - 1]))) throw fehler("ruleType als Liste braucht mindestens zwei ganze Zahlen in aufsteigender Reihenfolge (SS-F49)");
  const fremd = liste.find((t) => !LADER_REGELTYPEN.includes(t));
  if (fremd !== undefined) throw nichtUnterstuetzt(fremd);
  if (!["13,15", "10,13,15"].includes(liste.join(","))) throw fehler("Die Regeltypen " + liste.join(" und ") + " zusammen werden vom Lader noch nicht unterstuetzt (SS-F49)");
  if (Array.isArray(def.variants) && def.variants.length) throw fehler("Varianten werden bei mehreren Regeltypen noch nicht unterstuetzt (SS-F49)");
  const r = def.rules;
  if (!r || typeof r !== "object" || Array.isArray(r) || Object.keys(r).sort().join(",") !== liste.map(String).sort().join(",")) throw fehler("rules braucht bei einer Liste in ruleType je einen Eintrag pro Regeltyp (SS-F49)");
}

/* Regeltyp 10 und 15 teilen sich Laufzeit und Tabelle CTX (SS-F50): rules beider Regeltypen zu einer Tabelle vereinen */
function regeltyp10Zusammenfuehren(def) {
  const r10 = def.rules["10"], r15 = def.rules["15"];
  const fehler = (text) => new Error("Schema " + def.id + ": " + text + " (SS-F50)");
  const vereinen = (a, b, was) => {
    const aus = Object.assign({}, a);
    for (const k of Object.keys(b || {})) {
      if (Object.prototype.hasOwnProperty.call(aus, k)) throw fehler(was + " " + k + " steht in Regeltyp 10 und 15");
      aus[k] = b[k];
    }
    return aus;
  };
  if (r15.capital !== undefined) throw fehler("capital gehoert zu Regeltyp 10");
  return Object.assign({}, def, { ruleType: 15, rules: { sets: vereinen(r10.sets, r15.sets, "Menge"), table: vereinen(r10.table, r15.table, "Eingabe"), capital: r10.capital } });
}

function regeltypenRegistrieren(def) {
  if (!Array.isArray(def.ruleType)) return def.ruleType === 11 ? regeltyp11Registrieren(def) : def.ruleType === 13 ? regeltyp13Registrieren(def) : def.ruleType === 16 ? regeltyp16Registrieren(def) : regeltyp15Registrieren(def);
  const teil = (typ) => Object.assign({}, def, { ruleType: typ, rules: def.rules[String(typ)] });
  const t13 = teil(13);
  regeltyp13Tabelle(t13);
  regeltyp15Registrieren(def.ruleType.includes(10) ? regeltyp10Zusammenfuehren(def) : teil(15));
  return regeltyp13Nachbearbeitung(def.id, t13);
}

function schemaPruefen(def, id) {
  if (!def || typeof def !== "object" || def.id !== id) throw new Error("Schema " + id + ": Die Datei gehoert nicht zu dieser Kennung");
  if (!Number.isInteger(def.schemaVersion) || def.schemaVersion > SCHEMA_VERSION_MAX) {
    throw new Error("Schema " + id + ": Schemaversion nicht unterstuetzt (Datei: " + def.schemaVersion + ", Editor: " + SCHEMA_VERSION_MAX + ")");
  }
  regeltypenPruefen(def, id);
  if (def.quotes !== undefined) {
    const q = def.quotes;
    if (!q || typeof q !== "object" || typeof q.open !== "string" || q.open === "" || typeof q.close !== "string" || q.close === "") throw new Error("Schema " + id + ": quotes braucht open und close als nichtleere Zeichenketten (SS-F48)");
  }
}

function ladeSchema(id, holen) {
  if (geladeneSchemas.has(id)) return geladeneSchemas.get(id);
  const lesen = holen || schemaDateiHolen;
  const p = Promise.resolve(lesen(SCHEMA_ORDNER + id + ".json")).then((def) => {
    schemaPruefen(def, id);
    const sc = regeltypenRegistrieren(def);
    if (sc.group === undefined) sc.group = def.region;
    return sc;
  });
  geladeneSchemas.set(id, p);
  p.catch(() => geladeneSchemas.delete(id));
  return p;
}

function schemaManifestLesen(holen) {
  if (!schemaManifest) {
    const lesen = holen || schemaDateiHolen;
    schemaManifest = Promise.resolve(lesen(SCHEMA_ORDNER + "manifest.json")).catch((e) => { schemaManifest = null; throw e; });
  }
  return schemaManifest;
}

function schemaBereit(id, holen) {
  if (schemaAusDatei(id)) return ladeSchema(id, holen).then(() => undefined);
  if (SCHEMES[id]) return Promise.resolve();
  return schemaManifestLesen(holen).then((m) => {
    const eintrag = m && Array.isArray(m.schemes) ? m.schemes.find((s) => s.id === id) : null;
    if (eintrag && !eintrag.builtin) return ladeSchema(id, holen).then(() => undefined);
  });
}

function schemaCacheLeeren() {
  geladeneSchemas.clear();
  schemaManifest = null;
}
