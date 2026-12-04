# Entscheidung: Mehrere Dateien in einem Push

Hinweis (2026-12-05): Teile dieser Regeln sind durch die Projektanweisung abgelöst, siehe projektanweisung-entwurf-v2.md in diesem Ordner (V3 und V4, bestätigt 2026-12-02). Die Grenze von 420 Zeichen und die Regel „ein Push pro Datei“ entfallen; mehrere Dateien desselben Themas dürfen auf einem Branch in einen Push. Die Ausnahme „auf main nur reine Nachträge in einer Datei“ entfällt, es gibt keinen Push auf main. Bei Widerspruch gilt die Projektanweisung.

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
