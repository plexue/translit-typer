/* Kleine, DOM-freie Infrastruktur: Event-Bus, Speicher, entprellter Speicherer,
   "Neuester gewinnt"-Warteschlange, Worker-Client, Hinweis-Filter und Aufbereitung der Eingabetabelle.
   Wird in Node getestet. */
"use strict";

function createBus() {
  const map = new Map();
  const api = {
    on(evt, fn) {
      if (!map.has(evt)) map.set(evt, []);
      map.get(evt).push(fn);
      return () => api.off(evt, fn);
    },
    off(evt, fn) {
      const l = map.get(evt);
      if (l) map.set(evt, l.filter((f) => f !== fn));
    },
    emit(evt, data) {
      for (const fn of (map.get(evt) || []).slice()) {
        try { fn(data); } catch (e) { if (typeof console !== "undefined") console.error("Bus-Handler für " + evt + ":", e); }
      }
    }
  };
  return api;
}

function createStore(getStorage) {
  return {
    get(key, fallback = null) {
      try { const v = getStorage().getItem(key); return v === null || v === undefined ? fallback : v; }
      catch (e) { return fallback; }
    },
    set(key, value) {
      try { getStorage().setItem(key, String(value)); return true; }
      catch (e) { return false; }
    }
  };
}

function createSaver(opts) {
  const store = opts.store, collect = opts.collect, delay = opts.delay == null ? 300 : opts.delay;
  const setT = opts.setTimer || setTimeout, clearT = opts.clearTimer || clearTimeout;
  let timer = null;
  function flush() {
    if (timer === null) return false;
    clearT(timer); timer = null;
    const data = collect();
    for (const k of Object.keys(data)) store.set(k, data[k]);
    return true;
  }
  return {
    schedule() { if (timer !== null) clearT(timer); timer = setT(flush, delay); },
    flush,
    get pending() { return timer !== null; }
  };
}

function createLatestQueue(run) {
  let busy = false, next = null;
  function push(job) {
    if (busy) { next = job; return; }
    busy = true;
    Promise.resolve().then(() => run(job)).catch(() => {}).then(() => {
      busy = false;
      if (next) { const j = next; next = null; push(j); }
    });
  }
  return { push };
}

function createWorkerClient(url, WorkerCtor) {
  let w = null, seq = 0;
  const pending = new Map();
  function fail() {
    for (const p of pending.values()) p.reject(new Error("Worker nicht verfügbar"));
    pending.clear();
    if (w) { try { w.terminate(); } catch (e) {} }
    w = null;
  }
  try {
    if (typeof WorkerCtor === "function") {
      w = new WorkerCtor(url);
      w.onmessage = (ev) => {
        const d = ev.data || {}, p = pending.get(d.seq);
        if (!p) return;
        pending.delete(d.seq);
        if (d.error) p.reject(new Error(d.error)); else p.resolve(d);
      };
      w.onerror = fail;
    }
  } catch (e) { w = null; }
  return {
    get available() { return !!w; },
    call(type, payload) {
      if (!w) return Promise.reject(new Error("Kein Worker"));
      return new Promise((resolve, reject) => {
        const id = ++seq;
        pending.set(id, { resolve, reject });
        try { w.postMessage(Object.assign({ type, seq: id }, payload)); }
        catch (e) { pending.delete(id); reject(e); }
      });
    }
  };
}

/* Hinweise im Bereich "Bedienung und Hinweise": allgemeine ("*" und "ui") immer,
   sprach- oder schriftspezifische nur, wenn das Schema id gewählt ist. */
const GENERAL_NOTE_KEYS = ["*", "ui"];
function noteAppliesTo(forAttr, id) {
  const keys = String(forAttr || "").split(/\s+/).filter(Boolean);
  return keys.some((k) => GENERAL_NOTE_KEYS.includes(k)) || keys.includes(id);
}

/* Eingabeschema als Tabelle: gleiche Ausgaben zusammenfassen (z. B. я <- ja, ya, ia),
   Reihenfolge nach dem ersten Auftreten, kürzeste Eingaben zuerst. */
function groupRules(map) {
  const order = [], byOut = new Map();
  for (const [k, v] of Object.entries(map || {})) {
    if (!byOut.has(v)) { byOut.set(v, []); order.push(v); }
    byOut.get(v).push(k);
  }
  return order.map((out) => ({ out, ins: byOut.get(out).sort((a, b) => a.length - b.length || (a < b ? -1 : a > b ? 1 : 0)) }));
}
function filterRuleGroups(groups, query) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return groups;
  return groups.filter((g) => g.out.toLowerCase().includes(q) || g.ins.some((i) => i.toLowerCase().includes(q)));
}
function splitColumns(rows, cols) {
  const k = Math.max(1, Math.min(cols | 0 || 1, rows.length || 1)), per = Math.ceil(rows.length / k), out = [];
  for (let i = 0; i < rows.length; i += per) out.push(rows.slice(i, i + per));
  return out.length ? out : [[]];
}
/* Anzahl der Tabellenspalten nach der tatsächlichen Breite des Containers (nicht des Fensters). */
function ruleColumnsFor(width) {
  const w = Number(width) || 0;
  return w >= 980 ? 3 : w >= 560 ? 2 : 1;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { createBus, createStore, createSaver, createLatestQueue, createWorkerClient, noteAppliesTo, groupRules, filterRuleGroups, splitColumns, ruleColumnsFor };
}
