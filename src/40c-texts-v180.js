/* ---------- Beispiele und Hinweise 1.8.0 (Gruppe 2: arabische Schriften) ---------- */
/* Eigene Wörter und Ortsnamen, nicht von Muttersprachlern geprüft. Entwürfe: docs/entscheidungen-1.8.0/beispiele.md */
Object.assign(EXAMPLES, {
  xej: ["Zhongguo, Huizu, Xiao'erjing", "Lanzhou, Linxia, Xi'an, Yinchuan, Xining, Wuzhong, Guyuan", "ba pa ma fa da ta na la ga ka ha ji qi xi zhi chi shi ri zi ci si"]
});
Object.assign(NOTES, {
  xej: "Eingabe in Pinyin. Das Programm zerlegt jedes Wort selbst in Silben; ' oder - trennt von Hand (xi'an). Zwischen den Silben steht ein ZWNJ. v und ü gelten gleich, Tonzahlen (ma3) und Tonzeichen (mǎ) entfallen. Arabische Wörter stehen in [eckigen Klammern] oder mit @ vor einem Wort (Eingabe wie bei Arabisch). Der Schalter „Schreibung von q und j“ wählt Moschee-System oder Linxia. Silben ohne Eintrag in der Tabelle (ei, eng, den, kei) und das r-Suffix fehlen; solche Stücke bleiben lateinisch. Nicht von Muttersprachlern geprüft."
});
