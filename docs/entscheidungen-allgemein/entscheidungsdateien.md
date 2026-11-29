# Aufbau der Entscheidungsdateien, Entscheidungen

Stand: 2026-11-29. Status: Entwurf. Bei G1 ist der Auftrag bestätigt; die Reichweite (G2 bis G5) ist eine Annahme und wartet auf Bestätigung.
Auftrag des Nutzers (2026-11-29): „Übernimm bitte diese Aufteilung der Entscheidungsdateien für das gesamte repository. Das soll jetzt automatisch passieren.“ Vorausgegangen: Aufteilung von `docs/entscheidungen-1.8.2/akzente-cu.md` in drei Dateien (Commit `d9a52d7`, Branch `docs/akzente-cu`) auf Wunsch des Nutzers.
Gelesen am 2026-11-29: `docs/entscheidungen-allgemein/todo-struktur.md` (Blob `a268ffa`), der Ordner `docs/entscheidungen-1.8.2/` und die drei Dateien von `akzente-cu`. Nicht gelesen: `docs/entscheidungen-1.8.1/`, `docs/entscheidungen-1.8.5/` und die Entscheidungsdatei auf dem Branch `docs/todo-1-8-4-akzente`.

## Entscheidungen

| Nr. | Frage | Antwort | Status | Datum |
|-----|-------|---------|--------|-------|
| G1 | Wie sind Entscheidungsdateien aufgebaut? | Pro Thema bis zu drei Dateien: `<thema>.md` (Kopf, Ist-Stand, Entscheidungen E1 bis En, noch zu lesende Quellen, offene Punkte), `<thema>-zeichenliste.md` (Tabellen von Zeichen, Codepoints und Zuordnungen; nur wenn das Thema Zeichen betrifft) und `<thema>-fragen.md` (Fragen mit Vorschlag und Status sowie bekannte Prüfungen). Muster: `docs/entscheidungen-1.8.2/akzente-cu*.md` | bestätigt (Auftrag), Einzelheiten Annahme | 2026-11-29 |
| G2 | Wo gilt die Regel? | Annahme: für alle Entscheidungsdateien im Repository, also `docs/entscheidungen-<version>/` und `docs/entscheidungen-allgemein/`. Kleine Dateien ohne Fragen und ohne Zeichenliste bleiben eine Datei | Annahme, nicht bestätigt | 2026-11-29 |
| G3 | Gilt sie für bestehende Dateien? | Annahme: nicht rückwirkend auf einmal. Neue Entscheidungsdateien werden von Anfang an so angelegt; eine bestehende Datei wird aufgeteilt, bevor sie das nächste Mal geändert wird | Annahme, nicht bestätigt | 2026-11-29 |
| G4 | Wie wird aufgeteilt? | Pfad der Hauptdatei bleibt `<thema>.md`, damit bestehende Verweise gültig bleiben. Vor dem Aufteilen werden die Verweise gesucht und gemeldet. Der Inhalt wird wörtlich übernommen; geändert werden nur Verweise wie „unten“ auf die neuen Dateien. Danach prüft Perplexity den Diff (`additions` und `deletions`) | Annahme, nicht bestätigt | 2026-11-29 |
| G5 | Wo stehen offene Punkte? | Nur in der Hauptdatei und in der Plan-Datei der Version (Regel „jeder Punkt steht an genau einem Ort“); die Nebendateien enthalten keine eigenen offenen Punkte | Annahme, nicht bestätigt | 2026-11-29 |

## Noch nicht aufgeteilt (Stand 2026-11-29)

- `docs/entscheidungen-1.8.1/` und `docs/entscheidungen-1.8.5/varianten.md`: nicht gelesen, Zustand unbekannt.
- `docs/entscheidungen-1.8.4/akzent-slawisch.md` (Branch `docs/todo-1-8-4-akzente`): enthält Entscheidungen und Fragen in einer Datei; wird nach G3 beim nächsten Ändern aufgeteilt.
- `docs/entscheidungen-allgemein/todo-struktur.md`: enthält nur Entscheidungen, Zielstruktur und Umsetzung (6453 Byte); bleibt nach G2 eine Datei.

## Hinweis zur Projektanweisung

Diese Datei hält die Regel im Repository fest. Die Projektanweisung selbst (Abschnitt „Entscheidungen wegschreiben“) kann Perplexity nicht ändern; wer die Regel dort auch verankern will, ergänzt sie dort.

## Offene Punkte

- G2 bis G5 bestätigen oder anpassen.
- Entscheiden, ob die vorhandenen Dateien aus der Liste oben jetzt oder erst beim nächsten Ändern aufgeteilt werden.
