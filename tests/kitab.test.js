"use strict";
const test = require("node:test");
const assert = require("node:assert");
const { latest } = require("./_helpers");
const { convert } = require(latest("engine"));

/* Die Buchstaben stammen aus der Tabelle der deutschen Wikipedia zum belarussischen arabischen Alphabet.
   Die Weichheitsregel (weicher Buchstabe vor i) und die Behandlung von a und e sind Annahmen. */
test("Belarussisch-Arabisch (Kitab): Buchstaben der Tabelle", () => {
  const T = { "ś": "\u062B", "ć": "\u0633", "c": "\u08AF", "dź": "\u08AE", "ŭ": "\u0648",
              "č": "\u0686", "š": "\u0634", "ž": "\u0698", "dž": "\u062C", "ch": "\u062D", "h": "\u0647", "g": "\u063A",
              "z": "\u0636", "ź": "\u0632", "s": "\u0635", "t": "\u0637", "tj": "\u062A", "k": "\u0642", "kj": "\u0643" };
  for (const [k, v] of Object.entries(T)) assert.strictEqual(convert(k, "bear"), v, k);
});

test("Belarussisch-Arabisch (Kitab): weiche Konsonanten vor i, a und e", () => {
  assert.strictEqual(convert("si", "bear"), "\u062B\u06CC");
  assert.strictEqual(convert("sia", "bear"), "\u062B");
  assert.strictEqual(convert("sa", "bear"), "\u0635");
  assert.strictEqual(convert("ana", "bear"), "\u0627\u0646");
  assert.strictEqual(convert("ja", "bear"), "\u06CC");
});
