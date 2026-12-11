# Turkmenisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #429 (Teil von #386). Branch: `docs-urs-turksprachen-9`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `tk` in `src/04-cyrillic-more.js` (Blob `7a61148`), gebaut mit `cyrx("җ", ...)`: Russisch-Basis, dazu `je`, `ja`, `ju`, `jo` als җ+Vokal.
- Zusatztasten: `j` → җ, `ž`/`zh` → ж, `ng`/`ň` → ң, `oe`/`ö` → ө, `ue`/`ü` → ү, `ae`/`ä` → ә, `h` → һ, `x` → х, `y` → ы, `ý` → й, `ýa`/`ýu`/`ýo`/`ýe` → я/ю/ё/е, `ya`/`yu`/`yo`/`ye` → ыа/ыу/ыо/ые, `ç` → ч, `ş` → ш.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | Das kyrillische Alphabet der Quelle (1940 bis 1993) hat 34 Buchstaben und vier eingeklammerte (Ц, Щ, Ъ, Ь), zusammen 38 Zeilen. Zeichenliste siehe `turkmenisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `turkmenisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Turkmen alphabet | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/04-cyrillic-more.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Quelle nennt das kyrillische Alphabet nur für 1940 bis 1993; IPA und Latein stammen aus der Tabelle der Quelle (aktuelle Latein-Fassung seit 1999).
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `turkmenisch-fragen.md`.
