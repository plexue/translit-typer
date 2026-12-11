# Mongolisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #460 (Teil von #386). Branch: `docs-urs-gruppe-14`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `mn` in `src/00-cyrillic-basis.js` (Blob `fca4251`), Basis `cyr` (Russisch).
- Zusatztasten: `e` → э (überschreibt die Basis, dort е), `ö`/`oe` → ө, `ü`/`ue` → ү.
- Die Basis kennt keine Taste `c`; ц entsteht nur über `ts`.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 35 Buchstaben laut Wikipedia (en), Mongolian Cyrillic alphabet: das russische Alphabet und Ө, Ү. Zeichenliste siehe `mongolisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `mongolisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Latein | Spalte Latein = Standardumschrift MNS 5217:2012 aus der Tabelle der Quelle | Annahme | 2026-12-11 |
| E4 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Mongolian Cyrillic alphabet (Abschnitte History, Description) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/00-cyrillic-basis.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Quelle nennt ISO 9, MNS 5217:2012, Library of Congress und BGN/PCGN; die Liste führt nur MNS 5217:2012.
- IPA-Werte stehen so in der Quelle (mehrere Werte je Buchstabe, palatalisierte Formen).
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `mongolisch-fragen.md`.
