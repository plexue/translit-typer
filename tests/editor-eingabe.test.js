"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { latest } = require("./_helpers");

const css = fs.readFileSync(latest("style", "css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
const buf = fs.readFileSync(path.join(__dirname, "..", "tools", "editor", "buffer.js"), "utf8");

function body(sel) {
  let out = "";
  const re = /([^{}]+)\{([^}]*)\}/g;
  let m;
  while ((m = re.exec(css))) if (m[1].trim() === sel) out += m[2] + ";";
  return out;
}

test("Editor: Basisstile von CodeMirror stehen in style.css (E37)", () => {
  const need = [
    [".editor .cm-editor", /position:\s*relative/],
    [".editor .cm-scroller", /display:\s*flex/],
    [".editor .cm-content", /white-space:\s*pre\b/],
    [".editor .cm-content", /outline:\s*none/],
    [".editor .cm-content[contenteditable=\"true\"]", /-webkit-user-modify:\s*read-write-plaintext-only/],
    [".editor .cm-content.cm-lineWrapping", /white-space:\s*break-spaces/],
    [".editor .cm-line", /display:\s*block/]
  ];
  for (const [sel, re] of need) {
    const b = body(sel);
    assert.ok(b, "Regel fehlt: " + sel);
    assert.match(b, re, sel);
  }
});

test("Editor: Leerzeichen plus Zeichen in einer Aenderung wird als zwei Tastendruecke behandelt (E36)", () => {
  assert.match(buf, /const NBSP = "\\u00a0";/);
  assert.match(buf, /function handleKey\(view, from, to, text\)/);
  assert.match(buf, /text\.length === 2 && text\[0\] === " "/);
  assert.match(buf, /handleKey\(view, to, to, text\[1\]\)/);
  assert.equal(buf.split("EditorView.inputHandler.of(").length - 1, 1);
});
