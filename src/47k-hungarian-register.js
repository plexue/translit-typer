/* ---------- Altungarisch: Konverter mit Ligaturen-Schutz und Zahlzeichen ---------- */
/* Vor der Umwandlung: #-Zahlen in Zahlzeichen, Backslash vor us (vor z), ent (vor y) und enc (vor s), damit sz, ty und cs Digraphen bleiben. */
CONVERTERS.hungarian = (t, id, sc, opts) => convertGeneric(hungExtra.prepare(t), id);
