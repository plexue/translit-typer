"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES } = require(latest("engine"));
const th = (t) => SCHEMES.th.convert(t);
const lo = (t) => SCHEMES.lo.convert(t);
const KO = "\u0E01", ZW = "\u200B";

test("Thai Rota E29, E69: ein Leerzeichen ergibt ZWSP, n Leerzeichen ergeben n-1 Leerzeichen", () => {
  assert.equal(th("g g"), KO + ZW + KO);
  assert.equal(th("g  g"), KO + " " + KO);
  assert.equal(th("g   g"), KO + "  " + KO);
  assert.equal(th("g    g"), KO + "   " + KO);
});

test("Thai Rota E29: Textanfang, Textende und Trenner", () => {
  assert.equal(th(" g"), ZW + KO);
  assert.equal(th("g "), KO + ZW);
  assert.equal(th("g \\ g"), KO + ZW + ZW + KO);
});

test("Thai Rota E29: Wiederholung dreht weiter, das Leerzeichen beendet die Tastenfolge", () => {
  assert.equal(th("gg"), "\u0E4C");
  assert.equal(th("gg g"), "\u0E4C" + ZW + KO);
});

test("Thai Rota E29: nur th hat die Regel, Laotisch nicht", () => {
  assert.equal(SCHEMES.th.zwsp, true);
  assert.equal(SCHEMES.lo.zwsp, undefined);
  assert.equal(lo("g g"), "\u0E81 \u0E81");
});
