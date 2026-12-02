# Entscheidung: Mehrere Dateien in einem Push

Datum: 2026-12-02. Status: bestätigt (Auftrag des Nutzers im Chat: „du darfst mehrere dateien in einen push legen, wenn die dateien nicht länger als 420 zeichen sind“).

## Entscheidung

- Auf einem Branch dürfen mehrere Dateien in einen Push, wenn keine der Dateien länger als 420 Zeichen ist.
- Ist eine Datei länger, gilt weiter ein Push pro Datei.

## Unverändert

- Auf `main` nur reine Nachträge in einer Datei, mit Zustimmung.
- Mehrere Dateien auf `main` und Strukturänderungen: Branch und Pull Request.
- Vor dem Push nennt Perplexity die Dateien und die geänderten Abschnitte, nach dem Push Datei, Branch und Commit-ID.

## Offen

- Gezählt wird nicht festgelegt: Zeichen der fertigen Datei oder des Inhalts im Push (Annahme: der fertigen Datei).
