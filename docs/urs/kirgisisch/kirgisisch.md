# Kirgisisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #424 (Teil von #386; verwandt: #60). Branch: `docs-urs-turksprachen-8`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `ky` in `src/00-cyrillic-basis.js` (Blob `fca4251`), gebaut mit `cyr(...)` (Russisch-Basis).
- Zusatztasten: `ng`/`ñ` → ң, `ö`/`oe` → ө, `ü`/`ue` → ү.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 36 Buchstaben nach Wikipedia (en): 33 russische und Ң, Ү, Ө. Zeichenliste siehe `kirgisisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `kirgisisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Kyrgyz alphabets | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/00-cyrillic-basis.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Kirgisisch in arabischer Schrift ist ein eigenes Thema (#60).
- Die Latein-Spalte bleibt "-", weil die Quelle für Kirgisistan keine aktuelle lateinische Fassung nennt (nur 1928 bis 1938 und eine Transliteration).

## Offene Punkte

Siehe `kirgisisch-fragen.md`.
