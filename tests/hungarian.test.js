"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, REGIONS, SCRIPTGROUPS, EXAMPLES } = require(latest("engine"));
const h = (t) => SCHEMES.hung.convert(t);

test("Altungarisch: Einzelbuchstaben und Digraphen", () => {
  assert.equal(h("a b c d e f g h i j k l m n o p r s t u v z"), "\u{10CC0} \u{10CC2} \u{10CC4} \u{10CC7} \u{10CC9} \u{10CCC} \u{10CCD} \u{10CCF} \u{10CD0} \u{10CD2} \u{10CD3} \u{10CD6} \u{10CD8} \u{10CD9} \u{10CDB} \u{10CE0} \u{10CE2} \u{10CE4} \u{10CE6} \u{10CEA} \u{10CEE} \u{10CEF}");
  assert.equal(h("cs gy ly ny sz ty zs"), "\u{10CC6} \u{10CCE} \u{10CD7} \u{10CDA} \u{10CE5} \u{10CE8} \u{10CF0}");
});

test("Altungarisch: Lange Vokale mit Akzent und doppelt, ö ü ű und ë", () => {
  assert.equal(h("á é í ó ő ú"), "\u{10CC1} \u{10CCB} \u{10CD1} \u{10CDC} \u{10CDF} \u{10CEB}");
  assert.equal(h("aa ee ii oo uu"), h("á é í ó ú"));
  assert.equal(h("ö ü ű ë"), "\u{10CDD} \u{10CEC} \u{10CED} \u{10CCA}");
  assert.equal(h("oe ue"), h("ö ü"));
});

test("Altungarisch: dz und dzs entstehen aus d plus z bzw. zs", () => {
  assert.equal(h("dz"), h("d") + h("z"));
  assert.equal(h("dzs"), h("d") + h("zs"));
});

test("Altungarisch: Großbuchstaben ergeben Großformen, auch bei Digraphen", () => {
  assert.equal(h("A Cs Gy Ny Sz Zs"), "\u{10C80} \u{10C86} \u{10C8E} \u{10C9A} \u{10CA5} \u{10CB0}");
  assert.equal(h("SZEGED"), "\u{10CA5}\u{10C89}\u{10C8D}\u{10C89}\u{10C87}");
  assert.equal(h("Győr"), "\u{10C8E}\u{10CDF}\u{10CE2}");
});

test("Altungarisch: Ziffern und Satzzeichen bleiben", () => {
  assert.equal(h("12, ."), "12, .");
  assert.equal(h(""), "");
});

test("Altungarisch: 48 Zeichen (39 Buchstaben, 9 Ligaturen) in Klein- und Großform, alle im Unicode-Block", () => {
  const one = (v) => [...v].length === 1;
  const small = new Set(Object.values(SCHEMES.hung.map).filter(one)), cap = new Set(Object.values(SCHEMES.hung.upper).filter(one));
  assert.equal(small.size, 48);
  assert.equal(cap.size, 48);
  for (const c of small) assert.ok(c.codePointAt(0) >= 0x10CC0 && c.codePointAt(0) <= 0x10CF2, c);
  for (const c of cap) assert.ok(c.codePointAt(0) >= 0x10C80 && c.codePointAt(0) <= 0x10CB2, c);
});

test("Altungarisch: Jeder Eingabeschl\u00FCssel ergibt allein getippt (klein und mit Gro\u00DFbuchstabe) seinen Eintrag", () => {
  const fails = [];
  for (const [k, v] of Object.entries(SCHEMES.hung.map)) if (h(k) !== v) fails.push(k);
  for (const [k, v] of Object.entries(SCHEMES.hung.upper)) if (h(k[0].toUpperCase() + k.slice(1)) !== v) fails.push(k.toUpperCase());
  assert.deepEqual(fails, []);
});

test("Altungarisch: Beispiele, Region, Schriftsystem, Richtung von rechts nach links", () => {
  assert.equal(EXAMPLES.hung.length, 3);
  for (const e of EXAMPLES.hung) assert.ok(!/\p{Script=Latin}/u.test(h(e)), e);
  assert.ok(REGIONS.find((r) => r.name === "Historisches Europa").ids.includes("hung"));
  assert.ok(SCRIPTGROUPS.find((g) => g.name === "Runen und Ogham").ids.includes("hung"));
  assert.equal(SCHEMES.hung.rtl, true);
});
