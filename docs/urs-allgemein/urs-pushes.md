# Entscheidung: Entscheidungspushes ohne Rückfrage

Hinweis (2026-12-01): Teile dieser Regeln sind durch die neue Projektanweisung abgelöst, siehe projektanweisung-neu.md in diesem Ordner.

Hinweis (2026-12-05): Die Ausnahme „direkt auf main nur reine Nachträge in einer Datei“ entfällt, es gibt keinen Push auf main (V3 in projektanweisung-entwurf-v2.md, bestätigt 2026-12-02). Entscheidungspushes ohne Rückfrage gelten weiter für docs/urs-*/ auf Branches. Für TODO.md, DONE.md und TODO-x.x.x.md entfallen sie (P10 in projektanweisung-neu.md, Entwurf). Bei Widerspruch gilt die Projektanweisung.

Datum: 30.11.2026. Status: bestätigt (Auftrag des Nutzers im Chat: „Ich möchte entscheidungspushes in Zukunft nicht bestätigen“).

## Entscheidung

- Pushes von Entscheidungsdateien (`docs/urs-*/`) und der dazugehörigen Nachträge in `TODO.md`, `DONE.md` und `TODO-x.x.x.md` erfolgen ohne Rückfrage im Chat, wenn der Nutzer die Entscheidung im Chat gegeben hat.
- Vor dem Push nennt Perplexity, welche Abschnitte sich ändern und welche wörtlich bleiben. Nach dem Push meldet sie Datei, Branch und Commit-ID.
- Ziel bleibt ein Branch; direkt auf `main` nur reine Nachträge in einer Datei (Regel aus den Projektanweisungen).

## Gilt nicht für

- Code, Tests, Konfiguration, Pull Requests, Merge, Tags und Releases. Sie brauchen weiter eine eigene Bestätigung.
- `CHANGES.md`: Der Eintragstext braucht weiter die Bestätigung des Nutzers.
- Inhalte, die vom Zugestimmten abweichen (neue oder gestrichene Punkte, andere Struktur): Perplexity zeigt sie vorher.

## Einschränkung (technisch)

- Der GitHub-Connector verlangt für Schreibzugriffe eine eigene Freigabe, die unabhängig von dieser Regel erscheint. Sie lässt sich nur in den Connector-Einstellungen ändern.
