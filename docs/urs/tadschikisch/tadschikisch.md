# Tadschikisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #438 (Teil von #386). Branch: `docs-urs-gruppe-10`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `tg` in `src/00-cyrillic-basis.js` (Blob `fca4251`), gebaut mit `cyr(...)` (Russisch-Basis).
- Zusatztasten: `gh` → ғ, `q` → қ, `h` → ҳ, `j` → ҷ, `y` → й, `jo`/`ju`/`ja`/`je` → ҷо/ҷу/ҷа/ҷе, `ī`/`i:` → ӣ, `ū`/`u:` → ӯ, `'` → ъ.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 35 Buchstaben nach Wikipedia (en), kyrillisches Alphabet seit der Reform von 1998 (Ӣ, Ғ, Қ, Ӯ, Ҳ, Ҷ als Zusätze zu den russischen Buchstaben ohne Ц, Щ, Ы, Ь). Zeichenliste siehe `tadschikisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `tadschikisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Tajik alphabets | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/00-cyrillic-basis.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Vor 1998 hatte das Alphabet 39 Buchstaben, darunter Ц, Щ, Ы, Ь (laut Quelle).
- Die Spalte Latein folgt der Latein-Fassung von 1929 aus der Vergleichstabelle der Quelle (historisch).
- Die Quelle nennt für Ӣ zwei Werte (/iː/ in der Buchstabentafel, /ɘ/ in der Transliterationstabelle).
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `tadschikisch-fragen.md`.
