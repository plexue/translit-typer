# Ordnerstruktur der URS

Datum: 2026-12-08. Status: siehe Tabelle.

Auftrag des Nutzers (2026-12-08): „Die URS-x.x.x Ordner sollen so schnell wie möglich weg.“ Vorausgegangen: Vorschlag, die Versionstrennung aufzulösen (Nutzer: „Ware es nicht sinnvoller, die Versionstrennung der URS aufzulösen?“). Zu den abgeschlossenen Versionen (Nutzer, 2026-12-08): „Mit umziehen.“

Gelesen am 2026-12-08 (Stand `main` 633281fb): `docs/urs-allgemein/` (Auflistung), `urs-ablage.md`, `urs-benennung.md`, `branch-pro-version.md`, `urs-dateien.md` (vollständig); die Auflistungen aller 13 Ordner `docs/urs-x.y.z/` (93 Dateien: 1.8.1 2, 1.8.2 13, 1.8.3 8, 1.8.4 29, 1.8.5 10, 1.8.6 11, 1.8.8 5, 1.9.0 6, 1.9.9 3, 2.0.0 1, 2.3.0 1, 2.4.0 1, 2.5.0 3). Nicht gelesen: der Inhalt der Dateien in diesen Ordnern (außer den in anderen URS-Dateien genannten), Tests, `engine.js`, `src/`.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| O1 | Wo liegt die URS? | `docs/urs/<thema>/` mit bis zu drei Dateien: `<thema>.md`, `<thema>-zeichenliste.md`, `<thema>-fragen.md`. Kein Versionsordner. | bestätigt (Auftrag) | 2026-12-08 |
| O2 | Wie heißt der Ordner einer Schrift? | Er ergibt sich aus Sprache und gegebenenfalls Schrift, zum Beispiel `uigurisch-arabisch`, und ist nicht an die Hilfeseite gebunden. Hilfeseite und Schema-ID (`ugar`) stehen im Kopf von `<thema>.md`. | Entwurf | 2026-12-11 |
| O3 | Wo steht der Versionsbezug? | In der Issue-Nummer im Kopf, im Meilenstein sowie in Datum und Status je Eintrag. Nicht im Pfad. | Annahme | 2026-12-08 |
| O4 | Was geschieht mit versionsgebundenen Dateien (`umfang.md`, `release.md`, `TODO-x.x.x.md`, Zuschnitte, Runden, Zuordnungen, Fälligkeit)? | Umfang und Fälligkeit stehen im Meilenstein, Zuordnungen im Issue, der Rest wandert nach Thema. Jede Datei wird einzeln entschieden. | Annahme | 2026-12-08 |
| O5 | Reihenfolge des Umzugs? | So schnell wie möglich, alle 13 Versionsordner. Nach Version aufsteigend ab 1.8.1. Ein Branch und PR je Versionsordner. | Annahme | 2026-12-08 |
| O6 | Wie läuft ein Umzug ab? | Vorher werden Verweise gesucht und gemeldet (README, NOTICE, CHANGES, Code, Tests, `.github/pull_request_template.md`, Kommentare in `engine.js` und `src/`). Inhalt wörtlich, nur Verweise werden angepasst. Die alte Datei wird einzeln bestätigt gelöscht. `CHANGES.md` bleibt unverändert (U5 in `urs-benennung.md`); seine Pfadverweise auf `docs/urs-x.y.z/` zeigen danach auf Alt-Pfade. | Annahme | 2026-12-08 |
| O7 | Abgeschlossene Versionen (1.8.1 bis 1.8.3)? | Ziehen mit um, wie die offenen. | bestätigt (Nutzer) | 2026-12-08 |
| O8 | Was wird abgelöst? | `branch-pro-version.md` Regel 3 (`docs/urs-x.y.z/`) und `urs-dateien.md` G1 (Muster unter `docs/urs-1.8.2/`). Sie bekommen einen Hinweis auf O1. | Annahme | 2026-12-08 |
| O9 | Was gilt bei gleichen Dateinamen und bei einem Thema in mehreren Versionen? | Gleiche Namen (`entscheidungen.md` in 1.8.4, 2.3.0, 2.5.0) werden beim Umzug nach Thema getrennt. Liegt ein Thema in mehreren Versionen (Griechisch, Akzente, Armi), wird es erst beim Umzug der jeweils ersten Version zusammengeführt; die Zusammenführung ist eine eigene Entscheidung und wird vorher gezeigt. | Annahme | 2026-12-08 |

## Offene Punkte

- Reihenfolge und Zusammenführung der Mehrfach-Themen (O9) je Thema bestätigen.
- Ob `engine.js` und `src/` Pfade auf `docs/urs-x.y.z/` in Kommentaren tragen: nach U3 in `urs-benennung.md` ja; nicht erneut geprüft.
