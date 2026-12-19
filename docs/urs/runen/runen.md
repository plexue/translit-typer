# Runen

Stand: 2026-12-19. Status: Entwurf. Issue: #667. Meilenstein: keiner.

Schema-Ids: `run` (Älteres Futhark), `run2` (Jüngeres Futhark) und `fuh` (Angelsächsisches Futhorc); Datei `src/30-historic-europe.js`, Blob `499a4026`.
Verwandte Themen: `docs/urs/gotisch/gotisch.md` und `docs/urs/ogham/ogham.md` (gleiche Datei).

## Ist-Stand

Gelesen am 2026-12-19: `src/30-historic-europe.js` (vollständig), `src/35-scriptgroups.js` (vollständig). Nicht gelesen: Hilfetexte, Beispiele, Tests.

- `run`, `run2` und `fuh` sind drei getrennte Schemata ohne Groß- und Kleinschreibung (`noCase`). Ein Varianten-Schalter besteht nicht.
- In allen dreien ergibt `.` das Zeichen ᛫ und `:` das Zeichen ᛬.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| RU-E1 | Wird die URS für das Bestandssystem angelegt? | Ja. | Annahme (Vorschlag von Perplexity, Auftrag des Nutzers) | 2026-12-19 |

## Hinweise

- Es gibt mehrere Runenreihen; sie wären Varianten (ZL-B9) als Abschnitte der Zeichenliste.
- Eine Zeichenliste (`runen-zeichenliste.md`) entsteht erst, wenn die Quellen gelesen sind.
- Das Schema besteht bereits; die URS wird nach dem Bestand angelegt. Weicht der Code später von der URS ab, gilt die URS.

## Offene Punkte

- Quellen nach ZL-B12 (Wikipedia, Omniglot, Unicode-Block, Noto-Schriftart) nicht gelesen.
- Fragen: `runen-fragen.md`.
- Abweichungen zwischen Code und URS werden erst nach der Zeichenliste bestimmt.
