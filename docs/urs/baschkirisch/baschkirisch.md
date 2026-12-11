# Baschkirisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #427 (Teil von #386). Branch: `docs-urs-turksprachen-8`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `ba` in `src/04-cyrillic-more.js` (Blob `7a61148`), gebaut mit `cyrj(...)`, also Russisch-Basis plus `je`, `ja`, `ju`, `jo` als й+Vokal.
- Zusatztasten: `ae`/`ä` → ә, `oe`/`ö` → ө, `ue`/`ü` → ү, `gh` → ғ, `q` → ҡ, `ng`/`ñ` → ң, `dh` → ҙ, `th` → ҫ, `h` → һ, `y`/`ı` → ы, `j` → й.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | Die Quellentabelle (Spalte Kyrillisch 1940 bis heute) nennt 42 Zeichen, von Hand gezählt, darunter Ё, Ц, Щ, Ъ, Ь, die nur Lehnwörter betreffen könnten (Quelle sagt dazu nichts). Zeichenliste siehe `baschkirisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `baschkirisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Bashkir alphabet | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/04-cyrillic-more.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- IPA nennt die Quelle nur in der Tabelle der arabischen Schrift. Die Werte gelten dort für die Arabisch-Zeichen und sind hier übernommen (Annahme).
- Latein bleibt "-", weil die Quelle nur historische lateinische Fassungen nennt.

## Offene Punkte

Siehe `baschkirisch-fragen.md`.
