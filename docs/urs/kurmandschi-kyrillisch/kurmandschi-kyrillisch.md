# Kurmandschi (Kyrillisch), Entscheidungen

Stand: 2026-12-12. Status: Entwurf. Issue: #459 (Teil von #386). Branch: `docs-urs-gruppe-14`.
Alle Einträge sind Entwurf oder Annahme, außer E5, E7, E8 und E9 (bestätigt).

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `kmr` (Label "Kurdisch (Kyrillisch)") in `src/32-cyrillic-kartvelian.js` (Blob `293a839`), Basis `cyr` (Russisch).
- Zusatztasten: `c` → ц, `ä`/`ə`/`ae` → ә, `ö`/`oe` → ӧ, `q` → ԛ, `w` → ԝ, `h` → һ, `x` → х, `y` → й, `j` → й, `` ` `` → ' (ASCII-Apostroph).
- Für Гʼ, Әʼ, Кʼ, Пʼ, Рʼ, Тʼ, Һʼ, Чʼ gibt es keine eigenen Tasten; ʼ (U+02BC) kommt im Schema nicht vor.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 40 Buchstaben laut Wikipedia (en), Kurdish alphabets (Armenian-Kurdish alphabet, 1946, Heciyê Cindî). Zeichenliste siehe `kurmandschi-kyrillisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `kurmandschi-kyrillisch` (Hilfeseite nicht gelesen; Schema-Label "Kurdisch (Kyrillisch)") | Annahme | 2026-12-11 |
| E3 | Latein | Spalte Latein = Hawar-Alphabet laut Vergleichstabelle der Quelle | Annahme | 2026-12-11 |
| E4 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |
| E5 | Ê | Ê ergibt Е (Eingabe `ê`). Э bleibt ein eigener Buchstabe mit der Eingabe `eh`, ohne Hawar-Entsprechung. Grundlage: LC 2012 (Ê → Е), Wikipedia (de) (Е, Э in Klammern), Bakaev (Wörter mit Ê am Anfang mit Е, zum Beispiel евар), Thackston (бәле, ле); alle Ausschnitt | bestätigt | 2026-12-12 |
| E6 | Eingabe nach Hawar-Latein | Die Eingabevorschläge der Zeichenliste folgen dem Hawar-Latein (Nutzerwunsch). Offen: Bestätigung der einzelnen Tasten (F1, F2). Löst E4 teilweise ab | Entwurf | 2026-12-12 |
| E7 | Latein bei Гʼ und Һʼ | Die Spalte Latein führt Ẍ ẍ (Гʼ) und Ḧ ḧ (Һʼ), eine Erweiterung des Hawar-Alphabets. Grundlage: LC 2012, Ruwiki, de; Wikipedia (en) zeigt in der Vergleichstabelle X x und H h (Diakritika dort vermutlich verloren); alle Ausschnitt | bestätigt | 2026-12-12 |
| E8 | ASCII-Ersatz und Marker für ʼ | ASCII-Ersatz nach Kurdî Nûs: `ch` (ç), `sh` (ş), `ee` (ê), `ii` (î), `uu` (û). Der Marker für alle Zeichen mit ʼ ist `'` statt `` ` `` (Nutzer: g' und h' statt g` und h`, einheitlich für alle). Grundlage: Kurdî Nûs (Ausschnitt) | bestätigt | 2026-12-12 |
| E9 | rr und Trenner | Рʼ hat die Eingaben `rr` und `r'`. Soll `r` plus `r'` oder ein doppeltes рр entstehen, trennt `+` oder `\` (Beispiele `kûltûr+r'onkaê`, `r+r`). Grundlage: `docs/urs-allgemein/trenner-plus.md` (T1, T2); im Code wirkt `+` für `kmr` (`src/49-generic.js`, Blob `4e9eb7d`, gelesen, nicht ausgeführt). Quellen zu rr: Wikipedia (en), Thackston, W3C r12a; alle Ausschnitt | bestätigt | 2026-12-12 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Kurdish alphabets (Abschnitte Historical alphabets, Comparison) | Ausschnitt |
| Wikipedia (de), Kurdische Alphabete | Ausschnitt |
| Ruwiki, Курдская письменность | Ausschnitt |
| Library of Congress, Kurdish Romanization Table 2012 | Ausschnitt |
| Thackston, Kurmanji Kurdish: A Reference Grammar | Ausschnitt |
| Bakaev, Курдско-русский словарь (OCR-Text) | Ausschnitt |
| Lexilogos, Kurdish Cyrillic Keyboard | Ausschnitt |
| Kurdî Nûs (transliteration.kpr.eu) | Ausschnitt |
| W3C r12a, Kurmanji Hawar orthography notes | Ausschnitt |
| `docs/urs-allgemein/trenner-plus.md` | vollständig |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/32-cyrillic-kartvelian.js` | vollständig |
| `src/49-generic.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Alphabetliste der Quelle hat 40 Buchstaben und enthält Лʼ nicht, die Vergleichstabelle enthält Лʼ (Hawar: Ll). Siehe F4.
- Die Quelle nennt auch das sowjetische Latein (1928 bis 1929 und danach), das arabische und das yezidische Alphabet; sie sind nicht übernommen.
- Die Quelle führt Э in Klammern als Entsprechung von Ê; die Liste folgt der Alphabetliste. Für die Eingabe klärt E5 das.
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `kurmandschi-kyrillisch-fragen.md`.
