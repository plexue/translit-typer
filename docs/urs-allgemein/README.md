# URS allgemein: Regeln für die URS-Dateien

Stand: 2026-12-13. Issue: #540. Status: Entwurf.

Dieser Ordner enthält die Regeln für Aufbau und Inhalt der URS. Die Themen selbst (Schriften, Tests, Beispieltexte) liegen in `docs/urs/<thema>/`.

## Vorrang

Die Projektanweisung geht den Regeln in diesem Ordner vor. Wo sie schweigt, gelten die Dateien hier. Weicht eine Datei von der Projektanweisung ab, gilt die Projektanweisung; die Abweichung wird als Issue gemeldet.

## Dateien

| Datei | Inhalt | Kennung |
|---|---|---|
| `aufbau.md` | Aufbau eines URS-Themas, Ordner `docs/urs/<thema>/`, Umzug der Versionsordner | `AU-` |
| `zeichenlisten.md` | Spalten der Zeichenlisten (neun Spalten) und Regeln für Beispiele | `ZL-` |
| `hilfe-und-schema.md` | Weg URS → Hilfeseite und Schema, Lesen der Zeichenliste durch den Generator (Spalten: `zeichenlisten.md`), Regeltypen | `HS-` |
| `eingabe-regeln.md` | Trenner `+` und `\`, Ziffern und `#`, Bestandsaufnahme | `ER-` |
| `schema-grundsaetze.md` | Grundsätze für jedes Schema (vollständig, pragmatisch) | `SG-` |
| `schema-struktur.md` | Aufbau von `src/`: Modul je Schrift, Engines getrennt, Manifest | `SS-` |

## Kennungen

- Jede Entscheidung trägt das Kürzel ihrer Datei vor der alten Nummer, zum Beispiel `ZL-Z10` (Z10 in `zeichenlisten.md`) oder `HS-W5`.
- Verweise auf Einträge anderer Dateien nennen die Kennung mit Kürzel.
- Themendateien in `docs/urs/<thema>/` behalten ihre eigenen Kennungen (E1, F2 und so weiter) und verweisen mit Dateiname.
- Jeder Eintrag trägt Datum und Status: Entwurf, bestätigt oder Annahme. "Bestätigt" gilt erst nach ausdrücklicher Bestätigung des Nutzers.

## Wohin sind die früheren Dateien gegangen?

Die früheren Dateien stehen in der Git-Historie bis zum Commit `56e65256` (`main` vor dem PR zu #540).

| Frühere Datei | Heute |
|---|---|
| `arbeitsreihenfolge-urs-code.md` | Projektanweisung, Abschnitt "Entscheidungen" |
| `branch-pro-version.md` | Projektanweisung, Abschnitte "Branches und Pushes" und "Release" |
| `done-md-aufloesen.md` | Projektanweisung, Abschnitt "Struktur" (`DONE.md` wird nicht mehr gepflegt) |
| `hilfedateien-neue-schriften.md` | `hilfe-und-schema.md` |
| `issues-fuer-grosse-punkte.md` | Projektanweisung, Abschnitt "Struktur" |
| `projektanweisung-neu.md`, `-entwurf-v2.md`, `-kuerzung.md` | Projektanweisung |
| `push-mehrere-dateien.md`, `urs-pushes.md` | Projektanweisung, Abschnitte "Branches und Pushes" und "Bestätigungen" |
| `quellenpruefung.md` | Projektanweisung, Abschnitt "Entscheidungen" (Quellen vor jeder Frage lesen) |
| `release-historie.md` | erledigt (Release 1.8.3), Git-Historie und `CHANGES.md` |
| `schemata-auftrennen.md` | erledigt (PR #88), Git-Historie |
| `schluss-sigma.md` | `docs/urs/griechisch/` |
| `tests-konsolidierung.md`, `tests-konsolidierung-fragen.md` | `docs/urs/tests/` |
| `todo-struktur.md` | erledigt, Git-Historie; Regeln stehen in der Projektanweisung |
| `trenner-plus.md`, `zahlenbehandlung.md` | `eingabe-regeln.md` |
| `urs-ablage.md`, `urs-benennung.md`, `urs-dateien.md`, `urs-ordner.md` | `aufbau.md` |
| `urs-ascii-test.md` | Projektanweisung, Abschnitt "Zeichenregel"; der Test steht in `tests/ascii.test.js` |
| `urs-beispiele.md`, `urs-zeichentabellen.md` | `zeichenlisten.md` |
| `urs-beispieltexte.md` | `docs/urs/beispieltexte/` |
| `urs-pr-labels.md` | Projektanweisung, Abschnitt "Pull Request" |
| `weg-ueber-urs.md` | `hilfe-und-schema.md` |
