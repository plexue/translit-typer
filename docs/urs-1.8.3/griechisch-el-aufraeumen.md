# Griechisch (el): alte Einträge aufräumen

Datum: 2026-12-02. Status: siehe Einträge. Bezug: Issue #106.

## Entscheidungen

- G1: Issue #106 wird in Version 1.8.3 umgesetzt, nicht in der Korrekturrunde nach 2.0.0. Entscheidung des Nutzers am 2026-12-02 (Option a). Status: bestätigt am 2026-12-02.
- G2: Umfang: Der Eintrag `el` in `EXAMPLES` (`src/36-examples-a.js`) und der Eintrag `el` in `NOTES` (`src/37-notes-a.js`) werden entfernt. `src/39s-el-texts.js` bleibt unverändert. Keine Verhaltensänderung, weil `39s` die alten Einträge überschreibt (aus dem Code abgeleitet, nicht getestet). Entscheidung des Nutzers am 2026-12-02 („Mach es direkt in einem PR mit der Doku“). Status: bestätigt am 2026-12-02.
- G3: Prüfung: `engine.js` wird mit `npm run build` neu gebaut, `npm run check` und `npm test` laufen lokal, `tests/golden.json` darf sich nicht ändern. Ein Test, der auf die alten Texte zugreift, ist nicht gelesen. Status: bestätigt am 2026-12-02.
- G4: Doku und Code von #106 kommen in einen Pull Request. Entscheidung des Nutzers am 2026-12-02. Status: bestätigt am 2026-12-02.
