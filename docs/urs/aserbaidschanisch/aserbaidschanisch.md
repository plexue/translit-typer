# Aserbaidschanisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #428 (Teil von #386). Branch: `docs-urs-turksprachen-9`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `az` in `src/04-cyrillic-more.js` (Blob `7a61148`), gebaut mit `mk(...)`, also nicht mit der Russisch-Basis.
- Tasten: `g` → ҝ, `q` → г, `gh`/`ğ` → ғ, `h` → һ, `x`/`kh` → х, `i` → и, `ı`/`i:` → ы, `j`/`zh` → ж, `y` → ј, `c` → ҹ, `ch`/`ç` → ч, `sh`/`ş` → ш, `ae`/`ä`/`ə` → ә, `oe`/`ö` → ө, `ue`/`ü` → ү.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 32 Buchstaben nach Wikipedia (en), kyrillisches Alphabet (1958 bis 1991). Zeichenliste siehe `aserbaidschanisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `aserbaidschanisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Azerbaijani alphabet | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/04-cyrillic-more.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Spalte Latein folgt der heutigen lateinischen Schreibung (seit 1992); im Kyrillischen sind К und Г gegenüber dem Latein vertauscht (К = k, Г = q).
- Die Quelle nennt das Kyrillische nur als historisches Alphabet (bis 1991).
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `aserbaidschanisch-fragen.md`.
