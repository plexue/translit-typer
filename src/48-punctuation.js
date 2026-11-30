/* ---------- Sprachspezifische Satzzeichen (Nachbearbeitung der fertigen Ausgabe) ---------- */
/* Armenisch: ՞ (?) und ՜ (!) sitzen auf dem letzten Vokal des Wortes vor dem Zeichen, nicht am Satzende.
   Wer die Betonung woanders will, tippt das Zeichen direkt hinter den Vokal (inchpe?s). Punkt = ։, "…" = « ». */
const ARM_VOW = "\u0561\u0565\u0567\u0568\u056B\u0578\u0585";
function armPunct(s) {
  s = s.replace(/(\p{Script=Armenian}+)([?!])/gu, (m, w, p) => {
    const mark = p === "?" ? "\u055E" : "\u055C";
    for (let i = w.length - 1; i >= 0; i--) {
      if (ARM_VOW.includes(w[i])) {
        let j = i + 1;
        if (w[i] === "ո" && w[j] === "ւ") j++;
        return w.slice(0, j) + mark + w.slice(j);
      }
    }
    return w + mark;
  });
  return s.replace(/\.{3}/g, "\u2026").replace(/(?<!\d)\.(?!\d)/g, "\u0589").replace(/"([^"\n]*)"/g, "\u00AB$1\u00BB");
}
POSTPROCESS.hy = armPunct;
/* Griechisch: ? wird ; (Fragezeichen), ; wird · (Ano Teleia U+0387), "…" wird « »; Μπ vor einem Großbuchstaben wird ΜΠ (BAR → ΜΠΑΡ), Ου neben einem Großbuchstaben wird ΟΥ (KU → ΚΟΥ) */
POSTPROCESS.el = (s) => s.replace(/(?<=\p{Lu})Ου|Ου(?=\p{Lu})/gu, "ΟΥ").replace(/Μπ(?=\p{Lu})/gu, "ΜΠ").replace(/;/g, "\u0387").replace(/\?/g, ";").replace(/"([^"\n]*)"/g, "\u00AB$1\u00BB");
/* Danda statt Punkt: traditionell bei Hindi, Bengalisch, Punjabi und Odia (Gujarati und dravidische Sprachen behalten ".") */
const dandaPunct = (s) => s.replace(/(?<![.\d])\.(?![.\d])/g, "\u0964");
for (const id of ["hi", "bn", "pa", "or", "ne", "sa", "mai", "doi", "hne", "anp", "as"]) POSTPROCESS[id] = dandaPunct;

