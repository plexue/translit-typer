# Belarussisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #463 (Teil von #386). Branch: `docs-urs-gruppe-15`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `be` in `src/00-cyrillic-basis.js` (Blob `fca4251`), Basis `mk` (Grundtabelle `CORE`).
- Tasten: `c` → ц, `h` → г, `g` → ґ, `i` → і, `j` → й, `y` → ы, `w`/`ŭ` → ў, `zh` → ж, `kh` → х, `ch` → ч, `sh` → ш, `dz` → дз, `dzh` → дж, `yo`/`jo`/`io` → ё, `yu`/`ju`/`iu` → ю, `ya`/`ja`/`ia` → я, `eh` → э, `ie`/`ye`/`je` → е, `yje`/`yye` → ые, `'` → ь, `''` → ’ (U+2019).
- Die Tasten `shch`, `sch` und `ts` kommen in der Tabelle nicht vor.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 32 Buchstaben laut Wikipedia (en), Belarusian alphabet, dazu der Apostroph ’. Zeichenliste siehe `belarussisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `belarussisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Latein | Die Quelle nennt in der gelesenen Tabelle keine Umschrift; Latein bleibt "-" | Annahme | 2026-12-11 |
| E4 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Belarusian alphabet (Abschnitt Letters) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/00-cyrillic-basis.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Quelle führt Belarussisch seit 1918 mit 32 Buchstaben und nennt zusätzlich ein lateinisches und ein arabisches Alphabet; beide sind nicht übernommen.
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `belarussisch-fragen.md`.
