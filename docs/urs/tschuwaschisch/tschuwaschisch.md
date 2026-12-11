# Tschuwaschisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #426 (Teil von #386). Branch: `docs-urs-turksprachen-8`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `cv` in `src/04-cyrillic-more.js` (Blob `7a61148`), gebaut mit `cyrj(...)`, also Russisch-Basis plus `je`, `ja`, `ju`, `jo` als й+Vokal.
- Zusatztasten: `aa`/`ă`/`ä` → ӑ, `ee`/`ĕ`/`ë` → ӗ, `sj`/`ç` → ҫ, `ue`/`ü` → ӳ, `y` → ы, `j` → й.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 37 Buchstaben nach Wikipedia (en), Sprachseite: 33 russische und Ӑ, Ӗ, Ҫ, Ӳ. Von Hand gezählt. Zeichenliste siehe `tschuwaschisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `tschuwaschisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Chuvash language (Abschnitt Schrift) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/04-cyrillic-more.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Quelle nennt Б, Г, Д, Ё, Ж, З, О, Ф, Ц, Щ und Ъ als Buchstaben nur für Lehnwörter.
- Latein bleibt "-": Die Quelle nennt nur eine Lateinschrift der Auslandstschuwaschen (Quelle "citation needed") und mehrere Transliterationen.
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `tschuwaschisch-fragen.md`.
