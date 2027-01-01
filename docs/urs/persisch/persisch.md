# Persisch: Eingabe (Entwurf)

Stand: 2027-01-01. Issue #206, Meilenstein 1.8.5. Status je Eintrag: Entwurf, bestätigt oder Annahme. „Bestätigt“ gilt nur nach ausdrücklicher Bestätigung durch den Nutzer. Es gilt die Projektanweisung.

## Ist-Stand

- Schema `fa` (Persisch): Konverter `convertPersoVowels` in `src/29d-perso-vowels.js` (vollständig gelesen). Ziffern zählen dort nicht zum Wort (`WORD` ohne `\p{N}`); eine Ziffer im Wort ergibt die persische Ziffer.
- Arabizi kennt im Code nur das Schema `ar` (`src/29e-arabic-b.js`): Innerhalb eines Wortes sind `2 3 3' 5 6 6' 7 8 9 9'` Buchstaben (Arabisch-URS A2, `docs/urs/arabisch/arabisch-schema.md`).
- Die Tabelle `PERSO` (`src/29-perso-arabic.js`, vollständig gelesen) belegt پ چ ژ گ mit `p`, `ch` und `č`, `zh` und `ž`, `g`; `S T D Z H` ergeben ص ط ض ظ ح, der Backtick und `ʿ` ergeben ع, der Apostroph ergibt ء. Der Hilfetext zu Persisch in `index.html` ist nicht gelesen.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| P1 | Gilt Arabizi in Persisch (`fa`)? | Ja, als zusätzliche, immer gültige Eingabe ohne Schalter, wie bei `ar` (Arabisch-URS A2): Ziffern innerhalb eines Wortes sind Buchstaben, reine Zahlen ergeben nach ER-Z1 die Ziffern der Schrift. Die Ziffern regelt P2. | bestätigt (Nutzer, Option A) | 2027-01-01 |
| P2 | Welche Arabizi-Ziffern gelten in Persisch (`fa`) innerhalb eines Wortes? | Die Tabelle der Arabisch-URS (`docs/urs/arabisch/arabisch-schema.md`, Abschnitt B): `2` ergibt ء, `3` ع, `3'` غ, `5` خ, `6` ط, `6'` ظ, `7` ح, `9` ص, `9'` ض. `8` und `4` gelten nicht. پ چ ژ گ bleiben bei `p`, `ch`, `zh`, `g` wie heute. | bestätigt (Nutzer, Option A) | 2027-01-01 |

## Offene Punkte

- Widersprüche zwischen Arabisch-URS und Code bei Arabizi `8`, `7'` und `x` (`docs/urs/arabisch/arabisch-schema.md`, Abschnitt B); sie betreffen `ar`, nicht `fa`.
- Code: Der Konverter von `fa` muss Ziffern im Wort zulassen; die Umsetzung folgt nach der URS (Issue #206).

## Quellen (Lesestand 2027-01-01)

| Quelle | Lesestand |
|---|---|
| Issue #206 | vollständig |
| `docs/urs/arabisch/arabisch-schema.md` | vollständig |
| `src/29d-perso-vowels.js`, `src/29e-arabic-b.js` | vollständig |
| `src/29-perso-arabic.js` | vollständig |
| Hilfetext zu Persisch in `index.html`, Persisch-Tests | nicht gelesen |
