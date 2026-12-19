# Syrisch

Stand: 2026-12-19. Status: Entwurf. Issue: #664. Meilenstein: keiner.

Schema-Id: `syr` (Datei `src/25-near-east.js`, Blob `5b28bcd5`).
Verwandte Themen: `docs/urs/imperial-aramaic/`. Dieselbe Datei enthält `he`, `ar`, `sam`, `man`, `phn`, `uga`, `peo` und `thaa`.

## Ist-Stand

Gelesen am 2026-12-19: `src/25-near-east.js` (vollständig), `src/35-scriptgroups.js` (vollständig). Nicht gelesen: Hilfetexte, Beispiele, Tests.

- `syr` ist eine Zeichenzuordnung (`cmap`) mit Schreibrichtung von rechts nach links.
- Die Tabelle enthält die Konsonanten, fünf Vokalzeichen (`a`, `o`, `e`, `i`, `u`) und die Satzzeichen `.` und `,`.
- Einen Varianten-Schalter für Estrangela, Serto und Madnhaya gibt es nicht.
- Kontextformen sind im Schema nicht angelegt; ob die Schriftart sie bildet, ist nicht geprüft.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| SY-E1 | Wird die URS für das Bestandssystem angelegt? | Ja. | Annahme (Vorschlag von Perplexity, Auftrag des Nutzers) | 2026-12-19 |

## Hinweise

- Die Schrift läuft von rechts nach links; die Buchstaben haben Kontextformen (Annahme, nicht belegt).
- Eine Zeichenliste (`syrisch-zeichenliste.md`) entsteht erst, wenn die Quellen gelesen sind.
- Das Schema besteht bereits; die URS wird nach dem Bestand angelegt. Weicht der Code später von der URS ab, gilt die URS.

## Offene Punkte

- Quellen nach ZL-B12 (Wikipedia, Omniglot, Unicode-Block, Noto-Schriftart) nicht gelesen.
- Fragen: `syrisch-fragen.md`.
- Abweichungen zwischen Code und URS werden erst nach der Zeichenliste bestimmt.
