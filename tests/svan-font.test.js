"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const { latest } = require("./_helpers");

const css = fs.readFileSync(latest("style", "css"), "utf8");
const script = fs.readFileSync(latest("script"), "utf8");

test("Swanisch: Segoe UI steht in der Schema-Tabelle und am Ende der Schriftliste des Editors (E32)", () => {
  const m = /([^{}]*#rules\[data-lang="sva"\] \.rt-out[^{}]*)\{([^}]*)\}/.exec(css);
  assert.ok(m, "Regel fuer #rules[data-lang=\"sva\"] .rt-out fehlt");
  assert.match(m[2], /font-family:\s*"Segoe UI"/);
  const e = /\.editor \.cm-scroller\s*\{([^}]*)\}/.exec(css);
  assert.ok(e, "Regel .editor .cm-scroller fehlt");
  assert.match(e[1], /font-family:\s*var\(--serif\),\s*"Segoe UI",\s*"Charis Tje"/);
});

test("Swanisch: script.js gibt das Sprachkuerzel an die Schema-Tabelle weiter", () => {
  assert.match(script, /"sva":\s*"sva"/);
  assert.match(script, /\$\("rules"\)\.dataset\.lang\s*=\s*LANG_TAG\[lang\.value\]/);
});
