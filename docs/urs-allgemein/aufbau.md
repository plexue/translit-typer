# Aufbau der URS

Stand: 2026-12-13. Status: je Eintrag. Es gilt die Projektanweisung; wo sie schweigt, gilt diese Datei. Ersetzt `urs-dateien.md` (G1), `urs-ordner.md` (O1 bis O9), `urs-ablage.md` (A1 bis A4) und `urs-benennung.md` (U4, U5). Kennungen: siehe `README.md`.

## Regeln

| Nr. | Frage | Regel | Status | Datum |
|---|---|---|---|---|
| AU-G1 | Wie ist ein Thema aufgebaut? | Pro Thema bis zu drei Dateien: `<thema>.md` (Kopf, Ist-Stand, Entscheidungen, Hinweise, offene Punkte), `<thema>-zeichenliste.md` (nur bei Zeichen), `<thema>-fragen.md`. Kleine Themen eine Datei. | bestätigt (Auftrag; Projektanweisung 2026-12-09) | 2026-11-29 |
| AU-O1 | Wo liegt die URS? | `docs/urs/<thema>/`, kein Versionsordner. | bestätigt (Auftrag) | 2026-12-08 |
| AU-O2 | Wie heißt der Ordner einer Sprache? | Der Ordner heißt nach der Sprache, ohne Schrift, zum Beispiel `uigurisch`, und ist nicht an die Hilfeseite gebunden. Varianten (ZL-B9) liegen als Abschnitte in der Zeichenliste derselben Sprache. Hilfeseite und Schema-Ids (zum Beispiel `ug` und `ugar`) stehen im Kopf von `<thema>.md`. Bestehende Ordner mit Schrift im Namen (zum Beispiel `krimtatarisch-kyrillisch`) werden beim Zusammenführen umbenannt (AU-O9). | bestätigt (Nutzer, Option A, 2026-12-13); Zuordnung der Ids: Annahme; Beispiel angepasst: Nutzerauftrag, 2026-12-13 | 2026-12-13 |
| AU-O3 | Wo steht der Versionsbezug? | In der Issue-Nummer im Kopf, im Meilenstein sowie in Datum und Status je Eintrag. Nicht im Pfad. | Annahme | 2026-12-08 |
| AU-O4 | Was geschieht mit versionsgebundenen Dateien (`umfang.md`, `release.md`, `TODO-x.x.x.md`, Zuschnitte, Runden, Zuordnungen, Fälligkeit)? | Umfang und Fälligkeit stehen im Meilenstein, Zuordnungen im Issue, der Rest wandert nach Thema. Jede Datei wird einzeln entschieden. | Annahme | 2026-12-08 |
| AU-O5 | Reihenfolge des Umzugs? | So schnell wie möglich, alle Versionsordner `docs/urs-x.y.z/`, nach Version aufsteigend. Ein Branch und PR je Versionsordner. | Annahme (Zahl und Anfang gestrichen: Nutzerauftrag, 2026-12-13) | 2026-12-13 |
| AU-O6 | Wie läuft ein Umzug ab? | Vorher werden Verweise gesucht und gemeldet (README, NOTICE, CHANGES, Code, Tests, `.github/pull_request_template.md`, Kommentare in `engine.js` und `src/`). Für die Bereinigung gilt die Projektanweisung, Abschnitt „URS aktuell halten“. Vor dem Entfernen eines Abschnitts werden seine weiterhin gültigen Anforderungen an den aktuellen Regelort übernommen und betroffene Verweise geprüft. Überholte Arbeitsstände, erledigte Fragen und abgelöste Festlegungen werden entfernt, nicht archiviert. Die alte Datei wird einzeln bestätigt gelöscht. `CHANGES.md` bleibt unverändert (AU-U5); seine Pfadverweise auf `docs/urs-x.y.z/` zeigen danach auf Alt-Pfade. | Annahme | 2026-12-08 |
| AU-O7 | Gilt der Umzug auch für abgeschlossene Versionen (1.8.1 bis 1.8.3)? | Ja. | bestätigt (Nutzer) | 2026-12-08 |
| AU-O9 | Gleiche Dateinamen und ein Thema in mehreren Versionen? | Gleiche Namen (`entscheidungen.md` in 1.8.4, 2.3.0, 2.5.0) werden beim Umzug nach Thema getrennt. Liegt ein Thema in mehreren Versionen (Griechisch, Akzente, Armi), wird es beim Umzug der jeweils ersten Version zusammengeführt; die Zusammenführung ist eine eigene Entscheidung und wird vorher gezeigt. | Annahme | 2026-12-08 |
| AU-A | Was kommt nach `docs/`, was darf im Issue oder PR bleiben? | Siehe Projektanweisung, Abschnitt "Entscheidungen" (früher A1 bis A4, bestätigt 2026-12-02). | bestätigt (Projektanweisung) | 2026-12-12 |
| AU-U4 | Das Wort "Entscheidung" im Fließtext? | Bleibt in Fließtext, Überschriften und Kennungen vorerst unverändert. | bestätigt (Nutzer: Option a) | 2026-12-02 |
| AU-U5 | Historische Dateien? | `CHANGES.md`, `DONE.md` und `TODO-x.x.x.md` bleiben unverändert; Verweise dort zeigen auf alte Namen. | bestätigt (Nutzer: Option a) | 2026-12-02 |

Die Nummer AU-O8 wird nicht vergeben; die Nummern bleiben unverändert.

## Offene Punkte

- AU-O9: Reihenfolge und Zusammenführung der Mehrfach-Themen je Thema bestätigen.
- Ob `engine.js` und `src/` Pfade auf `docs/urs-x.y.z/` in Kommentaren tragen: nach dem Umbenennen der Dateien ja; nicht erneut geprüft.
