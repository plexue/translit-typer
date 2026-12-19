import { EditorState } from "@codemirror/state";
import { EditorView, keymap } from "@codemirror/view";
import { defaultKeymap } from "@codemirror/commands";
import { bufferExtension, bufferInfo, commitLatin } from "./buffer.js";

const $ = (id) => document.getElementById(id);
const schemaEl = $("schema"), unitEl = $("unit"), statusEl = $("status"), logEl = $("log");
const lines = [];

function log(s) {
  lines.push(s);
  if (lines.length > 40) lines.shift();
  logEl.textContent = lines.join("\n");
}

function evInfo(e) {
  return e.type
    + (e.inputType ? " " + e.inputType : "")
    + (e.data != null ? " [" + e.data + "]" : "")
    + (e.isComposing ? " (comp)" : "");
}

const logEvents = EditorView.domEventHandlers({
  compositionstart(e) { log(evInfo(e)); return false; },
  compositionupdate(e) { log(evInfo(e)); return false; },
  compositionend(e) { log(evInfo(e)); return false; },
  beforeinput(e) { log(evInfo(e)); return false; }
});

function showStatus() {
  const b = bufferInfo(view);
  statusEl.textContent = "Puffer: [" + b.latin + "] -> [" + b.shown + "]  offenes Leerzeichen: "
    + (b.pending ? "ja" : "nein") + "  convert: "
    + b.ms.toFixed(2) + " ms  Zeichen: " + view.state.doc.length;
}

const view = new EditorView({
  parent: $("editor"),
  state: EditorState.create({
    doc: "",
    extensions: [
      bufferExtension({ getId: () => schemaEl.value, getUnit: () => unitEl.value }),
      keymap.of(defaultKeymap),
      EditorView.lineWrapping,
      EditorView.perLineTextDirection.of(true),
      EditorView.contentAttributes.of({ autocapitalize: "off", autocorrect: "off", spellcheck: "false" }),
      logEvents,
      EditorView.updateListener.of((u) => { if (u.docChanged || u.selectionSet) showStatus(); })
    ]
  })
});

function keepFocus(btn, fn) {
  btn.addEventListener("pointerdown", (e) => e.preventDefault());
  btn.addEventListener("click", () => { fn(); view.focus(); });
}

keepFocus($("latin"), () => commitLatin(view));
keepFocus($("clear"), () => view.dispatch({ changes: { from: 0, to: view.state.doc.length } }));
keepFocus($("copy"), () => navigator.clipboard.writeText(view.state.doc.toString()));

window.editorView = view;
showStatus();
