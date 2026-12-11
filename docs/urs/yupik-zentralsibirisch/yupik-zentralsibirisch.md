# Zentralsibirisches Yupik (Tschaplino, Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #449 (Teil von #386). Branch: `docs-urs-gruppe-12`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `ess` in `src/33a-cyrillic-v65.js` (Blob `63ee41d`), Russisch-Basis mit `jo`/`ju`/`ja`/`je` → ё/ю/я/е.
- Zusatztasten: `c` → ц, `gq` → ӷ, `q` → ӄ, `lq` → лъ, `nq` → нъ, `ng`/`ñ` → ӈ, `w` → ў, `xh` → ӽ.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 40 Zeilen: die 33 russischen Buchstaben, die Zusätze Ӷ, Ӄ, Ӈ, Ў, Ӽ und die Folgen Лъ, Нъ aus dem Schema. Die Quelle zeigt keine kyrillische Alphabettabelle. Zeichenliste siehe `yupik-zentralsibirisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `yupik-zentralsibirisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Central Siberian Yupik language (Abschnitt Phonology) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/33a-cyrillic-v65.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Quelle nennt Latein und Kyrillisch als Schriften und verweist auf Jacobson (1990), "Reading and Writing the Cyrillic System for Siberian Yupik". Das Buch ist nicht gelesen.
- Die Quelle nennt Konsonanten und Vokale als Laute, ordnet sie aber keinen kyrillischen Buchstaben zu. IPA bleibt "-".
- Das Schema `ess` meint das Tschaplino-Yupik in Russland; die Quelle behandelt auch das Yupik auf der St.-Lorenz-Insel (USA, lateinische Schrift).
- Latein bleibt "-", Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `yupik-zentralsibirisch-fragen.md`.
