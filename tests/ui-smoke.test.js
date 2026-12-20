"use strict";
const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('vm'), fs = require('fs');
const { latest } = require('./_helpers');
const engine = fs.readFileSync(latest('engine'), 'utf8'), core = fs.readFileSync(latest('core'), 'utf8'), ui = fs.readFileSync(latest('script'), 'utf8');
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
const edCalls = { cfg: null, created: 0, text: '', setText: [], cleared: 0, committed: 0, latin: '' };
const clip = [];
const fakeEditor = { create(parent, cfg) {
  edCalls.cfg = cfg; edCalls.created++;
  return {
    view: { requestMeasure() {} }, dom: mkEl('editordom'),
    getText() { return edCalls.text; },
    setText(s) { edCalls.text = String(s); edCalls.setText.push(String(s)); },
    clear() { edCalls.text = ''; edCalls.cleared++; },
    focus() {},
    commitLatin() { edCalls.committed++; return true; },
    info() { return { latin: edCalls.latin, shown: '', pending: false, ms: 0 }; }
  };
} };
const mqs = [], ros = [];
class FakeRO { constructor(cb) { this.cb = cb; ros.push(this); } observe() {} disconnect() {} }
const ctx = { console, setTimeout, clearTimeout, document: doc, localStorage: ls, translitEditor: fakeEditor, ResizeObserver: FakeRO,
  matchMedia: (q) => { const mq = { q, matches: false, _l: [], addEventListener(t, f) { this._l.push(f); } }; mqs.push(mq); return mq; },
  getComputedStyle: () => ({ fontSize: '16px' }), navigator: { clipboard: { writeText: async (t) => { clip.push(t); } } }, location: { protocol: 'file:' },
  addEventListener(t, f) { (winH[t] = winH[t] || []).push(f); } };
ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(engine + "\n" + core + "\n" + ui, ctx, { filename: 'bundle.js' });
const run = (c) => vm.runInContext(c, ctx);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fire = (el, t, e) => (el._h[t] || []).forEach((f) => f(e || {}));
const visible = () => noteEls.filter((n) => !n.hidden).map((n) => n.dataset.for);
const ok = (c, m) => assert.ok(c, m);

test('UI-Smoketest mit DOM-Attrappe: Bus, entprelltes Speichern der Sprache', async () => {
  const lang = els['lang'];
  await sleep(450); ls.sets.length = 0;
  for (const id of ['bo', 'ru', 'bo', 'ru']) { lang.value = id; fire(lang, 'change'); }
  ok(ls.sets.length === 0, 'Nach vier Sprachwechseln noch kein Speichern');
  await sleep(450);
  ok(ls.sets.filter((k) => k === 'translit.lang').length === 1, 'Nach 300 ms genau ein Speichervorgang: ' + ls.sets.join(','));
  ok(!ls.sets.includes('translit.text'), 'Der Text wird nicht gespeichert (E30)');
  ls.sets.length = 0; lang.value = 'bo'; fire(lang, 'change'); (winH.pagehide || []).forEach((f) => f());
  ok(ls.data['translit.lang'] === 'bo', 'pagehide speichert sofort');
  run('bus.on("langchange",()=>{globalThis.__n=(globalThis.__n||0)+1})'); lang.value = 'ru'; fire(lang, 'change');
  ok(run('globalThis.__n') === 1, 'Event "langchange" wird bei Sprachwechsel genau einmal gesendet');
});

test('Editor-Anbindung: Optionen, Beispiel, Leeren, Latein, Kopieren und Hinweis (E15, E24, E34, E35)', async () => {
  const lang = els['lang'], cfg = edCalls.cfg;
  ok(edCalls.created === 1 && cfg, 'Editor wird genau einmal erzeugt');
  lang.value = 'bo'; fire(lang, 'change');
  ok(cfg.getId() === 'bo', 'getId liefert die gewaehlte Schrift');
  ok(cfg.getUnit() === 'silbe', 'bo: Puffereinheit silbe (E35)');
  lang.value = 'ru'; fire(lang, 'change');
  ok(cfg.getUnit() === 'wort', 'ru: Puffereinheit wort (E35)');
  ok(JSON.stringify(cfg.getOpts()) === JSON.stringify(run('convOpts()')), 'getOpts liefert convOpts');
  edCalls.setText.length = 0;
  fire(els['example'], 'click');
  const expected = run('convert(EXAMPLE_TEXTS.ru, "ru", convOpts())');
  ok(edCalls.setText.length === 1 && edCalls.setText[0] === expected && expected.length > 0, 'Beispiel: Zielschrift-Text ersetzt den Inhalt (E34)');
  fire(els['clear'], 'click');
  ok(edCalls.cleared === 1 && edCalls.text === '', 'Leeren ruft clear');
  fire(els['latin'], 'click');
  ok(edCalls.committed === 1, 'Taste Latein schreibt den Puffer als Latein fest');
  edCalls.text = '# Titel'; clip.length = 0;
  fire(els['copy'], 'click'); await sleep(10);
  ok(clip[0] === '# Titel', 'Markdown kopieren liefert den Editortext');
  fire(els['copyHtml'], 'click'); await sleep(10);
  ok(clip.length === 2, 'HTML kopieren schreibt in die Zwischenablage');
  edCalls.latin = 'wort0q'; run('bus.emit("render")'); await sleep(300);
  ok(els['liveHint'].hidden === false, 'Hinweis: nicht umgewandeltes Wort im Puffer wird gemeldet (E24)');
  edCalls.latin = '';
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