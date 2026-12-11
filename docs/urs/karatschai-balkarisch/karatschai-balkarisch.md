# Karatschai-Balkarisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #453 (Teil von #386). Branch: `docs-urs-gruppe-13`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `krc` in `src/32-cyrillic-kartvelian.js` (Blob `293a839`), Basis der Funktion `cyrj`.
- Zusatztasten: `c` → ц, `gh` → гъ, `q` → къ, `dj` → дж, `ö` → ё, `x` → х, `y` → ы, `j` → й.
- Für Нг gibt es keine eigene Taste; es entsteht als Folge н + г.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 37 Zellen der Tabelle "Modern Karachay–Balkar Cyrillic alphabet" in Wikipedia (en), Karachay-Balkar language (von Hand gezählt). Zeichenliste siehe `karatschai-balkarisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `karatschai-balkarisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Karachay-Balkar language (Abschnitte Phonology, Orthography) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/32-cyrillic-kartvelian.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Ё, Ю und Я stehen laut Quelle in einheimischen Wörtern für [ø], [y], [æ] und in russischen Lehnwörtern für [jo], [ju], [ja].
- Е am Wortanfang ist [je], Э ist [e].
- Die Quelle zeigt auch ein lateinisches Alphabet (1924 bis 1938, historisch) und die Fassung von 1961 bis 1964 mit Ғ, Қ, Ң, Ө, Ү, Җ, Һ und Ў; beide sind nicht übernommen.
- Latein bleibt "-", Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `karatschai-balkarisch-fragen.md`.
