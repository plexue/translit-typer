# Arbeitsstand Version 1.8.6 (Entwurf)

Diese Datei ist die Detailfassung des Plans für Version 1.8.6. Entscheidungen: `docs/entscheidungen-1.8.6/nko.md`, Zeichenliste: `docs/entscheidungen-1.8.6/nko-zeichenliste.md`.

Stand: 30.11.2026. Status: Entwurf. Bestätigt: N'Ko wird in einer Patch-Version vervollständigt (Nummer 1.8.6, Branch `fix/nko-vollstaendig`). Eingabekürzel E5 bis E9 bestätigt; E10 bis E12 bestätigt; E13 und E14 (Zusatzzeichen, Ordinalzahlen) in der Aufnahme bestätigt.

## Ziel

N'Ko (`nko`) deckt die Zeichen des Unicode-Blocks U+07C0 bis U+07FF ab, soweit sie sich sinnvoll eingeben lassen.

## Offene Punkte

- [ ] Quellen lesen (E11, erlaubt): Unicode-Block N'Ko, Wikipedia, r12a; die Kürzel dagegen prüfen (nicht gelesen).
- [ ] Hinweis, Beispiel, Tests, `tests/golden.json`, Schriftart und Schemaübersicht von `nko` lesen (nicht gelesen); Kollisionen der Kürzel mit der bestehenden Eingabe prüfen.
- [ ] Kürzel für die Zusatzzeichen U+2E1C, U+2E1D, U+FD3E, U+FD3F und U+060C festlegen (E13, Nutzer).
- [ ] Eingabe für die Nasalierung ߲ auf Ziffern festlegen (E14, Nutzer).
- [ ] Umsetzung in `src/09-nko.js` (Code, braucht eigene Bestätigung), danach `npm run build`, `npm run check`, `npm test`. Bestehende N'Ko-Ausgabe bleibt unverändert (E10), `z` bleibt ߖ (E12).
- [ ] `tests/golden.json` nur mit `npm run golden` ändern, danach `git diff --numstat` prüfen (keine gelöschten Zeilen, nur neue `nko`-Zeilen).
- [ ] Zeile für 1.8.6 in der Tabelle „Versionen“ von `TODO.md` eintragen (nicht in diesem Branch, weil PR #25 und PR #26 `TODO.md` ändern).
