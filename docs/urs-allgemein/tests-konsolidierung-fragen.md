# Tests konsolidieren: Fragen

Stand: 2026-12-06 | Status: offen

## Quellenstatus

- vollständig gelesen: alle `tests/*.test.js` (52, davon `serbisch-makedonisch` auf Branch und `main`), `tests/_helpers.js`, `tools/make-golden.js`, `package.json`.
- nicht gelesen: `tests/golden.json`, `tools/build-engine.js`, README.md, NOTICE.md, CHANGES.md, die Dateien in `docs/urs-allgemein/` (nur Namen), insbesondere `urs-ascii-test.md`, `urs-benennung.md`, `urs-dateien.md`, `urs-beispiele.md`, `schema-grundsaetze.md`.
- Widersprüche zwischen Quellen: noch nicht prüfbar, weil die genannten Dateien fehlen. Die Prüfung steht vor Frage 1.

## Fragen

1. Gelten die Regeln aus `urs-benennung.md` und `urs-dateien.md` auch für Testdateien? (Status: offen, erst nach dem Lesen.)
2. Sind feste Größen wie 45 (Batak) oder 400 (Xiao'erjing) gewollte Vertragswerte?
3. Ist `golden.json` die Referenz für Beispielausgaben? Dann entfallen die festen Beispielassertions in den Schriftdateien.
4. Gilt in `tests/` weiter `\uXXXX`, oder darf Klartext stehen? Die Zeichenregel nimmt `tests/` vom ASCII-Test aus.
5. Soll der Dateiname die Schema-ID, den Schriftnamen oder beides tragen?
6. Sind Unterordner in `tests/` gewünscht? Der Lauf über das Verzeichnis funktioniert mit Node v26.14.0 (gemessen). Mit Unterordnern ist er nicht geprüft.
7. Läuft das Thema ohne Version als Issue (`technik`, `perplexity`), oder braucht es einen Meilenstein? Eine neue Version braucht mindestens zwei konkrete Issues.
