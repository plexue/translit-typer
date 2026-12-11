# Kumykisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #455 (Teil von #386). Branch: `docs-urs-gruppe-13`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `kum` in `src/32-cyrillic-kartvelian.js` (Blob `293a839`), Basis der Funktion `cyrj`.
- Zusatztasten: `c` → ц, `gh` → гъ, `h` → гь, `q` → къ, `oe`/`ö` → оь, `ue`/`ü` → уь, `x` → х, `y` → ы, `j` → й.
- Für Нг gibt es keine eigene Taste; es entsteht als Folge н + г.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 39 Zellen der Tabelle "Modern Cyrillic alphabet" in Wikipedia (en), Kumyk language (von Hand gezählt). Zeichenliste siehe `kumykisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `kumykisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Kumyk language (Abschnitte Phonology, Modern Cyrillic alphabet) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/32-cyrillic-kartvelian.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Quelle nennt das Kyrillische von 1938 als bis heute gültig.
- Die Quelle zeigt auch ein Latein-Projekt von 1991 und Latein von 1928 bis 1938; beide sind nicht übernommen.
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `kumykisch-fragen.md`.
