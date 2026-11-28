# v68 (Basis v67, Engine in Quelldateien aufgeteilt)
- Die Engine liegt jetzt in src/ (52 Dateien nach Schriftsystem und Aufgabe). engine_v68.js wird daraus mit tools/build-engine.js gebaut; tools/build-engine.js --check prüft, dass sie mit src/ übereinstimmt. Änderungen an der Engine erfolgen künftig in src/.
- Die gebaute engine_v68.js ist Byte für Byte identisch mit v67. 37 Tests grün, Browsertest ohne Fehler.
- tools/split-engine.js hat die Aufteilung einmalig erzeugt.
# v67 (Zusammenführung: v66 plus Schriften aus v63 bis v65)
- Basis ist v66 (Zweig auf Basis von v59 plus Korrekturen aus v62). Übernommen sind alle Schriften, die nur in v63 bis v65 existierten (26): tkr ddd kjj ani yrk kca mns sel eve gld itl dlg sjd gag bs wbl kpy alr niv neg ude krl udi ttt tof ess.
- Keine Konflikte: Alle Schriften, die in v65 und v66 vorkommen, sind in beiden Ständen identisch (Vergleich der Schema-Daten).
- 175 Schriften (149 aus v66 plus 26 aus v65). Beispiele (EXAMPLES), Regionen und Schriftgruppen der übernommenen Schriften sind mit übernommen.
- tests/golden.json neu erzeugt. Die 149 bisherigen Schriften sind unverändert, 26 sind neu. 37 Tests grün.
- Erzeugt mit merge-v67.js (previous-versions/). Künftige Versionen bauen auf v67 auf, die Zweige sind damit wieder vereint.
# v66 (Zweig auf Basis von v59 plus Korrekturen aus v62; enthält NICHT v63 bis v65)
- Neu (Südasien, Devanagari-Familie): Marathi (mr), Nepalesisch (ne), Sanskrit (sa), Maithili (mai), Dogri (doi), Chhattisgarhi (hne), Angika (anp).
- Neu: Assamesisch (as, Bengali-Schrift mit ৰ und ৱ).
- Beispiele: Artikel 1 der Menschenrechte aus den Omniglot-UDHR-Seiten, Eingabe per Rückumschrift erzeugt und im Test auf exakte Übereinstimmung geprüft.
- Korrekturen aus v62 (Swanisch _ und ~, Moldauisch-Eingabetabelle) und tests/property.test.js.
- 149 Schriften.
# v65: udi ttt tof ess. # v64: kpy alr niv neg ude krl. # v63: Kaukasus/Sibirien-Block plus v62-Korrekturen.
