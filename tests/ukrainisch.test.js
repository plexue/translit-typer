"use strict";
// Ukrainisch: yy immer ий (E11, J13) und sch entfaellt (E12), docs/urs/ukrainisch/ukrainisch.md. Zeichen als Codepoints.
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES } = require(latest("engine"));

function check(rows) {
  assert.ok(SCHEMES.uk, "uk: Schema fehlt");
  for (const [input, expected] of rows) assert.equal(SCHEMES.uk.convert(input), expected, "uk | " + JSON.stringify(input));
}

test("Ukrainisch yy ergibt immer ий (E11)", () => {
  check([
    ["harnyy", "\u0433\u0430\u0440\u043d\u0438\u0439"],
    ["vyyty", "\u0432\u0438\u0439\u0442\u0438"],
    ["Kyyiv", "\u041a\u0438\u0457\u0432"],
    ["vyyavyty", "\u0432\u0438\u044f\u0432\u0438\u0442\u0438"],
    ["vyyizd", "\u0432\u0438\u0457\u0437\u0434"],
    ["vyyu", "\u0432\u0438\u044e"],
    ["vyyuchy", "\u0432\u0438\u044e\u0447\u0438"],
    ["vyye", "\u0432\u0438\u0454"],
    ["vyyesh", "\u0432\u0438\u0454\u0448"],
  ]);
});

test("Ukrainisch yy vor Vokal mit Akzent (E11, J13)", () => {
  check([
    ["vyy\u00e1", "\u0432\u0438\u044f\u0301"],
    ["vyy\u00fa", "\u0432\u0438\u044e\u0301"],
    ["vyy\u00e9", "\u0432\u0438\u0454\u0301"],
    ["vyy\u00ed", "\u0432\u0438\u0457\u0301"],
    ["vyya\u00b4", "\u0432\u0438\u044f\u0301"],
    ["vyyu\u00b4", "\u0432\u0438\u044e\u0301"],
    ["vyye\u00b4", "\u0432\u0438\u0454\u0301"],
    ["vyyi\u00b4", "\u0432\u0438\u0457\u0301"],
  ]);
});

test("Ukrainisch sch entfaellt, shch ergibt щ (E12)", () => {
  check([
    ["shchastya", "\u0449\u0430\u0441\u0442\u044f"],
    ["schastya", "\u0441\u0447\u0430\u0441\u0442\u044f"],
    ["sch", "\u0441\u0447"],
  ]);
});
