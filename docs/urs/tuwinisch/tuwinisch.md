# Tuwinisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #432 (Teil von #386). Branch: `docs-urs-turksprachen-9`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `tyv` in `src/04-cyrillic-more.js` (Blob `7a61148`), gebaut mit `cyrj(...)`: Russisch-Basis, dazu `je`, `ja`, `ju`, `jo` als й+Vokal.
- Zusatztasten: `e` → э, `ye` → е, `ng`/`ñ` → ң, `oe`/`ö` → ө, `ue`/`ü` → ү, `y` → ы, `j` → й.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 36 Buchstaben nach Wikipedia (en): die russischen Buchstaben und Ң, Ө, Ү. Zeichenliste siehe `tuwinisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `tuwinisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Tuvan language (Abschnitt Schrift) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/04-cyrillic-more.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Э steht laut Quelle für kurzes /e/ am Wortanfang, Е in der Wortmitte und am Ende; Е am Wortanfang gibt es überwiegend in russischen Wörtern (/je/).
- Ъ zeigt laut Quelle einen Tonhöhenakzent an.
- IPA nennt die Quelle nur für Ң, Ө und Ү; die übrigen Werte stehen als "-".
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `tuwinisch-fragen.md`.
