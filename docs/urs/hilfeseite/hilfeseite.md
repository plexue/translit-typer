# Hilfeseite einer Schrift: Layout

Stand: 2026-12-24. Status: je Eintrag. Bezug: Issue #136 "Hilfeseiten" (Meilenstein 1.9.9). Es gilt die Projektanweisung. Quellen: `docs/urs-1.8.4/hilfedateien.md` (H6, H7, H8, H16, H18, H19), `docs/urs-allgemein/hilfe-und-schema.md` (HS-W2, HS-W8, HS-W10, HS-W14), `docs/urs-allgemein/zeichenlisten.md` (ZL-Z10). Kennungen HP-L1 bis HP-L8: vorläufig (`docs/urs-allgemein/README.md` nicht gelesen).

## Ist-Stand

- H7 (bestätigt): Seitenaufbau Kopf, Eingabetabelle, Erklärung, Hinweise, Links.
- H19 (Annahme): Die Tabelle wird zum Raster mit zwei bis drei Zeilen nebeneinander.
- H18 ist durch HS-W8 abgelöst; die Tabelle entsteht aus der Zeichenliste (HS-W2).
- Nicht gelesen: `docs/urs-1.8.4/hilfedateien-fragen.md`, `tools/build-help.js`, `help/help.css`.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| HP-L1 | Wo steht die Zeichentabelle? | In Spalte 3 rechts neben dem Text, als eigene Spalte mit eigenem Scroll. | bestätigt (Nutzer, Option A) | 2026-12-24 |
| HP-L2 | Gilt das Raster aus H19? | Nein. Die Zeichentabelle bleibt eine normale Tabelle. H19 ist dadurch abgelöst. | bestätigt (Nutzer, Option A) | 2026-12-24 |
| HP-L3 | Seitenaufbau? | H7 gilt und wird um den Schnellstart erweitert. Der Abschnitt Darstellung entfällt, bis es eine URS-Quelle gibt. | bestätigt (Nutzer, Option B für den Schnellstart, Option A für Darstellung) | 2026-12-24 |
| HP-L4 | Woher kommt der Schnellstart? | Aus dem URS-Abschnitt "Beispiele" (HS-W14), die ersten drei Zeilen der Beispieltabelle. | bestätigt (Nutzer, Option A) | 2026-12-24 |
| HP-L5 | Welche Spalten hat die Eingabetabelle? | Eingabe, Zeichen, IPA, Beispiel, aus der Zeichenliste (ZL-Z10). Je Variante eine Überschrift (HS-W10). | bestätigt (Nutzer, Option A) | 2026-12-24 |
| HP-L6 | Breakpoints und Spalten? | Ab 1000 px drei Spalten: Spalte 1 Inhaltsverzeichnis (mitlaufend) und Kopfdaten (Region, Schreibrichtung, Variantenübersicht, Status); Spalte 2 Schnellstart, Erklärung, Hinweise, Links (H8); Spalte 3 Eingabetabelle. Von 700 bis 1000 px zwei Spalten: links Inhaltsverzeichnis, Kopfdaten und Text, rechts die Eingabetabelle. Unter 700 px eine Spalte, Inhaltsverzeichnis einklappbar oben; Reihenfolge: Kopfdaten, Schnellstart, Eingabetabelle, Erklärung, Hinweise, Links. | bestätigt (Nutzer, Option B, Option A, 2026-12-24); unter 700 px: bestätigt (Nutzer, Option A, 2026-12-24) | 2026-12-24 |
| HP-L7 | Quellen der Hilfeseite? | HS-W2 wird um den Abschnitt "Beispiele" (HS-W14) als Quelle des Schnellstarts erweitert. Die Änderung steht in `docs/urs-allgemein/hilfe-und-schema.md` (HS-W2). | bestätigt (Nutzer, 2026-12-24); Änderung an `hilfe-und-schema.md`: steht aus (lokaler Befehl des Nutzers) | 2026-12-24 |
| HP-L8 | Kopf über allen Spalten? | Schriftname, Sprache, Link "Zurück zum Typer", Schrift-Auswahl. | bestätigt (Nutzer, Option A) | 2026-12-24 |

## Hinweise

- Die Spalten und Breakpoints gelten für die HTML-Seite; die Markdown-Seite bleibt eine Tabelle (H19).

## Offene Punkte

- HS-W2 in `docs/urs-allgemein/hilfe-und-schema.md` ändern (HP-L7).
- Abschnitt Darstellung: URS-Quelle fehlt.
- Kennungen HP-L1 bis HP-L8 gegen `docs/urs-allgemein/README.md` prüfen.
