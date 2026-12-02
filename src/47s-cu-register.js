/* ---------- Kirchenslawisch (cu): Konverter mit Kreis, Sortierung und Namen in Klammern (E17, E31, E32, E34, E42, E47) ---------- */
/* Kein NFC (E42). Ein Backslash wird zu U+E000 und vor der Ausgabe entfernt; er trennt Schl\u00fcssel und verhindert den Kreis (E34). */
const CU_MARKS = "\u0300\u0301\u030F\u0311\u0483-\u0489\u20DD\u2DE0-\u2DFF\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uFE2E\uFE2F";
const CU_MARK_RUN = new RegExp("[" + CU_MARKS + "]+", "gu");
const CU_MARK_START = new RegExp("^[" + CU_MARKS + "]", "u");
const cuTier = (c) => (c === "\u0486" || c === "\u0485") ? 1 : ("\u0300\u0301\u0311\u030F".includes(c) ? 2 : 3);

function cuCircle(out) {
  return CU_MARK_START.test(out) ? "\u25CC" + out : out;
}

function cuMarks(s) {
  return s.replace(CU_MARK_RUN, (run, off, str) => {
    const sorted = Array.from(run).map((c, i) => [c, i])
      .sort((x, y) => cuTier(x[0]) - cuTier(y[0]) || x[1] - y[1]).map((x) => x[0]).join("");
    const prev = off ? str[off - 1] : "";
    return (prev === "" || /\s/.test(prev) ? "\u25CC" : "") + sorted;
  }).replace(/\uE000/g, "");
}

function convertCu(text, id, sc, opts) {
  const parts = text.replace(/\\/g, "\uE000").split(/(\{[^{}\n]*\})/);
  let out = "";
  for (let i = 0; i < parts.length; i++) {
    if (i % 2 === 0) { out += convertGeneric(parts[i], id, sc, opts); continue; }
    const v = sc.map[parts[i].toLowerCase()];
    out += v !== undefined ? v : parts[i];
  }
  return cuMarks(out);
}

SCHEMES.cu.type = "cu";
CONVERTERS.cu = (t, id, sc, opts) => convertCu(t, id, sc, opts);
