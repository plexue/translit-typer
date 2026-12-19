# Gotisch

Stand: 2026-12-19. Status: Entwurf. Issue: #666. Meilenstein: keiner.

Schema-Id: `got` (Datei `src/30-historic-europe.js`, Blob `499a4026`).
Verwandte Themen: `docs/urs/griechisch/`. Dieselbe Datei enthält `run`, `run2`, `fuh`, `ogam`, `ital`, `glag`, `linb`, `phags`, `olck` und `dsrt`.

## Ist-Stand

Gelesen am 2026-12-19: `src/30-historic-europe.js` (vollständig), `src/35-scriptgroups.js` (vollständig). Nicht gelesen: Hilfetexte, Beispiele, Tests.

- `got` ist eine einfache Zeichenzuordnung ohne Groß- und Kleinschreibung (`noCase`).
- Die Tabelle kennt `th` und `þ` für 𐌸, `hw` und `ƕ` für 𐍈, `q` für 𐌵 und `j` für 𐌾.
- Zahlzeichen und Satzzeichen kommen in der Tabelle nicht vor.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| GO-E1 | Wird die URS für das Bestandssystem angelegt? | Ja. | Annahme (Vorschlag von Perplexity, Auftrag des Nutzers) | 2026-12-19 |

## Hinweise

- Der Unicode-Block liegt vermutlich außerhalb der Grundebene (Annahme, nicht belegt); das betrifft die Zeichenregel für Code-Dateien.
- Eine Zeichenliste (`gotisch-zeichenliste.md`) entsteht erst, wenn die Quellen gelesen sind.
- Das Schema besteht bereits; die URS wird nach dem Bestand angelegt. Weicht der Code später von der URS ab, gilt die URS.

## Offene Punkte

- Quellen nach ZL-B12 (Wikipedia, Omniglot, Unicode-Block, Noto-Schriftart) nicht gelesen.
- Fragen: `gotisch-fragen.md`.
- Abweichungen zwischen Code und URS werden erst nach der Zeichenliste bestimmt.
