# Äthiopische Schriften (Ge'ez-Schrift, Fidäl)

Region: Afrika
Schriftgruppe: Nordafrika und Äthiopien
Bezug: Issue #53, Meilenstein 1.9.8, Schemaliste Nr. 189 (`gez`)

## Ist-Stand

Datum: 2026-12-31. Status: Entwurf.
- In der Schemaliste steht das Schema `gez` als "Ge'ez (Amharisch/Tigrinya)".
- Eine Schemadatei `gez.json` in `src/schemes/` gibt es nicht.
- Der Code des Schemas `gez` ist nicht gelesen.
- Ein Ordner docs/urs/aethiopisch existierte bisher nicht.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| AE1 | Welche Sprachen unterstützt der Editor außer Ge'ez? | Stufe 1: Amharisch und Tigrinya. Stufe 2: Tigre und Bilen (Blin). | bestätigt (Nutzer, Option B) | 2026-12-31 |
| AE2 | Oromo? | Nicht im Umfang. Oromo wird seit 1991 lateinisch geschrieben. | Annahme | 2026-12-31 |

## Hinweise

- Unicode-Blöcke: Ethiopic U+1200-U+137F, Ethiopic Supplement U+1380-U+139F, Ethiopic Extended U+2D80-U+2DDF, Ethiopic Extended-A U+AB00-U+AB2F, Ethiopic Extended-B U+1E7E0-U+1E7FF.
- Quellen: Unicode, Kapitel 19.1; Wikipedia (de), Äthiopische Schrift.

## Offene Punkte

- Harari, Argobba, Gurage-Sprachen (Inor, Mesqan, Sebatbeit, Soddo) und Me'en: Aufnahme offen.
- Aufbau des vorhandenen Schemas `gez` und Wiederverwendung für Amharisch und Tigrinya: nicht geprüft (Issue #53).
- Zeichenliste und Eingabekonventionen je Sprache: noch nicht erstellt.
