"use strict";
const fs = require("fs");

const KOPF = ["Nr.", null, "IPA", "Latein", "Eingabe", "Regel", "Begr\u00fcndung", "Beispiel", "Status"];

function zellen(zeile) {
  let s = zeile.trim();
  if (s[0] === "|") s = s.slice(1);
  if (s.endsWith("|") && !s.endsWith("\\|")) s = s.slice(0, -1);
  const out = [];
  let cur = "";
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === "\\" && s[i + 1] === "|") { cur += "|"; i++; }
    else if (c === "|") { out.push(cur.trim()); cur = ""; }
    else cur += c;
  }
  out.push(cur.trim());
  return out;
}

function eingaben(zelle, meld) {
  if (zelle === "-") return [];
  const out = [];
  let i = 0;
  while (i < zelle.length) {
    const c = zelle[i];
    if (c === "`") {
      let n = 0;
      while (zelle[i + n] === "`") n++;
      const start = i + n;
      let j = start, ende = -1;
      while (j < zelle.length) {
        if (zelle[j] === "`") {
          let m = 0;
          while (zelle[j + m] === "`") m++;
          if (m === n) { ende = j; break; }
          j += m;
        } else j++;
      }
      if (ende < 0) { meld("Backtick-Spanne in der Eingabe nicht geschlossen: " + zelle); return out; }
      let inh = zelle.slice(start, ende);
      if (inh[0] === " " && inh[inh.length - 1] === " " && /[^ ]/.test(inh)) inh = inh.slice(1, -1);
      out.push(inh);
      i = ende + n;
    } else if (c === "," || c === " ") i++;
    else { meld("Text au\u00dferhalb von Backticks in der Eingabe: " + zelle); return out; }
  }
  if (!out.length) meld("Eingabe leer (erwartet Backticks oder -)");
  return out;
}

function regel(zelle, meld) {
  if (zelle === "-") return { art: "direkt", text: "-" };
  const m = /^Regeltyp (\d+)(?: \((.*)\))?$/.exec(zelle);
  if (m) return { art: "regeltyp", typ: Number(m[1]), parameter: m[2] || "", text: zelle };
  meld("Regel nicht lesbar (erwartet - oder Regeltyp <Zahl> (...)): " + zelle);
  return { art: "unbekannt", text: zelle };
}

function formen(zelle) {
  const out = [];
  for (const t of zelle.split(";").map((x) => x.trim())) {
    const m = /^(\p{L}+):\s*(.+)$/u.exec(t);
    if (!m) return [];
    out.push({ name: m[1], wert: m[2] === "\u2205" ? "" : m[2] });
  }
  return out.length > 1 ? out : [];
}

function grossKlein(variante) {
  const gruppen = new Map();
  for (const z of variante.zeilen) {
    for (const e of z.eingaben) {
      const k = e.toLowerCase();
      if (!gruppen.has(k)) gruppen.set(k, []);
      gruppen.get(k).push({ eingabe: e, zeichen: z.zeichen, zeile: z.zeile });
    }
  }
  const out = [];
  for (const eintraege of gruppen.values()) {
    for (const a of eintraege) {
      const exakt = eintraege.some((b) => b.eingabe !== a.eingabe && b.zeichen !== a.zeichen);
      out.push({ eingabe: a.eingabe, zeile: a.zeile, exakt });
    }
  }
  return out;
}

function leseZeichenliste(text, datei) {
  const meldungen = [];
  const varianten = [];
  const zeilen = text.replace(/\r\n/g, "\n").split("\n");
  let titel = "";
  let abschnitt = "";
  let tab = null;
  for (let i = 0; i < zeilen.length; i++) {
    const l = zeilen[i];
    const nr = i + 1;
    const meld = (t) => meldungen.push({ datei, zeile: nr, text: t });
    const h = /^(#{1,6})\s+(.*)$/.exec(l);
    if (h) { titel = h[2].trim(); if (h[1].length <= 2) abschnitt = titel; tab = null; continue; }
    if (!l.trim().startsWith("|")) { tab = null; continue; }
    const c = zellen(l);
    if (!tab) {
      if (c[0] !== "Nr.") { tab = { art: "fremd" }; continue; }
      const ok = c.length === KOPF.length && KOPF.every((k, j) => k === null || c[j] === k);
      if (!ok) {
        meld("nicht ZL-Z10: Kopfzeile hat " + c.length + " Spalten (" + c.join(" | ") + ")");
        tab = { art: "fremd" };
        continue;
      }
      tab = { art: "liste", sep: true, variante: { titel, abschnitt, zeile: nr, zeilen: [] } };
      varianten.push(tab.variante);
      continue;
    }
    if (tab.art === "fremd") continue;
    if (tab.sep) {
      tab.sep = false;
      if (c.every((x) => /^:?-+:?$/.test(x))) continue;
      meld("Trennzeile unter der Kopfzeile fehlt");
    }
    if (c.length !== KOPF.length) { meld("Zeile hat " + c.length + " statt " + KOPF.length + " Spalten"); continue; }
    if (!/^\d+$/.test(c[0])) { meld("Nr. keine Zahl: " + c[0]); continue; }
    const vz = tab.variante.zeilen;
    const nummer = Number(c[0]);
    if (vz.length && nummer !== vz[vz.length - 1].nr + 1) meld("Nr. " + nummer + " folgt nicht auf " + vz[vz.length - 1].nr);
    vz.push({
      zeile: nr, nr: nummer,
      zeichen: c[1].replace(/^\u25cc\s*/, ""),
      formen: formen(c[1].replace(/^\u25cc\s*/, "")),
      ipa: c[2], latein: c[3],
      eingaben: eingaben(c[4], meld),
      regel: regel(c[5], meld),
      begruendung: c[6], beispiel: c[7], status: c[8],
    });
  }
  return { varianten, meldungen };
}

function leseDatei(pfad) {
  return leseZeichenliste(fs.readFileSync(pfad, "utf8"), pfad);
}

const ABSCHNITTE = ["Kopf", "Hinweise", "Regeln", "Beispiele"];
const BEISPIELE_KOPF = ["Eingabe", "Ausgabe", "Quelle", "Status"];
const PARAMETER_KOPF = ["Parameter", "Wert", "Quelle", "Status"];
const KOPF_FELDER = { "Bezeichnung": "bezeichnung", "Region": "region", "Schriftgruppe": "schriftgruppe", "Richtung": "richtung", "Puffereinheit": "puffereinheit", "Variantentitel": "variantentitel", "Anf\u00fchrungszeichen": "anfuehrungszeichen", "Gro\u00df- und Kleinschreibung": "grossKleinschreibung" };
const KOPF_OPTIONAL = ["Puffereinheit", "Variantentitel", "Anf\u00fchrungszeichen", "Gro\u00df- und Kleinschreibung"];
const RICHTUNGEN = ["links-nach-rechts", "rechts-nach-links", "vertikal"];
const PUFFEREINHEITEN = ["wort", "silbe", "wort-auswahl"];
const GROSS_KLEIN_WERTE = ["keine"];

function abschnitte(zeilen, meld) {
  const out = {};
  let akt = null;
  for (let i = 0; i < zeilen.length; i++) {
    const h = /^##\s+(.*?)\s*$/.exec(zeilen[i]);
    if (h) {
      akt = ABSCHNITTE.includes(h[1]) ? h[1] : null;
      if (akt && out[akt]) { meld(i + 1, "Abschnitt " + akt + " kommt mehrfach vor"); akt = null; }
      else if (akt) out[akt] = { zeile: i + 1, zeilen: [] };
      continue;
    }
    if (akt) out[akt].zeilen.push({ zeile: i + 1, text: zeilen[i] });
  }
  return out;
}

function leseKopf(ab, kopf, meld) {
  for (const z of ab.zeilen) {
    const m = /^- ([^:]+):\s*(.*)$/.exec(z.text);
    if (!m) continue;
    const feld = m[1].trim(), wert = m[2].trim();
    if (feld === "Schema-Id") {
      const s = /^`([^`]+)`(?:\s*\(([^)]+)\))?$/.exec(wert);
      if (s) kopf.schemaIds.push({ id: s[1], variante: s[2] || "", zeile: z.zeile });
      else meld(z.zeile, "Schema-Id nicht lesbar (erwartet `<id>` oder `<id>` (<Variante>)): " + wert);
    } else if (feld === "Variante") {
      const v = /^`([^`]+)`\s*\(([^)]+)\)$/.exec(wert);
      if (!v) meld(z.zeile, "Variante nicht lesbar (erwartet `<key>` (<Name>)): " + wert);
      else if (kopf.varianten.some((x) => x.key === v[1])) meld(z.zeile, "Variante `" + v[1] + "` kommt mehrfach vor");
      else kopf.varianten.push({ key: v[1], name: v[2].trim(), zeile: z.zeile });
    } else if (KOPF_FELDER[feld]) {
      const k = KOPF_FELDER[feld];
      if (kopf[k] !== null) meld(z.zeile, feld + " kommt mehrfach vor");
      else {
        kopf[k] = wert;
        if (!wert) meld(z.zeile, feld + " ist leer");
        else if (feld === "Richtung" && !RICHTUNGEN.includes(wert)) meld(z.zeile, "Richtung nicht lesbar (erwartet " + RICHTUNGEN.join(", ") + "): " + wert);
        else if (feld === "Puffereinheit" && !PUFFEREINHEITEN.includes(wert)) meld(z.zeile, "Puffereinheit nicht lesbar (erwartet " + PUFFEREINHEITEN.join(", ") + "): " + wert);
        else if (feld === "Gro\u00df- und Kleinschreibung" && !GROSS_KLEIN_WERTE.includes(wert)) meld(z.zeile, "Gro\u00df- und Kleinschreibung nicht lesbar (erwartet " + GROSS_KLEIN_WERTE.join(", ") + "): " + wert);
        else if (feld === "Anf\u00fchrungszeichen") {
          const q = /^`([^`]+)`\s+`([^`]+)`$/.exec(wert);
          kopf[k] = q ? { open: q[1], close: q[2] } : null;
          if (!q) meld(z.zeile, "Anf\u00fchrungszeichen nicht lesbar (erwartet `<open>` `<close>`): " + wert);
        }
      }
    }
  }
  if (!kopf.schemaIds.length) meld(ab.zeile, "Kopf: Zeile Schema-Id fehlt");
  for (const f of Object.keys(KOPF_FELDER)) if (!KOPF_OPTIONAL.includes(f) && kopf[KOPF_FELDER[f]] === null) meld(ab.zeile, "Kopf: Zeile " + f + " fehlt");
  if (kopf.puffereinheit === null) kopf.puffereinheit = "wort";
}

function leseHinweise(ab, hinweise, meld) {
  for (const z of ab.zeilen) {
    if (!z.text.trim()) continue;
    const m = /^- (\S.*)$/.exec(z.text);
    if (m) hinweise.push({ zeile: z.zeile, text: m[1].trim() });
    else meld(z.zeile, "Hinweis: Zeile ohne Aufz\u00e4hlungszeichen (jeder Hinweis steht auf einer Zeile): " + z.text.trim());
  }
  if (!hinweise.length) meld(ab.zeile, "Abschnitt Hinweise ist leer");
}

function leseParameter(zeilen, nummern, meld) {
  const out = [];
  let stufe = 0;
  for (let i = 0; i < zeilen.length; i++) {
    const t = zeilen[i].trim();
    if (!t.startsWith("|")) { stufe = 0; continue; }
    const c = zellen(t);
    if (stufe === 0) {
      stufe = c.length === PARAMETER_KOPF.length && PARAMETER_KOPF.every((k, j) => c[j] === k) ? 1 : 3;
      continue;
    }
    if (stufe === 3) continue;
    if (stufe === 1) {
      stufe = 2;
      if (c.every((x) => /^:?-+:?$/.test(x))) continue;
      meld(nummern[i], "Regeln: Trennzeile unter der Kopfzeile der Parametertabelle fehlt");
    }
    if (c.length !== PARAMETER_KOPF.length) { meld(nummern[i], "Regeln: Parameterzeile hat " + c.length + " statt " + PARAMETER_KOPF.length + " Spalten"); continue; }
    out.push({ zeile: nummern[i], name: c[0], wert: c[1], quelle: c[2], status: c[3] });
  }
  return out;
}

function leseRegeln(ab, regeln, meld) {
  let akt = null, ziel = null;
  const buckets = [];
  for (const z of ab.zeilen) {
    const h = /^###\s+(.*?)\s*$/.exec(z.text);
    if (h) {
      const m = /^Regeltyp (\d+) \((.+)\)$/.exec(h[1]);
      if (!m) { meld(z.zeile, "Regeln: \u00dcberschrift nicht lesbar (erwartet ### Regeltyp <Nr> (<Name>)): " + h[1]); akt = null; ziel = null; continue; }
      const typ = Number(m[1]);
      if (regeln.some((r) => r.typ === typ)) meld(z.zeile, "Regeln: Regeltyp " + typ + " kommt mehrfach vor");
      akt = { typ, name: m[2], zeile: z.zeile, text: "", parameter: [], varianten: {} };
      ziel = { zeilen: [] };
      buckets.push({ regel: akt, ziel });
      regeln.push(akt);
      continue;
    }
    const v = /^####\s+Variante\s+`([^`]+)`\s*$/.exec(z.text);
    if (v) {
      if (!akt) { meld(z.zeile, "Regeln: Variante ohne Regeltyp-\u00dcberschrift: " + z.text.trim()); continue; }
      if (Object.prototype.hasOwnProperty.call(akt.varianten, v[1])) {
        meld(z.zeile, "Regeln: Variante `" + v[1] + "` kommt im Regeltyp " + akt.typ + " mehrfach vor");
        ziel = { zeilen: [] };
        continue;
      }
      ziel = { zeile: z.zeile, zeilen: [] };
      akt.varianten[v[1]] = ziel;
      continue;
    }
    if (!z.text.trim()) { if (ziel) ziel.zeilen.push({ zeile: z.zeile, text: "" }); continue; }
    if (!akt) { meld(z.zeile, "Regeln: Text ohne Regeltyp-\u00dcberschrift: " + z.text.trim()); continue; }
    ziel.zeilen.push({ zeile: z.zeile, text: z.text });
  }
  for (const b of buckets) {
    const texte = b.ziel.zeilen.map((x) => x.text);
    b.regel.text = texte.join("\n").trim();
    b.regel.zeilen = b.ziel.zeilen;
    b.regel.parameter = leseParameter(texte, b.ziel.zeilen.map((x) => x.zeile), meld);
  }
}

const KONTEXT_KOPF = ["Eingabe", "Nr.", "Bedingung (ODER)", "Ausgabe"];
const hat = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

function kontextEingaben(zelle) {
  const out = [...zelle.matchAll(/`([^`]+)`/g)].map((m) => m[1]);
  const rest = zelle.replace(/`[^`]+`/g, "").replace(/\([^)]*\)/g, "").replace(/[,\s]/g, "");
  return rest || !out.length ? null : out;
}

function kontextAusgabe(zelle) {
  let out = "";
  for (const teil of zelle.split(" + ")) {
    const t = teil.trim();
    const m = /^U\+([0-9A-Fa-f]{4,6})$/.exec(t);
    if (m) out += String.fromCodePoint(parseInt(m[1], 16));
    else if (t && !/[`|]/.test(t)) out += t;
    else return null;
  }
  return out;
}

function kontextBedingung(text, sets) {
  let m = /^`(wordStart|wordEnd|wordUpper|wholeWord|escaped)`$/.exec(text);
  if (m) return { [m[1]]: true };
  m = /^`(vowelBefore|vowelAfter|charBefore|letterBeforeExcept)` = (.+)$/.exec(text);
  if (m) {
    const b = /^`([^`]+)`$/.exec(m[2]);
    if (!b) return /`/.test(m[2]) ? null : { [m[1]]: m[2] };
    return hat(sets, b[1]) ? { [m[1]]: b[1] } : null;
  }
  m = /^`charsBefore` = (.+)$/.exec(text);
  if (m) {
    const namen = m[1].split(";").map((x) => /^\s*`([^`]+)`\s*$/.exec(x));
    if (namen.length !== 2 || namen.some((x) => !x || !hat(sets, x[1]))) return null;
    return { charsBefore: [namen[0][1], namen[1][1]] };
  }
  return null;
}

function leseKontext(regel, meld) {
  let ok = true;
  const fehler = (zeile, text) => { ok = false; meld(zeile, "Regeltyp " + (regel.typ || 15) + ": " + text); };
  const zeilen = regel.zeilen || [];
  const sets = {};
  for (const z of zeilen) {
    const mm = /^Mengen \(`sets`\)[^:]*:\s*(.+)$/.exec(z.text.trim());
    if (!mm) continue;
    for (const teil of mm[1].replace(/\s*\([^)]*\)/g, "").replace(/\.\s*$/, "").split("; ")) {
      const e = /^`([^`]+)`\s*=\s*(.+?)\s*$/.exec(teil);
      const zeichen = e ? e[2].split(/\s+/) : [];
      if (!e || zeichen.some((c) => [...c].length !== 1)) { fehler(z.zeile, "Menge nicht lesbar: " + teil); continue; }
      if (hat(sets, e[1])) { fehler(z.zeile, "Menge " + e[1] + " kommt mehrfach vor"); continue; }
      sets[e[1]] = zeichen.join("");
    }
  }
  const table = {};
  let stufe = 0, letzte = null, nr = 0, uebersprungen = false;
  const fest = [];
  for (const z of zeilen) {
    const mm = /^Feste Schreibung \(`keepCase`\):\s*(.+?)\.?\s*$/.exec(z.text.trim());
    if (!mm) continue;
    for (const teil of mm[1].split("; ")) {
      const e = /^(.+?)\s+Nr\.\s*(\d+)$/.exec(teil.trim());
      const keys = e ? kontextEingaben(e[1]) : null;
      if (!keys) { fehler(z.zeile, "Feste Schreibung nicht lesbar: " + teil); continue; }
      fest.push({ zeile: z.zeile, keys, nr: Number(e[2]) });
    }
  }
  for (const z of zeilen) {
    const t = z.text.trim();
    if (!t.startsWith("|")) { stufe = 0; continue; }
    const c = zellen(t);
    if (stufe === 0) {
      stufe = c.length === KONTEXT_KOPF.length && KONTEXT_KOPF.every((k, j) => c[j] === k) ? 1 : 3;
      continue;
    }
    if (stufe === 3) continue;
    if (stufe === 1) {
      stufe = 2;
      if (c.every((x) => /^:?-+:?$/.test(x))) continue;
      fehler(z.zeile, "Trennzeile unter der Kopfzeile der Tabelle fehlt");
    }
    if (c.length !== KONTEXT_KOPF.length) { fehler(z.zeile, "Zeile hat " + c.length + " statt " + KONTEXT_KOPF.length + " Spalten"); continue; }
    const keys = kontextEingaben(c[0]);
    if (!keys) { fehler(z.zeile, "Eingabe nicht lesbar: " + c[0]); continue; }
    if (c[0] !== letzte) {
      letzte = c[0]; nr = 0;
      uebersprungen = keys.some((k) => hat(table, k));
      if (uebersprungen) fehler(z.zeile, "Eingabe " + keys.join(", ") + " kommt mehrfach vor");
      else for (const k of keys) table[k] = [];
    }
    if (uebersprungen) continue;
    nr++;
    if (c[1] !== String(nr)) { fehler(z.zeile, "Nr. " + c[1] + " statt " + nr + " (die Nr. z\u00e4hlt je Eingabezeile ab 1)"); continue; }
    const fall = {};
    if (c[2] !== "(immer)") {
      const teile = c[2].split(" oder ");
      const when = teile.map((x) => kontextBedingung(x.trim(), sets));
      const schlecht = teile.filter((x, i) => !when[i]);
      if (schlecht.length) { fehler(z.zeile, "Bedingung nicht lesbar: " + schlecht.join(" oder ")); continue; }
      fall.when = when;
    }
    const nein = c[3] === "nicht anwenden";
    const out = nein ? null : kontextAusgabe(c[3]);
    if (out === null && !nein) { fehler(z.zeile, "Ausgabe nicht lesbar: " + c[3]); continue; }
    fall.output = out;
    for (const k of keys) table[k].push(JSON.parse(JSON.stringify(fall)));
  }
  for (const f of fest) for (const k of f.keys) {
    const faelle = hat(table, k) ? table[k] : null;
    if (!faelle || !faelle[f.nr - 1]) { fehler(f.zeile, "Feste Schreibung: Eingabe " + k + " Nr. " + f.nr + " steht nicht in der Tabelle"); continue; }
    faelle[f.nr - 1].keepCase = true;
  }
  if (!Object.keys(sets).length && !Object.keys(table).length) fehler(regel.zeile, "keine Mengen und keine Tabelle gefunden (SS-F40)");
  let capital;
  const cp = (regel.parameter || []).find((p) => p.name === "Gro\u00dfform von \u0587");
  if (cp) {
    const t = /Anfangsbuchstaben[^;]*?ergibt (\S+?);/.exec(cp.wert), u = /Gro\u00dfschrift[^;]*?ergibt (\S+?);/.exec(cp.wert), g = /Gilt f\u00fcr (.+?)\.?\s*$/.exec(cp.wert);
    const inputs = g ? kontextEingaben(g[1].replace(/ und /g, ", ")) : null;
    if (!t || !u || !inputs) fehler(cp.zeile, "Gro\u00dfform von \u0587 nicht lesbar: " + cp.wert);
    else if (inputs.some((k) => !hat(table, k))) fehler(cp.zeile, "Gro\u00dfform von \u0587 nennt eine Eingabe, die nicht in der Tabelle steht: " + inputs.join(", "));
    else capital = { inputs, title: t[1], upper: u[1] };
  }
  return ok ? Object.assign({ sets, table }, capital ? { capital } : {}) : null;
}

function leseBeispiele(ab, beispiele, meld) {
  let stufe = 0;
  for (const z of ab.zeilen) {
    if (!z.text.trim()) continue;
    if (!z.text.trim().startsWith("|")) { meld(z.zeile, "Beispiele: Zeile au\u00dferhalb der Tabelle: " + z.text.trim()); continue; }
    const c = zellen(z.text);
    if (stufe === 0) {
      if (c.length === BEISPIELE_KOPF.length && BEISPIELE_KOPF.every((k, j) => c[j] === k)) stufe = 1;
      else { meld(z.zeile, "Beispiele: Kopfzeile erwartet Eingabe | Ausgabe | Quelle | Status, gefunden: " + c.join(" | ")); stufe = 3; }
      continue;
    }
    if (stufe === 3) continue;
    if (stufe === 1) {
      stufe = 2;
      if (c.every((x) => /^:?-+:?$/.test(x))) continue;
      meld(z.zeile, "Beispiele: Trennzeile unter der Kopfzeile fehlt");
    }
    if (c.length !== BEISPIELE_KOPF.length) { meld(z.zeile, "Beispiele: Zeile hat " + c.length + " statt " + BEISPIELE_KOPF.length + " Spalten"); continue; }
    let schlecht = false;
    const eing = eingaben(c[0], (t) => { schlecht = true; meld(z.zeile, "Beispiele: " + t); });
    if (!schlecht && eing.length !== 1) { meld(z.zeile, "Beispiele: genau eine Eingabe in Backticks erwartet: " + c[0]); schlecht = true; }
    if (schlecht) continue;
    if (!c[1]) { meld(z.zeile, "Beispiele: Ausgabe ist leer"); continue; }
    beispiele.push({ zeile: z.zeile, eingabe: eing[0], ausgabe: c[1], quelle: c[2], status: c[3] });
  }
  if (stufe === 0 || (stufe === 2 && !beispiele.length)) meld(ab.zeile, "Abschnitt Beispiele enth\u00e4lt keine Zeilen");
}

function leseThema(text, datei) {
  const meldungen = [];
  const meld = (zeile, t) => meldungen.push({ datei, zeile, text: t });
  const zeilen = text.replace(/\r\n/g, "\n").split("\n");
  const ab = abschnitte(zeilen, meld);
  const thema = { kopf: { schemaIds: [], bezeichnung: null, region: null, schriftgruppe: null, richtung: null, puffereinheit: null, variantentitel: null, anfuehrungszeichen: null, grossKleinschreibung: null, varianten: [] }, hinweise: [], regeln: [], beispiele: [], meldungen };
  for (const n of ["Kopf", "Hinweise", "Beispiele"]) if (!ab[n]) meld(1, "Abschnitt " + n + " fehlt");
  if (ab.Kopf) leseKopf(ab.Kopf, thema.kopf, meld);
  if (ab.Hinweise) leseHinweise(ab.Hinweise, thema.hinweise, meld);
  if (ab.Regeln) leseRegeln(ab.Regeln, thema.regeln, meld);
  if (ab.Beispiele) leseBeispiele(ab.Beispiele, thema.beispiele, meld);
  return thema;
}

function leseThemaDatei(pfad) {
  return leseThema(fs.readFileSync(pfad, "utf8"), pfad);
}

function pruefeRegeltypen(thema, liste, datei) {
  const meldungen = [];
  const vorhanden = new Set(thema.regeln.map((r) => r.typ));
  const gemeldet = new Set();
  for (const v of liste.varianten) {
    for (const z of v.zeilen) {
      if (z.regel.art !== "regeltyp" || vorhanden.has(z.regel.typ) || gemeldet.has(z.regel.typ)) continue;
      gemeldet.add(z.regel.typ);
      meldungen.push({ datei, zeile: 1, text: "Regeltyp " + z.regel.typ + " steht in der Zeichenliste (Zeile " + z.zeile + "), aber \"### Regeltyp " + z.regel.typ + "\" fehlt im Abschnitt Regeln" });
    }
  }
  const keys = thema.kopf.varianten.map((x) => x.key);
  liste.varianten.forEach((v, i) => {
    if (i === 0 || !keys[i]) return;
    for (const typ of new Set(v.zeilen.filter((z) => z.regel.art === "regeltyp").map((z) => z.regel.typ))) {
      const r = thema.regeln.find((x) => x.typ === typ);
      if (r && !hat(r.varianten, keys[i])) meldungen.push({ datei, zeile: r.zeile, text: "Regeltyp " + typ + " steht in der Zeichenliste (Variante " + keys[i] + "), aber \"#### Variante `" + keys[i] + "`\" fehlt im Regeltyp " + typ });
    }
  });
  for (const r of thema.regeln) {
    for (const k of Object.keys(r.varianten)) {
      const zeile = r.varianten[k].zeile || r.zeile;
      if (keys.length && k === keys[0]) meldungen.push({ datei, zeile, text: "Regeltyp " + r.typ + ": Die Standardvariante `" + k + "` hat keinen Unterabschnitt (SS-F43)" });
      else if (!keys.includes(k)) meldungen.push({ datei, zeile, text: "Regeltyp " + r.typ + ": Variante `" + k + "` steht nicht im Kopf" });
    }
  }
  return meldungen;
}

function leseAkzentRegeln(text, datei, ids = null) {
  const meldungen = [];
  const zeilen = text.replace(/\r\n/g, "\n").split("\n");
  const abschnitte = [];
  let imRegeln = false, typ15 = false, akt = null;
  for (let i = 0; i < zeilen.length; i++) {
    const l = zeilen[i], nr = i + 1;
    let h = /^##\s+(.*?)\s*$/.exec(l);
    if (h) { imRegeln = h[1] === "Regeln"; typ15 = false; akt = null; continue; }
    if (!imRegeln) continue;
    h = /^###\s+(.*?)\s*$/.exec(l);
    if (h) { typ15 = /^Regeltyp 15 \(/.test(h[1]); akt = null; continue; }
    if (!typ15) continue;
    h = /^####\s+(.*?)\s*$/.exec(l);
    if (h) {
      const m = /^`([^`]+)`(?:,\s*Variante\s+`([^`]+)`)?$/.exec(h[1]);
      if (!m) { meldungen.push({ datei, zeile: nr, text: "Akzent-Regeln: \u00dcberschrift nicht lesbar (erwartet #### `<Schema-Id>` oder #### `<Schema-Id>`, Variante `<key>`): " + h[1] }); akt = null; continue; }
      if (ids && !ids.includes(m[1])) { akt = null; continue; }
      akt = { id: m[1], variante: m[2] || null, zeile: nr, zeilen: [] };
      abschnitte.push(akt);
      continue;
    }
    if (akt) akt.zeilen.push({ zeile: nr, text: l });
  }
  const meld = (zeile, t) => meldungen.push({ datei, zeile, text: t });
  const schriften = {};
  for (const a of abschnitte) {
    if (!hat(schriften, a.id)) schriften[a.id] = { standard: null, varianten: {}, hatStandard: false };
    const e = schriften[a.id];
    if (a.variante === null ? e.hatStandard : hat(e.varianten, a.variante)) {
      meld(a.zeile, "Akzent-Regeln: Unterabschnitt f\u00fcr `" + a.id + (a.variante ? "`, Variante `" + a.variante : "") + "` kommt mehrfach vor");
      continue;
    }
    const rules = leseKontext({ zeile: a.zeile, zeilen: a.zeilen }, meld);
    if (a.variante === null) { e.hatStandard = true; e.standard = rules; } else e.varianten[a.variante] = rules;
  }
  return { schriften, meldungen };
}

module.exports = { leseZeichenliste, leseDatei, leseThema, leseThemaDatei, pruefeRegeltypen, leseKontext, leseAkzentRegeln, zellen, eingaben, formen, grossKlein };

if (require.main === module) {
  const gruen = (s) => "\u001b[32m" + s + "\u001b[0m", rot = (s) => "\u001b[31m" + s + "\u001b[0m";
  const dateien = process.argv.slice(2);
  if (!dateien.length) { console.log(rot("Aufruf: node tools/urs-lesen.js <thema.md oder thema-zeichenliste.md> ...")); process.exit(2); }
  let fehler = 0;
  for (const d of dateien) {
    let meldungen;
    if (/-zeichenliste\.md$/.test(d)) {
      const r = leseDatei(d);
      const n = r.varianten.reduce((a, v) => a + v.zeilen.length, 0);
      console.log(gruen(d + ": " + r.varianten.length + " Variante(n), " + n + " Zeilen, " + r.meldungen.length + " Meldung(en)"));
      meldungen = r.meldungen;
    } else {
      const t = leseThemaDatei(d);
      meldungen = t.meldungen.slice();
      const liste = d.replace(/\.md$/, "-zeichenliste.md");
      if (fs.existsSync(liste)) meldungen.push(...pruefeRegeltypen(t, leseDatei(liste), d));
      console.log(gruen(d + ": " + t.kopf.schemaIds.length + " Schema-Id(s), " + t.hinweise.length + " Hinweis(e), " + t.regeln.length + " Regeltyp(en), " + t.beispiele.length + " Beispiel(e), " + meldungen.length + " Meldung(en)"));
    }
    for (const m of meldungen) console.log(rot("  Zeile " + m.zeile + ": " + m.text));
    fehler += meldungen.length;
  }
  process.exit(fehler ? 1 : 0);
}
