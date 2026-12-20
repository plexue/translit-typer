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

test("Chantisch: Charis Tje steht in der Schema-Tabelle und am Ende der Schriftliste des Editors (E32)", () => {
  const m = /([^{}]*#rules\[data-lang="kca"\] \.rt-out[^{}]*)\{([^}]*)\}/.exec(css);
  assert.ok(m, "Regel fuer #rules[data-lang=\"kca\"] .rt-out fehlt");
  assert.match(m[2], /font-family:\s*"Charis Tje",\s*var\(--serif\)/);
  const e = /\.editor \.cm-scroller\s*\{([^}]*)\}/.exec(css);
  assert.ok(e, "Regel .editor .cm-scroller fehlt");
  assert.match(e[1], /"Charis Tje"/);
});

test("Chantisch: Schriftdatei und OFL-Text liegen im Repository", () => {
  const dir = path.join(__dirname, "..", "fonts", "charis");
  assert.ok(fs.existsSync(path.join(dir, "Charis-Regular.ttf")), "Charis-Regular.ttf fehlt");
  assert.ok(fs.existsSync(path.join(dir, "OFL.txt")), "OFL.txt fehlt");
});
