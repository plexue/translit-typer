# Ogham

Stand: 2026-12-19. Status: Entwurf. Issue: #668. Meilenstein: keiner.

Schema-Id: `ogam` (Datei `src/30-historic-europe.js`, Blob `499a4026`).
Verwandte Themen: `docs/urs/runen/runen.md` und `docs/urs/gotisch/gotisch.md` (gleiche Datei).

## Ist-Stand

Gelesen am 2026-12-19: `src/30-historic-europe.js` (vollständig), `src/35-scriptgroups.js` (vollständig). Nicht gelesen: Hilfetexte, Beispiele, Tests.

- `ogam` ist eine einfache Zeichenzuordnung ohne Groß- und Kleinschreibung (`noCase`).
- `<` ergibt die Anfangsmarke ᚛ und `>` die Endmarke ᚜; beide werden von Hand eingegeben.
- Die Zusatzbuchstaben (Forfeda) stehen in der Tabelle: `ea`, `oi`, `ui`, `ia`, `ae` und `p`.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| OG-E1 | Wird die URS für das Bestandssystem angelegt? | Ja. | Annahme (Vorschlag von Perplexity, Auftrag des Nutzers) | 2026-12-19 |

## Hinweise

- Der Zeichenvorrat ist klein (Annahme, nicht belegt).
- Eine Zeichenliste (`ogham-zeichenliste.md`) entsteht erst, wenn die Quellen gelesen sind.
- Das Schema besteht bereits; die URS wird nach dem Bestand angelegt. Weicht der Code später von der URS ab, gilt die URS.

## Offene Punkte

- Quellen nach ZL-B12 (Wikipedia, Omniglot, Unicode-Block, Noto-Schriftart) nicht gelesen.
- Fragen: `ogham-fragen.md`.
- Abweichungen zwischen Code und URS werden erst nach der Zeichenliste bestimmt.
