# Nanaisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #442 (Teil von #386). Branch: `docs-urs-gruppe-11`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `gld` in `src/33a-cyrillic-v65.js` (Blob `63ee41d`), Russisch-Basis mit `jo`/`ju`/`ja`/`je` → ё/ю/я/е.
- Zusatztasten: `x` → кс (also nicht х), `h` und `kh` → х, `c` → ц, `yje`/`yye` → ые.
- Für Ӈ gibt es im Schema keine Taste.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 34 Buchstaben nach dem heutigen Alphabet (von 1993) laut Wikipedia (en), Nanai language: die 33 russischen Buchstaben und Ӈ. Zeichenliste siehe `nanaisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `nanaisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Nanai language (Abschnitte Phonology, Orthography) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/33a-cyrillic-v65.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die kyrillische Fassung von 1937 hatte laut Quelle alle russischen Buchstaben außer Щ und Ъ; das heutige Alphabet (1993) enthält sie.
- Die Quelle zeigt die lateinische Fassung von 1931 bis 1937 (historisch); sie ist nicht übernommen.
- Die Konsonantentabelle der Quelle ist nach Lauten sortiert, nicht nach Buchstaben; IPA steht nur für Ӈ.
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `nanaisch-fragen.md`.
