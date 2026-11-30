# Arbeitsstand Version 1.8.6 (Entwurf)

Diese Datei ist die Detailfassung des Plans für Version 1.8.6. Entscheidungen: `docs/entscheidungen-1.8.6/nko.md`, Zeichenliste: `docs/entscheidungen-1.8.6/nko-zeichenliste.md`.

Stand: 30.11.2026. Status: Entwurf. Bestätigt: N'Ko wird in einer Patch-Version vervollständigt (Nummer 1.8.6, Branch `fix/nko-vollstaendig`). Eingabekürzel E5 bis E7 bestätigt, E8 und E9 als Annahme.

## Ziel

N'Ko (`nko`) deckt die Zeichen des Unicode-Blocks U+07C0 bis U+07FF ab, soweit sie sich sinnvoll eingeben lassen.

## Offene Punkte

- [ ] E8 und E9 bestätigen (Tonapostrophe `+h` und `+l`; Symbole mit Präfix `+`; Lesart des Nutzers ist Annahme).
- [ ] E10 beantworten: Dürfen neue Kürzel die bestehende Ausgabe nicht ändern (nur neue Zeilen in `tests/golden.json`)?
- [ ] E11 beantworten: Quellen lesen (Unicode-Block N'Ko, Wikipedia, r12a) und die Kürzel dagegen prüfen (nicht gelesen).
- [ ] E12 beantworten: `z` bei `j` belassen oder ändern.
- [ ] Hinweis, Beispiel, Tests, `tests/golden.json`, Schriftart und Schemaübersicht von `nko` lesen (nicht gelesen); Kollisionen der Kürzel mit der bestehenden Eingabe prüfen.
- [ ] Umsetzung in `src/09-nko.js` (Code, braucht eigene Bestätigung), danach `npm run build`, `npm run check`, `npm test`.
- [ ] `tests/golden.json` nur mit `npm run golden` ändern, danach `git diff --numstat` prüfen (keine gelöschten Zeilen).
- [ ] Zeile für 1.8.6 in der Tabelle „Versionen“ von `TODO.md` eintragen (nicht in diesem Branch, weil PR #25 und PR #26 `TODO.md` ändern).
