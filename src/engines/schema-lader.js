/* Lader fuer Schemadateien (#653; docs/urs/editor/editor.md E11, E12, E78 bis E85).
   Holt src/schemes/<id>.json und traegt das Schema in SCHEMES ein. */
const SCHEMA_VERSION_MAX = 1;
const SCHEMA_ORDNER = "src/schemes/";
const geladeneSchemas = new Map();
let schemaManifest = null;

/* Schriften, die aus der Schemadatei laden und den Code-Eintrag ersetzen (E87, E88, E94; docs/urs/lisu/lisu.md E12); armi bleibt im Code */
const SCHEMA_AUS_DATEI = ["uk", "thaa", "lisu"];

function schemaAusDatei(id) {
  return SCHEMA_AUS_DATEI.includes(id);
}

function schemaDateiHolen(url) {
  return fetch(url).then((res) => {
    if (!res.ok) throw new Error(url + ": HTTP " + res.status);
    return res.json();
  });
}

function schemaPruefen(def, id) {
  if (!def || typeof def !== "object" || def.id !== id) throw new Error("Schema " + id + ": Die Datei gehoert nicht zu dieser Kennung");
  if (!Number.isInteger(def.schemaVersion) || def.schemaVersion > SCHEMA_VERSION_MAX) {
    throw new Error("Schema " + id + ": Schemaversion nicht unterstuetzt (Datei: " + def.schemaVersion + ", Editor: " + SCHEMA_VERSION_MAX + ")");
  }
  if (def.ruleType !== undefined && def.ruleType !== 11 && def.ruleType !== 13 && def.ruleType !== 15 && def.ruleType !== 16) throw new Error("Schema " + id + ": Regeltyp " + def.ruleType + " wird vom Lader noch nicht unterstuetzt");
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
    const sc = def.ruleType === 11 ? regeltyp11Registrieren(def) : def.ruleType === 13 ? regeltyp13Registrieren(def) : def.ruleType === 16 ? regeltyp16Registrieren(def) : regeltyp15Registrieren(def);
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
