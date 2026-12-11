# Negidalisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #445 (Teil von #386). Branch: `docs-urs-gruppe-12`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `neg` in `src/33a-cyrillic-v65.js` (Blob `63ee41d`), Russisch-Basis mit `jo`/`ju`/`ja`/`je` → ё/ю/я/е.
- Zusatztasten: `c` → ц, `gh` → ғ, `nj` → њ.
- Für Ӡ, Ӈ, Ө und Ү gibt es im Schema keine Taste.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 38 Zellen der Alphabettabelle in Wikipedia (en), Negidal language, dazu eine Zeile für Њ aus dem Schema (39). Von Hand gezählt. Zeichenliste siehe `negidalisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `negidalisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Negidal language (Abschnitte Phonology, Orthography) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/33a-cyrillic-v65.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Der Abschnitt Orthography der Quelle trägt den Hinweis, dass er keine Belege nennt. Die Alphabettabelle ist deshalb nur eine Annahme.
- In der Tabelle steht an der Stelle von Ү ein lateinisches "Y y"; die Liste führt dort Ү (Annahme).
- Die Quelle ordnet den Buchstaben keine IPA-Werte zu; sie nennt nur das Lautinventar. IPA bleibt "-".
- Latein bleibt "-", Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `negidalisch-fragen.md`.
