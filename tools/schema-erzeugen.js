"use strict";
const fs = require("fs"), path = require("path");
const { leseThemaDatei, leseDatei, pruefeRegeltypen, grossKlein, leseKontext, leseAkzentRegeln } = require("./urs-lesen.js");

const SCHEMA_VERSION = 1;
const root = path.join(__dirname, "..");
const hex = (s) => String.fromCodePoint(parseInt(s, 16));
const INLINE = ["*", "~", "`", "_"];

function ausgabeZeichen(zeichen) {
  const teile = zeichen.split(" ");
  return teile.length === 2 && teile[0] && teile[1] ? teile[1] : zeichen;
}

function leseTonziffer(regel, meld) {
  const wert = (name) => {
    const p = regel.parameter.find((x) => x.name === name);
    if (!p) meld(regel.zeile, "Regeltyp 11: Parameter " + name + " fehlt (SS-F32)");
    return p ? p.wert : null;
  };
  const nichtLesbar = (name, w) => meld(regel.zeile, "Regeltyp 11: Parameter " + name + " nicht lesbar: " + w);
  const zuordnung = wert("Zuordnung"), ausloeser = wert("Ausl\u00f6ser"), doppelton = wert("Doppelton"), unterdrueckung = wert("Unterdr\u00fcckung");
  if ([zuordnung, ausloeser, doppelton, unterdrueckung].includes(null)) return null;
  let ok = true;
  const digits = {};
  for (const m of zuordnung.matchAll(/`(\d)`\s+([^\s,]+)/g)) digits[m[1]] = m[2];
  if (!Object.keys(digits).length || Object.values(digits).some((v) => [...v].length !== 1)) { nichtLesbar("Zuordnung", zuordnung); ok = false; }
  const ranges = [];
  const rest = ausloeser.replace(/U\+([0-9A-Fa-f]{4,6}) bis U\+([0-9A-Fa-f]{4,6})/g, (_, a, b) => { ranges.push([hex(a), hex(b)]); return ""; });
  const chars = [...rest.matchAll(/U\+([0-9A-Fa-f]{4,6})/g)].map((m) => hex(m[1])).join("");
  if (!ranges.length && !chars) { nichtLesbar("Ausl\u00f6ser", ausloeser); ok = false; }
  const bis = /Ton (\d) bis (\d)/.exec(doppelton);
  const zweite = [...doppelton.split("unmittelbar")[0].matchAll(/`(\d)`/g)].map((m) => m[1]).join("");
  if (!bis || !zweite) { nichtLesbar("Doppelton", doppelton); ok = false; }
  const unterdr = [...unterdrueckung.split(" vor ")[0].matchAll(/`([^`]+)`/g)].map((m) => m[1]).join("");
  if (!unterdr) { nichtLesbar("Unterdr\u00fcckung", unterdrueckung); ok = false; }
  if (!ok) return null;
  let first = "";
  for (let d = Number(bis[1]); d <= Number(bis[2]); d++) first += d;
  return { digits, after: { ranges, chars }, double: { first, second: zweite }, suppress: unterdr };
}

function leseThaana(regel, meld, zeichen, eingaben) {
  const wert = (name) => {
    const p = regel.parameter.find((x) => x.name === name);
    if (!p) meld(regel.zeile, "Regeltyp 16: Parameter " + name + " fehlt (SS-F37)");
    return p ? p.wert : null;
  };
  const nichtLesbar = (name, w) => meld(regel.zeile, "Regeltyp 16: Parameter " + name + " nicht lesbar: " + w);
  const zeile = (name, nr, w) => {
    if (!zeichen.has(nr)) { meld(regel.zeile, "Regeltyp 16: Parameter " + name + " nennt Zeile " + nr + ", die Zeichenliste hat sie nicht"); return null; }
    const z = zeichen.get(nr);
    if ([...z].length !== 1) { nichtLesbar(name, w); return null; }
    return z;
  };
  const bereich = (name, w) => {
    const m = /^Zeichen der Zeilen (\d+) bis (\d+)/.exec(w);
    if (!m || Number(m[1]) > Number(m[2])) { nichtLesbar(name, w); return null; }
    let out = "";
    for (let n = Number(m[1]); n <= Number(m[2]); n++) {
      const z = zeile(name, n, w);
      if (z === null) return null;
      out += z;
    }
    return out;
  };
  const einzel = (name, w) => {
    const m = /^Zeichen der Zeile (\d+)(?:;|$)/.exec(w);
    if (!m) { nichtLesbar(name, w); return null; }
    return zeile(name, Number(m[1]), w);
  };
  const vornasalierung = (w) => {
    const m = /^Zeichen der Zeile (\d+); Ausl\u00f6ser (.+?) direkt vor den Eingaben der Zeilen (\d+(?:, \d+)*(?: und \d+)?)$/.exec(w);
    if (!m) { nichtLesbar("Vornasalierung", w); return null; }
    const char = zeile("Vornasalierung", Number(m[1]), w);
    const marks = [...m[2].matchAll(/`([^`]+)`/g)].map((x) => x[1]);
    if (char === null) return null;
    if (!marks.length) { nichtLesbar("Vornasalierung", w); return null; }
    const before = [];
    for (const n of m[3].match(/\d+/g).map(Number)) {
      const e = eingaben.get(n);
      if (!e || e.length !== 1) { meld(regel.zeile, "Regeltyp 16: Parameter Vornasalierung nennt Zeile " + n + " ohne genau eine Eingabe"); return null; }
      before.push(e[0].toLowerCase());
    }
    return { char, marks, before };
  };
  const verdopplung = (w, sukun, konsonanten) => {
    const m = /^Zeichen der Zeile (\d+); Ausl\u00f6ser: dieselbe Eingabe der Zeilen (\d+) bis (\d+) zweimal hintereinander; Nasale der Zeilen (\d+) und (\d+) mit Zeichen der Zeile (\d+) und Sukun davor$/.exec(w);
    if (!m) { nichtLesbar("Verdopplung", w); return null; }
    if (!zeichen.has(Number(m[1]))) { meld(regel.zeile, "Regeltyp 16: Parameter Verdopplung nennt Zeile " + m[1] + ", die Zeichenliste hat sie nicht"); return null; }
    const char = zeichen.get(Number(m[1]));
    const alle = bereich("Verdopplung", "Zeichen der Zeilen " + m[2] + " bis " + m[3]);
    const nasal1 = zeile("Verdopplung", Number(m[4]), w), nasal2 = zeile("Verdopplung", Number(m[5]), w), noonu = zeile("Verdopplung", Number(m[6]), w);
    if (alle === null || nasal1 === null || nasal2 === null || noonu === null) return null;
    if (alle !== konsonanten) { meld(regel.zeile, "Regeltyp 16: Parameter Verdopplung nennt andere Konsonanten als der Parameter Konsonanten"); return null; }
    return { char, nasals: nasal1 + nasal2, nasalChar: noonu + sukun };
  };
  const konsonanten = wert("Konsonanten"), vokale = wert("Vokalzeichen"), sukun = wert("Sukun"), alifu = wert("Alifu"), trenner = wert("Trenner");
  if ([konsonanten, vokale, sukun, alifu, trenner].includes(null)) return null;
  const separator = [...trenner.matchAll(/`([^`]+)`/g)].map((m) => m[1]).join("");
  if (!separator) nichtLesbar("Trenner", trenner);
  const rules = {
    consonants: bereich("Konsonanten", konsonanten),
    vowels: bereich("Vokalzeichen", vokale),
    sukun: einzel("Sukun", sukun),
    alifu: einzel("Alifu", alifu),
    separator: separator || null
  };
  if (Object.values(rules).includes(null)) return null;
  const vp = regel.parameter.find((x) => x.name === "Vornasalierung");
  if (vp) {
    const vn = vornasalierung(vp.wert);
    if (!vn) return null;
    rules.prenasal = vn;
  }
  const dp = regel.parameter.find((x) => x.name === "Verdopplung");
  if (dp) {
    const vd = verdopplung(dp.wert, rules.sukun, rules.consonants);
    if (!vd) return null;
    rules.doubling = vd;
  }
  return rules;
}

function leseIntonation(regel, meld) {
  const wert = (name) => {
    const p = regel.parameter.find((x) => x.name === name);
    if (!p) meld(regel.zeile, "Regeltyp 13: Parameter " + name + " fehlt (SS-F47)");
    return p ? p.wert : null;
  };
  const nichtLesbar = (name, w) => meld(regel.zeile, "Regeltyp 13: Parameter " + name + " nicht lesbar: " + w);
  const zeichen = wert("Zeichen"), ziel = wert("Zielvokal"), wort = wert("Wort"), unterdrueckung = wert("Unterdr\u00fcckung");
  if ([zeichen, ziel, wort, unterdrueckung].includes(null)) return null;
  let ok = true;
  const marks = {};
  for (const m of zeichen.matchAll(/`([^`])`\s+ergibt\s+\S+\s+\(U\+([0-9A-Fa-f]{4,6})\)/g)) marks[m[1]] = hex(m[2]);
  if (!Object.keys(marks).length || Object.keys(marks).length !== (zeichen.match(/ergibt/g) || []).length) { nichtLesbar("Zeichen", zeichen); ok = false; }
  const z = /^letzter Vokal des Wortes aus ([^;]+)/.exec(ziel);
  const vokale = z ? z[1].trim().split(/\s+/) : [];
  if (!vokale.length || vokale.some((v) => [...v].length !== 1)) { nichtLesbar("Zielvokal", ziel); ok = false; }
  const s = /Schrift `([A-Za-z]+)`/.exec(wort);
  if (!s) { nichtLesbar("Wort", wort); ok = false; }
  const unterdr = [...unterdrueckung.split(" direkt vor ")[0].matchAll(/`([^`]+)`/g)].map((m) => m[1]).join("");
  if (!unterdr) { nichtLesbar("Unterdr\u00fcckung", unterdrueckung); ok = false; }
  if (!ok) return null;
  return { marks, vowels: vokale.join(""), script: s[1], suppress: unterdr };
}

function markdownReserviert(map) {
  const keys = Object.keys(map);
  return INLINE.filter((c) => keys.some((k) => k.startsWith(c) || k.endsWith(c)));
}

const hat = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const LESER = { 10: [leseKontext, "SS-F50"], 11: [leseTonziffer, "SS-F32"], 13: [leseIntonation, "SS-F47"], 15: [leseKontext, "SS-F40"], 16: [leseThaana, "SS-F37"] };

function baueTabelle(abschnitt, holeRegel, meld, zusatz = []) {
  const typen = [];
  const map = {};
  const exakt = new Set(grossKlein(abschnitt).filter((x) => x.exakt).map((x) => x.eingabe));
  for (const z of abschnitt.zeilen) {
    if (z.formen.length) { meld(z.zeile, "Positionsformen werden noch nicht erzeugt (Zeichenliste Zeile " + z.zeile + ")"); continue; }
    if (z.regel.art === "regeltyp") { if (!typen.includes(z.regel.typ)) typen.push(z.regel.typ); continue; }
    if (z.regel.art !== "direkt") continue;
    for (const e of z.eingaben) {
      const key = exakt.has(e) ? e : e.toLowerCase();
      if (hat(map, key)) meld(z.zeile, "Eingabe `" + e + "` kommt mehrfach vor (Zeichenliste Zeile " + z.zeile + ")");
      else map[key] = ausgabeZeichen(z.zeichen);
    }
  }
  const exaktZ = new Set(grossKlein({ zeilen: zusatz }).filter((x) => x.exakt).map((x) => x.eingabe));
  for (const z of zusatz) {
    if (z.formen.length || z.regel.art !== "direkt") { meld(z.zeile, "Akzent-Zeichenliste: nur direkte Zeilen ohne Positionsformen werden erzeugt (Zeile " + z.zeile + ")"); continue; }
    for (const e of z.eingaben) {
      const key = exaktZ.has(e) ? e : e.toLowerCase();
      if (hat(map, key)) meld(z.zeile, "Eingabe `" + e + "` steht in der Zeichenliste und in der Akzent-Zeichenliste (Zeile " + z.zeile + ")");
      else map[key] = ausgabeZeichen(z.zeichen);
    }
  }
  const zeichen = new Map(abschnitt.zeilen.map((z) => [z.nr, ausgabeZeichen(z.zeichen)]));
  const eingabenJeZeile = new Map(abschnitt.zeilen.map((z) => [z.nr, z.eingaben]));
  const arten = [], je = {};
  for (const t of typen.sort((a, b) => a - b)) {
    if (!LESER[t]) { meld(1, "Regeltyp " + t + " wird noch nicht erzeugt (SS-F29)"); continue; }
    const regel = holeRegel(t);
    if (!regel) continue;
    arten.push(t);
    je[t] = LESER[t][0](regel, meld, zeichen, eingabenJeZeile);
  }
  let ruleType = null, rules = null;
  if (arten.length === 1) { ruleType = arten[0]; rules = je[arten[0]]; }
  else if (arten.length > 1) { ruleType = arten; rules = {}; for (const t of arten) rules[String(t)] = je[t]; }
  return { map, ruleType, rules };
}

function leseBeispieltext(id, wurzel = path.join(root, "docs", "beispieltexte")) {
  const meldungen = [];
  if (!id || !fs.existsSync(wurzel)) return { text: null, meldungen };
  const treffer = fs.readdirSync(wurzel, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => path.join(wurzel, d.name, id + ".txt"))
    .filter((p) => fs.existsSync(p));
  if (!treffer.length) return { text: null, meldungen };
  if (treffer.length > 1) { meldungen.push(id + ".txt liegt in mehreren Regionen (SS-F52)"); return { text: null, meldungen }; }
  const zeilen = fs.readFileSync(treffer[0], "utf8").replace(/\r\n/g, "\n").replace(/\n$/, "").split("\n");
  if (zeilen.length < 3 || zeilen.length > 4 || zeilen.some((z) => !z.trim())) {
    meldungen.push(path.basename(treffer[0]) + ": drei oder vier Zeilen ohne Leerzeilen erwartet (BT2, SS-F52)");
    return { text: null, meldungen };
  }
  return { text: zeilen.join("\n"), meldungen };
}

function erzeugeSchema(thema, liste, zusatz = [], akzent = null, beispieltext = null) {
  const meldungen = [];
  const meld = (zeile, text) => meldungen.push({ zeile, text });
  const kopf = thema.kopf;
  if (kopf.schemaIds.length !== 1) meld(1, "Kopf: genau eine Schema-Id erwartet, gefunden " + kopf.schemaIds.length + " (SS-F29)");
  else if (kopf.schemaIds[0].variante) meld(kopf.schemaIds[0].zeile, "Schema-Id mit Variante wird noch nicht erzeugt (SS-F29)");
  const keys = kopf.varianten;
  if (keys.length) {
    if (liste.varianten.length !== keys.length) meld(1, "Zeichenliste: " + liste.varianten.length + " Abschnitte, der Kopf nennt " + keys.length + " Varianten (SS-F43)");
  } else {
    if (kopf.variantentitel !== null) meld(1, "Kopf: Variantentitel ohne Zeilen Variante (SS-F27)");
    if (liste.varianten.length !== 1) meld(1, "Zeichenliste: genau ein Abschnitt erwartet, gefunden " + liste.varianten.length + " (SS-F29)");
  }
  const regelStandard = (t) => {
    const r = thema.regeln.find((x) => x.typ === t);
    if (!r) meld(1, "Regeltyp " + t + " steht in der Zeichenliste, aber der Abschnitt Regeln fehlt (" + LESER[t][1] + ")");
    return r || null;
  };
  const regelVariante = (key) => (t) => {
    const r = thema.regeln.find((x) => x.typ === t);
    if (!r) { meld(1, "Regeltyp " + t + " steht in der Zeichenliste (Variante " + key + "), aber der Abschnitt Regeln fehlt (" + LESER[t][1] + ")"); return null; }
    if (t !== 15) { meld(r.zeile, "Regeltyp " + t + " wird in Varianten noch nicht erzeugt (SS-F42)"); return null; }
    if (!hat(r.varianten, key)) { meld(r.zeile, "Regeltyp " + t + " steht in der Zeichenliste (Variante " + key + "), aber \"#### Variante `" + key + "`\" fehlt (SS-F43)"); return null; }
    return r.varianten[key];
  };
  const standard = liste.varianten.length ? baueTabelle(liste.varianten[0], regelStandard, meld, zusatz) : { map: {}, ruleType: null, rules: null };
  if (akzent) {
    const namen = keys.map((x) => x.key);
    for (const k of Object.keys(akzent.varianten)) {
      if (!namen.includes(k)) meld(1, "Akzentdatei: Variante `" + k + "` steht nicht im Kopf (SS-F43)");
      else if (k === namen[0]) meld(1, "Akzentdatei: Die Standardvariante `" + k + "` hat keinen eigenen Unterabschnitt (SS-F43)");
    }
    if (akzent.standard) {
      if (standard.ruleType !== 15) meld(1, "Akzentdatei: Die Themendatei hat keinen Regeltyp 15 f\u00fcr die Standardvariante (SS-F39)");
      else standard.rules = fuehreZusammen(standard.rules, akzent.standard, meld, "Standardvariante");
    }
  }
  const varianten = [];
  if (keys.length && liste.varianten.length === keys.length) {
    keys.forEach((k, i) => {
      const t = i === 0 ? standard : baueTabelle(liste.varianten[i], regelVariante(k.key), meld);
      if (i > 0 && akzent && hat(akzent.varianten, k.key) && akzent.varianten[k.key]) {
        if (t.ruleType !== 15) meld(1, "Akzentdatei: Die Themendatei hat keinen Regeltyp 15 f\u00fcr die Variante " + k.key + " (SS-F39)");
        else t.rules = fuehreZusammen(t.rules, akzent.varianten[k.key], meld, "Variante " + k.key);
      }
      const eintrag = { key: k.key, label: k.name, map: JSON.parse(JSON.stringify(t.map)) };
      if (t.ruleType !== null) { eintrag.ruleType = t.ruleType; eintrag.rules = JSON.parse(JSON.stringify(t.rules)); }
      varianten.push(eintrag);
    });
  }
  if (meldungen.length) return { schema: null, meldungen };
  const schema = { id: kopf.schemaIds[0].id, label: kopf.bezeichnung, region: kopf.region, scriptGroup: kopf.schriftgruppe, schemaVersion: SCHEMA_VERSION };
  if (kopf.richtung === "rechts-nach-links") schema.rtl = true;
  if (kopf.richtung === "vertikal") schema.vertical = true;
  if (kopf.grossKleinschreibung === "keine") schema.noCase = true;
  schema.bufferUnit = kopf.puffereinheit;
  if (kopf.anfuehrungszeichen && typeof kopf.anfuehrungszeichen === "object") schema.quotes = { open: kopf.anfuehrungszeichen.open, close: kopf.anfuehrungszeichen.close };
  schema.map = standard.map;
  if (standard.ruleType !== null) { schema.ruleType = standard.ruleType; schema.rules = standard.rules; }
  const belegt = markdownReserviert(standard.map);
  if (belegt.length) schema.markdownReserved = belegt;
  if (kopf.variantentitel !== null) schema.variantTitle = kopf.variantentitel;
  if (varianten.length) schema.variants = varianten;
  if (beispieltext !== null) schema.exampleText = beispieltext;
  if (thema.hinweise.length) schema.notes = thema.hinweise.map((h) => h.text).join(" \u00b7 ");
  return { schema, meldungen };
}

function serialisiere(schema) {
  return JSON.stringify(schema, null, 2) + "\n";
}

const AKZENT_DATEI = path.join(root, "docs", "urs", "akzent-slawisch", "akzent-slawisch-zeichenliste.md");
const AKZENT_IDS = ["uk"];

function akzentZeilen(id) {
  if (!AKZENT_IDS.includes(id)) return { zeilen: [], meldungen: [] };
  if (!fs.existsSync(AKZENT_DATEI)) return { zeilen: [], meldungen: [{ datei: AKZENT_DATEI, zeile: 1, text: "Akzent-Zeichenliste fehlt (E37)" }] };
  const r = leseDatei(AKZENT_DATEI);
  const tabellen = r.varianten.filter((v) => v.abschnitt.includes("(`" + id + "`)"));
  const meldungen = r.meldungen.slice();
  if (!tabellen.length) meldungen.push({ datei: AKZENT_DATEI, zeile: 1, text: "Akzent-Zeichenliste: keine Tabelle im Abschnitt mit (`" + id + "`) (E37)" });
  return { zeilen: [].concat(...tabellen.map((v) => v.zeilen)), meldungen };
}

const AKZENT_REGELN_DATEI = path.join(root, "docs", "urs", "akzent-slawisch", "akzent-slawisch.md");

function akzentRegeln(id) {
  if (!AKZENT_IDS.includes(id)) return { standard: null, varianten: {}, meldungen: [] };
  if (!fs.existsSync(AKZENT_REGELN_DATEI)) return { standard: null, varianten: {}, meldungen: [{ datei: AKZENT_REGELN_DATEI, zeile: 1, text: "Akzentdatei fehlt (SS-F39)" }] };
  const r = leseAkzentRegeln(fs.readFileSync(AKZENT_REGELN_DATEI, "utf8"), AKZENT_REGELN_DATEI, [id]);
  const e = hat(r.schriften, id) ? r.schriften[id] : null;
  const meldungen = r.meldungen.slice();
  if (!e) meldungen.push({ datei: AKZENT_REGELN_DATEI, zeile: 1, text: "Akzentdatei: Unterabschnitt \"#### `" + id + "`\" fehlt (SS-F39)" });
  return { standard: e ? e.standard : null, varianten: e ? e.varianten : {}, meldungen };
}

function fuehreZusammen(rules, akz, meld, wo) {
  if (!rules || !akz) return rules;
  const sets = Object.assign({}, rules.sets), table = Object.assign({}, rules.table);
  for (const k of Object.keys(akz.sets)) {
    if (hat(sets, k)) meld(1, "Akzentdatei: Menge `" + k + "` steht auch in der Themendatei (E36, " + wo + ")");
    else sets[k] = akz.sets[k];
  }
  for (const k of Object.keys(akz.table)) {
    if (hat(table, k)) meld(1, "Akzentdatei: Schl\u00fcssel `" + k + "` steht auch in der Themendatei (E36, " + wo + ")");
    else table[k] = akz.table[k];
  }
  return { sets, table };
}

const AZ_AUSNAHMEN = ["xs", "armi"];

function erzeugeDatei(themaPfad) {
  const thema = leseThemaDatei(themaPfad);
  const listePfad = themaPfad.replace(/\.md$/, "-zeichenliste.md");
  const meldungen = thema.meldungen.slice();
  let liste = { varianten: [], meldungen: [] };
  if (fs.existsSync(listePfad)) {
    liste = leseDatei(listePfad);
    meldungen.push(...liste.meldungen, ...pruefeRegeltypen(thema, liste, themaPfad));
  } else meldungen.push({ datei: listePfad, zeile: 1, text: "Zeichenliste fehlt" });
  const az = akzentZeilen(thema.kopf.schemaIds.length === 1 ? thema.kopf.schemaIds[0].id : "");
  meldungen.push(...az.meldungen);
  const ar = akzentRegeln(thema.kopf.schemaIds.length === 1 ? thema.kopf.schemaIds[0].id : "");
  meldungen.push(...ar.meldungen);
  const btId = thema.kopf.schemaIds.length === 1 ? thema.kopf.schemaIds[0].id : "";
  const bt = leseBeispieltext(btId);
  for (const t of bt.meldungen) meldungen.push({ datei: themaPfad, zeile: 1, text: t });
  const r = erzeugeSchema(thema, liste, az.zeilen, ar, bt.text);
  for (const m of r.meldungen) meldungen.push({ datei: themaPfad, zeile: m.zeile, text: m.text });
  const id = thema.kopf.schemaIds.length === 1 ? thema.kopf.schemaIds[0].id : "";
  if (id && thema.kopf.anfuehrungszeichen === null && !AZ_AUSNAHMEN.includes(id) && !meldungen.some((m) => /Anf\u00fchrungszeichen/.test(m.text))) meldungen.push({ datei: themaPfad, zeile: 1, text: "Kopf: Zeile Anf\u00fchrungszeichen fehlt (AZ12)" });
  return { thema, liste, schema: r.schema, meldungen };
}

module.exports = { erzeugeSchema, serialisiere, erzeugeDatei, markdownReserviert, leseBeispieltext };

if (require.main === module) {
  const gruen = (s) => "\u001b[32m" + s + "\u001b[0m", rot = (s) => "\u001b[31m" + s + "\u001b[0m";
  const args = process.argv.slice(2);
  const pruefen = args.includes("--check");
  const dateien = args.filter((a) => a !== "--check");
  if (!dateien.length) { console.log(rot("Aufruf: node tools/schema-erzeugen.js <thema.md> ... [--check]")); process.exit(2); }
  let fehler = 0;
  for (const d of dateien) {
    const r = erzeugeDatei(d);
    if (r.meldungen.length || !r.schema) {
      console.log(rot(d + ": " + r.meldungen.length + " Meldung(en), kein Schema erzeugt"));
      for (const m of r.meldungen) console.log(rot("  " + path.basename(m.datei) + " Zeile " + m.zeile + ": " + m.text));
      fehler += Math.max(1, r.meldungen.length);
      continue;
    }
    const ziel = path.join(root, "src", "schemes", r.schema.id + ".json");
    const text = serialisiere(r.schema);
    if (pruefen) {
      const gleich = fs.existsSync(ziel) && fs.readFileSync(ziel, "utf8") === text;
      console.log(gleich ? gruen("OK: " + path.relative(root, ziel) + " entspricht der URS") : rot("ABWEICHUNG: " + path.relative(root, ziel) + " entspricht nicht der URS"));
      if (!gleich) fehler++;
    } else {
      fs.mkdirSync(path.dirname(ziel), { recursive: true });
      fs.writeFileSync(ziel, text, "utf8");
      console.log(gruen(path.relative(root, ziel) + " geschrieben (" + Object.keys(r.schema.map).length + " Zuordnungen, " + (r.schema.exampleText ? r.schema.exampleText.split("\n").length + " Beispielzeilen" : "ohne Beispieltext") + ")"));
    }
  }
  process.exit(fehler ? 1 : 0);
}
