"use strict";
// Arabische Satzzeichen, Entscheidungen A10 bis A12 (docs/urs/arabisch/arabisch-schema.md)
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, SCRIPTGROUPS } = require(latest("engine"));

const IDS = SCRIPTGROUPS.find((g) => g.name === "Arabische Schrift").ids;
const conv = (id, s) => SCHEMES[id].convert(s);

test("A10, A11: , ; ? ergeben die arabischen Satzzeichen in jedem Schema der Gruppe", () => {
  const fails = [];
  for (const id of IDS) {
    const out = conv(id, "a, b; c?");
    if (/[,;?]/.test(out) || !["\u060C", "\u061B", "\u061F"].every((c) => out.includes(c))) fails.push(id + " | " + JSON.stringify(out));
  }
  assert.deepEqual(fails, []);
});

test("A10, A11: Backslash vor , ; ? ergibt das lateinische Zeichen ohne Backslash", () => {
  const fails = [];
  for (const id of IDS) {
    const out = conv(id, "a\\, b\\; c\\?");
    if (out.includes("\\") || /[\u060C\u061B\u061F]/.test(out) || ![",", ";", "?"].every((c) => out.includes(c))) fails.push(id + " | " + JSON.stringify(out));
  }
  assert.deepEqual(fails, []);
});

test("A12: Jawi und Pegon erzeugen in allen Varianten die arabischen Satzzeichen", () => {
  for (const id of ["jawi", "pegj", "pegs"]) {
    const out = conv(id, "a, b; c?");
    assert.equal(/[\u2E41\u204F]/.test(out), false, id);
    assert.ok(out.includes("\u060C") && out.includes("\u061B") && out.includes("\u061F"), id);
  }
});

test("A10: Im Xiao'erjing bleibt ein geschuetztes Komma in [...] ein Komma", () => {
  const out = conv("xej", "[a\\,]");
  assert.ok(out.includes(",") && !out.includes("\u060C"));
});
