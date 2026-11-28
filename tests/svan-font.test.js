"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const { latest } = require("./_helpers");

const css = fs.readFileSync(latest("style", "css"), "utf8");
const script = fs.readFileSync(latest("script"), "utf8");

test("Swanisch: Segoe UI ist f\u00fcr Ausgabe, Vorschau und Schema-Tabelle eingetragen", () => {
  const m = /([^{}]*:lang\(sva\)[^{}]*)\{([^}]*)\}/.exec(css);
  assert.ok(m, "Regel mit :lang(sva) fehlt");
  assert.match(m[1], /textarea:lang\(sva\)/);
  assert.match(m[1], /\.md-out:lang\(sva\)/);
  assert.match(m[1], /#rules\[data-lang="sva"\] \.rt-out/);
  assert.match(m[2], /font-family:\s*"Segoe UI"/);
});

test("Swanisch: script.js gibt Sprachk\u00fcrzel an Ausgabe und Schema-Tabelle weiter", () => {
  assert.match(script, /"sva":\s*"sva"/);
  assert.match(script, /\$\("rules"\)\.dataset\.lang\s*=\s*tag/);
});