# Usbekisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #422 (Teil von #386). Branch: `docs-urs-turksprachen-8`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `uz` in `src/00-cyrillic-basis.js` (Blob `fca4251`), gebaut mit `mk(...)`, also nicht mit der Russisch-Basis `cyr`.
- Tasten: `g` → г, `h` → ҳ, `x` → х, `i` → и, `j` → ж, `y` → й, `q` → қ, `sh`, `ch`, `ts`, `o'` → ў, `g'` → ғ, `yo`, `yu`, `ya`, `ye`, `eh` → э, `'` → ъ.
- Für ь gibt es im Schema keine Taste.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 35 Buchstaben nach Wikipedia (en): alle russischen außer Щ und Ы, dazu Ў, Қ, Ғ, Ҳ. Von Hand gezählt | Annahme | 2026-12-11 |
| E2 | Ordnername | `usbekisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Uzbek alphabet | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/00-cyrillic-basis.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Quelle nennt eine neue lateinische Fassung (2026), die nach 2027 gelten soll. Die Spalte Latein folgt der Fassung 1995 bis 2026.
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `usbekisch-fragen.md`.
