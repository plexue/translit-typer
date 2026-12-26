"use strict";
// Russisch, Entscheidungen E5 bis E12 (docs/urs/russisch/russisch.md). Zeichen als Codepoints.
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES } = require(latest("engine"));

function check(id, rows) {
  assert.ok(SCHEMES[id], id + ": Schema fehlt");
  for (const [input, expected] of rows) assert.equal(SCHEMES[id].convert(input), expected, id + " | " + JSON.stringify(input));
}

test("Russisch: ia, io, iu jotiert am Wortanfang, nach Vokal, ь und ъ, sonst getrennt (E5, J11)", () => {
  check("ru", [
    ["iolka", "\u0451\u043b\u043a\u0430"],
    ["iug", "\u044e\u0433"],
    ["moia", "\u043c\u043e\u044f"],
    ["soiuz", "\u0441\u043e\u044e\u0437"],
    ["sem'ia", "\u0441\u0435\u043c\u044c\u044f"],
    ["ob\"iom", "\u043e\u0431\u044a\u0451\u043c"],
    ["tia", "\u0442\u0438\u0430"],
    ["i+a", "\u0438\u0430"],
  ]);
});

test("Russisch: ie jotiert am Wortanfang, nach Vokal, ь und ъ, sonst ие (E6, J11)", () => {
  check("ru", [
    ["iest'", "\u0435\u0441\u0442\u044c"],
    ["uchenie", "\u0443\u0447\u0435\u043d\u0438\u0435"],
    ["ob\"javlenie", "\u043e\u0431\u044a\u044f\u0432\u043b\u0435\u043d\u0438\u0435"],
  ]);
});

test("Russisch: j nach Konsonant ergibt ь, sonst й (E8)", () => {
  check("ru", [
    ["denj", "\u0434\u0435\u043d\u044c"],
    ["rublj", "\u0440\u0443\u0431\u043b\u044c"],
    ["vorobji", "\u0432\u043e\u0440\u043e\u0431\u044c\u0438"],
    ["semjja", "\u0441\u0435\u043c\u044c\u044f"],
    ["moj", "\u043c\u043e\u0439"],
    ["j", "\u0439"],
  ]);
});

test("Russisch: typografische Anfuehrungszeichen ergeben ъ (E10)", () => {
  check("ru", [
    ["s\u201dyezd", "\u0441\u044a\u0435\u0437\u0434"],
    ["pod\u201dezd", "\u043f\u043e\u0434\u044a\u0435\u0437\u0434"],
    ["\u201c", "\u044a"],
  ]);
});

test("Russisch: yy ergibt ый, auch bei myv und mdf (E11)", () => {
  check("ru", [
    ["krasnyy", "\u043a\u0440\u0430\u0441\u043d\u044b\u0439"],
    ["solov'inyy", "\u0441\u043e\u043b\u043e\u0432\u044c\u0438\u043d\u044b\u0439"],
  ]);
  for (const id of ["myv", "mdf"]) check(id, [["yy", "\u044b\u0439"]]);
});

test("Russisch: щ nur ueber shch, sch ist kein Schluessel mehr (E12)", () => {
  check("ru", [
    ["shchuka", "\u0449\u0443\u043a\u0430"],
    ["schast'e", "\u0441\u0447\u0430\u0441\u0442\u044c\u0435"],
    ["sch", "\u0441\u0447"],
  ]);
  for (const id of ["myv", "mdf"]) assert.notEqual(SCHEMES[id].convert("sch"), "\u0449", id);
});
