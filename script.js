const $ = id => document.getElementById(id);
const inp = $("in"), outp = $("out"), lang = $("lang");
const langBtn = $("langBtn"), langMenu = $("langMenu");
const root = document.documentElement;
const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

/* ---------- Infrastruktur: Event-Bus, Speicher, Worker ---------- */
const bus = createBus();
const store = createStore(() => window.localStorage);
const saver = createSaver({
  store,
  collect: () => ({ "translit.text": inp.value, "translit.lang": lang.value }),
  delay: 300
});
window.addEventListener("pagehide", () => saver.flush());
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") saver.flush(); });
const ASYNC_MIN = 400;
const convClient = createWorkerClient("worker.js", typeof Worker !== "undefined" ? Worker : null);
let convSeq = 0;
const VOWEL_KEY = "translit.vowels";
let vowelsOn = store.get(VOWEL_KEY, "0") === "1";
const VARIANT_KEY = (id) => "translit.variant." + id;
const VOWEL_ID_KEY = (id) => "translit.vowels." + id;
function vowelsFor(id) {
  const sc = SCHEMES[id];
  if (sc && sc.vowelsDefault) return store.get(VOWEL_ID_KEY(id), "1") === "1";
  return vowelsOn;
}
/* Thai (Paiboon): gemerkte Auswahl sekundaerer Treffer, nur in dieser Sitzung (E65) */
const thpWahl = new Map();
const thpWahlOpts = (o) => (lang.value === "thp" && thpWahl.size ? Object.assign({}, o, { thpWahl: Object.fromEntries(thpWahl) }) : o);
const convOpts = () => thpWahlOpts(convOptions(lang.value, vowelsFor(lang.value), store.get(VARIANT_KEY(lang.value), "")));

function isDark() {
  const t = root.dataset.theme;
  return t ? t === "dark" : darkQuery.matches;
}

function applyTheme() {
  const dark = isDark();
  $("theme").textContent = dark ? "☀ Hell" : "☾ Dunkel";
  $("theme").setAttribute("aria-label", dark ? "Zum hellen Modus wechseln" : "Zum dunklen Modus wechseln");
  document.querySelector('meta[name="theme-color"]').content = dark ? "#15120e" : "#faf7f2";
}

$("theme").addEventListener("click", () => {
  const next = isDark() ? "light" : "dark";
  root.dataset.theme = next;
  store.set("translit.theme", next);
  applyTheme();
});
darkQuery.addEventListener("change", applyTheme);

function buildSelect() {
  lang.innerHTML = REGIONS.map(r =>
    `<optgroup label="${r.name}">` +
    r.ids.map(id => `<option value="${id}">${SCHEMES[id].label}</option>`).join("") +
    `</optgroup>`).join("");
}

function openMenu() { langMenu.hidden = false; langBtn.setAttribute("aria-expanded", "true"); }
function closeMenu() { langMenu.hidden = true; langBtn.setAttribute("aria-expanded", "false"); }
langBtn.addEventListener("click", () => { langMenu.hidden ? openMenu() : closeMenu(); });
document.addEventListener("click", (e) => {
  if (!langMenu.hidden && !langMenu.contains(e.target) && !langBtn.contains(e.target)) closeMenu();
});

function nextExample(id) { return EXAMPLE_TEXTS[id] || ""; }

let exRegion = null;
function renderExamples() {
  const box = $("examples");
  const tabs = box.querySelector(".region-tabs"), chips = box.querySelector(".region-chips");
  tabs.textContent = ""; chips.textContent = "";
  for (const r of REGIONS) {
    const t = document.createElement("button");
    const on = r.name === exRegion;
    t.type = "button"; t.className = "region-tab" + (on ? " active" : ""); t.textContent = r.name;
    t.setAttribute("role", "tab"); t.setAttribute("aria-selected", String(on));
    t.addEventListener("click", () => { exRegion = r.name; renderExamples(); });
    tabs.appendChild(t);
  }
  const reg = REGIONS.find(r => r.name === exRegion) || REGIONS[0];
  for (const id of reg.ids) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "chip" + (id === lang.value ? " active" : ""); b.dataset.id = id;
    b.textContent = SCHEMES[id].label.replace(/ \(.*\)/, "");
    b.addEventListener("click", () => {
      lang.value = id;
      inp.value = nextExample(id);onLangChange(); inp.focus();
    });
    chips.appendChild(b);
  }
  const act = tabs.querySelector(".active");
  if (act) { try { const l = act.offsetLeft - 8; if (tabs.scrollLeft > l || tabs.scrollLeft + tabs.clientWidth < l + act.offsetWidth) tabs.scrollLeft = l; } catch (e) {} }
}
function syncExamples() {
  const r = REGIONS.find(r => r.ids.includes(lang.value));
  if (r && r.name !== exRegion) { exRegion = r.name; renderExamples(); }
  else document.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c.dataset.id === lang.value));
}
function buildExamples() {
  const box = $("examples");
  const tabs = document.createElement("div"); tabs.className = "region-tabs"; tabs.setAttribute("role", "tablist");
  tabs.setAttribute("aria-label", "Region");
  const chips = document.createElement("div"); chips.className = "region-chips";
  box.append(tabs, chips);
  exRegion = (REGIONS.find(r => r.ids.includes(lang.value)) || REGIONS[0]).name;
  renderExamples();
}

/* ---------- Eingabeschema als kompakte Tabelle ---------- */
const RULE_LIMIT = 120;
const deskQuery = window.matchMedia("(min-width: 761px)");
const ruleCols = () => (deskQuery.matches ? 2 : ruleColumnsFor($("rules").clientWidth));
const showKey = (k) => String(k).replace(/ /g, "\u2423");
let ruleGroups = [], ruleQuery = "", ruleAll = false, ruleShownRows = 0, ruleTimer = 0, ruleColCount = 1;
let ruleWrap = null, ruleCount = null, ruleMore = null;

function buildRuleTable(rows) {
  const table = document.createElement("table");
  table.className = "rules-table";
  const head = document.createElement("thead"), hr = document.createElement("tr");
  for (const label of ["Zeichen", "Code"]) { const th = document.createElement("th"); th.scope = "col"; th.textContent = label; hr.appendChild(th); }
  head.appendChild(hr); table.appendChild(head);
  const body = document.createElement("tbody");
  for (const g of rows) {
    const tr = document.createElement("tr"), tdOut = document.createElement("td"), tdIn = document.createElement("td");
    tdOut.className = "rt-out"; tdOut.textContent = g.out === "" ? "\u2205" : g.out;
    tdIn.className = "rt-in";
    for (const k of g.ins) { const c = document.createElement("code"); c.textContent = showKey(k); tdIn.appendChild(c); }
    tr.append(tdOut, tdIn); body.appendChild(tr);
  }
  table.appendChild(body);
  return table;
}

function paintRules() {
  if (!ruleWrap) return;
  const rows = filterRuleGroups(ruleGroups, ruleQuery), filtering = ruleQuery.trim() !== "";
  const shown = (!filtering && !ruleAll && rows.length > RULE_LIMIT) ? rows.slice(0, RULE_LIMIT) : rows;
  ruleShownRows = shown.length;
  const inputs = ruleGroups.reduce((n, g) => n + g.ins.length, 0);
  ruleCount.textContent = filtering ? `${rows.length} von ${ruleGroups.length}` : `${ruleGroups.length} Zeichen · ${inputs} Eingaben`;
  ruleMore.hidden = filtering || ruleGroups.length <= RULE_LIMIT;
  ruleMore.textContent = ruleAll ? "Weniger" : `Alle ${ruleGroups.length} anzeigen`;
  ruleWrap.textContent = "";
  if (!shown.length) {
    const p = document.createElement("p"); p.className = "rt-empty"; p.textContent = "Keine passende Zuordnung gefunden.";
    ruleWrap.appendChild(p); return;
  }
  for (const chunk of splitColumns(shown, ruleColCount)) ruleWrap.appendChild(buildRuleTable(chunk));
}

function measureRuleCols() {
  const k = ruleCols();
  if (k !== ruleColCount) { ruleColCount = k; paintRules(); }
}

function renderRules() {
  const s = SCHEMES[lang.value], box = $("rules");
  ruleGroups = groupRules(s.map); ruleQuery = ""; ruleAll = false;
  ruleColCount = ruleCols();
  box.className = "rules rules-tabular"; box.textContent = "";
  const bar = document.createElement("div"); bar.className = "rt-bar";
  const filter = document.createElement("input");
  filter.type = "search"; filter.className = "rt-filter"; filter.placeholder = "Filtern …";
  filter.setAttribute("aria-label", "Zuordnungen filtern"); filter.autocomplete = "off"; filter.spellcheck = false;
  filter.addEventListener("input", () => { clearTimeout(ruleTimer); ruleTimer = setTimeout(() => { ruleQuery = filter.value; paintRules(); }, 120); });
  ruleCount = document.createElement("span"); ruleCount.className = "rt-count";
  ruleMore = document.createElement("button"); ruleMore.type = "button"; ruleMore.className = "link rt-more";
  ruleMore.addEventListener("click", () => { ruleAll = !ruleAll; paintRules(); });
  bar.append(filter, ruleCount, ruleMore);
  ruleWrap = document.createElement("div"); ruleWrap.className = "rt-wrap";
  box.append(bar, ruleWrap);
  paintRules();
}
if (typeof ResizeObserver !== "undefined") new ResizeObserver(() => measureRuleCols()).observe($("rules"));
else window.addEventListener("resize", () => measureRuleCols());
deskQuery.addEventListener("change", () => measureRuleCols());

function applyOutput(job, out) {
  if (job.seq !== convSeq || mdOn) return;
  outp.value = out;
  $("inInfo").textContent = `${job.text.length} Zeichen`;
  $("outInfo").textContent = `${SCHEMES[job.id].label} · ${out.length} Zeichen`;
  bus.emit("render");
}
const convQueue = createLatestQueue(async (job) => {
  let out;
  try { out = (await convClient.call("convert", { id: job.id, text: job.text, opts: job.opts })).out; }
  catch (e) { out = convert(job.text, job.id, job.opts); }
  applyOutput(job, out);
});

/* Thai (Paiboon): Woerterbuch beim ersten Gebrauch laden (E52), im Hauptthread und im Worker, danach neu umwandeln */
let thaiDictAsked = false;
function ensureThaiDict() {
  if (thaiDictAsked) return;
  thaiDictAsked = true;
  thaiDictEnsure();
  thaiDictWhenDone(() => update());
  if (convClient.available) convClient.call("dict", {}).then(() => update(), () => {});
}

function update() {
  const seq = ++convSeq;
  saver.schedule();
  if (SCHEMES[lang.value].type === "paiboon") ensureThaiDict();
  if (mdOn) { renderMd(); bus.emit("render"); return; }
  const job = { seq, id: lang.value, text: inp.value, opts: convOpts() };
  if (job.text.length > ASYNC_MIN && convClient.available) {
    $("inInfo").textContent = `${job.text.length} Zeichen`;
    $("outInfo").textContent = `${SCHEMES[job.id].label} · wird berechnet …`;
    convQueue.push(job);
    return;
  }
  applyOutput(job, convert(job.text, job.id, job.opts));
}

const LANG_TAG = {"ru": "ru", "be": "be", "uk": "uk", "bg": "bg", "sr": "sr-Cyrl", "mk": "mk", "tt": "tt", "ba": "ba", "cv": "cv", "xal": "xal", "kv": "kv", "udm": "udm", "mhr": "mhr", "ab": "ab", "ady": "ady", "kbd": "kbd", "ce": "ce", "av": "av", "os": "os", "az": "az", "sah": "sah", "bua": "bua", "tyv": "tyv", "alt": "alt", "kjh": "kjh", "uz": "uz", "kk": "kk", "ky": "ky", "tg": "tg", "tk": "tk", "kaa": "kaa", "ug": "ug", "mn": "mn", "cnr": "cnr-Cyrl", "cu": "cu", "rue": "rue", "lez": "lez", "krc": "krc", "kum": "kum", "dng": "dng", "evn": "evn", "abq": "abq", "kmr": "kmr-Cyrl", "rsk": "rsk", "mrj": "mrj", "myv": "myv", "inh": "inh", "dar": "dar", "lbe": "lbe", "mdf": "mdf", "ckt": "ckt", "mol": "ro-Cyrl", "agx": "agx", "rut": "rut", "tab": "tab", "nog": "nog", "mr": "mr", "ne": "ne", "sa": "sa", "mai": "mai", "doi": "doi", "hne": "hne", "anp": "anp", "as": "as", "crh": "crh", "cjs": "cjs", "xmf": "xmf", "sva": "sva", "tkr": "tkr", "ddo": "ddo", "kjj": "kjj", "ani": "ani", "udi": "udi", "ttt": "ttt", "yrk": "yrk", "kca": "kca", "mns": "mns", "sel": "sel", "eve": "eve", "gld": "gld", "itl": "itl", "dlg": "dlg", "kpy": "kpy", "alr": "alr", "niv": "niv", "neg": "neg", "ude": "ude", "tof": "tof", "ess": "ess", "krl": "krl", "sjd": "sjd", "gag": "gag", "wbl": "wbl", "bs": "bs", "sd": "sd", "pnb": "pa-Arab", "bsar": "bs-Arab", "bear": "be-Arab", "arn": "ar"};
function onLangChange() {
  inp.placeholder = (EXAMPLE_TEXTS[lang.value] || "").split("\n")[0];
  syncExamples();
  langBtn.textContent = SCHEMES[lang.value].label;
  outp.dir = SCHEMES[lang.value].rtl ? "rtl" : "ltr";
  outp.classList.toggle("vertical", !!SCHEMES[lang.value].vertical);
  mdOut.dir = SCHEMES[lang.value].rtl ? "rtl" : "ltr";
  /* lang-Attribut schaltet die OpenType-locl-Formen (bg, sr, mk) der Schriftart ein */
  const tag = LANG_TAG[lang.value] || ""; outp.lang = tag; mdOut.lang = tag; $("rules").dataset.lang = tag;
  $("vowelOpt").hidden = !SCHEMES[lang.value].vocalize;
  $("vowelToggle").checked = vowelsFor(lang.value);
  buildVariantOpt();
  renderRules(); update();
  bus.emit("langchange");
}


/* ---------- Markdown-Modus (eigener Parser, baut DOM ohne innerHTML) ---------- */
const mdOut = $("mdOut");
const MD_KEY = "translit.md", MD_OPT_KEY = "translit.mdopts";
let mdOn = false;
const mdOpts = { text:true, links:true, code:false };
const mdSafeUrl = (u) => /^(https?:\/\/|mailto:|#|\/|\.\.?\/)/i.test(String(u).trim());
function mdFindClose(s, i, open, close) { let depth = 0; for (let j = i; j < s.length; j++) { if (s[j] === "\\") { j++; continue; } if (s[j] === open) depth++; else if (s[j] === close) { depth--; if (depth === 0) return j; } } return -1; }
function mdLinkTail(s, j) { if (s[j] !== "(") return null; const k = mdFindClose(s, j, "(", ")"); if (k < 0) return null; const inner = s.slice(j + 1, k).trim(); const m = /^<?([^\s>]*)>?(?:\s+"([^"]*)")?$/.exec(inner); if (!m) return null; return { url:m[1], title:m[2] || "", end:k + 1 }; }
const mdWordCh = (c) => !!c && /[\p{L}\p{N}]/u.test(c);
function mdInline(s) {
  const out = []; let buf = "", i = 0;
  const flush = () => { if (buf) { out.push({ t:"text", v:buf }); buf = ""; } };
  while (i < s.length) {
    const c = s[i], n = s[i + 1];
    if (c === "\\") { if (n === "\n") { flush(); out.push({ t:"br" }); i += 2; continue; } if (n && "`*_[]~!<>".includes(n)) { buf += n; i += 2; continue; } buf += c; i++; continue; }
    if (c === "\n") { if (/ {2,}$/.test(buf)) { buf = buf.replace(/ +$/, ""); flush(); out.push({ t:"br" }); } else buf += " "; i++; continue; }
    if (c === "`") {
      let run = 1; while (s[i + run] === "`") run++;
      const fence = "`".repeat(run); let idx = s.indexOf(fence, i + run);
      while (idx >= 0 && s[idx + run] === "`") idx = s.indexOf(fence, idx + run + 1);
      if (idx > 0) { flush(); out.push({ t:"code", v:s.slice(i + run, idx).replace(/^ (.*) $/s, "$1") }); i = idx + run; continue; }
      buf += fence; i += run; continue;
    }
    if (c === "!" && n === "[") { const j = mdFindClose(s, i + 1, "[", "]"); const tail = j > 0 ? mdLinkTail(s, j + 1) : null; if (tail) { flush(); out.push({ t:"image", alt:s.slice(i + 2, j), src:tail.url, title:tail.title }); i = tail.end; continue; } }
    if (c === "[") { const j = mdFindClose(s, i, "[", "]"); const tail = j > 0 ? mdLinkTail(s, j + 1) : null; if (tail) { flush(); out.push({ t:"link", href:tail.url, title:tail.title, c:mdInline(s.slice(i + 1, j)) }); i = tail.end; continue; } }
    if (c === "<") { const m = /^<((?:https?:\/\/|mailto:)[^\s<>]+)>/.exec(s.slice(i)); if (m) { flush(); out.push({ t:"link", href:m[1], title:"", c:[{ t:"raw", v:m[1] }] }); i += m[0].length; continue; } }
    if ((c === "*" || c === "_") && n === c) {
      const mk = c + c; const prev = s[i - 1];
      if (c === "_" && mdWordCh(prev)) { buf += mk; i += 2; continue; }
      let idx = s.indexOf(mk, i + 2);
      while (idx > 0 && (/\s/.test(s[idx - 1]) || (c === "_" && mdWordCh(s[idx + 2])))) idx = s.indexOf(mk, idx + 1);
      if (idx > i + 2 && !/\s/.test(s[i + 2])) { flush(); out.push({ t:"strong", c:mdInline(s.slice(i + 2, idx)) }); i = idx + 2; continue; }
      buf += mk; i += 2; continue;
    }
    if (c === "~" && n === "~") { const idx = s.indexOf("~~", i + 2); if (idx > i + 2) { flush(); out.push({ t:"del", c:mdInline(s.slice(i + 2, idx)) }); i = idx + 2; continue; } }
    if (c === "*" || c === "_") {
      const prev = s[i - 1];
      const ok = c === "*" ? !/\s/.test(n || " ") : (!mdWordCh(prev) && !/\s/.test(n || " "));
      if (ok) {
        let idx = i + 1;
        for (;;) { idx = s.indexOf(c, idx); if (idx < 0) break; if (s[idx + 1] === c) { idx += 2; continue; } if (/\s/.test(s[idx - 1])) { idx++; continue; } if (c === "_" && mdWordCh(s[idx + 1])) { idx++; continue; } break; }
        if (idx > i + 1) { flush(); out.push({ t:"em", c:mdInline(s.slice(i + 1, idx)) }); i = idx + 1; continue; }
      }
    }
    buf += c; i++;
  }
  flush(); return out;
}
const MD_FENCE = /^ {0,3}(`{3,}|~{3,})\s*([^\s`]*)\s*$/;
const MD_LIST = /^(\s*)([-*+]|\d{1,9}[.)])(\s+)(.*)$/;
const MD_HEAD = /^ {0,3}(#{1,6})\s+(.*?)\s*#*\s*$/;
const MD_HR = /^ {0,3}([-*_])(\s*\1){2,}\s*$/;
const mdIndent = (l) => /^\s*/.exec(l)[0].length;
const mdBlank = (l) => /^\s*$/.test(l);
const mdStarts = (l) => MD_FENCE.test(l) || MD_HEAD.test(l) || MD_HR.test(l) || /^ {0,3}>/.test(l) || MD_LIST.test(l);
function mdBlocks(lines) {
  const out = []; let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (mdBlank(l)) { i++; continue; }
    let m = MD_FENCE.exec(l);
    if (m) { const ch = m[1][0], len = m[1].length, body = []; i++; while (i < lines.length) { const mm = /^ {0,3}(`{3,}|~{3,})\s*$/.exec(lines[i]); if (mm && mm[1][0] === ch && mm[1].length >= len) { i++; break; } body.push(lines[i]); i++; } out.push({ t:"codeblock", lang:m[2], v:body.join("\n") }); continue; }
    if ((m = MD_HEAD.exec(l))) { out.push({ t:"heading", level:m[1].length, c:mdInline(m[2]) }); i++; continue; }
    if (MD_HR.test(l)) { out.push({ t:"hr" }); i++; continue; }
    if (/^ {0,3}>/.test(l)) { const inner = []; while (i < lines.length && /^ {0,3}>/.test(lines[i])) { inner.push(lines[i].replace(/^ {0,3}> ?/, "")); i++; } out.push({ t:"quote", c:mdBlocks(inner) }); continue; }
    if ((m = MD_LIST.exec(l))) {
      const base = m[1].length, ordered = /\d/.test(m[2][0]); const start = ordered ? parseInt(m[2], 10) : 1; const items = [];
      while (i < lines.length) {
        const mm = MD_LIST.exec(lines[i]);
        if (!mm || mm[1].length !== base || /\d/.test(mm[2][0]) !== ordered) break;
        const width = mm[1].length + mm[2].length + mm[3].length; const body = [mm[4]]; i++;
        while (i < lines.length) {
          const ln = lines[i];
          if (mdBlank(ln)) { let k = i; while (k < lines.length && mdBlank(lines[k])) k++; if (k < lines.length && mdIndent(lines[k]) >= width) { body.push(""); i++; continue; } break; }
          if (mdIndent(ln) >= width) { body.push(ln.slice(width)); i++; continue; }
          if (!mdStarts(ln) && !mdBlank(body[body.length - 1])) { body.push(ln.trim()); i++; continue; }
          break;
        }
        items.push(mdBlocks(body));
        let k = i; while (k < lines.length && mdBlank(lines[k])) k++;
        if (k < lines.length && k > i) { const nx = MD_LIST.exec(lines[k]); if (nx && nx[1].length === base) i = k; }
      }
      out.push({ t:"list", ordered, start, items }); continue;
    }
    const para = [l.trim()]; i++;
    while (i < lines.length && !mdBlank(lines[i]) && !mdStarts(lines[i])) { para.push(lines[i].replace(/^\s+/, "")); i++; }
    out.push({ t:"p", c:mdInline(para.join("\n")) });
  }
  return out;
}
const mdParse = (src) => mdBlocks(src.replace(/\r\n?/g, "\n").split("\n"));
const mdConv = (v, kind) => { const id = lang.value; if (!mdOpts.text) return v; if (kind === "code" && !mdOpts.code) return v; if (kind === "link" && !mdOpts.links) return v; return convert(v, id, convOpts()); };
function mdRenderInline(nodes, parent, kind) {
  for (const n of nodes) {
    let el;
    switch (n.t) {
      case "text": parent.appendChild(document.createTextNode(mdConv(n.v, kind))); break;
      case "raw": parent.appendChild(document.createTextNode(n.v)); break;
      case "br": parent.appendChild(document.createElement("br")); break;
      case "code": el = document.createElement("code"); el.textContent = mdConv(n.v, "code"); parent.appendChild(el); break;
      case "em": case "strong": case "del": el = document.createElement(n.t === "del" ? "del" : n.t); mdRenderInline(n.c, el, kind); parent.appendChild(el); break;
      case "link":
        if (mdSafeUrl(n.href)) { el = document.createElement("a"); el.href = n.href.trim(); el.target = "_blank"; el.rel = "noopener noreferrer"; if (n.title) el.title = n.title; mdRenderInline(n.c, el, "link"); parent.appendChild(el); }
        else mdRenderInline(n.c, parent, kind);
        break;
      case "image":
        if (/^(https?:\/\/|\/|\.\.?\/)/i.test(n.src.trim())) { el = document.createElement("img"); el.src = n.src.trim(); el.alt = mdConv(n.alt, "link"); el.loading = "lazy"; if (n.title) el.title = n.title; parent.appendChild(el); }
        else parent.appendChild(document.createTextNode(mdConv(n.alt, "link")));
        break;
    }
  }
}
const mdTightItem = (it) => it.length > 0 && it[0].t === "p" && it.slice(1).every(b => b.t === "list");
function mdRenderBlocks(blocks, parent) {
  for (const b of blocks) {
    let el;
    switch (b.t) {
      case "heading": el = document.createElement("h" + b.level); mdRenderInline(b.c, el); parent.appendChild(el); break;
      case "p": el = document.createElement("p"); mdRenderInline(b.c, el); parent.appendChild(el); break;
      case "hr": parent.appendChild(document.createElement("hr")); break;
      case "codeblock": { el = document.createElement("pre"); const code = document.createElement("code"); code.textContent = mdConv(b.v, "code"); el.appendChild(code); parent.appendChild(el); break; }
      case "quote": el = document.createElement("blockquote"); mdRenderBlocks(b.c, el); parent.appendChild(el); break;
      case "list":
        el = document.createElement(b.ordered ? "ol" : "ul"); if (b.ordered && b.start !== 1) el.start = b.start;
        for (const it of b.items) { const li = document.createElement("li"); if (mdTightItem(it)) { mdRenderInline(it[0].c, li); mdRenderBlocks(it.slice(1), li); } else mdRenderBlocks(it, li); el.appendChild(li); }
        parent.appendChild(el); break;
    }
  }
}
const mdEsc = (s) => s.replace(/([\\`*_\[\]~])/g, "\\$1");
function mdInlineStr(nodes, kind) {
  let s = "";
  for (const n of nodes) {
    switch (n.t) {
      case "text": s += mdOpts.text ? mdEsc(mdConv(n.v, kind)) : mdEsc(n.v); break;
      case "raw": s += n.v; break;
      case "br": s += "  \n"; break;
      case "code": { const v = mdConv(n.v, "code"); const f = v.includes("`") ? "``" : "`"; s += f + v + f; break; }
      case "em": s += "*" + mdInlineStr(n.c, kind) + "*"; break;
      case "strong": s += "**" + mdInlineStr(n.c, kind) + "**"; break;
      case "del": s += "~~" + mdInlineStr(n.c, kind) + "~~"; break;
      case "link": s += "[" + mdInlineStr(n.c, "link") + "](" + n.href + (n.title ? ' "' + n.title + '"' : "") + ")"; break;
      case "image": s += "![" + mdConv(n.alt, "link") + "](" + n.src + ")"; break;
    }
  }
  return s;
}
function mdBlocksStr(blocks) {
  const parts = [];
  for (const b of blocks) {
    switch (b.t) {
      case "heading": parts.push("#".repeat(b.level) + " " + mdInlineStr(b.c)); break;
      case "p": parts.push(mdInlineStr(b.c)); break;
      case "hr": parts.push("---"); break;
      case "codeblock": parts.push("```" + b.lang + "\n" + mdConv(b.v, "code") + "\n```"); break;
      case "quote": parts.push(mdBlocksStr(b.c).split("\n").map(l => "> " + l).join("\n")); break;
      case "list": {
        const lines = [];
        b.items.forEach((it, k) => {
          const mark = b.ordered ? (b.start + k) + ". " : "- ";
          const body = (mdTightItem(it) ? mdInlineStr(it[0].c) + (it.length > 1 ? "\n" + mdBlocksStr(it.slice(1)) : "") : mdBlocksStr(it)).split("\n");
          lines.push(mark + body[0]);
          for (const ln of body.slice(1)) lines.push(ln ? " ".repeat(mark.length) + ln : "");
        });
        parts.push(lines.join("\n")); break;
      }
    }
  }
  return parts.join("\n\n");
}
let mdLastSource = "";
function renderMd() {
  const blocks = mdParse(inp.value);
  mdOut.textContent = ""; mdRenderBlocks(blocks, mdOut); mdLastSource = mdBlocksStr(blocks);
  $("inInfo").textContent = `${inp.value.length} Zeichen`;
  $("outInfo").textContent = `Markdown · ${SCHEMES[lang.value].label} · ${mdOut.textContent.length} Zeichen`;
}
function mdSample(id) {
  const ex = EXAMPLES[id] || [""]; const e0 = ex[0], e1 = ex[1] || ex[0], e2 = ex[2] || ex[0];
  const w = e0.split(/\s+/).filter(Boolean); const pick = (k) => w[k] || w[0] || e0;
  return `# ${e0}\n\n${e1} **${pick(0)}** *${pick(1)}* ~~${pick(2)}~~ \`${pick(0)}\`\n\n- ${e0}\n- ${e1}\n  - ${e2}\n\n> ${e2}\n\n1. ${pick(0)}\n2. ${pick(1)}\n`;
}
function mdSave() { store.set(MD_KEY, mdOn ? "1" : "0"); store.set(MD_OPT_KEY, JSON.stringify(mdOpts)); }
function setMdMode(on) {
  mdOn = !!on; document.body.classList.toggle("md-mode", mdOn);
  $("mdToggle").setAttribute("aria-pressed", String(mdOn));
  $("copy").textContent = mdOn ? "Markdown kopieren" : "Text kopieren";
  $("panelLabelIn").textContent = mdOn ? "Eingabe (Markdown, Latein)" : "Eingabe (Latein)";
  mdSave(); update();
}
$("mdToggle").addEventListener("click", () => setMdMode(!mdOn));
for (const [k, id] of [["text", "mdText"], ["links", "mdLinks"], ["code", "mdCode"]]) { $(id).addEventListener("change", () => { mdOpts[k] = $(id).checked; mdSave(); update(); }); }
$("copyHtml").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(mdOut.innerHTML); } catch (e) {}
  const b = $("copyHtml"), t = b.textContent; b.textContent = "Kopiert"; setTimeout(() => b.textContent = t, 1500);
});
try { const so = JSON.parse(localStorage.getItem(MD_OPT_KEY) || "null"); if (so) Object.assign(mdOpts, so); mdOn = localStorage.getItem(MD_KEY) === "1"; } catch (e) {}
$("mdText").checked = mdOpts.text; $("mdLinks").checked = mdOpts.links; $("mdCode").checked = mdOpts.code;

$("copy").addEventListener("click", async () => {
  const payload = mdOn ? mdLastSource : outp.value;
  try { await navigator.clipboard.writeText(payload); }
  catch { if (!mdOn) { outp.select(); document.execCommand("copy"); } }
  const b = $("copy"), t = b.textContent;
  b.textContent = "Kopiert";
  setTimeout(() => b.textContent = t, 1500);
});
$("clear").addEventListener("click", () => { inp.value = ""; update(); inp.focus(); });
$("example").addEventListener("click", () => { inp.value = mdOn ? mdSample(lang.value) : nextExample(lang.value); update(); inp.focus(); });
inp.addEventListener("input", update);
lang.addEventListener("change", onLangChange);
$("vowelToggle").checked = vowelsFor(lang.value);
$("vowelToggle").addEventListener("change", () => {
  const on = $("vowelToggle").checked, sc = SCHEMES[lang.value];
  if (sc && sc.vowelsDefault) store.set(VOWEL_ID_KEY(lang.value), on ? "1" : "0");
  else { vowelsOn = on; store.set(VOWEL_KEY, on ? "1" : "0"); }
  update();
});
function buildVariantOpt() {
  const sc = SCHEMES[lang.value], box = $("variantOpt"), sel = $("variantSelect");
  const has = !!(sc.variants && sc.variants.length);
  box.hidden = !has;
  if (!has) return;
  $("variantLabel").textContent = sc.variantTitle || "Variante";
  sel.textContent = "";
  for (const v of sc.variants) {
    const o = document.createElement("option");
    o.value = v.key; o.textContent = v.label; sel.appendChild(o);
  }
  sel.value = pickVariant(lang.value, store.get(VARIANT_KEY(lang.value), ""));
}
$("variantSelect").addEventListener("change", () => { store.set(VARIANT_KEY(lang.value), $("variantSelect").value); update(); });

buildSelect();
buildExamples();
let savedLang = null, savedText = "";
try {
  savedLang = localStorage.getItem("translit.lang");
  savedText = localStorage.getItem("translit.text") || "";
} catch (e) {}
lang.value = SCHEMES[savedLang] ? savedLang : "ru";
inp.value = savedText;
applyTheme();
setMdMode(mdOn);
onLangChange();

/* ---------- Sprachauswahl mit Suche, Regionsleiste und Zuletzt-Liste ---------- */
(function () {
  "use strict";
  const ALIAS = {};
  const addAlias = (ids, words) => ids.split(" ").forEach(id => { ALIAS[id] = (ALIAS[id] || "") + " " + words; });
  addAlias("ru be uk bg sr mk tt ba cv xal kv udm mhr ab ady ce os av kbd az sah bua tyv alt kjh uz kk ky tg tk kaa ug mn cnr cu rue rsk lez dar lbe agx rut tab nog crh cjs inh abq krc kum dng evn mrj myv mdf ckt kmr mol tkr ddd kjj ani udi ttt yrk kca mns sel eve gld itl dlg kpy alr niv neg ude tof ess krl sjd gag wbl bs", "kyrillisch kyrillische cyrillic");
  addAlias("mk", "mazedonisch");
  addAlias("cnr", "montenegrinisch crnogorski montenegro serbokroatisch"); addAlias("cu", "altkirchenslawisch kirchenslawisch church slavonic ocs altbulgarisch");
  addAlias("rue rsk", "rusinisch ruthenisch rusyn karpatenrusinisch pannonisch vojvodina"); addAlias("lez", "lesgisch lezgi lezgin dagestan");
  addAlias("dar", "darginisch dargwa dargin dagestan"); addAlias("lbe", "lakisch lak dagestan"); addAlias("inh", "inguschisch ingush ingushetien nachisch");
  addAlias("agx", "agulisch aghul agul dagestan"); addAlias("rut", "rutulisch rutul dagestan"); addAlias("tab", "tabasaranisch tabassaran tabasaran dagestan");
  addAlias("nog", "nogaisch nogai nogaj dagestan stawropol"); addAlias("crh", "krimtatarisch crimean tatar krim qirimtatar"); addAlias("cjs", "schorisch shor kemerowo kusbass");
  addAlias("mr", "marathi marathisch maharashtra devanagari indisch"); addAlias("ne", "nepalesisch nepali nepal devanagari");
  addAlias("sa", "sanskrit devanagari altindisch"); addAlias("mai", "maithili bihar devanagari"); addAlias("doi", "dogri jammu devanagari");
  addAlias("hne", "chhattisgarhi chattisgarhi chhattisgarh devanagari"); addAlias("anp", "angika bihar devanagari");
  addAlias("as", "assamesisch assamese asomiya assam bengalisch");
  addAlias("tkr", "tsachurisch tsakhur dagestan aserbaidschan"); addAlias("ddo", "tsesisch tsez dido dagestan");
  addAlias("kjj", "chinalugisch khinalug xinalug aserbaidschan guba"); addAlias("ani", "andisch andi dagestan botlich");
  addAlias("udi", "udisch udi aserbaidschan nidsch"); addAlias("ttt", "tatisch tat juhuri dschuhuri bergjuden judeo-tat dagestan");
  addAlias("yrk", "nenzisch nenets nenezisch samojedisch jamal tundra"); addAlias("kca", "chantisch khanty ostjakisch ostyak jugra");
  addAlias("mns", "mansisch mansi wogulisch vogul jugra"); addAlias("sel", "selkupisch selkup ostjak-samojedisch tomsk");
  addAlias("eve", "ewenisch even lamut magadan jakutien"); addAlias("gld", "nanaisch nanai goldisch amur chabarowsk");
  addAlias("itl", "itelmenisch itelmen kamtschatka"); addAlias("dlg", "dolganisch dolgan tajmyr");
  addAlias("kpy", "korjakisch koryak nymylan tschawtschuwen kamtschatka"); addAlias("alr", "alutorisch alyutor aljutorisch kamtschatka");
  addAlias("niv", "niwchisch nivkh giljakisch sachalin amur"); addAlias("neg", "negidalisch negidal chabarowsk");
  addAlias("ude", "udegeisch udege udihe primorje"); addAlias("tof", "tofalarisch tofa karagassisch irkutsk");
  addAlias("ess", "yupik jupik tschaplino chaplino eskimo tschukotka sibirisch"); addAlias("krl", "karelisch karelian karjalan tver karelien");
  addAlias("sjd", "kildinsamisch kildin saami sami lappisch kola murmansk"); addAlias("gag", "gagausisch gagauz moldau komrat");
  addAlias("wbl", "wachi wakhi pamir tadschikistan"); addAlias("bs", "bosnisch bosnian bosanski bosnien serbokroatisch");
  addAlias("abq", "abasinisch abaza abasa tscherkessien"); addAlias("krc", "karatschai balkarisch karachay balkar"); addAlias("kum", "kumykisch kumyk dagestan");
  addAlias("dng", "dunganisch dungan hui"); addAlias("evn", "ewenkisch evenki tungusisch"); addAlias("mrj", "bergmari hill mari mari");
  addAlias("myv", "ersja ersjanisch erzya mordwinisch mordwa"); addAlias("mdf", "mokscha moksha mordwinisch mordwa");
  addAlias("ckt", "tschuktschisch chukchi tschukotka tschuktschen"); addAlias("kmr", "kurdisch kurdish kurmandschi kurmanji armenien");
  addAlias("mol", "moldauisch moldawisch moldovan moldovenesc rumaenisch romanian transnistrien kyrillisch");
  addAlias("xmf sva ka", "kartwelisch kartvelian georgisch kaukasus"); addAlias("xmf", "mingrelisch megrelisch mingrelian margaluri samegrelo");
  addAlias("sva", "swanisch svan lushnu svaneti");
  addAlias("hi bn pa gu or ta te kn ml", "indisch indic brahmi suedasien");
  addAlias("hi", "devanagari hindi nepali marathi sanskrit"); addAlias("bn", "bengalisch bengali assamesisch");
  addAlias("pa", "gurmukhi punjabi"); addAlias("gu", "gujarati"); addAlias("or", "odia oriya");
  addAlias("ta", "tamil"); addAlias("te", "telugu"); addAlias("kn", "kannada"); addAlias("ml", "malayalam");
  addAlias("si", "singhalesisch sinhala sinhalesisch sri lanka ceylon brahmi suedasien");
  addAlias("bo", "tibetisch tibetan wylie himalaya bhutan dzongkha ladakh brahmi suedasien");
  addAlias("mnt", "mongolisch traditionell mongolian bichig vertikal senkrecht klassisch inner mongolei");
  addAlias("mnc", "mandschu mandschurisch manchu manju tungusisch xibe sibe qing vertikal senkrecht");
  addAlias("sib", "sibe xibe schibo sibo xinjiang tungusisch mandschu vertikal senkrecht");
  addAlias("tod", "todo oiratisch oirat kalmueckisch kalmyk clear script todo bichig vertikal senkrecht mongolisch");
  addAlias("ii", "yi nuosu liangshan sichuan lolo china silbenschrift");
  addAlias("ko", "hangul koreanisch korean"); addAlias("hira kata", "japanisch japanese kana");
  addAlias("el", "griechisch greek"); addAlias("ka", "georgisch georgian mkhedruli"); addAlias("hy", "armenisch armenian");
  addAlias("th", "thailaendisch thai siam"); addAlias("lo", "laotisch lao"); addAlias("vi", "vietnamesisch vietnamese quoc ngu");
  addAlias("my", "burmesisch birmanisch burmese"); addAlias("km", "kambodschanisch cambodian");
  addAlias("ar he syr thaa sam man phn uga peo", "orient nahost middle east");
  addAlias("ar", "arabisch arabic persisch farsi urdu buckwalter"); addAlias("he", "hebraeisch hebrew jiddisch yiddish");
  addAlias("syr", "syrisch syriac aramaeisch aramaic"); addAlias("thaa", "dhivehi malediven maldivisch");
  addAlias("peo", "keilschrift cuneiform persisch darius"); addAlias("uga", "keilschrift cuneiform ugarit");
  addAlias("egy", "hieroglyphen hieroglyphs aegyptisch egyptian"); addAlias("cop", "aegyptisch egyptian christlich");
  addAlias("gez", "aethiopisch ethiopic amharisch tigrinya"); addAlias("tfng", "berber amazigh tamazight");
  addAlias("nko", "manding bambara"); addAlias("adlm", "fulani fula pular");
  addAlias("chr cr oj iu", "indigen first nations"); addAlias("iu", "inuit");
  addAlias("bay hnn buh tbw", "philippinen philippine baybayin tagalog mangyan");
  addAlias("jv ban sun", "indonesien indonesia nusantara");
  addAlias("ar fa ur ps ckb", "arabische schrift perso-arabisch naskh rechts links");
  addAlias("fa", "persisch farsi persian iran afghanistan dari tadschikistan");
  addAlias("ur", "urdu pakistan indien hindustani nastaliq");
  addAlias("sd pnb", "arabische schrift perso-arabisch naskh rechts links");
  addAlias("sd", "sindhi sindh pakistan indien karachi");
  addAlias("pnb", "shahmukhi punjabi panjabi pandschabi lahore pakistan");
  addAlias("bsar", "bosnisch arebica arabica aljamiado matufovica mektebica bosnien historisch arabische schrift rechts links");
  addAlias("bear", "belarussisch belarusisch weissrussisch kitab arabica arabitsa tataren lipka litauische historisch arabische schrift rechts links");
  addAlias("ps", "paschto pashto pashtu afghanistan pakistan paschtunisch");
  addAlias("ckb", "kurdisch kurdish sorani zentralkurdisch irak iran kurdistan");
  addAlias("run run2 fuh ogam got ital glag linb", "historisch historical europa alt antik");
  addAlias("run", "runen runic futhark germanisch wikinger nordisch");
  addAlias("run2", "runen runic futhark jüngeres younger wikinger wikingerzeit nordisch skandinavien");
  addAlias("fuh", "runen runic futhorc angelsächsisch anglo-saxon altenglisch england");
  addAlias("ogam", "ogham irisch keltisch irland ogamschrift");
  addAlias("got", "gotisch gothic wulfila ostgoten");
  addAlias("ital", "alt-italisch old italic etruskisch etruscan oskisch umbrisch");
  addAlias("glag", "glagolitisch glagolitic glagolica kirchenslawisch kyrill method");
  addAlias("linb", "linear b mykenisch mycenaean griechisch minoisch kreta pylos knossos");
  addAlias("bopo", "bopomofo zhuyin zhuyin fuhao chinesisch chinese mandarin pinyin taiwan zeichen");
  addAlias("lisu", "lisu fraser yunnan china myanmar thailand");
  addAlias("phags", "phags-pa phagspa phags pa tibetisch mongolisch yuan quadratschrift kublai");
  addAlias("olck", "ol chiki santali santhali indien jharkhand odisha");
  addAlias("dsrt", "deseret mormonen mormon utah amerika englisch");

  const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/ß/g, "ss").replace(/æ/g, "ae").replace(/ø/g, "o").replace(/ł/g, "l").replace(/[’ʼ']/g, "");
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const splitLabel = (label) => {
    const m = /^(.*?)\s*\((.*)\)\s*$/.exec(label);
    return m ? { main: m[1], sub: m[2] } : { main: label, sub: "" };
  };

  const ITEMS = [];
  for (const r of REGIONS) for (const id of r.ids) {
    const sc = SCHEMES[id]; if (!sc) continue;
    const lab = splitLabel(sc.label);
    const script = SCRIPT_OF[id] || "Weitere Schriften";
    ITEMS.push({ id, main: lab.main, sub: lab.sub, region: r.name, script, rtl: !!sc.rtl,
      nlabel: norm(sc.label), hay: norm([sc.label, id, r.name, script, ALIAS[id] || ""].join(" ")) });
  }
  const BYID = Object.fromEntries(ITEMS.map(it => [it.id, it]));
  const REGION_NAMES = REGIONS.map(r => r.name).filter(n => ITEMS.some(it => it.region === n));
  const SCRIPT_NAMES = SCRIPTGROUPS.map(g => g.name).filter(n => ITEMS.some(it => it.script === n));
  const GBKEY = "translit.groupby";
  let groupBy = "region";
  try { if (localStorage.getItem(GBKEY) === "script") groupBy = "script"; } catch (e) {}
  const gKey = (it) => it[groupBy];
  const gNames = () => (groupBy === "script" ? SCRIPT_NAMES : REGION_NAMES);

  const sampleCache = {};
  function sample(id) {
    if (id in sampleCache) return sampleCache[id];
    let s = "";
    try {
      const ex = (EXAMPLES[id] && EXAMPLES[id][0]) || "";
      s = Array.from(convert(ex, id).replace(/[\s\p{P}\p{N}]+/gu, "")).slice(0, 5).join("");
    } catch (e) { s = ""; }
    return (sampleCache[id] = s);
  }

  const RKEY = "translit.recent";
  const getRecent = () => { try { return JSON.parse(localStorage.getItem(RKEY) || "[]").filter(id => BYID[id]); } catch (e) { return []; } };
  const pushRecent = (id) => {
    store.set(RKEY, JSON.stringify([id, ...getRecent().filter(x => x !== id)].slice(0, 6)));
  };

  langMenu.classList.add("sl-panel");
  langMenu.innerHTML =
    '<div class="sl-head">' +
      '<label class="sl-search">' +
        '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' +
        '<input class="sl-input" type="search" autocomplete="off" spellcheck="false" ' +
          'placeholder="Sprache oder Schrift suchen …" aria-label="Sprache oder Schrift suchen">' +
        '<button type="button" class="sl-clear" aria-label="Suche leeren" hidden>×</button>' +
      '</label>' +
      '<div class="sl-mode" role="group" aria-label="Ordnen nach"><span class="sl-mode-label">Ordnen nach</span>' +
        '<button type="button" class="sl-mode-btn" data-gb="region">Region</button>' +
        '<button type="button" class="sl-mode-btn" data-gb="script">Schriftsystem</button></div>' +
      '<div class="sl-status" aria-live="polite"></div>' +
    '</div>' +
    '<div class="sl-body"><nav class="sl-tabs" aria-label="Gruppen"></nav><div class="sl-list"></div></div>';
  langMenu.setAttribute("role", "dialog");
  langMenu.setAttribute("aria-label", "Sprache oder Schrift wählen");
  const input = langMenu.querySelector(".sl-input");
  const clearBtn = langMenu.querySelector(".sl-clear");
  const statusEl = langMenu.querySelector(".sl-status");
  const tabsEl = langMenu.querySelector(".sl-tabs");
  const listEl = langMenu.querySelector(".sl-list");
  const modeBtns = [...langMenu.querySelectorAll(".sl-mode-btn")];

  let query = "", filter = "all";

  function matches() {
    const q = norm(query).trim();
    const toks = q ? q.split(/\s+/) : [];
    const out = [];
    ITEMS.forEach((it, idx) => {
      let score = 0;
      if (toks.length) {
        if (!toks.every(t => it.hay.includes(t))) return;
        for (const t of toks) {
          if (it.nlabel.startsWith(t)) score += 6;
          else if (new RegExp("(^|[\\s(/-])" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).test(it.nlabel)) score += 4;
          else if (it.nlabel.includes(t)) score += 2;
          else score += 1;
        }
      }
      out.push({ it, score, idx });
    });
    if (toks.length) out.sort((a, b) => b.score - a.score || a.idx - b.idx);
    return out;
  }

  function highlight(text) {
    const q = norm(query).trim();
    if (!q) return esc(text);
    const nt = norm(text);
    if (nt.length !== text.length) return esc(text);
    const marks = new Array(text.length).fill(false);
    for (const w of q.split(/\s+/).filter(Boolean)) {
      let p = nt.indexOf(w);
      while (p !== -1) { for (let i = p; i < p + w.length; i++) marks[i] = true; p = nt.indexOf(w, p + w.length); }
    }
    let out = "", open = false;
    for (let i = 0; i < text.length; i++) {
      if (marks[i] && !open) { out += "<mark>"; open = true; }
      if (!marks[i] && open) { out += "</mark>"; open = false; }
      out += esc(text[i]);
    }
    return open ? out + "</mark>" : out;
  }

  function itemButton(it) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "sl-item"; b.dataset.id = it.id;
    b.setAttribute("aria-pressed", String(lang.value === it.id));
    const sm = sample(it.id);
    b.innerHTML =
      '<span class="sl-name"><span class="sl-main">' + highlight(it.main) + '</span>' +
      (it.sub ? '<span class="sl-sub">' + highlight(it.sub) + '</span>' : '') + '</span>' +
      (sm ? '<span class="sl-sample" dir="' + (it.rtl ? "rtl" : "ltr") + '" aria-hidden="true">' + esc(sm) + '</span>' : '');
    b.addEventListener("click", () => choose(it.id));
    return b;
  }

  function render() {
    const all = matches();
    const searching = query.trim() !== "";
    const recent = getRecent();
    const counts = {};
    all.forEach(m => { const k = gKey(m.it); counts[k] = (counts[k] || 0) + 1; });
    modeBtns.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.gb === groupBy)));

    tabsEl.innerHTML = "";
    const addTab = (key, label, n) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "sl-tab"; b.dataset.key = key;
      b.setAttribute("aria-pressed", String(filter === key));
      b.innerHTML = '<span>' + esc(label) + '</span><span class="sl-count">' + n + '</span>';
      if (searching && n === 0) b.disabled = true;
      b.addEventListener("click", () => { filter = key; render(); listEl.scrollTop = 0; });
      tabsEl.appendChild(b);
    };
    if (!searching && filter === "recent" && !recent.length) filter = "all";
    addTab("all", "Alle", all.length);
    if (recent.length && !searching) addTab("recent", "Zuletzt benutzt", recent.length);
    for (const name of gNames()) addTab(name, name, counts[name] || 0);

    listEl.innerHTML = "";
    let shown = 0;
    const group = (title, its) => {
      if (!its.length) return;
      const wrap = document.createElement("section");
      wrap.className = "sl-group";
      if (title) { const h = document.createElement("h3"); h.className = "sl-title"; h.textContent = title; wrap.appendChild(h); }
      const grid = document.createElement("div"); grid.className = "sl-grid";
      its.forEach(it => grid.appendChild(itemButton(it)));
      wrap.appendChild(grid); listEl.appendChild(wrap); shown += its.length;
    };
    if (filter === "recent" && !searching) {
      group("Zuletzt benutzt", recent.map(id => BYID[id]));
    } else if (filter === "all") {
      for (const name of gNames()) group(name, all.filter(m => gKey(m.it) === name).map(m => m.it));
    } else {
      group(searching ? filter : "", all.filter(m => gKey(m.it) === filter).map(m => m.it));
    }
    if (!shown) {
      const p = document.createElement("p");
      p.className = "sl-empty";
      p.textContent = "Keine Schrift gefunden. Versuche den Namen der Sprache, der Schrift oder der Region (z. B. „kyrillisch“, „Thai“, „Afrika“).";
      listEl.appendChild(p);
    }
    statusEl.textContent = searching
      ? (shown === 1 ? "1 Treffer" : shown + " Treffer")
      : ITEMS.length + " Schriften in " + gNames().length + (groupBy === "script" ? " Schriftsystemen" : " Regionen");
    clearBtn.hidden = !searching;
  }

  modeBtns.forEach(b => b.addEventListener("click", () => {
    if (groupBy === b.dataset.gb) return;
    groupBy = b.dataset.gb;
    store.set(GBKEY, groupBy);
    const cur = BYID[lang.value];
    filter = (!query.trim() && cur) ? gKey(cur) : "all";
    render(); listEl.scrollTop = 0;
  }));

function choose(id) {
  const prev = lang.value;
  lang.value = id;
  if (!mdOn && prev !== id && (inp.value === "" || inp.value === EXAMPLE_TEXTS[prev])) inp.value = nextExample(id);
  pushRecent(id);
  onLangChange();
  closeMenu();
  langBtn.focus();
}

  window.openMenu = function () {
    langMenu.hidden = false;
    langBtn.setAttribute("aria-expanded", "true");
    query = ""; input.value = "";
    const cur = BYID[lang.value];
    filter = cur ? gKey(cur) : "all";
    render();
    const sel = listEl.querySelector('.sl-item[aria-pressed="true"]');
    if (sel) sel.scrollIntoView({ block: "center" });
    input.focus({ preventScroll: true });
    langMenu.scrollIntoView({ block: "nearest" });
  };
  window.closeMenu = function () {
    langMenu.hidden = true;
    langBtn.setAttribute("aria-expanded", "false");
  };

  function setQuery(q) {
    const wasEmpty = !query.trim();
    query = q; input.value = q;
    if (q.trim() && wasEmpty) filter = "all";
    if (!q.trim() && !wasEmpty) filter = (BYID[lang.value] && gKey(BYID[lang.value])) || "all";
    render(); listEl.scrollTop = 0;
  }
  langMenu.addEventListener("click", (e) => e.stopPropagation());
  input.addEventListener("input", () => setQuery(input.value));
  clearBtn.addEventListener("click", () => { setQuery(""); input.focus(); });

  const visibleItems = () => [...listEl.querySelectorAll(".sl-item")];
  document.addEventListener("keydown", (e) => {
    if (langMenu.hidden) return;
    const k = e.key, a = document.activeElement;
    if (k === "Escape") {
      e.stopPropagation();
      if (query) { setQuery(""); input.focus(); }
      else { closeMenu(); langBtn.focus(); }
      return;
    }
    if (k === "ArrowLeft" || k === "ArrowRight") { e.stopPropagation(); if (a === input) return; }
    if (k === "ArrowDown" || k === "ArrowUp" || k === "ArrowLeft" || k === "ArrowRight" || k === "Home" || k === "End") {
      if (!langMenu.contains(a) && a !== langBtn) return;
      if ((k === "Home" || k === "End") && a === input) return;
      e.stopPropagation();
      const items = visibleItems();
      if (!items.length) return;
      const down = k === "ArrowDown" || k === "ArrowRight";
      let i = items.indexOf(a);
      if (k === "Home") i = 0;
      else if (k === "End") i = items.length - 1;
      else if (a === input || a === langBtn || i === -1) { if (!down) { input.focus(); e.preventDefault(); return; } i = 0; }
      else if (down) i = Math.min(items.length - 1, i + 1);
      else if (i === 0) { input.focus(); e.preventDefault(); return; }
      else i -= 1;
      e.preventDefault();
      items[i].focus();
      items[i].scrollIntoView({ block: "nearest" });
      return;
    }
    if (k === "Enter" && a === input) {
      const first = visibleItems()[0];
      if (first && query.trim()) { e.preventDefault(); choose(first.dataset.id); }
      return;
    }
    if (k.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && langMenu.contains(a) && a !== input && a.tagName === "BUTTON") {
      input.focus();
    }
  }, true);

  function decorateButton() {
    const it = BYID[lang.value];
    if (!it) return;
    langBtn.innerHTML = '<span class="sl-btn-label"></span><span class="sl-btn-region"></span>';
    langBtn.firstChild.textContent = it.main + (it.sub ? " (" + it.sub + ")" : "");
    langBtn.lastChild.textContent = it.region;
  }
  bus.on("langchange", decorateButton);
  decorateButton();
})();

/* ---------- Live-Hinweis, Hinweisfeld, Schriftgröße (Ausgabe), Sprachauswahl-Schalter, Kürzel und PWA ---------- */
(function () {
  "use strict";
  const box = document.getElementById("liveHint");
  const SKIP = new Set(["vi"]);
  const LATIN = /\p{Script=Latin}/u;
  let timer = 0;
  function cleanMarkdown(src) {
    return src
      .replace(/^ {0,3}(`{3,}|~{3,})[^\n]*\n[\s\S]*?(?:\n {0,3}\1[`~]*[ \t]*(?=\n|$)|$)/gm, " ")
      .replace(/``[\s\S]*?``|`[^`\n]*`/g, " ")
      .replace(/\]\([^)\n]*\)/g, "] ")
      .replace(/<https?:\/\/[^>\s]+>|https?:\/\/\S+|mailto:\S+/gi, " ")
      .replace(/^[ \t]{0,3}(?:#{1,6}|>+|[-*+]|\d{1,9}[.)])[ \t]+/gm, "")
      .replace(/\*{1,2}|~~|!?\[|\]/g, " ");
  }
  function collectWords() {
    const id = lang.value;
    if (SKIP.has(id) || !SCHEMES[id]) return null;
    const md = document.body.classList.contains("md-mode");
    if (md && !document.getElementById("mdText").checked) return null;
    let src = inp.value;
    if (md) src = cleanMarkdown(src);
    const words = src.split(/\s+/).filter(Boolean).slice(0, 3000);
    return { id, words: [...new Set(words)] };
  }
  let hseq = 0;
  function show() {
    const seq = ++hseq, job = collectWords();
    if (!job) { paint([]); return; }
    if (job.words.length > 150 && convClient.available) {
      convClient.call("missing", { id: job.id, words: job.words })
        .then((r) => r.list, () => findMissingWords(job.words, job.id))
        .then((list) => { if (seq === hseq) paint(list); });
    } else {
      paint(findMissingWords(job.words, job.id));
    }
  }
  function paint(miss) {
    box.textContent = "";
    if (!miss.length) { box.hidden = true; return; }
    const lead = document.createElement("b");
    lead.textContent = miss.length === 1 ? "1 Wort nicht umgewandelt: " : miss.length + " Wörter nicht umgewandelt: ";
    box.appendChild(lead);
    for (const w of miss.slice(0, 8)) {
      const s = document.createElement("span");
      s.className = "miss"; s.textContent = w; box.appendChild(s); box.appendChild(document.createTextNode(" "));
    }
    if (miss.length > 8) box.appendChild(document.createTextNode("… +" + (miss.length - 8)));
    box.appendChild(document.createTextNode(" Es bleiben lateinische Buchstaben übrig. Prüfe das "));
    const a = document.createElement("a");
    a.href = "#rules"; a.textContent = "Eingabeschema";
    a.addEventListener("click", (e) => { e.preventDefault(); document.getElementById("rules").scrollIntoView({ behavior: "smooth", block: deskQuery.matches ? "nearest" : "start" }); });
    box.appendChild(a);
    box.appendChild(document.createTextNode("."));
    box.hidden = false;
  }
  const later = () => { clearTimeout(timer); timer = setTimeout(show, 200); };
  bus.on("render", later);
  later();

  const allNotes = Array.from(document.querySelectorAll("#allNotes > li"));
  function refreshHint() {
    const id = lang.value;
    if (!SCHEMES[id]) return;
    for (const li of allNotes) li.hidden = !noteAppliesTo(li.dataset.for, id);
    const sideHint = document.getElementById("sideHint"), sideText = (NOTES[id] || "").trim();
    sideHint.hidden = sideText === "";
    document.getElementById("sideHintTitle").textContent = "Hinweise zu " + SCHEMES[id].label;
    document.getElementById("sideHintText").textContent = sideText;
  }
  bus.on("langchange", refreshHint);
  refreshHint();

  const exBox = document.getElementById("examples"), exBtn = document.createElement("button");
  const EKEY = "translit.ex";
  let exOpen = false;
  try { exOpen = localStorage.getItem(EKEY) === "1"; } catch (e) {}
  exBtn.type = "button"; exBtn.className = "link"; exBtn.id = "exToggle"; exBtn.title = "Sprache und Beispiel wählen";
  function applyEx() { exBox.classList.toggle("collapsed", !exOpen); exBtn.textContent = exOpen ? "Sprachen ▴" : "Sprachen ▾"; exBtn.setAttribute("aria-expanded", String(exOpen)); }
  exBtn.addEventListener("click", () => { exOpen = !exOpen; store.set(EKEY, exOpen ? "1" : "0"); applyEx(); });
  const actions = document.getElementById("exSlot");
  if (actions) actions.appendChild(exBtn);
  applyEx();

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); document.getElementById("copy").click(); }
  });

  const FS_KEY = "translit.fs", FS_MIN = 60, FS_MAX = 300, FS_STEP = 10;
  const fsTargets = ["out", "mdOut"].map((id) => document.getElementById(id)).filter(Boolean);
  let fs = 100;
  try { const v = parseInt(localStorage.getItem(FS_KEY), 10); if (v >= FS_MIN && v <= FS_MAX) fs = v; } catch (e) {}
  const bar = document.createElement("div");
  bar.className = "fs-bar"; bar.setAttribute("role", "group"); bar.setAttribute("aria-label", "Schriftgröße des Ausgabefelds");
  const mk = (txt, title) => { const b = document.createElement("button"); b.type = "button"; b.className = "fs-btn"; b.textContent = txt; b.title = title; b.setAttribute("aria-label", title); return b; };
  const minus = mk("A−", "Ausgabe kleiner"), plus = mk("A+", "Ausgabe größer");
  const range = document.createElement("input");
  range.type = "range"; range.className = "fs-range"; range.min = FS_MIN; range.max = FS_MAX; range.step = FS_STEP;
  range.setAttribute("aria-label", "Schriftgröße der Ausgabe in Prozent");
  const val = document.createElement("button");
  val.type = "button"; val.className = "fs-val"; val.title = "Schriftgröße der Ausgabe auf 100 % zurücksetzen";
  const ital = mk("K", "Ausgabe kursiv (zeigt serbische und makedonische Kursivformen)");
  ital.style.fontStyle = "italic"; ital.setAttribute("aria-pressed", "false");
  ital.addEventListener("click", () => {
    const on = outp.style.fontStyle !== "italic";
    outp.style.fontStyle = on ? "italic" : ""; ital.setAttribute("aria-pressed", String(on));
  });
  bar.append(ital, minus, range, plus, val);
  const head = document.querySelector(".panel.right .panel-head");
  if (head) head.appendChild(bar);
  function applyFs() {
    for (const el of fsTargets) {
      el.style.fontSize = "";
      const base = parseFloat(getComputedStyle(el).fontSize);
      if (fs !== 100 && base) el.style.fontSize = (base * fs / 100) + "px";
    }
    range.value = String(fs); val.textContent = fs + " %";
    minus.disabled = fs <= FS_MIN; plus.disabled = fs >= FS_MAX;
  }
  function setFs(v) {
    fs = Math.max(FS_MIN, Math.min(FS_MAX, Math.round(v / FS_STEP) * FS_STEP));
    store.set(FS_KEY, String(fs));
    applyFs();
  }
  minus.addEventListener("click", () => setFs(fs - FS_STEP));
  plus.addEventListener("click", () => setFs(fs + FS_STEP));
  range.addEventListener("input", () => setFs(Number(range.value)));
  val.addEventListener("click", () => setFs(100));
  let rz = 0;
  window.addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(applyFs, 120); });
  applyFs();

  let deferred = null;
  const btn = document.getElementById("installBtn");
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e; btn.hidden = false; });
  btn.addEventListener("click", async () => { if (!deferred) return; deferred.prompt(); try { await deferred.userChoice; } catch (e) {} deferred = null; btn.hidden = true; });
  window.addEventListener("appinstalled", () => { btn.hidden = true; });
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", () => { navigator.serviceWorker.register("sw.js").catch(() => {}); });
  }
})();

/* ---------- Mobil (#302): Ausgabe bei offener Tastatur angeheftet (M3) ---------- */
(function () {
  var w = typeof window !== 'undefined' ? window : null;
  var vv = w && w.visualViewport;
  if (!vv) return;
  function init() {
    var inp = document.getElementById('in');
    if (!inp) return;
    var root = document.documentElement;
    var KB_MIN = 150;
    function update() {
      var mobile = w.matchMedia('(max-width: 760px)').matches;
      var open = mobile && document.activeElement === inp && (w.innerHeight - vv.height) > KB_MIN;
      document.body.classList.toggle('kb-open', open);
      if (open) {
        root.style.setProperty('--vv-h', vv.height + 'px');
        root.style.setProperty('--vv-top', vv.offsetTop + 'px');
        root.style.setProperty('--vv-doc-top', ((w.pageYOffset || 0) + vv.offsetTop) + 'px');
      } else {
        root.style.removeProperty('--vv-h');
        root.style.removeProperty('--vv-top');
        root.style.removeProperty('--vv-doc-top');
      }
    }
    vv.addEventListener('resize', update);
    vv.addEventListener('scroll', update);
    w.addEventListener('scroll', update, { passive: true });
    inp.addEventListener('focus', update);
    inp.addEventListener('blur', function () { setTimeout(update, 0); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

/* ---------- Thai (Paiboon): Auswahl sekundaerer Treffer (docs/urs/thai/thai.md E65) ---------- */
(function () {
  "use strict";
  const zone = document.querySelector(".zone-in");
  const pop = document.createElement("div");
  pop.className = "thp-pick"; pop.hidden = true;
  pop.setAttribute("role", "listbox"); pop.setAttribute("aria-label", "Weitere Schreibungen zum Wort");
  pop.addEventListener("mousedown", (e) => e.preventDefault());
  zone.appendChild(pop);
  let cur = null, mode = false, idx = 0, gone = "";
  const sig = () => inp.selectionStart + ":" + inp.value;

  const row = document.createElement("div"), info = document.createElement("span"), clr = document.createElement("button");
  row.className = "thp-reset"; row.hidden = true;
  clr.type = "button"; clr.className = "link"; clr.textContent = "Auswahl zur\u00FCcksetzen";
  row.append(info, clr);
  document.getElementById("allNotesBox").insertBefore(row, document.getElementById("allNotes"));
  function syncReset() {
    const n = thpWahl.size;
    row.hidden = lang.value !== "thp";
    info.textContent = (n === 0 ? "Keine gemerkte Auswahl" : n + (n === 1 ? " gemerkte Auswahl" : " gemerkte Auswahlen")) + " (nur bis zum Neuladen).";
    clr.disabled = n === 0;
  }

  function hide() { cur = null; mode = false; pop.hidden = true; pop.textContent = ""; }
  function activeOf(c) {
    const w = thpWahl.get(c.key);
    const i = w === undefined ? -1 : c.items.findIndex((x) => x.thai === w);
    return i < 0 ? 0 : i;
  }
  function paint() {
    pop.textContent = "";
    const btns = [];
    cur.items.forEach((it, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "thp-item" + (i === cur.active ? " is-current" : "") + (mode && i === idx ? " is-cursor" : "");
      b.setAttribute("role", "option");
      b.setAttribute("aria-selected", String(mode ? i === idx : i === cur.active));
      const mark = document.createElement("span"); mark.className = "thp-mark"; mark.textContent = i === cur.active ? "\u2713" : "";
      const th = document.createElement("span"); th.className = "thp-th"; th.setAttribute("lang", "th"); th.textContent = it.thai;
      b.append(mark, th);
      if (it.variante) { const v = document.createElement("span"); v.className = "thp-var"; v.textContent = "Variante"; b.appendChild(v); }
      b.addEventListener("click", () => choose(i));
      pop.appendChild(b); btns.push(b);
    });
    const keys = document.createElement("div");
    keys.className = "thp-keys"; keys.setAttribute("aria-hidden", "true");
    keys.textContent = "Alt + Pfeil hoch/runter w\u00E4hlt, Enter \u00FCbernimmt, Esc schlie\u00DFt";
    pop.appendChild(keys);
    const t = btns[mode ? idx : cur.active];
    if (t && !pop.hidden && t.offsetTop !== undefined) {
      if (t.offsetTop < pop.scrollTop) pop.scrollTop = t.offsetTop;
      else if (t.offsetTop + t.offsetHeight > pop.scrollTop + pop.clientHeight) pop.scrollTop = t.offsetTop + t.offsetHeight - pop.clientHeight;
    }
  }
  function refresh() {
    if (lang.value !== "thp" || document.activeElement !== inp || inp.selectionStart !== inp.selectionEnd) { hide(); return; }
    if (gone && sig() !== gone) gone = "";
    if (gone) { hide(); return; }
    const word = thaiDictWordAt(inp.value, inp.selectionStart);
    const r = word === null ? null : thaiDictChoices(word);
    if (!r || r.items.length < 2) { hide(); return; }
    const same = cur !== null && cur.key === r.key;
    cur = { key: r.key, items: r.items, active: 0 };
    cur.active = activeOf(cur);
    if (!same) mode = false;
    if (!mode) idx = cur.active;
    pop.style.bottom = Math.max(0, zone.clientHeight - inp.offsetTop) + "px";
    pop.hidden = false;
    paint();
  }
  function choose(i) {
    if (!cur || !cur.items[i]) return;
    thpWahl.set(cur.key, cur.items[i].thai);
    mode = false; gone = "";
    update(); refresh(); syncReset();
  }

  inp.addEventListener("keydown", (e) => {
    if (e.isComposing || pop.hidden || !cur) return;
    if (e.altKey && !e.ctrlKey && !e.metaKey && (e.key === "ArrowUp" || e.key === "ArrowDown")) {
      e.preventDefault();
      const n = cur.items.length;
      if (!mode) { mode = true; idx = cur.active; }
      idx = (idx + (e.key === "ArrowDown" ? 1 : n - 1)) % n;
      paint();
      return;
    }
    if (!mode) return;
    if (e.key === "Enter" && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) { e.preventDefault(); choose(idx); return; }
    if (e.key === "Escape") { e.preventDefault(); gone = sig(); hide(); }
  });
  inp.addEventListener("keyup", refresh);
  inp.addEventListener("click", refresh);
  inp.addEventListener("focus", refresh);
  inp.addEventListener("blur", hide);
  clr.addEventListener("click", () => { thpWahl.clear(); gone = ""; update(); refresh(); syncReset(); });
  bus.on("render", refresh);
  bus.on("langchange", () => { hide(); syncReset(); });
  syncReset();
})();
