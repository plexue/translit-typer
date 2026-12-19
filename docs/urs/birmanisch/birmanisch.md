# Birmanisch

Stand: 2026-12-19. Status: Entwurf. Issue: #670. Meilenstein: keiner.

Schema-Id: `my` (Datei `src/23-myanmar-khmer.js`, Blob `576c4af1`).
Verwandte Themen: `docs/urs/thai/`, `docs/urs/ahom/`. Dieselbe Datei enthält `km` (Khmer).

## Ist-Stand

Gelesen am 2026-12-19: `src/23-myanmar-khmer.js` (vollständig), `src/35-scriptgroups.js` (vollständig). Nicht gelesen: Hilfetexte, Beispiele, Tests.

- `my` ist eine lautliche Eingabe mit eigener Umwandlung (`convertMyanmar`).
- Die Medialen (`y`, `r`, `w`, `h`) und das Asat bei Endkonsonanten setzt die Umwandlung selbst. Die Stapelung läuft über `+`. Ziffern werden umgesetzt.
- Es gibt nur Unicode, kein Zawgyi.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| BI-E1 | Wird die URS für das Bestandssystem angelegt? | Ja. | Annahme (Vorschlag von Perplexity, Auftrag des Nutzers) | 2026-12-19 |

## Hinweise

- Die Schrift kennt gestapelte Konsonanten und Medialen (Annahme, nicht belegt).
- Eine Zeichenliste (`birmanisch-zeichenliste.md`) entsteht erst, wenn die Quellen gelesen sind.
- Das Schema besteht bereits; die URS wird nach dem Bestand angelegt. Weicht der Code später von der URS ab, gilt die URS.

## Offene Punkte

- Quellen nach ZL-B12 (Wikipedia, Omniglot, Unicode-Block, Noto-Schriftart) nicht gelesen.
- Fragen: `birmanisch-fragen.md`.
- Abweichungen zwischen Code und URS werden erst nach der Zeichenliste bestimmt.
