"use strict";
// Akzent vor dem Vokal bei bg und mk (E32) und jo/yo bei bg (E33), docs/urs/akzent-vor-vokal/akzent-vor-vokal.md. Zeichen als Codepoints.
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES } = require(latest("engine"));

function check(id, rows) {
  assert.ok(SCHEMES[id], id + ": Schema fehlt");
  for (const [input, expected] of rows) assert.equal(SCHEMES[id].convert(input), expected, id + " | " + JSON.stringify(input));
}

test("Akzent vor dem Vokal Bulgarisch (E32)", () => {
  check("bg", [
    ["\u00b4yg`yl y`gy`l", "\u044a\u0300\u0433\u044a\u0300\u043b \u044a\u0300\u0433\u044a\u0300\u043b"],
    ["`a", "\u0430\u0300"],
    ["`A", "\u0410\u0300"],
    ["s`a", "\u0441\u0430\u0300"],
    ["'`a", "\u044c\u0430\u0300"],
    ["\u00b4s", "\u00b4\u0441"],
    ["s`", "\u0441`"],
    ["a`", "\u0430\u0300"],
  ]);
});

test("Akzent vor dem Vokal Makedonisch (E32)", () => {
  check("mk", [
    ["m\u00b4ama", "\u043c\u0430\u0300\u043c\u0430"],
    ["`r", "\u0440\u0300"],
    ["n`a", "\u043d\u0430\u0300"],
    ["n`", "\u043d`"],
    ["a\u00b4", "\u0430\u0300"],
  ]);
});

test("Akzent vor dem Vokal: ru, be und uk bleiben unveraendert (E32)", () => {
  for (const [id, input, expected] of [
    ["ru", "\u00b4a", "\u00b4\u0430"],
    ["be", "\u00b4a", "\u00b4\u0430"],
    ["uk", "\u00b4a", "\u00b4\u0430"],
  ]) {
    assert.ok(SCHEMES[id], id + ": Schema fehlt");
    assert.equal(SCHEMES[id].convert(input), expected, id + " | " + JSON.stringify(input));
  }
});

test("Bulgarisch: jo und yo nach einem Konsonanten (E33)", () => {
  check("bg", [
    ["miljon mil'on", "\u043c\u0438\u043b\u044c\u043e\u043d \u043c\u0438\u043b\u044c\u043e\u043d"],
    ["MILJON", "\u041c\u0418\u041b\u042c\u041e\u041d"],
    ["kyo", "\u043a\u044c\u043e"],
    ["kjo", "\u043a\u044c\u043e"],
    ["jo", "\u0439\u043e"],
    ["yo", "\u044a\u043e"],
    ["ajo", "\u0430\u0439\u043e"],
    ["ayo", "\u0430\u044a\u043e"],
  ]);
});

test("jo bei Makedonisch bleibt unveraendert (E33 gilt nur fuer bg)", () => {
  check("mk", [
    ["jo", "\u0458\u043e"],
    ["mjo", "\u043c\u0458\u043e"],
  ]);
});
