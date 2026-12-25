"use strict";
// W bei ru und uk wie v, Entscheidungen W1 bis W3 (docs/urs/w-wie-v/w-wie-v.md).
// Zeichen als Codepoints.
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES } = require(latest("engine"));

function check(id, rows) {
  assert.ok(SCHEMES[id], id + ": Schema fehlt");
  for (const [input, expected] of rows) assert.equal(SCHEMES[id].convert(input), expected, id + " | " + JSON.stringify(input));
}

test("W Russisch: w ergibt \u0432 wie v (W1, W2)", () => {
  check("ru", [
    ["w", "\u0432"],
    ["W", "\u0412"],
    ["wa", "\u0432\u0430"],
    ["Wa", "\u0412\u0430"],
    ["vw", "\u0432\u0432"],
  ]);
});

test("W Ukrainisch: w ergibt \u0432 wie v (W1, W2)", () => {
  check("uk", [
    ["w", "\u0432"],
    ["W", "\u0412"],
    ["wa", "\u0432\u0430"],
    ["Wa", "\u0412\u0430"],
    ["vw", "\u0432\u0432"],
  ]);
});
