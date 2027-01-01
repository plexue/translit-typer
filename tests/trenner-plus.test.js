"use strict";
// Trenner + und Backslash, Entscheidungen ER-T1 bis ER-T14 (docs/urs-allgemein/eingabe-regeln.md)
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, EXAMPLES } = require(latest("engine"));

const IDS = Object.keys(SCHEMES);
const BACKSLASH_OWN = new Set(["xs"]);
const PLUS_OWN = new Set(["nko", "my", "si", "bo", "mnt", "mnc", "sib", "tod", "xs", "mni", "thp"]);
const PAIRS = ["k+t", "s+h", "a+b", "n+g"];

const conv = (id, s) => SCHEMES[id].convert(s);

function insertAfterFirstPair(s, ch) {
  const m = /\S(?=\S)/u.exec(s);
  if (!m) return null;
  const p = m.index + m[0].length;
  return s.slice(0, p) + ch + s.slice(p);
}

test("ER-T1: Ein Backslash zwischen zwei Zeichen erscheint nie in der Ausgabe (ausser X-SAMPA)", () => {
  const fails = new Set();
  for (const id of IDS) {
    if (BACKSLASH_OWN.has(id)) continue;
    for (const e of EXAMPLES[id] || []) {
      if (e.includes("\\")) continue;
      const s = insertAfterFirstPair(e, "\\");
      if (s && conv(id, s).includes("\\")) fails.add(id);
    }
    for (const p of PAIRS) if (conv(id, p.replace("+", "\\")).includes("\\")) fails.add(id);
  }
  assert.deepEqual([...fails], []);
});

test("ER-T2: + zwischen zwei Zeichen wirkt wie der Backslash (ausser bei eigener Belegung von +)", () => {
  const fails = [];
  for (const id of IDS) {
    if (PLUS_OWN.has(id)) continue;
    for (const e of EXAMPLES[id] || []) {
      if (e.includes("\\") || e.includes("+")) continue;
      const a = insertAfterFirstPair(e, "+"), b = insertAfterFirstPair(e, "\\");
      if (a && conv(id, a) !== conv(id, b)) { fails.push(id + " | " + JSON.stringify(a)); break; }
    }
    for (const p of PAIRS) {
      if (conv(id, p) !== conv(id, p.replace("+", "\\"))) { fails.push(id + " | " + JSON.stringify(p)); break; }
    }
  }
  assert.deepEqual(fails, []);
});

test("ER-T11: Alleinstehendes + bleibt ein Pluszeichen", () => {
  const fails = [];
  for (const id of IDS) {
    if (PLUS_OWN.has(id)) continue;
    for (const s of ["+", "1 + 2", "a +", "+ a"]) {
      if (!conv(id, s).includes("+")) fails.push(id + " | " + JSON.stringify(s));
    }
  }
  assert.deepEqual(fails, []);
});

test("ER-T12: Bei Abugida-Schemata unterbricht + die Verbindung von Konsonant und Vokal", () => {
  for (const id of ["hi", "ta", "bn"]) {
    assert.ok(SCHEMES[id], id + ": Schema fehlt");
    assert.equal(conv(id, "k+a"), conv(id, "k\\a"), id + ": + wie Backslash");
    assert.notEqual(conv(id, "k+a"), conv(id, "ka"), id + ": Trennung wirkt");
  }
});

test("ER-T13: Hangul und Kana sind Teil der Regel", () => {
  for (const id of ["ko", "hira", "kata"]) {
    assert.ok(SCHEMES[id], id + ": Schema fehlt");
    assert.equal(PLUS_OWN.has(id), false, id + ": keine Ausnahme");
    assert.equal(conv(id, "a+b"), conv(id, "a\\b"), id + ": + wie Backslash");
  }
});

test("ER-T14: \\+ ergibt in jedem Schema ein Pluszeichen (ausser X-SAMPA)", () => {
  const fails = [];
  for (const id of IDS) {
    if (BACKSLASH_OWN.has(id)) continue;
    for (const s of ["ka\\+ma", "a\\+b"]) {
      const out = conv(id, s);
      if (!out.includes("+") || out.includes("\\")) fails.push(id + " | " + JSON.stringify(s) + " -> " + JSON.stringify(out));
    }
  }
  assert.deepEqual(fails, []);
});
