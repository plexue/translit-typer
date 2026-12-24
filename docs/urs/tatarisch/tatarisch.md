# Tatarisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #425 (Teil von #386). Branch: `docs-urs-turksprachen-8`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `tt` in `src/00-cyrillic-basis.js` (Blob `fca4251`), gebaut mit `cyr(...)` (Russisch-Basis).
- Zusatztasten: `h` → һ, `ä`/`ae` → ә, `ö`/`oe` → ө, `ü`/`ue` → ү, `ng`/`ñ` → ң, `dj` → ҷ, `ı` → ы, `ç` → ч, `ş` → ш.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 39 Buchstaben nach Wikipedia (en), offizielles kyrillisches Alphabet. Ё, Ц, Щ kommen nur in russischen Lehnwörtern vor. Zeichenliste siehe `tatarisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `tatarisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Tatar alphabet | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/00-cyrillic-basis.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Spalte Latein folgt Zamanälif (Standard-Romanisierung seit 2012 laut Quelle). Bei mehreren Werten hängt die Wahl von der Silbe ab.
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Regeln

### Regeltyp 15 (Kontextfunktion)

Wie `ru`: Die Parameter für `e`, `ye` und `je` stehen in `docs/urs/russisch/russisch.md` (Regeln, Regeltyp 15). Der Code setzt `CTX.tt` gleich `CTX.ru` (`src/41-context.js`, gelesen, nicht ausgeführt). Status: Annahme (Nutzer, Option A, 2026-12-24).

## Offene Punkte

Siehe `tatarisch-fragen.md`.
