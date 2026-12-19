# Koptisch

Stand: 2026-12-19. Status: Entwurf. Issue: #665. Meilenstein: keiner.

Schema-Id: `cop` (Datei `src/16-coptic.js`, Blob `461eb350`).
Verwandte Themen: `docs/urs/griechisch/`.

## Ist-Stand

Gelesen am 2026-12-19: `src/16-coptic.js` (vollständig), `src/35-scriptgroups.js` (vollständig). Nicht gelesen: Hilfetexte, Beispiele, Tests.

- `cop` ist eine einfache Zeichenzuordnung (`map`) ohne Sonderregeln.
- Zusatzbuchstaben: `sh` ergibt ϣ, `f` ϥ, `q` ϧ, `h` ϩ, `j` ϫ, `c` ϭ und `ti'` ϯ.
- Ein Dialekt-Schalter, Überstriche, Trema und Zahlzeichen kommen in der Tabelle nicht vor.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| KP-E1 | Wird die URS für das Bestandssystem angelegt? | Ja. | Annahme (Vorschlag von Perplexity, Auftrag des Nutzers) | 2026-12-19 |

## Hinweise

- Die Schrift beruht auf dem griechischen Alphabet mit Zusatzbuchstaben (Annahme, nicht belegt).
- Eine Zeichenliste (`koptisch-zeichenliste.md`) entsteht erst, wenn die Quellen gelesen sind.
- Das Schema besteht bereits; die URS wird nach dem Bestand angelegt. Weicht der Code später von der URS ab, gilt die URS.

## Offene Punkte

- Quellen nach ZL-B12 (Wikipedia, Omniglot, Unicode-Block, Noto-Schriftart) nicht gelesen.
- Fragen: `koptisch-fragen.md`.
- Abweichungen zwischen Code und URS werden erst nach der Zeichenliste bestimmt.
