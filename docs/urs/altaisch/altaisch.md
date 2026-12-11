# Altaisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #436 (Teil von #386). Branch: `docs-urs-gruppe-10`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `alt` in `src/04-cyrillic-more.js` (Blob `7a61148`), gebaut mit `cyrx("ј", ...)`: Russisch-Basis, dazu `je`, `ja`, `ju`, `jo` als ј+Vokal.
- Zusatztasten: `j` → ј, `ĭ` → й, `ng`/`ñ` → ҥ, `oe`/`ö` → ӧ, `ue`/`ü` → ӱ, `y` → ы.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 37 Buchstaben nach der Tabelle "Modern Standard Altai alphabet" der Quelle (von Hand gezählt). Zeichenliste siehe `altaisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `altaisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Altai languages (Abschnitt Orthographie) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/04-cyrillic-more.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Widerspruch in der Quelle: Der Text nennt neun Zusatzbuchstaben (Ј, Ҥ, Ӧ, Ӱ, Ғ, Қ, Һ, Ҷ, І), die Alphabettabelle nur vier (Ј, Ҥ, Ӧ, Ӱ). Die Zeichenliste folgt der Tabelle; siehe F1.
- Ё, Ю und Я stehen laut Quelle nur für russische Lehnwörter; in Altaischen Wörtern wird йо, йу, йа geschrieben.
- IPA nennt die Quelle nur für Ј, Ҥ, Ӧ, Ӱ.
- Latein bleibt "-": Die Quelle zeigt nur die historische Fassung 1928 bis 1938.
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `altaisch-fragen.md`.
