"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { latest } = require("./_helpers");

const css = fs.readFileSync(latest("style", "css"), "utf8");

test("Chantisch: @font-face \u201eCharis Tje\u201c gilt nur f\u00fcr U+1C89 bis U+1C8A", () => {
  const m = /@font-face\s*\{([^}]*font-family:\s*"Charis Tje"[^}]*)\}/.exec(css);
  assert.ok(m, "@font-face mit Charis Tje fehlt");
  assert.match(m[1], /unicode-range:\s*U\+1C89-1C8A/i);
  assert.match(m[1], /url\("fonts\/charis\/Charis-Regular\.ttf"\)/);
});

test("Chantisch: Regel mit :lang(kca) setzt Charis Tje f\u00fcr Ausgabe, Vorschau und Schema-Tabelle", () => {
  const m = /([^{}]*:lang\(kca\)[^{}]*)\{([^}]*)\}/.exec(css);
  assert.ok(m, "Regel mit :lang(kca) fehlt");
  assert.match(m[1], /textarea:lang\(kca\)/);
  assert.match(m[1], /\.md-out:lang\(kca\)/);
  assert.match(m[1], /#rules\[data-lang="kca"\] \.rt-out/);
  assert.match(m[2], /font-family:\s*"Charis Tje",\s*var\(--serif\)/);
});

test("Chantisch: Schriftdatei und OFL-Text liegen im Repository", () => {
  const dir = path.join(__dirname, "..", "fonts", "charis");
  assert.ok(fs.existsSync(path.join(dir, "Charis-Regular.ttf")), "Charis-Regular.ttf fehlt");
  assert.ok(fs.existsSync(path.join(dir, "OFL.txt")), "OFL.txt fehlt");
});
