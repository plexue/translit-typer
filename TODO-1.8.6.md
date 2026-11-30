# Arbeitsstand Version 1.8.6 (Entwurf)

Diese Datei ist die Detailfassung des Plans für Version 1.8.6. Entscheidungen: `docs/entscheidungen-1.8.6/nko.md`, Zeichenliste: `docs/entscheidungen-1.8.6/nko-zeichenliste.md`.

Stand: 30.11.2026. Status: Entwurf. Bestätigt: N'Ko wird in einer Patch-Version vervollständigt (Nummer 1.8.6, Branch `fix/nko-vollstaendig`). Eingabekürzel E5 bis E9 bestätigt; E6 und E7 nach Prüfung beibehalten (Tilde, Trema); E10 neu gefasst und bestätigt; E11 und E12 bestätigt; E13 und E14 (Zusatzzeichen, Ordinalzahlen) in der Aufnahme bestätigt.

## Ziel

N'Ko (`nko`) deckt die Zeichen des Unicode-Blocks U+07C0 bis U+07FF ab, soweit sie sich sinnvoll eingeben lassen.

## Offene Punkte

- [ ] Kürzel für die Zusatzzeichen U+2E1C, U+2E1D, U+FD3E, U+FD3F und U+060C festlegen (E13, Nutzer).
- [ ] Eingabe für die Nasalierung ߲ auf Ziffern festlegen (E14, Nutzer).
- [ ] Noch zu lesen: das N'Ko-Beispiel in `src/36-examples-a.js`, die N'Ko-Zeile in `tests/golden.json`, Schriftart-Eintrag in `index.html` und `style.css`, Schemaübersicht in `script.js`, r12a (Abruf scheiterte); Kollisionen der Kürzel mit der bestehenden Eingabe prüfen.
- [ ] Hinweistext von `nko` in `src/37-notes-a.js` um E5 bis E9 (und E13, E14) ergänzen; Höchstlänge 450 Zeichen, hart 700 laut `tests/notes-short.test.js`.
- [ ] Neue Testdatei `tests/nko.test.js` anlegen (Name ist frei, Datei fehlt bisher).
- [ ] Umsetzung in `src/09-nko.js` (Code, braucht eigene Bestätigung), danach `npm run build`, `npm run check`, `npm test`. `z` bleibt ߖ (E12); Tilde und Trema bleiben wie in E6 und E7.
- [ ] `tests/golden.json` nur mit `npm run golden` ändern: Erwartet ist eine Abweichung in der N'Ko-Zeile bei der Testeingabe „Äpfel öl über ß“ (E10); danach `git diff --numstat` prüfen, nur die N'Ko-Zeile darf sich ändern, und die Änderung in `CHANGES.md` vermerken.
- [ ] Zeile für 1.8.6 in der Tabelle „Versionen“ von `TODO.md` eintragen (nicht in diesem Branch, weil PR #25 und PR #26 `TODO.md` ändern).
