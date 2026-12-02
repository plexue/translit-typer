# ASCII-Regel und Test: Entscheidungen (Nachtrag zu V6)

Datum: 2026-12-02. Status je Eintrag. Ergänzt den Abschnitt V6 in `projektanweisung-entwurf-v2.md` (bleibt unverändert). Wo beide Texte abweichen, gilt diese Datei.

## Ausnahme für tests/ und tools/

- Status: bestätigt (Nutzer, 2026-12-02: "tests/ und tools/ sind von der ascii regel ausgenommen").
- Die Ordner `tests/` und `tools/` fallen nicht unter die Regel. Im Test stehen beide Namen in `SKIP_DIRS`.
- Ausgeschlossen sind damit `.git`, `node_modules`, `previous-versions`, `docs`, `icons`, `tests` und `tools`.
- Status: Annahme. Der Test überspringt Ordner mit diesen Namen an jeder Stelle des Verzeichnisbaums, nicht nur im Wurzelverzeichnis.

## ALTLASTEN mit Höchstzahl

- Status: bestätigt (Nutzer, 2026-12-02: "ALTLASTEN: B").
- `ALTLASTEN` ist ein Objekt: Pfad (relativ zum Wurzelverzeichnis, mit "/") und die Höchstzahl der Nicht-ASCII-Zeichen der Datei.
- Erster Test: Eine Datei schlägt fehl, wenn sie mehr Nicht-ASCII-Zeichen hat als erlaubt. Für Dateien ohne Eintrag sind es 0.
- Zweiter Test: Er meldet einen Eintrag, wenn die Datei fehlt, sauber ist oder weniger Zeichen hat als eingetragen. Die Zahl wird dann gesenkt oder der Eintrag entfernt. Die Liste kann nur kleiner werden.
- Bestand am 2026-12-02: 111 Dateien (Zählung aus dem Testlauf des Nutzers, 157 Dateien vor der Ausnahme für `tests/` und `tools/`).
- Das ersetzt in V6 die Aussage, die Zählung des Bestands sei zurückgestellt, und das Listenformat des Anhangs.

## Stand

- Der Test liegt in `tests/ascii.test.js` auf `main` (PR #177, vom Nutzer gemergt). Der Anhang "Testcode für V6" im Entwurf ist damit überholt.
- Ein Testlauf des Nutzers auf macOS wurde als erfolgreich gemeldet. Die Ausgabe liegt nicht vor.
- Sammel-Issue für die Umstellung der Bestandsdateien (V6): nicht gelesen, ob angelegt.
