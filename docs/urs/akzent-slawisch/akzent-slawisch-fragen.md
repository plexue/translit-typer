# Akzente, slawische kyrillische Schriften, Fragen

Quelle: Abschnitt "Fragen (vor dem Bauen vorlegen)" in `docs/urs-1.8.4/akzent-slawisch.md` (Blob `d41614dbb0e868a0b9fc00a84b52a45ccbac075f`, Stand 2026-12-06), unverändert übernommen. Entscheidungen: `akzent-slawisch.md`.

## Fragen (vor dem Bauen vorlegen)

| Nr. | Frage | Vorschlag (nicht belegt) | Status |
|-----|-------|--------------------------|--------|
| F1 | Stimmt die Schriftenliste (E2)? | `SCHEMES` und `src/34-regions.js` auf weitere slawische kyrillische Schriften prüfen | beantwortet (E2), Abgleich siehe E12 |
| F2 | Eingabe: Wie wird das Zeichen getippt? | Die Taste darf keinen vorhandenen Eintrag ersetzen; `'` ist bei mehreren Schriften mit `ь` belegt (nicht für alle geprüft) | beantwortet (E4), Taste in E10 |
| F3 | Auf welche Buchstaben darf das Zeichen folgen? | Annahme: nur Vokale; bei `cnr` sind `ś` und `ź` schon als `с` oder `з` plus U+0301 belegt | beantwortet (E5): jeder Buchstabe |
| F4 | Normalisierung mit NFC | Prüfen, ob der Konverter normalisiert und ob zum Beispiel `и` plus U+0300 zu `ѝ` wird | beantwortet (E6): kein NFC |
| F5 | Schalter oder immer möglich? | Annahme: immer möglich, kein Schalter | beantwortet (E7) |
| F6 | Schriftart | Prüfen, ob die Kombination ohne Kästchen erscheint | offen (E8, Nutzer bis 1.8.8) |
| F7 | Tests und `golden.json` | Bestehende Zeilen unverändert (nur hinzugefügte Zeilen, `git diff --numstat`); neue Tests; `tests/property.test.js` weiter erfüllen | beantwortet (E9), Anzahl in E12 |
| F8 | Gleiche Eingabe wie bei `cu` (1.8.2)? | Annahme: ja, damit die Bedienung einheitlich ist | beantwortet (E10): nein, `´` und Backtick |
