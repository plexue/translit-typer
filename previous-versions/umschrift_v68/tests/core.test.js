"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { createBus, createStore, createSaver, createLatestQueue, createWorkerClient } = require(latest("core"));
const tick = (ms = 0) => new Promise((r) => setTimeout(r, ms));

test("Bus: on/emit/off und Fehlerisolation", () => {
  const bus = createBus(), log = [];
  const off = bus.on("x", (d) => log.push("a" + d));
  bus.on("x", () => { throw new Error("boom"); });
  bus.on("x", (d) => log.push("c" + d));
  const origErr = console.error; console.error = () => {};
  bus.emit("x", 1);
  console.error = origErr;
  assert.deepEqual(log, ["a1", "c1"]);
  off(); bus.emit("x", 2);
  assert.deepEqual(log, ["a1", "c1", "c2"]);
});

test("Store: liefert Fallback und schluckt Speicherfehler", () => {
  const broken = createStore(() => { throw new Error("blockiert"); });
  assert.equal(broken.get("k", "f"), "f");
  assert.equal(broken.set("k", "v"), false);
  const mem = {}; const ok = createStore(() => ({ getItem: (k) => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = v; } }));
  assert.equal(ok.set("a", 5), true);
  assert.equal(ok.get("a"), "5");
  assert.equal(ok.get("zz", "d"), "d");
});

test("Saver: entprellt, schreibt einmal und flush speichert sofort", async () => {
  const writes = []; const store = { set: (k, v) => writes.push([k, v]) };
  let text = "";
  const saver = createSaver({ store, collect: () => ({ t: text }), delay: 30 });
  for (let i = 0; i < 20; i++) { text = "x".repeat(i + 1); saver.schedule(); }
  assert.equal(writes.length, 0); assert.equal(saver.pending, true);
  await tick(60);
  assert.deepEqual(writes, [["t", "x".repeat(20)]]);
  text = "neu"; saver.schedule(); assert.equal(saver.flush(), true);
  assert.deepEqual(writes[1], ["t", "neu"]);
  assert.equal(saver.flush(), false);
});

test("Warteschlange: nur ein Job läuft, von den wartenden zählt der neueste", async () => {
  const done = [];
  const q = createLatestQueue(async (job) => { await tick(10); done.push(job); });
  q.push(1); q.push(2); q.push(3); q.push(4);
  await tick(60);
  assert.deepEqual(done, [1, 4]);
});

test("Worker-Client: Antworten, Fehler und Ausfall", async () => {
  class Fake {
    constructor() { Fake.last = this; }
    postMessage(m) { setTimeout(() => this.onmessage({ data: m.type === "bad" ? { seq: m.seq, error: "kaputt" } : { seq: m.seq, out: "ok:" + m.text } }), 1); }
    terminate() { this.dead = true; }
  }
  const c = createWorkerClient("w.js", Fake);
  assert.equal(c.available, true);
  assert.equal((await c.call("convert", { text: "a" })).out, "ok:a");
  await assert.rejects(c.call("bad", {}), /kaputt/);
  const p = c.call("convert", { text: "b" });
  Fake.last.onerror(new Error("x"));
  await assert.rejects(p, /Worker/);
  assert.equal(c.available, false);
  await assert.rejects(c.call("convert", {}), /Kein Worker/);
  assert.equal(createWorkerClient("w.js", null).available, false);
  assert.equal(createWorkerClient("w.js", function () { throw new Error("CSP"); }).available, false);
});
