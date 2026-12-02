"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const EXTENSIONS = new Set([".js", ".html", ".css"]);
const SKIP_DIRS = new Set([".git", "node_modules", "previous-versions", "docs", "icons"]);

// Bestand mit bekannten Verstoessen (Pfade relativ zum Wurzelverzeichnis, mit "/").
// Die Liste darf nur kleiner werden.
const ALTLASTEN = [];

function collect(dir, out) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) collect(path.join(dir, entry.name), out);
    } else if (EXTENSIONS.has(path.extname(entry.name))) {
      out.push(path.join(dir, entry.name));
    }
  }
  return out;
}

function findNonAscii(file) {
  const found = [];
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    let col = 0;
    for (const ch of line) {
      col += 1;
      const cp = ch.codePointAt(0);
      if (cp > 0x7f) {
        found.push("Zeile " + (i + 1) + ", Spalte " + col + ": U+" +
          cp.toString(16).toUpperCase().padStart(4, "0"));
      }
    }
  });
  return found;
}

const files = collect(ROOT, []).map((f) => ({
  file: f,
  rel: path.relative(ROOT, f).split(path.sep).join("/"),
}));

test("Code-Dateien enthalten nur ASCII (Rest als Unicode-Codepoints)", () => {
  const errors = [];
  for (const { file, rel } of files) {
    if (ALTLASTEN.includes(rel)) continue;
    const hits = findNonAscii(file);
    if (hits.length) {
      errors.push(rel + " (" + hits.length + " Zeichen), erste: " + hits.slice(0, 3).join("; "));
    }
  }
  assert.deepEqual(errors, [], "Nicht-ASCII-Zeichen gefunden:\n" + errors.join("\n"));
});

test("ALTLASTEN: jeder Eintrag existiert und verstoesst noch", () => {
  const errors = [];
  for (const rel of ALTLASTEN) {
    const entry = files.find((f) => f.rel === rel);
    if (!entry) errors.push(rel + ": Datei nicht gefunden, Eintrag entfernen");
    else if (findNonAscii(entry.file).length === 0) errors.push(rel + ": ist sauber, Eintrag entfernen");
  }
  assert.deepEqual(errors, [], errors.join("\n"));
});
