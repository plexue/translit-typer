# Aufbau der Entscheidungsdateien, Entscheidungen

Hinweis (2026-12-01): Teile dieser Regeln sind durch die neue Projektanweisung abgelöst, siehe projektanweisung-neu.md in diesem Ordner.

Hinweis (2026-12-08): Der Ort `docs/urs-<version>/` in G2 und das Muster `docs/urs-1.8.2/akzente-cu*.md` in G1 sind durch `urs-ordner.md` (O1) abgelöst: Die Dateien liegen künftig in `docs/urs/<thema>/`. Der Aufbau mit bis zu drei Dateien je Thema (G1) bleibt. Der Umzug folgt `urs-ordner.md` (O5, O6).

Stand: 2026-11-29. Status: Entwurf. Bei G1 ist der Auftrag bestätigt, bei G3 der Zeitpunkt; die übrige Reichweite (G2, G4, G5) ist eine Annahme und wartet auf Bestätigung.
Auftrag des Nutzers (2026-11-29): „Übernimm bitte diese Aufteilung der Entscheidungsdateien für das gesamte repository. Das soll jetzt automatisch passieren.“ Vorausgegangen: Aufteilung von `docs/urs-1.8.2/akzente-cu.md` in drei Dateien (Commit `d9a52d7`, Branch `docs/akzente-cu`) auf Wunsch des Nutzers. Zu G3 (2026-11-29): „Erst aufteilen, wenn sie das nächste Mal verwendet werden.“
Gelesen am 2026-11-29: `docs/urs-allgemein/todo-struktur.md` (Blob `a268ffa`), der Ordner `docs/urs-1.8.2/` und die drei Dateien von `akzente-cu`. Nicht gelesen: `docs/urs-1.8.1/`, `docs/urs-1.8.5/` und die Entscheidungsdatei auf dem Branch `docs/todo-1-8-4-akzente`.

## Entscheidungen

| Nr. | Frage | Antwort | Status | Datum |
|-----|-------|---------|--------|-------|
| G1 | Wie sind Entscheidungsdateien aufgebaut? | Pro Thema bis zu drei Dateien: `<thema>.md` (Kopf, Ist-Stand, Entscheidungen E1 bis En, noch zu lesende Quellen, offene Punkte), `<thema>-zeichenliste.md` (Tabellen von Zeichen, Codepoints und Zuordnungen; nur wenn das Thema Zeichen betrifft) und `<thema>-fragen.md` (Fragen mit Vorschlag und Status sowie bekannte Prüfungen). Muster: `docs/urs-1.8.2/akzente-cu*.md` | bestätigt (Auftrag), Einzelheiten Annahme | 2026-11-29 |
| G2 | Wo gilt die Regel? | Annahme: für alle Entscheidungsdateien im Repository, also `docs/urs-<version>/` und `docs/urs-allgemein/`. Kleine Dateien ohne Fragen und ohne Zeichenliste bleiben eine Datei | Annahme, nicht bestätigt | 2026-11-29 |
| G3 | Gilt sie für bestehende Dateien? | Nicht rückwirkend auf einmal. Neue Entscheidungsdateien werden von Anfang an so angelegt; eine bestehende Datei wird aufgeteilt, wenn sie das nächste Mal verwendet wird (Wortlaut des Nutzers). Annahme zur Auslegung von „verwendet“: Die Datei wird als Arbeitsgrundlage gebraucht, zum Beispiel zum Ändern oder als Quelle für eine Entscheidung; nur gelesen, um etwas nachzuschlagen, löst die Aufteilung nicht aus | Zeitpunkt bestätigt, Auslegung Annahme | 2026-11-29 |
| G4 | Wie wird aufgeteilt? | Pfad der Hauptdatei bleibt `<thema>.md`, damit bestehende Verweise gültig bleiben. Vor dem Aufteilen werden die Verweise gesucht und gemeldet. Der Inhalt wird wörtlich übernommen; geändert werden nur Verweise wie „unten“ auf die neuen Dateien. Danach prüft Perplexity den Diff (`additions` und `deletions`) | Annahme, nicht bestätigt | 2026-11-29 |
| G5 | Wo stehen offene Punkte? | Nur in der Hauptdatei und in der Plan-Datei der Version (Regel „jeder Punkt steht an genau einem Ort“); die Nebendateien enthalten keine eigenen offenen Punkte | Annahme, nicht bestätigt | 2026-11-29 |

## Noch nicht aufgeteilt (Stand 2026-11-29)

- `docs/urs-1.8.1/` und `docs/urs-1.8.5/varianten.md`: nicht gelesen, Zustand unbekannt; werden nach G3 aufgeteilt, wenn sie das nächste Mal verwendet werden.
- `docs/urs-1.8.4/akzent-slawisch.md` (Branch `docs/todo-1-8-4-akzente`): enthält Entscheidungen und Fragen in einer Datei; wird nach G3 aufgeteilt, wenn sie das nächste Mal verwendet wird.
- `docs/urs-allgemein/todo-struktur.md`: enthält nur Entscheidungen, Zielstruktur und Umsetzung (6453 Byte); bleibt nach G2 eine Datei.

## Hinweis zur Projektanweisung

Diese Datei hält die Regel im Repository fest. Die Projektanweisung selbst (Abschnitt „Entscheidungen wegschreiben“) kann Perplexity nicht ändern; wer die Regel dort auch verankern will, ergänzt sie dort.

## Offene Punkte

- G2, G4 und G5 bestätigen oder anpassen; die Auslegung von „verwendet“ bei G3 bestätigen.
