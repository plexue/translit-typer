"use strict";
const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('vm'), fs = require('fs');
const { latest } = require('./_helpers');
const engine = fs.readFileSync(latest('engine'), 'utf8'), core = fs.readFileSync(latest('core'), 'utf8'), ui = fs.readFileSync(latest('script'), 'utf8'), workerSrc = fs.readFileSync(latest('worker'), 'utf8');
const html = fs.readFileSync(latest('index', 'html'), 'utf8');
const els = {};
function mkEl(id) {
  const h = {};
  const el = { id, value: "", innerHTML: "", hidden: false, open: false, dataset: {}, style: {}, children: [], className: "", dir: "", placeholder: "", title: "", checked: false, type: "", _t: "",
    get textContent() { return this._t; }, set textContent(v) { this._t = v; this.children.length = 0; },
    classList: { toggle() {}, add() {}, remove() {}, contains() { return false; } },
    addEventListener(t, f) { (h[t] = h[t] || []).push(f); }, removeEventListener() {}, _h: h,
    setAttribute() {}, getAttribute() { return null; }, removeAttribute() {},
    appendChild(c) { this.children.push(c); return c; }, append(...c) { this.children.push(...c); }, prepend() {}, insertBefore(c) { return c; },
    querySelector(s) { return mkEl('q:' + s); }, querySelectorAll() { return []; }, closest() { return null; }, contains() { return false; },
    focus() {}, select() {}, click() {}, scrollIntoView() {}, cloneNode() { const c = mkEl('c'); c.dataset = { ...this.dataset }; c.hidden = this.hidden; return c; }, remove() {},
    get firstChild() { return this._fc || (this._fc = mkEl('fc')); }, get lastChild() { return this._lc || (this._lc = mkEl('lc')); },
    offsetLeft: 0, scrollTop: 0, scrollLeft: 0, clientWidth: 0, offsetWidth: 0, scrollHeight: 0, clientHeight: 0, selectionStart: 0, selectionEnd: 0, options: [] };
  return el;
}
const sel = {};
const noteEls = [...html.matchAll(/<li data-for="([^"]*)">/g)].map((m) => { const e = mkEl('note'); e.dataset.for = m[1]; return e; });
const doc = { getElementById(id) { return els[id] || (els[id] = mkEl(id)); }, createElement(tag) { const e = mkEl(tag); e.tag = tag; return e; }, createTextNode() { return mkEl('t'); },
  querySelector(s) { return sel[s] || (sel[s] = mkEl(s)); },
  querySelectorAll(s) { return s === "#allNotes > li" ? noteEls : []; },
  body: { classList: { toggle() {}, add() {}, remove() {}, contains() { return false; } } }, documentElement: { dataset: {} },
  addEventListener(t, f) { (doc._h[t] = doc._h[t] || []).push(f); }, _h: {}, activeElement: null, visibilityState: "visible" };
const ls = { data: {}, sets: [], getItem(k) { return k in this.data ? this.data[k] : null; }, setItem(k, v) { this.sets.push(k); this.data[k] = String(v); } };
const winH = {};
class FakeWorker {
  constructor(url) {
    this.url = url; FakeWorker.made.push(url);
    const wc = { console, setTimeout }; wc.self = wc; wc.postMessage = (m) => { setTimeout(() => this.onmessage && this.onmessage({ data: m }), 1); };
    wc.importScripts = () => { vm.runInContext(engine, wc); }; vm.createContext(wc); vm.runInContext(workerSrc, wc); this.wc = wc;
  }
  postMessage(m) { FakeWorker.posted.push(m.type); setTimeout(() => this.wc.onmessage({ data: m }), 1); }
  terminate() {}
}
FakeWorker.made = []; FakeWorker.posted = [];
const mqs = [], ros = [];
class FakeRO { constructor(cb) { this.cb = cb; ros.push(this); } observe() {} disconnect() {} }
const ctx = { console, setTimeout, clearTimeout, document: doc, localStorage: ls, Worker: FakeWorker, ResizeObserver: FakeRO,
  matchMedia: (q) => { const mq = { q, matches: false, _l: [], addEventListener(t, f) { this._l.push(f); } }; mqs.push(mq); return mq; },
  getComputedStyle: () => ({ fontSize: '16px' }), navigator: {}, location: { protocol: 'file:' },
  addEventListener(t, f) { (winH[t] = winH[t] || []).push(f); } };
ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(engine + "\n" + core + "\n" + ui, ctx, { filename: 'bundle.js' });
const run = (c) => vm.runInContext(c, ctx);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fire = (el, t, e) => (el._h[t] || []).forEach((f) => f(e || {}));
const visible = () => noteEls.filter((n) => !n.hidden).map((n) => n.dataset.for);
const ok = (c, m) => assert.ok(c, m);

test('UI-Smoketest mit DOM-Attrappe: Bus, Worker, entprelltes Speichern', async () => {
  ok(FakeWorker.made[0] === 'worker.js', 'Worker ohne Versionsnummer erzeugt: ' + FakeWorker.made[0]);
  const inp = els['in'], outp = els['out'], lang = els['lang'];
  await sleep(450); ls.sets.length = 0;
  lang.value = 'bo'; fire(lang, 'change');
  ok(run('convClient.available'), 'Worker verfügbar');
  const long = ("kha ga nga ca cha ja nya ta tha da na pa pha ba ma ").repeat(40);
  inp.value = long; fire(inp, 'input');
  ok(outp.value !== run('convert(inp.value,"bo")'), 'Lange Eingabe: Ausgabe noch nicht synchron gesetzt');
  await sleep(500);
  ok(outp.value === run('convert(inp.value,"bo")') && outp.value.length > 0, 'Lange Eingabe: Worker-Ergebnis übernommen');
  const texts = [1, 2, 3, 4, 5].map((i) => long + " ka".repeat(i));
  texts.forEach((t) => { inp.value = t; fire(inp, 'input'); }); await sleep(500);
  ok(outp.value === run('convert("' + texts[4] + '","bo")'), 'Schnelle Folge: nur letzter Stand zählt');
  inp.value = 'ka ga'; fire(inp, 'input');
  ok(outp.value === run('convert("ka ga","bo")'), 'Kurze Eingabe wird sofort synchron umgewandelt');
  await sleep(450); ls.sets.length = 0;
  for (let i = 0; i < 20; i++) { inp.value = 'ka'.repeat(i + 1); fire(inp, 'input'); }
  ok(ls.sets.length === 0, 'Nach 20 Tastendrücken noch kein Speichern');
  await sleep(450);
  ok(ls.sets.filter((k) => k === 'translit.text').length === 1, 'Nach 300 ms genau ein Speichervorgang: ' + ls.sets.join(','));
  ls.sets.length = 0; inp.value = 'abc'; fire(inp, 'input'); (winH.pagehide || []).forEach((f) => f());
  ok(ls.data['translit.text'] === 'abc', 'pagehide speichert sofort');
  run('bus.on("langchange",()=>{globalThis.__n=(globalThis.__n||0)+1})'); lang.value = 'ru'; fire(lang, 'change');
  ok(run('globalThis.__n') === 1, 'Event "langchange" wird bei Sprachwechsel genau einmal gesendet');
  FakeWorker.posted.length = 0;
  const many = Array.from({ length: 200 }, (_, i) => 'wort' + i + 'q').join(' '); inp.value = many; fire(inp, 'input'); await sleep(300);
  ok(FakeWorker.posted.includes('missing'), 'Live-Hinweis nutzt bei vielen Wörtern den Worker');
});

test('Bereich "Bedienung und Hinweise": allgemein immer, spezifisch nur bei gewählter Schrift', async () => {
  const lang = els['lang'];
  lang.value = 'ru'; fire(lang, 'change');
  let v = visible();
  ok(v.includes('*') && v.includes('ui'), 'ru: allgemeine Hinweise sichtbar');
  ok(v.some((f) => f.split(' ').includes('ru')), 'ru: eigener Hinweis sichtbar');
  ok(!v.some((f) => f.split(' ').includes('hi')), 'ru: Hinweis für Hindi ausgeblendet');
  lang.value = 'hi'; fire(lang, 'change');
  v = visible();
  ok(v.some((f) => f.split(' ').includes('hi')) && !v.some((f) => f.split(' ').includes('ru')), 'hi: nur eigener Hinweis zusätzlich');
});

test('Eingabeschema als kompakte Tabelle: Spalten nach Containerbreite, Begrenzung, Filter', async () => {
  const lang = els['lang'], box = els['rules'];
  box.clientWidth = 400;
  lang.value = 'be'; fire(lang, 'change');
  ok(box.className.includes('rules-tabular'), 'Container hat Tabellen-Klasse');
  const wrap = box.children[1];
  ok(wrap.children.length === 1 && wrap.children[0].tag === 'table', 'Schmal (400 px): eine Tabelle');
  const rows = wrap.children[0].children[1].children;
  ok(rows.length === run('ruleGroups.length') && rows.length > 20, 'be: alle Zeichen als Zeilen (' + rows.length + ')');
  const ja = rows.find((r) => r.children[0].textContent === 'я');
  ok(ja && ja.children[1].children.map((c) => c.textContent).join(',') === 'ia,ja,ya', 'be: я fasst ia, ja, ya zusammen');
  box.clientWidth = 700; ros.forEach((r) => r.cb([]));
  ok(wrap.children.length === 2, 'Container 700 px (Desktop-Raster): zwei Tabellen');
  box.clientWidth = 1100; ros.forEach((r) => r.cb([]));
  ok(wrap.children.length === 3, 'Container 1100 px: drei Tabellen');
  const total = wrap.children.reduce((n, t) => n + t.children[1].children.length, 0);
  ok(total === run('ruleGroups.length'), 'Spaltenaufteilung verliert keine Zeile');
  box.clientWidth = 400; ros.forEach((r) => r.cb([]));
  lang.value = 'ii'; fire(lang, 'change');
  ok(run('ruleGroups.length') > 120 && run('ruleShownRows') === 120, 'Yi: zunächst nur 120 Zeilen sichtbar');
  run('ruleAll = true; paintRules()');
  ok(run('ruleShownRows') === run('ruleGroups.length'), 'Alle anzeigen zeigt jede Zeile');
  run('ruleQuery = "zzzzzz"; paintRules()');
  ok(run('ruleShownRows') === 0 && els['rules'].children[1].children[0].className === 'rt-empty', 'Filter ohne Treffer zeigt Hinweis');
});

test('Layout: Hinweisbereich startet eingeklappt, kein Breakpoint-Umschalter mehr', () => {
  const det = /<details[^>]*id="allNotesBox"[^>]*>/.exec(html);
  ok(det && !/\bopen\b/.test(det[0]), 'Details-Element vorhanden, ohne open-Attribut');
  ok(!mqs.some((m) => m.q.includes('1000')), 'Kein Umschalter bei 1000 px');
});
test('Eingabeschema am Desktop: immer zwei Paare mit Kopf Zeichen und Code', () => {
  const lang = els['lang'], box = els['rules'], dq = mqs.find((m) => m.q.includes('761'));
  ok(dq, 'Abfrage ab 761 px vorhanden');
  box.clientWidth = 400; lang.value = 'be'; fire(lang, 'change');
  const wrap = box.children[1];
  ok(wrap.children.length === 1, 'Schmal und mobil: eine Tabelle');
  dq.matches = true; dq._l.forEach((f) => f({ matches: true }));
  ok(wrap.children.length === 2, 'Desktop bei 400 px: zwei Tabellen');
  ok(wrap.children[0].children[0].children[0].children.map((th) => th.textContent).join(',') === 'Zeichen,Code', 'Kopf: Zeichen, Code');
  const total = wrap.children.reduce((n, t) => n + t.children[1].children.length, 0);
  ok(total === run('ruleGroups.length'), 'Zwei Paare verlieren keine Zeile');
  dq.matches = false; dq._l.forEach((f) => f({ matches: false }));
  ok(wrap.children.length === 1, 'Wieder mobil: eine Tabelle');
});
test('Hinweis zur Schrift steht auch in der Seitenspalte, Sprachen-Schalter im Slot', () => {
  const lang = els['lang'], notes = run('NOTES');
  const id = Object.keys(notes).find((k) => String(notes[k]).trim() && run('SCHEMES')[k]);
  ok(id, 'Schrift mit Hinweis gefunden');
  lang.value = id; fire(lang, 'change');
  ok(els['sideHint'].hidden === false, 'sideHint sichtbar');
  ok(els['sideHintText'].textContent === String(notes[id]).trim(), 'Text entspricht NOTES');
  ok(els['sideHintTitle'].textContent.startsWith('Hinweise zu '), 'Titel beginnt mit Hinweise zu');
  ok(els['exSlot'].children.some((c) => c.id === 'exToggle'), 'exToggle liegt in exSlot');
});
test('Varianten-Schalter: nur bei Schemas mit Varianten, Wahl wird je Schrift gespeichert', async () => {
  const lang = els['lang'], box = els['variantOpt'], select = els['variantSelect'];
  lang.value = 'ru'; fire(lang, 'change');
  ok(box.hidden === true, 'ru: kein Varianten-Schalter');
  run('SCHEMES.ru.variantTitle = "Test"; SCHEMES.ru.variants = [{ key: "a", label: "A" }, { key: "b", label: "B" }]');
  fire(lang, 'change');
  ok(box.hidden === false && select.children.length === 2, 'ru mit Varianten: Schalter sichtbar, zwei Optionen');
  ok(els['variantLabel'].textContent === 'Test', 'Titel kommt vom Schema');
  ok(run('convOpts()').variant === undefined, 'Standardvariante setzt kein variant');
  select.value = 'b'; fire(select, 'change');
  ok(ls.data['translit.variant.ru'] === 'b', 'Wahl wird je Schrift gespeichert');
  ok(run('convOpts()').variant === 'b', 'Gewählte Variante geht in opts');
  lang.value = 'uk'; fire(lang, 'change');
  ok(box.hidden === true, 'uk: Schalter wieder verborgen');
  run('delete SCHEMES.ru.variants; delete SCHEMES.ru.variantTitle');
});