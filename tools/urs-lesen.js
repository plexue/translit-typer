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

function leseZeichenliste(text, datei) {
  const meldungen = [];
  const varianten = [];
  const zeilen = text.replace(/\r\n/g, "\n").split("\n");
  let titel = "";
  let tab = null;
  for (let i = 0; i < zeilen.length; i++) {
    const l = zeilen[i];
    const nr = i + 1;
    const meld = (t) => meldungen.push({ datei, zeile: nr, text: t });
    const h = /^#{1,6}\s+(.*)$/.exec(l);
    if (h) { titel = h[1].trim(); tab = null; continue; }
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
      tab = { art: "liste", sep: true, variante: { titel, zeile: nr, zeilen: [] } };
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

module.exports = { leseZeichenliste, leseDatei, zellen, eingaben };

if (require.main === module) {
  const gruen = (s) => "\u001b[32m" + s + "\u001b[0m", rot = (s) => "\u001b[31m" + s + "\u001b[0m";
  const dateien = process.argv.slice(2);
  if (!dateien.length) { console.log(rot("Aufruf: node tools/urs-lesen.js <zeichenliste.md> ...")); process.exit(2); }
  let fehler = 0;
  for (const d of dateien) {
    const r = leseDatei(d);
    const n = r.varianten.reduce((a, v) => a + v.zeilen.length, 0);
    console.log(gruen(d + ": " + r.varianten.length + " Variante(n), " + n + " Zeilen, " + r.meldungen.length + " Meldung(en)"));
    for (const m of r.meldungen) console.log(rot("  Zeile " + m.zeile + ": " + m.text));
    fehler += r.meldungen.length;
  }
  process.exit(fehler ? 1 : 0);
}
