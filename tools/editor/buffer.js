import { EditorView, Decoration, keymap } from "@codemirror/view";
import { StateField, StateEffect, Prec } from "@codemirror/state";

const setBuf = StateEffect.define();
let lastMs = 0;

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

export function bufferInfo(view) {
  const st = view.state.field(bufField);
  return {
    latin: st ? st.latin : "",
    shown: st ? view.state.sliceDoc(st.from, st.to) : "",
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
    try { out = window.convert(latin, opts.getId(), {}); }
    catch (e) { out = latin; }
    lastMs = performance.now() - t0;
    return String(out);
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

  const handler = EditorView.inputHandler.of((view, from, to, text) => {
    const st = view.state.field(bufField);
    const sel = view.state.selection.main;
    if (!sel.empty || from !== to || text.length !== 1) return false;
    const inBuf = !!st && from === st.to;
    if (/\s/.test(text)) {
      if (!inBuf && opts.getSpace() === "roh") return false;
      const sp = opts.getSpace() === "umgewandelt" ? (conv(text) || text) : text;
      view.dispatch({
        changes: { from, insert: sp },
        selection: { anchor: from + sp.length },
        effects: setBuf.of(null),
        userEvent: "input.type"
      });
      return true;
    }
    if (inBuf) render(view, st.latin + text, st.from, st.to);
    else render(view, text, from, from);
    return true;
  });

  const km = Prec.high(keymap.of([
    { key: "Backspace", run: popLatin },
    { key: "Mod-z", run: (view) => popLatin(view) || undoWord(view) },
    { key: "Escape", run: commitLatin }
  ]));

  return [bufField, handler, km];
}
