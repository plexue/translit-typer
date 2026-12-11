# Kasachisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #423 (Teil von #386). Branch: `docs-urs-turksprachen-8`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `kk` in `src/04-cyrillic-more.js` (Blob `7a61148`), gebaut mit `cyrj(...)`, also Russisch-Basis plus `je`, `ja`, `ju`, `jo` als й+Vokal.
- Zusatztasten: `ae`/`ä` → ә, `gh` → ғ, `q` → қ, `ng`/`ñ` → ң, `oe`/`ö` → ө, `ū`/`u:` → ұ, `ue`/`ü` → ү, `h` → һ, `i` → і, `i:`/`ï` → и, `y`/`ı` → ы, `j` → й.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 42 Buchstaben nach Wikipedia (en): 33 russische und 9 zusätzliche (ә, ғ, қ, ң, ө, ұ, ү, һ, і). Zeichenliste siehe `kasachisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `kasachisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen in `kasachisch-fragen.md` | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Kazakh alphabets | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/04-cyrillic-more.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Wikipedia nennt für Kasachisch drei lateinische Alphabete (2017, 2018, 2021). Die Spalte Latein der Zeichenliste folgt 2021.
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `kasachisch-fragen.md`.
