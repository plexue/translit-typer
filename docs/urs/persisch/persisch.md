# Persisch: Eingabe (Entwurf)

Stand: 2027-01-01. Issue #206, Meilenstein 1.8.5. Status je Eintrag: Entwurf, bestätigt oder Annahme. „Bestätigt“ gilt nur nach ausdrücklicher Bestätigung durch den Nutzer. Es gilt die Projektanweisung.

## Ist-Stand

- Schema `fa` (Persisch): Konverter `convertPersoVowels` in `src/29d-perso-vowels.js` (vollständig gelesen). Ziffern zählen dort nicht zum Wort (`WORD` ohne `\p{N}`); eine Ziffer im Wort ergibt die persische Ziffer.
- Arabizi kennt im Code nur das Schema `ar` (`src/29e-arabic-b.js`): Innerhalb eines Wortes sind `2 3 3' 5 6 6' 7 8 9 9'` Buchstaben (Arabisch-URS A2, `docs/urs/arabisch/arabisch-schema.md`).
- Die Tabelle `PERSO` mit den Buchstaben von `fa` und der Hilfetext zu Persisch in `index.html` sind nicht gelesen.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| P1 | Gilt Arabizi in Persisch (`fa`)? | Ja, als zusätzliche, immer gültige Eingabe ohne Schalter, wie bei `ar` (Arabisch-URS A2): Ziffern innerhalb eines Wortes sind Buchstaben, reine Zahlen ergeben nach ER-Z1 die Ziffern der Schrift. Die Zuordnung der Ziffern zu persischen Buchstaben und zu پ چ ژ گ ist offen. | bestätigt (Nutzer, Option A) | 2027-01-01 |

## Offene Punkte

- Zuordnung von Arabizi-Ziffern zu den persischen Zusatzbuchstaben پ چ ژ گ (Issue #206).
- Widersprüche zwischen Arabisch-URS und Code bei Arabizi `8`, `7'` und `x` (`docs/urs/arabisch/arabisch-schema.md`, Abschnitt B); sie betreffen `ar`, nicht `fa`.
- Code: Der Konverter von `fa` muss Ziffern im Wort zulassen; die Umsetzung folgt nach der URS (Issue #206).

## Quellen (Lesestand 2027-01-01)

| Quelle | Lesestand |
|---|---|
| Issue #206 | vollständig |
| `docs/urs/arabisch/arabisch-schema.md` | vollständig |
| `src/29d-perso-vowels.js`, `src/29e-arabic-b.js` | vollständig |
| Tabelle `PERSO`, Hilfetext zu Persisch in `index.html`, Persisch-Tests | nicht gelesen |
