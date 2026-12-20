import { EditorState } from "@codemirror/state";
import { EditorView, keymap } from "@codemirror/view";
import { defaultKeymap } from "@codemirror/commands";
import { bufferExtension, bufferInfo, commitLatin } from "./buffer.js";

function create(parent, cfg) {
  const onChange = cfg.onChange || function () {};
  const view = new EditorView({
    parent,
    state: EditorState.create({
      doc: cfg.doc || "",
      extensions: [
        bufferExtension({ getId: cfg.getId, getOpts: cfg.getOpts, getUnit: cfg.getUnit }),
        keymap.of(defaultKeymap),
        EditorView.lineWrapping,
        EditorView.perLineTextDirection.of(true),
        EditorView.contentAttributes.of({ autocapitalize: "off", autocorrect: "off", spellcheck: "false" }),
        EditorView.updateListener.of((u) => { if (u.docChanged || u.selectionSet) onChange(bufferInfo(view)); })
      ]
    })
  });
  return {
    view,
    dom: view.dom,
    getText() { return view.state.doc.toString(); },
    setText(s) { view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: String(s) } }); },
    clear() { view.dispatch({ changes: { from: 0, to: view.state.doc.length } }); },
    focus() { view.focus(); },
    commitLatin() { return commitLatin(view); },
    info() { return bufferInfo(view); }
  };
}

window.translitEditor = { create };
