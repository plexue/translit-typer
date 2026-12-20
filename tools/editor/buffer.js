import { EditorView, Decoration, keymap } from "@codemirror/view";
import { StateField, StateEffect, Prec } from "@codemirror/state";

const setBuf = StateEffect.define();
const setPend = StateEffect.define();
let lastMs = 0;
const NBSP = "\u00a0";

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
  view.dispatch({
    changes: { from: st.from, to: st.to, insert: st.latin },
    selection: { anchor: st.from + st.latin.length },
    effects: setBuf.of(null),
    userEvent: "input.type"
  });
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

  function render(view, latin, from, to) {
    const out = conv(latin);
    view.dispatch({
      changes: { from, to, insert: out },
      selection: { anchor: from + out.length },
      effects: setBuf.of(latin && out ? { from, to: from + out.length, latin } : null),
      userEvent: "input.type"
    });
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
    if (inBuf) render(view, st.latin + text, st.from, st.to);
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

  const km = Prec.high(keymap.of([
    { key: "Backspace", run: popLatin },
    { key: "Mod-z", run: (view) => popLatin(view) || undoWord(view) },
    { key: "Escape", run: commitLatin }
  ]));

  return [bufField, pendField, handler, km];
}
