# Schorisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #456 (Teil von #386). Branch: `docs-urs-gruppe-13`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `cjs` in `src/32-cyrillic-kartvelian.js` (Blob `293a839`), Basis der Funktion `cyrj`.
- Zusatztasten: `c` → ц, `gh` → ғ, `q` → қ, `ng`/`ñ` → ң, `oe`/`ö` → ӧ, `ue`/`ü` → ӱ, `x` → х, `y` → ы, `j` → й.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 38 Buchstaben des Alphabets seit 1980 laut Wikipedia (en), Shor language: die 33 russischen Buchstaben und Ғ, Қ, Ң, Ӧ, Ӱ. Zeichenliste siehe `schorisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `schorisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Shor language (Abschnitte Phonology, Writing system) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/32-cyrillic-kartvelian.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Das Alphabet von 1938 bis 1980 hatte Ӧ, Ӱ und Нъ; seit 1980 gilt Ң statt Нъ und Қ, Ғ sind hinzugekommen (laut Quelle).
- Die Quelle nennt lange Vokale als Doppelschreibung (zum Beispiel аа, ии, уу); sie sind keine eigenen Buchstaben.
- Die Quelle nennt zusätzlich ein lateinisches Alphabet (1930 bis 1938, historisch); es ist nicht übernommen.
- Latein bleibt "-", Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `schorisch-fragen.md`.
