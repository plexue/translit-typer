# Kalmückisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #435 (Teil von #386). Branch: `docs-urs-gruppe-10`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `xal` in `src/04-cyrillic-more.js` (Blob `7a61148`), gebaut mit `cyrj(...)`: Russisch-Basis, dazu `je`, `ja`, `ju`, `jo` als й+Vokal.
- Zusatztasten: `ae`/`ä` → ә, `oe`/`ö` → ө, `ue`/`ü` → ү, `ng`/`ñ` → ң, `h` → һ, `dj` → җ, `y` → ы, `j` → й.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 39 Buchstaben nach der Tabelle der Quelle (modernes kyrillisches Alphabet, von Hand gezählt). Zeichenliste siehe `kalmueckisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `kalmueckisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Kalmyk Oirat (Abschnitt Schrift) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/04-cyrillic-more.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Quelle nennt Ё, Ж, П, Ф und Щ als Buchstaben nur für russische Lehnwörter.
- Latein bleibt "-": Die Quelle zeigt nur historische lateinische Fassungen (1930er Jahre), die nicht übernommen sind.
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `kalmueckisch-fragen.md`.
