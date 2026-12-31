/* Regeltyp 11 (Tonziffer): Laufzeit fuer rules { digits, after, double, suppress } nach HS-W13 und SS-F32 (#618; docs/urs/lisu/lisu.md E3, E8, E10, E11) */
function regeltyp11Tabelle(schema) {
  const map = schema.map || {}, r = schema.rules || {};
  const einzeln = (s) => typeof s === "string" && Array.from(s).length === 1;
  const d = r.digits;
  if (!d || typeof d !== "object" || !Object.keys(d).length || !Object.keys(d).every((k) => /^[0-9]$/.test(k) && einzeln(d[k]))) {
    throw new Error("Regeltyp 11: rules.digits braucht Ziffern mit je einem Zeichen (Schema " + schema.id + ")");
  }
  const a = r.after;
  if (!a || !Array.isArray(a.ranges) || typeof a.chars !== "string" || !a.ranges.every((p) => Array.isArray(p) && p.length === 2 && einzeln(p[0]) && einzeln(p[1]))) {
    throw new Error("Regeltyp 11: rules.after braucht ranges und chars (Schema " + schema.id + ")");
  }
  if (!r.double || typeof r.double.first !== "string" || typeof r.double.second !== "string") {
    throw new Error("Regeltyp 11: rules.double braucht first und second (Schema " + schema.id + ")");
  }
  if (typeof r.suppress !== "string") throw new Error("Regeltyp 11: rules.suppress fehlt oder ist keine Zeichenkette (Schema " + schema.id + ")");
  const keys = Object.keys(map).map((k) => Array.from(k)).sort((x, y) => y.length - x.length);
  const bereiche = a.ranges.map((p) => [p[0].codePointAt(0), p[1].codePointAt(0)]);
  return { r, map, keys, bereiche, chars: Array.from(a.chars) };
}

function regeltyp11Ausloeser(tab, c) {
  const p = c.codePointAt(0);
  return tab.chars.includes(c) || tab.bereiche.some((b) => p >= b[0] && p <= b[1]);
}

function convertRegeltyp11(text, sc) {
  const tab = sc.r11, r = tab.r;
  const t = Array.from(String(text).replace(/[\u02bb\u02bc\u2019\u2018]/g, "'").replace(/[\u201c\u201d]/g, '"'));
  let out = "", davor = "", tonDavor = null, gesperrt = false, i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === "\\") { gesperrt = true; i++; continue; }
    if (Object.prototype.hasOwnProperty.call(r.digits, c)) {
      const doppelt = tonDavor !== null && r.double.first.includes(tonDavor) && r.double.second.includes(c);
      if (!gesperrt && davor !== "" && (regeltyp11Ausloeser(tab, davor) || doppelt)) {
        out += r.digits[c];
        davor = r.digits[c];
        tonDavor = c;
      } else {
        out += c;
        davor = c;
        tonDavor = null;
      }
      gesperrt = false;
      i++;
      continue;
    }
    const k = tab.keys.find((kk) => kk.every((ch, n) => t[i + n] !== undefined && t[i + n].toLowerCase() === ch));
    if (k) {
      const aus = tab.map[k.join("")];
      out += aus;
      davor = Array.from(aus).pop();
      i += k.length;
    } else {
      out += c;
      davor = c;
      i++;
    }
    tonDavor = null;
    gesperrt = false;
  }
  return out;
}

function regeltyp11Registrieren(schema) {
  const sc = Object.assign({}, schema, { type: "regeltyp11" });
  sc.r11 = regeltyp11Tabelle(schema);
  SCHEMES[schema.id] = sc;
  registerSchemes();
  return SCHEMES[schema.id];
}
