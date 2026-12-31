/* Regeltyp 16 (Thaana-Vokalisierung): Laufzeit fuer rules { consonants, vowels, sukun, alifu, separator, prenasal, doubling } nach HS-W21, SS-F36 und SS-F37 (#653; docs/urs/editor/editor.md E92, E93; docs/urs/dhivehi/dhivehi.md DV17) */
function regeltyp16Tabelle(schema) {
  const map = schema.map || {}, r = schema.rules || {};
  for (const f of ["consonants", "vowels", "sukun", "alifu", "separator"]) {
    if (typeof r[f] !== "string" || r[f] === "") throw new Error("Regeltyp 16: rules." + f + " fehlt oder ist keine Zeichenkette (Schema " + schema.id + ")");
  }
  const pn = r.prenasal || null;
  if (pn && (typeof pn.char !== "string" || !Array.isArray(pn.marks) || !Array.isArray(pn.before))) {
    throw new Error("Regeltyp 16: rules.prenasal braucht char, marks und before (Schema " + schema.id + ")");
  }
  const dp = r.doubling || null;
  if (dp && (typeof dp.char !== "string" || dp.char === "" || typeof dp.nasals !== "string" || typeof dp.nasalChar !== "string")) {
    throw new Error("Regeltyp 16: rules.doubling braucht char, nasals und nasalChar (Schema " + schema.id + ")");
  }
  const nachLaenge = {};
  let max = 0;
  for (const k of Object.keys(map)) {
    const zeichen = Array.from(k), aus = map[k], einzeln = Array.from(aus).length === 1;
    const art = einzeln && r.consonants.includes(aus) ? "K" : einzeln && r.vowels.includes(aus) ? "V" : "P";
    (nachLaenge[zeichen.length] = nachLaenge[zeichen.length] || []).push({ zeichen, aus, art });
    if (zeichen.length > max) max = zeichen.length;
  }
  return { r, pn, dp, nachLaenge, max };
}

function regeltyp16Finde(tab, t, i) {
  const passt = (e, vergleich) => e.zeichen.every((ch, m) => t[i + m] !== undefined && vergleich(t[i + m], ch));
  let exakt = null;
  for (let n = tab.max; n >= 1 && !exakt; n--) {
    exakt = (tab.nachLaenge[n] || []).find((e) => passt(e, (x, ch) => x === ch)) || null;
  }
  let klein = null;
  for (let n = tab.max; n >= 1 && !klein; n--) {
    if (exakt && n <= exakt.zeichen.length) break;
    klein = (tab.nachLaenge[n] || []).find((e) => (!exakt || e.art === exakt.art) && passt(e, (x, ch) => x.toLowerCase() === ch)) || null;
  }
  return klein || exakt;
}

function regeltyp16Vornasal(tab, t, i) {
  if (!tab.pn) return 0;
  for (const mark of tab.pn.marks) {
    const m = Array.from(mark);
    if (!m.every((ch, n) => t[i + n] === ch)) continue;
    const j = i + m.length;
    const treffer = tab.pn.before.find((b) => Array.from(b).every((ch, n) => t[j + n] === ch));
    if (!treffer) continue;
    const b = Array.from(treffer);
    if (tab.dp && b.every((ch, n) => t[j + b.length + n] === ch)) continue;
    return m.length;
  }
  return 0;
}

function convertRegeltyp16(text, sc) {
  const tab = sc.r16, r = tab.r;
  const t = Array.from(String(text).normalize("NFC"));
  const teile = [];
  let i = 0;
  while (i < t.length) {
    const c = t[i];
    if (r.separator.includes(c)) { teile.push({ art: "S", aus: "" }); i++; continue; }
    const n = regeltyp16Vornasal(tab, t, i);
    if (n) { teile.push({ art: "N", aus: tab.pn.char }); i += n; continue; }
    const e = regeltyp16Finde(tab, t, i);
    if (e) {
      const eingabe = e.zeichen.join(""), letzte = teile[teile.length - 1];
      if (e.art === "K" && tab.dp && letzte && letzte.art === "K" && letzte.eingabe === eingabe && !letzte.gedoppelt) {
        teile[teile.length - 1] = { art: "P", aus: tab.dp.nasals.includes(e.aus) ? tab.dp.nasalChar : tab.dp.char };
        teile.push({ art: "K", aus: e.aus, eingabe, gedoppelt: true });
      } else teile.push({ art: e.art, aus: e.aus, eingabe });
      i += e.zeichen.length;
      continue;
    }
    teile.push({ art: "P", aus: c });
    i++;
  }
  let out = "";
  for (let k = 0; k < teile.length; k++) {
    const p = teile[k], next = teile[k + 1];
    if (p.art === "K") {
      if (next && next.art === "V") { out += p.aus + next.aus; k++; }
      else out += p.aus + r.sukun;
    } else if (p.art === "V") out += r.alifu + p.aus;
    else out += p.aus;
  }
  return out.normalize("NFC");
}

function regeltyp16Registrieren(schema) {
  const sc = Object.assign({}, schema, { type: "regeltyp16" });
  sc.r16 = regeltyp16Tabelle(schema);
  SCHEMES[schema.id] = sc;
  registerSchemes();
  return SCHEMES[schema.id];
}
