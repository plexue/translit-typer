# Burjatisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #434 (Teil von #386). Branch: `docs-urs-gruppe-10`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `bua` in `src/04-cyrillic-more.js` (Blob `7a61148`), gebaut mit `cyrj(...)`: Russisch-Basis, dazu `je`, `ja`, `ju`, `jo` als й+Vokal.
- Zusatztasten: `e` → э, `ye` → е, `oe`/`ö` → ө, `ue`/`ü` → ү, `h` → һ, `y` → ы, `j` → й.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 36 Buchstaben nach Wikipedia (en), modernes Alphabet seit 1939: die russischen Buchstaben und Ү, Ө, Һ. Zeichenliste siehe `burjatisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `burjatisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Buryat language (Abschnitt Schrift) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/04-cyrillic-more.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- IPA nennt die Quelle nur in der Vokaltabelle (А, И, О, У, Ү, Э und die Langform ээ, өө); die übrigen Werte stehen als "-".
- Latein bleibt "-": Die Quelle zeigt nur historische lateinische Fassungen (1910 und 1930 bis 1939).
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `burjatisch-fragen.md`.
