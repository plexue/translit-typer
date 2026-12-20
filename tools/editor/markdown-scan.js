"use strict";
// Zeilenscanner fuer Markdown im Editor (#654; URS docs/urs/editor/editor.md E17, E18, E19, E75).
// Ohne Importe, damit npm test ihn ohne npm ci pruefen kann (E10).
// Ergebnis je Zeile: { block, syn: [[von, bis], ...], marks: [{ from, to, cls }] } mit Offsets in der Zeile.

const ALL = ["*", "_", "~", "`"];
const ESC = "`*_[]~!<>";
const SCHEMA_ALL = ["xej", "thp", "th", "lo", "mnt", "mnc", "sib", "tod"];
const SCHEMA_BACKTICK = ["ar", "fa", "ur", "ps", "ckb", "he", "km", "bg", "mk"];
const SCHEMA_UNDERSCORE = ["bo"];

// E75: Uebergangstabelle bis der Generator (#580) markdownReserved schreibt.
function reservedFor(id, fromSchema) {
  if (Array.isArray(fromSchema)) return new Set(fromSchema);
  const r = new Set();
  if (SCHEMA_ALL.indexOf(id) >= 0) ALL.forEach((c) => r.add(c));
  if (SCHEMA_BACKTICK.indexOf(id) >= 0) r.add("`");
  if (SCHEMA_UNDERSCORE.indexOf(id) >= 0) r.add("_");
  return r;
}

const isSpace = (c) => c === undefined || /\s/.test(c);
const closeNext = (c) => c === undefined || /[\s\p{P}]/u.test(c);
const openPrev = (c) => c === undefined || /[\s\p{Ps}\p{Pi}"'*_~]/u.test(c);

function clsFor(d) {
  if (d === "**" || d === "__") return "cm-md-strong";
  if (d === "~~") return "cm-md-del";
  if (d === "`") return "cm-md-code";
  return "cm-md-em";
}

function scanInline(s, start, reserved, out) {
  const stack = [];
  let i = start;
  while (i < s.length) {
    const c = s[i];
    if (c === "\\" && (ESC.indexOf(s[i + 1]) >= 0 || s[i + 1] === "\\")) {
      out.syn.push([i, i + 1]);
      i += 2;
      continue;
    }
    let len = 0;
    if (c === "*" || c === "_") len = s[i + 1] === c ? 2 : 1;
    else if (c === "~") len = s[i + 1] === "~" ? 2 : 0;
    else if (c === "`") len = 1;
    if (!len) { i++; continue; }
    if (reserved.has(c)) { i += len; continue; }
    const d = c.repeat(len);
    const prev = s[i - 1];
    const next = s[i + len];
    const canClose = !isSpace(prev) && closeNext(next);
    const canOpen = openPrev(prev) && !isSpace(next);
    if (d === "`" && canOpen) {
      let j = i + 1;
      let found = -1;
      while (j < s.length) {
        if (s[j] === "`" && !isSpace(s[j - 1]) && closeNext(s[j + 1])) { found = j; break; }
        j++;
      }
      if (found > 0) {
        out.syn.push([i, i + 1], [found, found + 1]);
        out.marks.push({ from: i + 1, to: found, cls: "cm-md-code" });
        i = found + 1;
        continue;
      }
    }
    let k = -1;
    if (canClose) {
      for (let n = stack.length - 1; n >= 0; n--) if (stack[n].d === d) { k = n; break; }
    }
    if (k >= 0) {
      const o = stack[k];
      stack.length = k;
      out.syn.push([o.pos, o.pos + len], [i, i + len]);
      out.marks.push({ from: o.pos + len, to: i, cls: clsFor(d) });
    } else if (canOpen) {
      stack.push({ d, pos: i });
    }
    i += len;
  }
}

function scanDocument(lines, reserved) {
  const res = reserved || new Set();
  const out = [];
  let fence = 0;
  for (let n = 0; n < lines.length; n++) {
    const s = lines[n];
    const r = { block: "text", syn: [], marks: [] };
    let m;
    if (fence) {
      m = /^ {0,3}(`{3,})[ \t]*$/.exec(s);
      if (m && m[1].length >= fence) { r.block = "fence"; r.syn.push([0, s.length]); fence = 0; }
      else r.block = "code";
    } else if ((m = /^ {0,3}(`{3,})([^`]*)$/.exec(s))) {
      r.block = "fence";
      r.syn.push([0, s.length]);
      fence = m[1].length;
    } else if (/^ {0,3}-{3,}[ \t]*$/.test(s)) {
      r.block = "hr";
      r.syn.push([0, s.length]);
    } else if ((m = /^( {0,3})# /.exec(s))) {
      r.block = "h1";
      r.syn.push([m[1].length, m[1].length + 2]);
      scanInline(s, m[1].length + 2, res, r);
    } else if ((m = /^( {0,3})> /.exec(s))) {
      r.block = "quote";
      r.syn.push([m[1].length, m[1].length + 2]);
      scanInline(s, m[1].length + 2, res, r);
    } else if ((m = /^(\s*)([-*]|\d+\.) /.exec(s))) {
      r.block = "list";
      r.marks.push({ from: m[1].length, to: m[1].length + m[2].length, cls: "cm-md-listmark" });
      scanInline(s, m[1].length + m[2].length + 1, res, r);
    } else {
      m = /^ {0,3}\\(?=[#\-0-9])/.exec(s);
      let start = 0;
      if (m) { r.syn.push([m[0].length - 1, m[0].length]); start = m[0].length + 1; }
      scanInline(s, start, res, r);
    }
    out.push(r);
  }
  return out;
}

const api = { scanDocument, reservedFor, ALL };
if (typeof module !== "undefined" && module.exports) module.exports = api;
