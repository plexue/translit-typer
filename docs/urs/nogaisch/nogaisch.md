# Nogaisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #452 (Teil von #386). Branch: `docs-urs-gruppe-13`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `nog` in `src/32-cyrillic-kartvelian.js` (Blob `293a839`), Basis der Funktion `cyrj`.
- Zusatztasten: `c` → ц, `gh` → гъ, `q` → къ, `ng`/`ñ` → нъ, `ae`/`ä` → аь, `oe`/`ö` → оь, `ue`/`ü` → уь, `x` → х, `y` → ы, `j` → й.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 37 Zellen der Tabelle "Modern Nogai alphabet" in Wikipedia (en), Nogai language, dazu Гъ und Къ laut Text der Quelle (39). Von Hand gezählt. Zeichenliste siehe `nogaisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `nogaisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Nogai language (Abschnitte Phonology, Alphabet) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/32-cyrillic-kartvelian.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Widerspruch in der Quelle: Der Text nennt Гъ, Къ und Нъ als Digraphen des Alphabets von 1938, die Tabelle "Modern Nogai alphabet" enthält nur Нъ. Siehe F1.
- Die Quelle nennt für 1960 die Ergänzung von Аь und Ё.
- Die Quelle ordnet den Buchstaben keine IPA-Werte zu; sie nennt nur das Lautinventar. IPA bleibt "-".
- Die Quelle nennt auch ein lateinisches Alphabet; es ist nicht übernommen.
- Latein bleibt "-", Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `nogaisch-fragen.md`.
