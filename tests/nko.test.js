"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, NOTES } = require(latest("engine"));
const nko = (t) => SCHEMES.nko.convert(t);
const cps = (s) => [...s].map((c) => c.codePointAt(0));

test("N'Ko: jedes Kuerzel mit + allein ergibt sein Zeichen (E5, E8, E9, E13, E17)", () => {
  const want = {
    dg: 0x7D1, nw: 0x7E0, nyw: 0x7E7, jj: 0x7E8, jc: 0x7E9, jr: 0x7EA,
    h: 0x7F4, l: 0x7F5,
    dennen: 0x7F6, gbak: 0x7F7, laja: 0x7FA, danta: 0x7FD, dorome: 0x7FE, taman: 0x7FF,
    ",": 0x60C, "(": 0xFD3F, ")": 0xFD3E, "[": 0x2E1C, "]": 0x2E1D
  };
  const fails = [];
  for (const [k, v] of Object.entries(want)) {
    const got = cps(nko("+" + k));
    if (got.length !== 1 || got[0] !== v) fails.push("+" + k + " -> " + got.map((c) => c.toString(16)).join(" "));
  }
  assert.deepEqual(fails, []);
});

test("N'Ko: Ordinalzahlen mit ~ (E14, E16)", () => {
  assert.deepEqual(cps(nko("1~")), [0x7C1, 0x7ED]);
  assert.deepEqual(cps(nko("2~")), [0x7C2, 0x7F2]);
  assert.deepEqual(cps(nko("11~")), [0x7C1, 0x7C1, 0x7F2]);
  assert.deepEqual(cps(nko("21~")), [0x7C2, 0x7C1, 0x7F2]);
  assert.deepEqual(cps(nko("101~")), [0x7C1, 0x7C0, 0x7C1, 0x7F2]);
  assert.deepEqual(cps(nko("144~")), [0x7C1, 0x7C4, 0x7C4, 0x7F2]);
});

test("N'Ko: Unveraendertes bleibt unveraendert (E15, E18)", () => {
  assert.deepEqual(cps(nko("a+b")), [0x7CA, 0x2B, 0x7D3]);
  assert.equal(nko("+x"), "+x");
  assert.equal(nko("x~"), "x~");
  assert.deepEqual(cps(nko("k~")), [0x7DE, 0x7E]);
  assert.equal(nko("~"), "~");
  assert.equal(nko("+"), "+");
  assert.deepEqual(cps(nko("a~~")), [0x7CA, 0x7F2, 0x7E]);
});

test("N'Ko: Trema, Tilde und doppelter Gravis (E6, E7)", () => {
  assert.deepEqual(cps(nko("a\u0308")), [0x7CA, 0x7F3]);
  assert.deepEqual(cps(nko("\u00C4")), [0x7CA, 0x7F3]);
  assert.deepEqual(cps(nko("a\u0303")), [0x7CA, 0x7F1]);
  assert.deepEqual(cps(nko("\u00E3")), [0x7CA, 0x7F1]);
  assert.deepEqual(cps(nko("a\u030F")), [0x7CA, 0x7F0]);
  assert.deepEqual(cps(nko("a~")), [0x7CA, 0x7F2]);
});

test("N'Ko: Nasalierung und Ton in beiden Reihenfolgen gleich", () => {
  const want = [0x7CA, 0x7F2, 0x7EB];
  assert.deepEqual(cps(nko("a\u0301~")), want);
  assert.deepEqual(cps(nko("a~\u0301")), want);
});

test("N'Ko: laengster Treffer bei +laja, Rueckstrich trennt +l\\aja (E20)", () => {
  assert.deepEqual(cps(nko("+laja")), [0x7FA]);
  assert.deepEqual(cps(nko("+l\\aja")), [0x7F5, 0x7CA, 0x7D6, 0x7CA]);
});

test("N'Ko: Hinweistext nennt ~, Trema und die +-Kuerzel, ist hoechstens 700 Zeichen lang (E21)", () => {
  const t = NOTES.nko;
  assert.ok(t.length <= 700, "Laenge " + t.length);
  for (const re of [/~ hinter Vokal oder Ziffer/, /\u00E4 \u00F6 \u00FC/, /\+dg/, /\+nw/, /\+nyw/, /\+jj/, /\+jc/, /\+jr/, /\+h /, /\+l /, /\+gbak/, /Nicht von Muttersprachlern/]) {
    assert.match(t, re);
  }
});
