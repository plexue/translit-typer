# Arabisch: Eingabeschema (Entwurf)

Stand: 03.12.2026. A9 bis A13 am 01.01.2027. Issue #205, Meilenstein 1.8.5. Status je Zeile: Entwurf, bestätigt oder Annahme. „Bestätigt“ gilt nur nach ausdrücklicher Bestätigung durch den Nutzer.

## Quellen

- [Wikipedia: Umschrift der arabischen Schrift](https://de.wikipedia.org/wiki/Umschrift_der_arabischen_Schrift)
- [Wikipedia: DIN 31635](https://de.wikipedia.org/wiki/DIN_31635)
- [Wikipedia: Arabisches Chat-Alphabet](https://de.wikipedia.org/wiki/Arabisches_Chat-Alphabet) und [Arabizi (en)](https://en.wikipedia.org/wiki/Arabizi)
- [Wikipedia: Sonnenbuchstabe](https://de.wikipedia.org/wiki/Sonnenbuchstabe)
- [Omniglot: Arabic](https://omniglot.com/writing/arabic.htm)
- [Wiktionary: Hilfe:DMG](https://de.wiktionary.org/wiki/Hilfe:DMG)
- Links zu languages.fandom.com und eurphon.info: nicht geprüft.

## A. Grundentscheidungen

| Nr. | Entscheidung | Status | Datum |
|---|---|---|---|
| A1 | Primäre Eingabe: DMG/DIN 31635 mit ASCII-Kürzeln. Buckwalter nur noch sekundäre Variante (Issue #205). | ersetzt durch A9 (Buckwalter-Teil); Rest bestätigt | 03.12.2026 |
| A2 | Arabizi ist als Eingabe zulässig. | bestätigt | 03.12.2026 |
| A3 | Ziffern werden mit dem Präfix `#` eingegeben (`#0` bis `#9`), weil `2`, `3`, `5`, `6`, `7`, `9` Buchstaben sind. | ersetzt durch A13 | 03.12.2026 |
| A4 | Ausgabeform der Ziffern: arabisch-indisch (٠١٢٣٤٥٦٧٨٩). | bestätigt durch A13 (ER-Z8) | 03.12.2026 |
| A5 | Kurze Vokale (Harakat) setzt ein Schalter, wie bei Persisch. | bestätigt | 03.12.2026 |
| A6 | Backslash `\\` trennt, wenn Zeichen sonst zusammengezogen würden (z. B. `s\\h` = س + ه). | Annahme | 03.12.2026 |
| A7 | Buckwalter-Variante: Variantenbutton über dem Ausgabefeld. Die Umsetzung gehört in den Meilenstein 1.8.5 (Varianten-Schalter für Bestandsschriften). Die vorhandenen Variantenbuttons im Code sind nicht gelesen. | ersetzt durch A9 | 03.12.2026 |
| A8 | Judäo-Arabisch nimmt dieses Arabisch-Schema als Grundlage, die hebräischen Zeichen kommen als Ergänzung (siehe docs/urs-1.9.0/hebraeische-schriften.md, H5 und H22). | bestätigt | 03.12.2026 |
| A9 | Buckwalter entfällt ersatzlos, es gibt keine Variante dafür. Das Schema `arn` (DIN 31635) heißt künftig `ar`; das bisherige `ar` (Buckwalter) entfällt. Die Eingabe bleibt die von A1 (DMG/DIN 31635 mit ASCII-Kürzeln). | bestätigt (Nutzer, Option A) | 01.01.2027 |
| A10 | Satzzeichen: `,` `;` `?` ergeben ، ؛ ؟. Ein Backslash davor unterdrückt die Umwandlung (`\,` ergibt `,`, `\;` ergibt `;`, `\?` ergibt `?`). Die Regel gilt für alle arabischen Schemata (Issue #346). | bestätigt (Nutzer, Option A) | 01.01.2027 |
| A11 | Umfang von A10: Alle Schemata mit Ausgabe in arabischer Schrift, also die Gruppe "Arabische Schrift" (`ar`, `fa`, `ur`, `ps`, `ckb`, `sd`, `pnb`, `bsar`, `bear`) und `ugar`, `kkar`, `shi`, `ks`, `sw`, `xej`, Wolofal (`wol`), Hausa-Ajami (`hau`), Osmanisch, Jawi und Pegon, Kitab und Arebica. Der Code setzt A10 noch nicht überall um (Issue #346). | bestätigt (Nutzer, Option A) | 01.01.2027 |
| A12 | Jawi und Pegon: `,` `;` `?` ergeben wie in A10 ، ؛ ؟, in allen Varianten. Die bisherige Ausgabe ⹁ ⁏ ؟ der Jawi-Variante mit westlichen Ziffern entfällt. Der Backslash davor unterdrückt die Umwandlung wie in A10 (Issue #346). | bestätigt (Nutzer) | 01.01.2027 |
| A13 | Ziffern: ER-Z1 gilt für `ar` (bis A9 `arn`): Eine ASCII-Ziffer ergibt die arabisch-indische Ziffer, `#` davor die westliche. Die Arabizi-Buchstaben `3 5 6 7 8 9` bleiben innerhalb eines Wortes Buchstaben wie heute im Code. A3 entfällt (Issue #350). | bestätigt (Nutzer, Option A) | 01.01.2027 |

## B. Konsonanten

| Arabisch | DMG | Eingabe | Arabizi | IPA | Status |
|---|---|---|---|---|---|
| ء | ʾ | `'`, `ʾ` | `2` | ʔ | bestätigt |
| ب | b | `b` | `b` | b | Entwurf |
| ت | t | `t` | `t` | t | Entwurf |
| ث | ṯ | `th`, `ṯ` | `th` | θ | bestätigt |
| ج | ǧ | `j`, `ǧ` | `j` | dʒ ~ ɡ ~ ʒ | bestätigt |
| ح | ḥ | `H`, `ḥ` | `7` | ħ | bestätigt |
| خ | ḫ | `kh`, `ḫ` | `5`, `7'`, `kh` | x | bestätigt |
| د | d | `d` | `d` | d | Entwurf |
| ذ | ḏ | `dh`, `ḏ` | `dh` | ð | bestätigt |
| ر | r | `r` | `r` | r | Entwurf |
| ز | z | `z` | `z` | z | Entwurf |
| س | s | `s` | `s` | s | Entwurf |
| ش | š | `sh`, `š` | `sh` | ʃ | bestätigt |
| ص | ṣ | `S`, `ṣ` | `9` | sˤ | bestätigt |
| ض | ḍ | `D`, `ḍ` | `9'` | dˤ | bestätigt |
| ط | ṭ | `T`, `ṭ` | `6` | tˤ | bestätigt |
| ظ | ẓ | `Z`, `ẓ` | `6'` | ðˤ ~ zˤ | bestätigt |
| ع | ʿ | `E`, `3`, `` ` ``, `ʿ` | `3` | ʕ | bestätigt |
| غ | ġ | `gh`, `ġ` | `3'` | ɣ | bestätigt |
| ف | f | `f` | `f` | f | Entwurf |
| ق | q | `q` | `q` | q | Entwurf |
| ك | k | `k` | `k` | k | Entwurf |
| ل | l | `l` | `l` | l | Entwurf |
| م | m | `m` | `m` | m | Entwurf |
| ن | n | `n` | `n` | n | Entwurf |
| ه | h | `h` | `h` | h | Entwurf |
| و | w | `w` | `w` | w | Entwurf |
| ي | y | `y` | `y` | j | Entwurf |

Nicht aufgenommen: Arabizi `8` (ق oder غ je nach Region) und `4` (ش, selten). Auf Wunsch des Nutzers am 03.12.2026.

## C. Zusatzzeichen (persisch, in Arabisch zulässig)

| Arabisch | Eingabe | IPA | Status |
|---|---|---|---|
| پ | `p` | p | bestätigt |
| چ | `ch` | tʃ | bestätigt |
| ڤ | `v` | v | bestätigt |
| گ | `g` | ɡ | bestätigt |
| ژ | `zh` | ʒ | bestätigt |

Andere persische, urduische oder paschtunische Zeichen aus dem bisherigen Eintrag bleiben bei Buckwalter. Das ist eine Annahme und noch zu prüfen.

## D. Vokale, Ta marbuta, Tanwin

Alle Zeilen außer ى sind Annahmen und übernehmen die Regeln der persischen Schrift, soweit gelesen (Hilfetext in index.html, Datei src/29d-perso-vowels.js nicht vollständig gelesen).

| Zeichen | Eingabe | IPA | Status |
|---|---|---|---|
| ا (langes ā) | `aa`, `ā`, `â` | aː | Annahme |
| و (langes ū) | `uu`, `ū`, Arabizi `oo` | uː | Annahme |
| ي (langes ī) | `ii`, `ī`, Arabizi `ee` | iː | Annahme |
| Fatha, Damma, Kasra | `a`, `u`, `i` (mit Schalter A5) | a, u, i | Annahme |
| Schadda, Sukun | automatisch mit Schalter A5 | | Annahme |
| ة | `at` am Wortende, Arabizi auch `h` | a(t) | Annahme |
| ى | `á` (ALA-LC), ASCII `Y` (wie bei Buckwalter), z. B. `ʿalaY` = على | aː | bestätigt |
| أ إ ؤ ئ, آ | siehe `docs/urs/hamza/hamza.md` (HZ-A1 bis HZ-A7) | ʔ | siehe hamza.md |
| Tanwin | `+an`, `+in`, `+un` am Wortende | an, in, un | Annahme |

## E. Artikel ال

| Nr. | Regel | Status | Datum |
|---|---|---|---|
| E1 | Der Bindestrich ist der Marker für den Artikel: `al-`, `el-` und `a` + Sonnenbuchstabe + `-` ergeben ال. | bestätigt | 03.12.2026 |
| E2 | `al-shams`, `ash-shams` und `aš-šams` ergeben dasselbe (الشمس). | bestätigt | 03.12.2026 |
| E3 | Der Bindestrich erscheint nicht im Text, er ist nur Trennzeichen. | bestätigt | 03.12.2026 |
| E4 | Ohne Bindestrich gibt es keine Artikelerkennung. | bestätigt | 03.12.2026 |
| E5 | Mit Schalter A5: Schadda auf dem Sonnenbuchstaben, Sukun auf dem Lam vor Mondbuchstaben. Ohne Schalter keine Zusatzzeichen. | bestätigt | 03.12.2026 |
| E6 | Nach Präfixen (`wa-`, `bi-`, `li-`, `ka-`, `fa-`) wird der Artikel mit Bindestrich angehängt, z. B. `wa-l-kitab`. Bei `li` entfällt das Alif (لل). | bestätigt | 03.12.2026 |
| E7 | `a` + Sonnenbuchstabe + `-` wird immer als Artikel gelesen, der Backslash trennt. | Annahme | 03.12.2026 |
| E8 | Mitten im Satz steht ein normales Alif, kein Wasl-Alif ٱ. | Annahme | 03.12.2026 |
| E9 | E1 bis E6 gelten auch in `fa`, `ur`, `ps`, `ckb`, `sd`, `pnb`, `ota` und `otm`: Der Bindestrich ist der Marker, `al-`, `el-` und `a` + Sonnenbuchstabe + `-` ergeben ال, und Präfixe mit Bindestrich (E6) gelten ebenso. Schadda und Sukun nach E5 stehen nur in den Schemata mit Vokalzeichen (`fa`, `ur`, `ps`, `ckb`); `sd`, `pnb`, `ota` und `otm` setzen nur ال. In den übrigen arabischbasierten Schemata (`bsar`, `bear`, `jawi`, `pegj`, `pegs`, `hau`, `wol`, `ugar`, `kkar`, `shi`, `ks`, `sw`, `xej`) gilt E9 nicht; der Bindestrich bleibt dort wie bisher. Der Code setzt E9 noch nicht um (Issue #1076). | bestätigt (Nutzer, Option A; `ota` und `otm` ergänzt 2027-01-01) | 01.01.2027 |

Sonnenbuchstaben (14): ت ث د ذ ر ز س ش ص ض ط ظ ل ن.

## F. Offene Punkte

- Meilenstein von Issue #205: 1.8.5 (am 03.12.2026 bestätigt, passt zu A7).
- Persisch: Arabizi (Issue #206).
- Annahmen aus A6, D, E7 und E8 sind noch nicht bestätigt.
- E9: In `fa` und `ur` ist `-e` bzw. `-ye` hinter einem Wort das Ezafe (`docs/urs/persisch/persisch.md` P4, `docs/urs/urdu/urdu.md` U1). Ob `al-` und Ezafe sich bei Wörtern wie `al-e` in die Quere kommen, ist nicht geprüft. Für `ps`, `ckb`, `sd`, `pnb`, `ota`, `otm` und die übrigen arabischbasierten Schemata ist der Code nicht gelesen.
