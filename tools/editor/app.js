import { EditorState } from "@codemirror/state";
import { EditorView, keymap } from "@codemirror/view";
import { defaultKeymap } from "@codemirror/commands";
import { bufferExtension, bufferInfo, commitLatin, choiceInfo, chooseNumber, refreshBuffer } from "./buffer.js";

function create(parent, cfg) {
  const onChange = cfg.onChange || function () {};
  const popup = document.createElement("div");
  popup.className = "choice-win";
  popup.hidden = true;
  popup.setAttribute("role", "listbox");
  document.body.appendChild(popup);
  let view = null;

  function place(c) {
    if (!c) { popup.hidden = true; return; }
    popup.hidden = false;
    popup.style.left = "0px";
    popup.style.top = "0px";
    const w = popup.offsetWidth, h = popup.offsetHeight;
    const left = Math.min(c.left, window.innerWidth - w - 4);
    let top = c.bottom + 2;
    if (top + h > window.innerHeight && c.top - h - 2 > 0) top = c.top - h - 2;
    popup.style.left = Math.max(4, left) + "px";
    popup.style.top = Math.max(4, top) + "px";
  }

  function paint() {
    const info = view ? choiceInfo(view) : null;
    if (!info || info.closed || !view.hasFocus) { popup.hidden = true; return; }
    popup.textContent = "";
    info.items.forEach((it, i) => {
      const row = document.createElement("div");
      row.className = "choice-item";
      row.setAttribute("role", "option");
      if (i + 1 === info.num) row.setAttribute("aria-selected", "true");
      if (info.mode && i + 1 === info.cursor) row.classList.add("choice-cursor");
      const nr = document.createElement("span");
      nr.className = "choice-nr";
      nr.textContent = String(i + 1);
      const th = document.createElement("span");
      th.className = "choice-th";
      th.textContent = it.thai;
      row.append(nr, th);
      if (it.variante) {
        const v = document.createElement("span");
        v.className = "choice-var";
        v.textContent = "Variante";
        row.appendChild(v);
      }
      row.addEventListener("pointerdown", (e) => { e.preventDefault(); chooseNumber(view, i + 1); });
      popup.appendChild(row);
    });
    view.requestMeasure({
      read: () => view.coordsAtPos(info.pos),
      write: (c) => place(c)
    });
  }

  view = new EditorView({
    parent,
    state: EditorState.create({
      doc: cfg.doc || "",
      extensions: [
        bufferExtension({ getId: cfg.getId, getOpts: cfg.getOpts, getUnit: cfg.getUnit, getChoices: cfg.getChoices }),
        keymap.of(defaultKeymap),
        EditorView.lineWrapping,
        EditorView.perLineTextDirection.of(true),
        EditorView.contentAttributes.of({ autocapitalize: "off", autocorrect: "off", spellcheck: "false" }),
        EditorView.updateListener.of((u) => {
          if (u.docChanged || u.selectionSet) onChange(bufferInfo(view));
          if (u.transactions.length || u.focusChanged) paint();
        })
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
    refresh() { return refreshBuffer(view); },
    info() { return bufferInfo(view); }
  };
}

window.translitEditor = { create };
