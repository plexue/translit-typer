# Dunganisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #458 (Teil von #386). Branch: `docs-urs-gruppe-14`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `dng` in `src/32-cyrillic-kartvelian.js` (Blob `293a839`), Basis `cyrj` (Definition nicht gelesen; die Eingaben der russischen Buchstaben sind als Annahme wie in der Basis `cyr` angegeben).
- Zusatztasten: `c` → ц, `ä`/`ə`/`ae` → ә, `dj` → җ, `ñ`/`ng` → ң, `w`/`ŭ` → ў, `ü`/`ue` → ү, `x` → х, `y` → ы, `j` → й.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 38 Buchstaben laut Wikipedia (en), Dungan language: das russische Alphabet und Ә, Җ, Ң, Ў, Ү (von Hand gezählt). Zeichenliste siehe `dunganisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `dunganisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Dungan language (Abschnitte Phonology, Writing system) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/32-cyrillic-kartvelian.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- IPA-Werte stammen aus der Tabelle der Quelle "Consonants with Cyrillic spelling", "Finals with Cyrillic spelling" und der Buchstabentabelle; bei Mehrfachwerten stehen alle.
- Die Quelle nennt eine Latinisierung bis 1952 sowie arabische und chinesische Schrift; sie sind nicht übernommen.
- Latein bleibt "-", Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `dunganisch-fragen.md`.
