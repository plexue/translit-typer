"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, REGIONS, SCRIPTGROUPS, EXAMPLES } = require(latest("engine"));
const ar = (t) => SCHEMES.armi.convert(t), cp = (t) => SCHEMES.cprt.convert(t);
const U = (n) => String.fromCodePoint(n), A = (n) => U(0x10840 + n);
const ARMI_ORDER = ["'", "b", "g", "d", "h", "w", "z", "H", "T", "y", "k", "l", "m", "n", "s", "`", "p", "C", "q", "r", "sh", "t"];

test("Imperial Aramaic: jeder der 22 Buchstaben ergibt allein getippt sein Zeichen (U+10840 bis U+10855)", () => {
  ARMI_ORDER.forEach((k, n) => assert.equal(ar(k), A(n), k));
});

test("Imperial Aramaic: sh vor s, Backslash trennt, nur h und t unterscheiden Groß- und Kleinschreibung (SS-F36)", () => {
  assert.equal(ar("sh"), A(20));
  assert.equal(ar("s"), A(14));
  assert.equal(ar("s\\h"), A(14) + A(4));
  assert.equal(ar("H T C"), A(7) + " " + A(8) + " " + A(17));
  assert.equal(ar("h t c"), A(4) + " " + A(21) + " " + A(17));
  assert.equal(ar("C"), A(17));
  assert.equal(ar("B Sh SH sH"), A(1) + " " + A(20) + " " + A(20) + " " + A(20));
  assert.equal(ar("`'"), A(15) + A(0));
});

test("Imperial Aramaic: Vokale, Ziffern und Satzzeichen bleiben unverändert", () => {
  assert.equal(ar("malka"), A(12) + "a" + A(11) + A(10) + "a");
  assert.equal(ar("1, 2; 3."), "1, 2; 3.");
  assert.equal(ar(""), "");
});

test("Imperial Aramaic: Schema, Region, Schriftgruppe, drei Beispiele ohne Lateinreste", () => {
  const sc = SCHEMES.armi;
  assert.equal(sc.rtl, true);
  assert.equal(sc.type, "cmap");
  assert.equal(sc.group, "Naher Osten");
  assert.ok(REGIONS.find((r) => r.name === "Naher Osten").ids.includes("armi"));
  assert.ok(SCRIPTGROUPS.find((g) => g.name === "Hebräisch, Syrisch und Verwandte").ids.includes("armi"));
  assert.equal(EXAMPLES.armi.length, 3);
  for (const x of EXAMPLES.armi) assert.ok(!/[A-Za-z]/.test(ar(x)), x);
});

test("Kyprische Silbenschrift: 55 Zeichen, jeder Eintrag ergibt allein getippt sein Zeichen", () => {
  const entries = Object.entries(SCHEMES.cprt.map);
  const fails = entries.filter(([k, v]) => cp(k) !== v).map(([k]) => k);
  assert.deepEqual(fails, []);
});

test("Kyprische Silbenschrift: Silben, Bindestrich und Backslash, Kleinschreibung", () => {
  assert.equal(cp("a-to-ro-po-se"), U(0x10800) + U(0x10830) + U(0x10826) + U(0x10821) + U(0x10829));
  assert.equal(cp("a-to"), cp("a\\to"));
  assert.equal(cp("KA"), U(0x1080A));
  assert.equal(cp("ja jo"), U(0x10805) + " " + U(0x10808));
  assert.equal(cp("wa we wi wo"), U(0x10832) + " " + U(0x10833) + " " + U(0x10834) + " " + U(0x10835));
  assert.equal(cp("xa xe za zo"), U(0x10837) + " " + U(0x10838) + " " + U(0x1083C) + " " + U(0x1083F));
});

test("Kyprische Silbenschrift: Silben ohne Zeichen (kein Aliasse), Ziffern, Satzzeichen und | bleiben", () => {
  assert.equal(cp("ze"), "z" + U(0x10801));
  assert.equal(cp("da"), "d" + U(0x10800));
  assert.equal(cp("wu"), "w" + U(0x10804));
  assert.equal(cp("b"), "b");
  assert.equal(cp("1, 2; 3."), "1, 2; 3.");
  assert.equal(cp("|"), "|");
  assert.equal(cp(""), "");
});

test("Kyprische Silbenschrift: Schema, Region, Schriftgruppe, drei Beispiele ohne Lateinreste", () => {
  const sc = SCHEMES.cprt;
  assert.equal(sc.rtl, true);
  assert.equal(sc.type, "cprt");
  assert.equal(sc.group, "Historisches Europa");
  assert.ok(REGIONS.find((r) => r.name === "Historisches Europa").ids.includes("cprt"));
  assert.ok(SCRIPTGROUPS.find((g) => g.name === "Antike und frühe Alphabete").ids.includes("cprt"));
  assert.equal(EXAMPLES.cprt.length, 3);
  for (const x of EXAMPLES.cprt) assert.ok(!/[A-Za-z]/.test(cp(x)), x);
  assert.equal(cp(EXAMPLES.cprt[0]), U(0x10800) + U(0x10830) + U(0x10826) + U(0x10821) + U(0x10829));
});
