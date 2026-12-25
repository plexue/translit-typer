"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const rd = (...p) => fs.readFileSync(path.join(__dirname, "..", ...p), "utf8");
const buf = rd("tools", "editor", "buffer.js");
const app = rd("tools", "editor", "app.js");
const scr = rd("script.js");

test("E68 (4): Alt+Pfeil, Enter, Esc und Alt+Ziffer ueber event.code", () => {
  assert.match(buf, /key: "Alt-ArrowDown"/);
  assert.match(buf, /key: "Alt-ArrowUp"/);
  assert.match(buf, /key: "Enter"/);
  assert.match(buf, /key: "Escape", run: escKey/);
  assert.match(buf, /numberFromCode\(e\.code\)/);
  assert.match(buf, /e\.preventDefault\(\)/);
});

test("E68 (9): Weitertippen nutzt appendChar nur bei einer Marke mit Treffern", () => {
  assert.match(buf, /function hasMark\(latin\)/);
  assert.match(buf, /hasMark\(latin\) \? appendChar\(latin, ch\) : latin \+ ch/);
  assert.match(buf, /render\(view, appendLatin\(st\.latin, text\), st\.from, st\.to\)/);
});

test("E68 (1), (2): Fenster am Cursor, nur ab zwei Treffern", () => {
  assert.match(buf, /r\.items\.length < 2/);
  assert.match(app, /coordsAtPos\(info\.pos\)/);
  assert.match(app, /view\.hasFocus/);
});

test("E52, E68: script.js reicht getChoices nur fuer paiboon und laedt nach dem Laden neu", () => {
  assert.match(scr, /getChoices: \(w\) => \(SCHEMES\[lang\.value\]\.type === "paiboon" \? thaiDictChoices\(w\) : null\)/);
  assert.match(scr, /thaiDictWhenDone\(\(ok\) => \{ if \(ok && ed\.refresh\) ed\.refresh\(\); \}\);/);
});
