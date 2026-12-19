# Laotisch

Stand: 2026-12-19. Status: Entwurf. Issue: #669. Meilenstein: keiner.

Schema-Id: `lo` (Datei `src/03-thai-lao.js`, Blob `b25e983c`).
Verwandte Themen: `docs/urs/thai/`. Dieselbe Datei enthält `th` (Thai, Rota).

## Ist-Stand

Gelesen am 2026-12-19: `src/03-thai-lao.js` (vollständig), `src/35-scriptgroups.js` (vollständig). Nicht gelesen: Hilfetexte, Beispiele, Tests.

- `lo` ist ein Rota-Tastenfeld (`type:"rota"`): Wiederholtes Drücken derselben Taste wechselt durch die Zeichen der Taste. Es ist keine Umschrift.
- Die Tonzeichen liegen auf der Taste `` ` `` (vier Zeichen im Wechsel); `ng` ergibt ງ.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| LA-E1 | Wird die URS für das Bestandssystem angelegt? | Ja. | Annahme (Vorschlag von Perplexity, Auftrag des Nutzers) | 2026-12-19 |

## Hinweise

- Die Schrift ist mit dem Thai verwandt; die Regeln des Thai-Schemas könnten als Vorlage dienen (Annahme, nicht belegt).
- Eine Zeichenliste (`laotisch-zeichenliste.md`) entsteht erst, wenn die Quellen gelesen sind.
- Das Schema besteht bereits; die URS wird nach dem Bestand angelegt. Weicht der Code später von der URS ab, gilt die URS.

## Offene Punkte

- Quellen nach ZL-B12 (Wikipedia, Omniglot, Unicode-Block, Noto-Schriftart) nicht gelesen.
- Fragen: `laotisch-fragen.md`.
- Abweichungen zwischen Code und URS werden erst nach der Zeichenliste bestimmt.
