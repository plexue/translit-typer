# Udegeisch (Petersburger Alphabet, Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #450 (Teil von #386). Branch: `docs-urs-gruppe-12`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `ude` in `src/33a-cyrillic-v65.js` (Blob `63ee41d`), Russisch-Basis mit `jo`/`ju`/`ja`/`je` → ё/ю/я/е.
- Zusatztasten: `c` → ц, `dz` → ӡ, `ng`/`ñ` → ӈ, `nj` → њ, `ə` → ә, `w` → ԝ.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 38 Buchstaben der Tabelle "Cyrillic alphabet (Petersburg version)" in Wikipedia (en), Udege language (von Hand gezählt, Ԝ in Klammern mitgezählt). Zeichenliste siehe `udegeisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `udegeisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Udege language (Abschnitt Orthography) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/33a-cyrillic-v65.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Quelle nennt zwei kyrillische Fassungen: die Petersburger und die Chabarowsker. Die Chabarowsker (für den Chor-Dialekt) wird laut Quelle häufiger benutzt, hat aber viele Buchstaben mit Diakritika und ʻ-Zeichen; das Schema folgt der Petersburger Fassung.
- Die Petersburger Tabelle der Quelle führt Ч zweimal; die Liste führt es einmal.
- Die Quelle zeigt auch ein lateinisches Alphabet von 1931 bis 1937 (historisch); es ist nicht übernommen.
- Die Quelle nennt keine IPA-Werte je Buchstabe; IPA bleibt "-".
- Latein bleibt "-", Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `udegeisch-fragen.md`.
