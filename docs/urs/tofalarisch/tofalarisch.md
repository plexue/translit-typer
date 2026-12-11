# Tofalarisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #441 (Teil von #386). Branch: `docs-urs-gruppe-11`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `tof` in `src/33a-cyrillic-v65.js` (Blob `63ee41d`), Russisch-Basis, aber `je`/`jo`/`ju`/`ja` ergeben е/ё/ю/я.
- Zusatztasten: `gh` → ғ, `ə` → ә, `ï`/`i_` → і, `q` → қ, `ng`/`ñ` → ң, `oe`/`ö` → ө, `ue`/`ü` → ү, `h` → һ, `dj` → ҷ, `c` → ц.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 42 Zellen der Alphabettabelle in Wikipedia (en), Tofa language (von Hand gezählt, ъ und ь stehen dort nur klein). Zeichenliste siehe `tofalarisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `tofalarisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Tofa language (Abschnitte Phonology, Writing system) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/33a-cyrillic-v65.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Quelle nennt als ISO-639-3-Code `kim`; das Schema heißt `tof`. Siehe F1.
- Das Zeichen ъ markiert laut Quelle nach einem Vokal Pharyngalisierung (/ˤ/).
- Die Quelle zeigt auch die Fassung von 1988; sie hat Ӌ statt Ҷ und kein Ә in der gleichen Stelle. Die Liste folgt dem heutigen Alphabet.
- Latein bleibt "-", Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `tofalarisch-fragen.md`.
