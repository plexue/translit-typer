"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const { latest } = require("./_helpers");
const { groupRules, filterRuleGroups, splitColumns, ruleColumnsFor } = require(latest("core"));
const { SCHEMES } = require(latest("engine"));

test("groupRules fasst gleiche Ausgaben zusammen, kürzeste Eingaben zuerst", () => {
  const g = groupRules({ ja: "я", a: "а", ya: "я", ia: "я", b: "б" });
  assert.deepEqual(g.map((x) => x.out), ["я", "а", "б"]);
  assert.deepEqual(g[0].ins, ["ia", "ja", "ya"]);
});

test("groupRules verliert keine Eingabe: bei jedem Schema stimmt die Gesamtzahl", () => {
  for (const [id, sc] of Object.entries(SCHEMES)) {
    const g = groupRules(sc.map);
    assert.equal(g.reduce((n, x) => n + x.ins.length, 0), Object.keys(sc.map).length, id);
    for (const x of g) for (const k of x.ins) assert.equal(sc.map[k], x.out, id + ": " + k);
  }
});

test("Belarussisch zeigt ia, ja und ya in einer Zeile für я", () => {
  const row = groupRules(SCHEMES.be.map).find((x) => x.out === "я");
  for (const k of ["ia", "ja", "ya"]) assert.ok(row.ins.includes(k), k);
});

test("filterRuleGroups sucht in Eingabe und Ausgabe, ohne Beachtung der Groß-/Kleinschreibung", () => {
  const g = groupRules({ ja: "я", sh: "ш", a: "а" });
  assert.equal(filterRuleGroups(g, "").length, 3);
  assert.deepEqual(filterRuleGroups(g, "SH").map((x) => x.out), ["ш"]);
  assert.deepEqual(filterRuleGroups(g, "я").map((x) => x.out), ["я"]);
  assert.equal(filterRuleGroups(g, "zzz").length, 0);
});

test("splitColumns verteilt spaltenweise und verliert nichts", () => {
  const rows = Array.from({ length: 10 }, (_, i) => i);
  for (const k of [1, 2, 3, 7, 20]) {
    const cols = splitColumns(rows, k);
    assert.deepEqual(cols.flat(), rows);
    assert.ok(cols.length <= Math.max(1, Math.min(k, rows.length)));
  }
  assert.deepEqual(splitColumns([], 3), [[]]);
  assert.deepEqual(splitColumns(rows, 2), [[0, 1, 2, 3, 4], [5, 6, 7, 8, 9]]);
});

test("ruleColumnsFor richtet die Spaltenzahl nach der Containerbreite", () => {
  assert.equal(ruleColumnsFor(0), 1); assert.equal(ruleColumnsFor(undefined), 1);
  assert.equal(ruleColumnsFor(559), 1); assert.equal(ruleColumnsFor(560), 2);
  assert.equal(ruleColumnsFor(700), 2); assert.equal(ruleColumnsFor(979), 2); assert.equal(ruleColumnsFor(980), 3);
});

test("Layout: Desktop-Raster mit Symbolleiste, Editor, Statuszeile und Seitenspalte", () => {
  const html = fs.readFileSync(latest("index", "html"), "utf8"), css = fs.readFileSync(latest("style", "css"), "utf8");
  const start = html.indexOf('<div class="card desk">');
  assert.ok(start > 0, "Raster .card.desk fehlt");
  const desk = html.slice(start), pos = (s) => desk.indexOf(s);
  assert.ok(pos('zone zone-ctl"') > 0 && pos('zone zone-ctl"') < pos('zone zone-out ') && pos('zone zone-out ') < pos('zone zone-status"') && pos('zone zone-status"') < pos('zone zone-mbar"') && pos('zone zone-mbar"') < pos('class="side-scroll"'), "Reihenfolge der Zonen");
  assert.ok(pos("info-rules") > 0 && pos("info-rules") < pos("info-notes") && pos('id="rules"') < pos('id="allNotes"'), "Schema vor Hinweisen");
  assert.equal((html.match(/<div\b/g) || []).length, (html.match(/<\/div>/g) || []).length, "div-Klammerung");
  assert.match(css, /\.card\.desk\s*\{[^}]*grid-template-areas:\s*"ctl side"\s*"out side"\s*"status side"/s);
  assert.match(css, /\.card\.desk\s*\{[^}]*grid-template-areas:\s*"ctl"\s*"out"\s*"status"\s*"mbar"\s*"side"/s);
  assert.match(css, /\.side-scroll\s*\{[^}]*grid-template-columns/s);
});
