/* Web Worker: wandelt lange Texte um, ohne die Eingabe zu blockieren. */
"use strict";
importScripts("engine.js");
async function bereit(id) {
  if (SCHEMES[id] && !schemaAusDatei(id)) return;
  try { await schemaBereit(id); } catch (e) { if (!SCHEMES[id]) throw e; }
}
self.onmessage = async (ev) => {
  const d = ev.data || {};
  try {
    if (d.type === "convert") {
      await bereit(d.id);
      self.postMessage({ seq: d.seq, out: convert(d.text, d.id, d.opts) });
    } else if (d.type === "missing") {
      await bereit(d.id);
      self.postMessage({ seq: d.seq, list: findMissingWords(d.words, d.id) });
    }
    else if (d.type === "dict") { thaiDictEnsure(); thaiDictWhenDone((ok) => self.postMessage({ seq: d.seq, ok })); }
    else self.postMessage({ seq: d.seq, error: "Unbekannter Typ: " + d.type });
  } catch (e) {
    self.postMessage({ seq: d.seq, error: String(e && e.message || e) });
  }
};
