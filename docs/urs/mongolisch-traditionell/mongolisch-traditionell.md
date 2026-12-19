# Mongolisch (traditionell)

Stand: 2026-12-19. Status: Entwurf. Issue: #672. Meilenstein: keiner.

Schema-Id: `mnt` (Datei `src/28-mongolian-yi.js`, Blob `80ec82a7`).
Verwandte Themen: `docs/urs/mongolisch/mongolisch.md` (Kyrillisch, #460). Dieselbe Datei enthält `mnc` (Mandschu), `sib` (Sibe), `tod` (Todo) und `ii` (Yi).

## Ist-Stand

Gelesen am 2026-12-19: `src/28-mongolian-yi.js` (vollständig), `src/35-scriptgroups.js` (vollständig). Nicht gelesen: Hilfetexte, Beispiele, Tests.

- `mnt` (Mongolisch, traditionell, vertikal) ist als vertikal markiert (`vertical:true`); die Umwandlung ist `convertMongolian`.
- Steuerzeichen werden von Hand eingegeben: `~0` bis `~4` (Formwähler und Mongolian Vowel Separator), `+` (schmales Leerzeichen), `@`, `=` und `_`.
- Die Gruppe "Mongolisch und Phags-pa" in `src/35-scriptgroups.js` führt `mnt`, `mnc`, `sib`, `tod` und `phags`.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| MO-E1 | Wird die URS für das Bestandssystem angelegt? | Ja. | Annahme (Vorschlag von Perplexity, Auftrag des Nutzers) | 2026-12-19 |
| MO-E2 | Wie heißt der Ordner? | `mongolisch-traditionell`, weil `mongolisch` das Kyrillische führt. Das weicht von AU-O2 ab (Varianten als Abschnitte derselben Sprache). | Annahme (Vorschlag von Perplexity, Auftrag des Nutzers) | 2026-12-19 |

## Hinweise

- Die Schrift ist senkrecht und kennt Kontextformen (Annahme, nicht belegt).
- Eine Zeichenliste (`mongolisch-traditionell-zeichenliste.md`) entsteht erst, wenn die Quellen gelesen sind.
- Das Schema besteht bereits; die URS wird nach dem Bestand angelegt. Weicht der Code später von der URS ab, gilt die URS.

## Offene Punkte

- Quellen nach ZL-B12 (Wikipedia, Omniglot, Unicode-Block, Noto-Schriftart) nicht gelesen.
- MO-E2 bestätigen oder die Schrift in `docs/urs/mongolisch/` einordnen. Dabei auch klären, wohin `mnc`, `sib` und `tod` gehören.
- Fragen: `mongolisch-traditionell-fragen.md`.
- Abweichungen zwischen Code und URS werden erst nach der Zeichenliste bestimmt.
