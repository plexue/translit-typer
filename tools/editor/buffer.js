import { EditorView, Decoration, keymap } from "@codemirror/view";
import { StateField, StateEffect, Prec, Facet } from "@codemirror/state";
import { stripMark, markOf, setMark, appendChar, numberFromCode, choose, stepCursor, spaceRun } from "./auswahl.js";

const setBuf = StateEffect.define();
const setPend = StateEffect.define();
const setSel = StateEffect.define();
let lastMs = 0;
const NBSP = "\u00a0";
const SEL_OFF = { mode: false, cursor: 0, closed: false };
const SEL_CLOSED = { mode: false, cursor: 0, closed: true };
const apiFacet = Facet.define({ combine: (v) => (v.length ? v[0] : null) });

const bufField = StateField.define({
  create() { return null; },
  update(v, tr) {
    for (const e of tr.effects) if (e.is(setBuf)) return e.value;
    if (!v) return v;
    if (tr.docChanged) return null;
    if (tr.selection && tr.newSelection.main.head !== v.to) return null;
    return v;
  },
  provide: (f) => EditorView.decorations.from(f, (v) =>
    v && v.to > v.from
      ? Decoration.set([Decoration.mark({ class: "cm-puffer" }).range(v.from, v.to)])
      : Decoration.none)
});

const pendField = StateField.define({
  create() { return null; },
  update(v, tr) {
    for (const e of tr.effects) if (e.is(setPend)) return e.value;
    if (!v) return v;
    if (tr.docChanged) return null;
    if (tr.selection && tr.newSelection.main.head !== v.pos + 1) return null;
    return v;
  }
});

const selField = StateField.define({
  create() { return SEL_OFF; },
  update(v, tr) {
    for (const e of tr.effects) if (e.is(setSel)) return e.value;
    if (tr.docChanged || tr.selection) return SEL_OFF;
    return v;
  }
});

export function bufferInfo(view) {
  const st = view.state.field(bufField);
  return {
    latin: st ? st.latin : "",
    shown: st ? view.state.sliceDoc(st.from, st.to) : "",
    pending: !!view.state.field(pendField),
    ms: lastMs
  };
}

export function commitLatin(view) {
  const st = view.state.field(bufField);
  if (!st) return false;
  const api = view.state.facet(apiFacet);
  const latin = api && api.hasMark(st.latin) ? stripMark(st.latin) : st.latin;
  view.dispatch({
    changes: { from: st.from, to: st.to, insert: latin },
    selection: { anchor: st.from + latin.length },
    effects: setBuf.of(null),
    userEvent: "input.type"
  });
  return true;
}

export function choiceInfo(view) {
  const st = view.state.field(bufField), api = view.state.facet(apiFacet);
  if (!st || !api || !api.opts.getChoices) return null;
  const r = api.opts.getChoices(st.latin);
  if (!r || r.items.length < 2) return null;
  const sel = view.state.field(selField);
  return {
    items: r.items,
    num: r.num >= 1 && r.num <= r.items.length ? r.num : 1,
    mode: sel.mode,
    cursor: sel.cursor,
    closed: sel.closed,
    pos: st.to
  };
}

export function chooseNumber(view, n) {
  const st = view.state.field(bufField), api = view.state.facet(apiFacet), info = choiceInfo(view);
  if (!st || !api || !info || !choose(n, info.items.length)) return false;
  api.render(view, setMark(st.latin, n), st.from, st.to, [setSel.of(SEL_CLOSED)]);
  return true;
}

export function refreshBuffer(view) {
  const st = view.state.field(bufField), api = view.state.facet(apiFacet);
  if (!st || !api) return false;
  api.render(view, st.latin, st.from, st.to);
  return true;
}

function undoWord(view) {
  const sel = view.state.selection.main;
  if (!sel.empty) return false;
  const head = sel.head;
  const before = view.state.doc.sliceString(Math.max(0, head - 400), head);
  const m = /\S+\s*$/.exec(before);
  if (!m) return false;
  view.dispatch({ changes: { from: head - m[0].length, to: head }, userEvent: "delete.word" });
  return true;
}

export function bufferExtension(opts) {
  function conv(latin) {
    if (!latin) return "";
    const t0 = performance.now();
    let out;
    try { out = window.convert(latin, opts.getId(), opts.getOpts ? opts.getOpts() : {}); }
    catch (e) { out = latin; }
    lastMs = performance.now() - t0;
    return String(out);
  }

  function sepFor(latin, ch) {
    const base = conv(latin), cc = conv(ch), all = conv(latin + " " + ch);
    if (all.length < base.length + cc.length || !all.startsWith(base) || !all.endsWith(cc)) return " ";
    return all.slice(base.length, all.length - cc.length) || " ";
  }

  function render(view, latin, from, to, extra) {
    const out = conv(latin);
    view.dispatch({
      changes: { from, to, insert: out },
      selection: { anchor: from + out.length },
      effects: [setBuf.of(latin && out ? { from, to: from + out.length, latin } : null)].concat(extra || []),
      userEvent: "input.type"
    });
  }

  function hasMark(latin) {
    if (!opts.getChoices || markOf(latin) < 1) return false;
    try { return opts.getChoices(latin) !== null; } catch (e) { return false; }
  }

  function appendLatin(latin, ch) {
    return hasMark(latin) ? appendChar(latin, ch) : latin + ch;
  }

  function popLatin(view) {
    const st = view.state.field(bufField);
    const sel = view.state.selection.main;
    if (!st || !sel.empty || sel.head !== st.to) return false;
    render(view, st.latin.slice(0, -1), st.from, st.to);
    return true;
  }

  function handleKey(view, from, to, text) {
    const st = view.state.field(bufField);
    const pd = view.state.field(pendField);
    const sel = view.state.selection.main;
    if (!sel.empty || from !== to || text.length !== 1) return false;
    const inBuf = !!st && from === st.to;
    const silbe = opts.getUnit() === "silbe";
    if (/\s/.test(text)) {
      if (pd && from === pd.pos + 1) return true;
      if (silbe && inBuf && text === " " && sepFor(st.latin, "a") !== " ") {
        view.dispatch({
          changes: { from, insert: " " },
          selection: { anchor: from + 1 },
          effects: [setBuf.of(null), setPend.of({ pos: from, latin: st.latin })],
          userEvent: "input.type"
        });
        return true;
      }
      if (text === " ") {
        const r = spaceRun(view.state.sliceDoc(Math.max(0, from - 400), from), conv);
        if (r) {
          const start = from - r.old.length;
          view.dispatch({
            changes: { from: start, to: from, insert: r.ins },
            selection: { anchor: start + r.ins.length },
            effects: setBuf.of(null),
            userEvent: "input.type"
          });
          return true;
        }
      }
      if (!inBuf) return false;
      view.dispatch({
        changes: { from, insert: text },
        selection: { anchor: from + 1 },
        effects: setBuf.of(null),
        userEvent: "input.type"
      });
      return true;
    }
    if (pd && from === pd.pos + 1) {
      const sep = sepFor(pd.latin, text);
      if (sep !== " ") {
        const out = conv(text);
        const start = pd.pos + sep.length;
        view.dispatch({
          changes: [{ from: pd.pos, to: pd.pos + 1, insert: sep }, { from: pd.pos + 1, insert: out }],
          selection: { anchor: start + out.length },
          effects: [setBuf.of(out ? { from: start, to: start + out.length, latin: text } : null), setPend.of(null)],
          userEvent: "input.type"
        });
        return true;
      }
    }
    if (inBuf) render(view, appendLatin(st.latin, text), st.from, st.to);
    else render(view, text, from, from);
    return true;
  }

  const handler = EditorView.inputHandler.of((view, from, to, text) => {
    const sel = view.state.selection.main;
    if (sel.empty && text.length === 2 && text[0] === " " && from + 1 === to && to === sel.head) {
      const prev = view.state.sliceDoc(from, to);
      if (prev === " " || prev === NBSP) {
        if (prev === NBSP) {
          const pd = view.state.field(pendField);
          view.dispatch({
            changes: { from, to, insert: " " },
            selection: { anchor: to },
            effects: pd ? [setPend.of(pd)] : [],
            userEvent: "input.type"
          });
        }
        if (!handleKey(view, to, to, text[1])) {
          view.dispatch({
            changes: { from: to, insert: text[1] },
            selection: { anchor: to + 1 },
            userEvent: "input.type"
          });
        }
        return true;
      }
    }
    return handleKey(view, from, to, text);
  });

  function selectKey(dir) {
    return (view) => {
      const info = choiceInfo(view);
      if (!info) return false;
      const cur = info.mode ? stepCursor(info.cursor, dir, info.items.length) : info.num;
      view.dispatch({ effects: setSel.of({ mode: true, cursor: cur, closed: false }) });
      return true;
    };
  }

  function enterKey(view) {
    const info = choiceInfo(view);
    if (!info || !info.mode) return false;
    return chooseNumber(view, info.cursor);
  }

  function escKey(view) {
    const info = choiceInfo(view);
    if (info && info.mode) {
      view.dispatch({ effects: setSel.of(SEL_CLOSED) });
      return true;
    }
    return commitLatin(view);
  }

  const km = Prec.high(keymap.of([
    { key: "Backspace", run: popLatin },
    { key: "Mod-z", run: (view) => popLatin(view) || undoWord(view) },
    { key: "Escape", run: escKey },
    { key: "Enter", run: enterKey },
    { key: "Alt-ArrowDown", run: selectKey(1) },
    { key: "Alt-ArrowUp", run: selectKey(-1) }
  ]));

  const altDigits = Prec.high(EditorView.domEventHandlers({
    keydown(e, view) {
      if (!e.altKey || e.ctrlKey || e.metaKey) return false;
      const n = numberFromCode(e.code);
      if (!n || !chooseNumber(view, n)) return false;
      e.preventDefault();
      return true;
    }
  }));

  const api = { opts, render, hasMark };
  return [apiFacet.of(api), bufField, pendField, selField, handler, km, altDigits];
}
