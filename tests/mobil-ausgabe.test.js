"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

// #302: Ausgabe bei offener Tastatur angeheftet (docs/urs-1.8.5/mobil-ausgabe-angeheftet.md).
// Statische Pruefung des Quelltexts. Das Verhalten auf dem iPhone ist damit nicht getestet.

const ROOT = path.resolve(__dirname, "..");
const MARKER = "Mobil (#302)";

function block(file) {
  const text = fs.readFileSync(path.join(ROOT, file), "utf8");
  const i = text.indexOf(MARKER);
  assert.ok(i >= 0, file + ": Block fuer #302 fehlt");
  const j = text.indexOf("/* ----------", i);
  return text.slice(i, j < 0 ? undefined : j);
}

test("Mobil-Ausgabe (#302): script.js erkennt die Tastatur ueber visualViewport (M3)", () => {
  const js = block("script.js");
  assert.match(js, /visualViewport/);
  assert.match(js, /if \(!vv\) return;/);
  assert.match(js, /classList\.toggle\('kb-open'/);
  assert.match(js, /setProperty\('--vv-h'/);
  assert.match(js, /setProperty\('--vv-top'/);
  assert.match(js, /setProperty\('--vv-doc-top'/);
  assert.match(js, /pageYOffset/);
  assert.match(js, /\(max-width: 760px\)/);
});

test("Mobil-Ausgabe (#302): CSS wirkt nur bei body.kb-open und unter 761 px (M2)", () => {
  const css = block("style.css");
  assert.match(css, /@media \(max-width: 760px\)/);
  const rules = css.split("\n").filter((l) => l.startsWith("  "));
  assert.ok(rules.length > 0);
  for (const l of rules) {
    assert.ok(l.startsWith("  body.kb-open ") || l.startsWith("  body.kb-open{"), "Regel ohne body.kb-open: " + l.trim());
  }
});

test("Mobil-Ausgabe (#316): fester Rahmen mit Viewport-Versatz, ohne sticky und transform (M5)", () => {
  const css = block("style.css");
  assert.match(css, /body\.kb-open \.card\.desk \{ position: absolute; top: var\(--vv-doc-top, 0px\); left: 0; right: 0; height: var\(--vv-h, 100dvh\);/);
  assert.match(css, /body\.kb-open \{ overflow: hidden; \}/);
  assert.doesNotMatch(css, /sticky/);
  assert.doesNotMatch(css, /transform/);
});

test("Mobil-Ausgabe (#316): Steuerzeile, Hinweis, Seitenspalte und Beispiele sind ausgeblendet (M6, M7, M8)", () => {
  const css = block("style.css");
  assert.match(css, /body\.kb-open \.zone-ctl, body\.kb-open \.live-hint, body\.kb-open \.zone-side, body\.kb-open \.zone-in \.examples \{ display: none; \}/);
});

test("Mobil-Ausgabe (#302): feste Hoehe aus sichtbarer Hoehe, Kopfzeile der Ausgabe eingeklappt (M4, M10)", () => {
  const css = block("style.css");
  assert.match(css, /body\.kb-open \.zone-out \{ flex: 0 0 auto; height: clamp\(4\.5rem, calc\(var\(--vv-h, 100dvh\) \* \.6\), 18rem\);/);
  assert.match(css, /body\.kb-open \.zone-out textarea, body\.kb-open \.zone-out \.md-out \{ min-height: 0; \}/);
  assert.match(css, /body\.kb-open \.zone-out \{ height: calc\(var\(--vv-h, 100dvh\) \* \.35\); \}/);
  assert.doesNotMatch(css, /max-height/);
  assert.match(css, /orientation: landscape/);
  assert.match(css, /body\.kb-open \.zone-out \.panel-head \{ display: none; \}/);
  const portrait = css.slice(0, css.indexOf("orientation: landscape"));
  assert.match(portrait, /body\.kb-open \.zone-out \.panel-head \{ display: none; \}/);
  assert.doesNotMatch(css.slice(css.indexOf("orientation: landscape")), /panel-head/);
});
