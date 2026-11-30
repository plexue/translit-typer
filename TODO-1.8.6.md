# Arbeitsstand Version 1.8.6 (Entwurf)

Diese Datei ist die Detailfassung des Plans für Version 1.8.6. Entscheidungen: `docs/entscheidungen-1.8.6/nko.md`, Zeichenliste: `docs/entscheidungen-1.8.6/nko-zeichenliste.md`.

Stand: 30.11.2026. Status: Entwurf. Bestätigt: N'Ko wird in einer Patch-Version vervollständigt (Nummer 1.8.6, Branch `fix/nko-vollstaendig`). Eingabekürzel E5 bis E9, E13 (Option A) und E14 bestätigt; E6 und E7 nach Prüfung beibehalten (Tilde, Trema); E10 neu gefasst und bestätigt; E11 (Lesen noch offen) und E12 bestätigt. Alle Entscheidungsfragen sind beantwortet.

## Ziel

N'Ko (`nko`) deckt die Zeichen des Unicode-Blocks U+07C0 bis U+07FF ab, soweit sie sich sinnvoll eingeben lassen.

## Offene Punkte

- [ ] Quellen noch einmal lesen (E11): Unicode-Code-Chart U+07C0 bis U+07FF, Unicode-Kapitel 19 (N'Ko), Wikipedia „N'Ko script“, r12a. Die bisherigen Abrufe waren gekürzt. Dabei belegen oder streichen: Verwendung von U+FD3E, U+FD3F und U+060C bei N'Ko (E13), Regel für Ordinalzahlen (E14), Tonzuordnung (E6).
- [ ] Noch zu lesen: das N'Ko-Beispiel in `src/36-examples-a.js`, die N'Ko-Zeile in `tests/golden.json`, Schriftart-Eintrag in `index.html` und `style.css`, Schemaübersicht in `script.js`; Kollisionen der Kürzel mit der bestehenden Eingabe prüfen.
- [ ] Darstellung von U+FD3E und U+FD3F in der rtl-Ausgabe prüfen (Spiegelung, Schriftart).
- [ ] Hinweistext von `nko` in `src/37-notes-a.js` um E5 bis E9, E13 und E14 ergänzen; Höchstlänge 450 Zeichen, hart 700 laut `tests/notes-short.test.js`.
- [ ] Neue Testdatei `tests/nko.test.js` anlegen (Name ist frei, Datei fehlt bisher).
- [ ] Umsetzung in `src/09-nko.js` (Code, braucht eigene Bestätigung), danach `npm run build`, `npm run check`, `npm test`. `z` bleibt ߖ (E12); Tilde und Trema bleiben wie in E6 und E7.
- [ ] `tests/golden.json` nur mit `npm run golden` ändern: Erwartet ist eine Abweichung in der N'Ko-Zeile bei der Testeingabe „Äpfel öl über ß“ (E10); danach `git diff --numstat` prüfen, nur die N'Ko-Zeile darf sich ändern, und die Änderung in `CHANGES.md` vermerken.
- [ ] Zeile für 1.8.6 in der Tabelle „Versionen“ von `TODO.md` eintragen (nicht in diesem Branch, weil PR #25 und PR #26 `TODO.md` ändern).
- [ ] Südselkupisch als Variante von `sel` (Auftrag des Nutzers am 30.11.2026, Entscheidungen S13 bis S15 in `docs/entscheidungen-1.8.2/selkupisch-runde-3.md`): zuerst Schoschkupisch (1999), danach Ket und Narym (Annahme zur Reihenfolge). Voraussetzung ist der Umbau auf `variantOf` aus Version 1.8.5 (D7 und D10, in `TODO-1.8.5.md`, nicht umgesetzt). Vor dem Bauen: Zeichenliste der Variante gegen die Quelle prüfen, ID des Südschemas auf Existenz prüfen, Eingaben festlegen. Annahme: Der Umfang neben N'Ko in 1.8.6 ist noch zu bestätigen.
