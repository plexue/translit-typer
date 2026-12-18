# Kurmandschi (Kyrillisch), Entscheidungen

Stand: 2026-12-12. Status: Entwurf. Issue: #459 (Teil von #386). Branch: `schema-kmr-hawar` (PR #534).
Alle Einträge sind Entwurf oder Annahme, außer E5 und E7 bis E19 (bestätigt).

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `kmr` (Label "Kurdisch (Kyrillisch)") in `src/32-cyrillic-kartvelian.js` (Blob `293a839`, Stand main b4c86ca), Basis `cyr` (Russisch).
- Zusatztasten auf main: `c` → ц, `ä`/`ə`/`ae` → ә, `ö`/`oe` → ӧ, `q` → ԛ, `w` → ԝ, `h` → һ, `x` → х, `y` → й, `j` → й, `` ` `` → ' (ASCII-Apostroph).
- Für Гʼ, Әʼ, Кʼ, Пʼ, Рʼ, Тʼ, Һʼ, Чʼ gibt es auf main keine eigenen Tasten; ʼ (U+02BC) kommt im Schema nicht vor.
- Mit PR #534 (Branch `schema-kmr-hawar`): `kmr` ist aus der Zeichenliste neu erzeugt. Basis ist `mk` (nur a, b, v, d, e, z, k, l, m, n, o, p, r, s, t, u, f) statt `cyr`; die Tasten folgen der Spalte Eingabevorschlag (E5 bis E17). `ä`/`ə`/`ae` → ә und `ö`/`oe` → ӧ bleiben als zusätzliche Tasten, weil keine Entscheidung sie ablöst.
- Entfallen mit diesem PR: die Taste `` ` `` (E8: der Marker ist `'`), `ye`, `je`, `ja`, `jo`, `ju`, `yo`, `yu` (E14: я, ё, ю nur mit `ya_`, `yo_`, `yu_`; `ya` ergibt йа), `kh` und der lose `'` (bisher ь).
- Entschieden nach dem Wegfall der russischen Basis: `kh` ergibt кһ (E15), ein loser `'` bleibt stehen (E16), auch vor e (E17).

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 40 Buchstaben laut Wikipedia (en), Kurdish alphabets (Armenian-Kurdish alphabet, 1946, Heciyê Cindî). Zeichenliste siehe `kurmandschi-kyrillisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `kurmandschi-kyrillisch` (Hilfeseite nicht gelesen; Schema-Label "Kurdisch (Kyrillisch)") | Annahme | 2026-12-11 |
| E3 | Latein | Spalte Latein = Hawar-Alphabet laut Vergleichstabelle der Quelle | Annahme | 2026-12-11 |
| E4 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |
| E5 | Ê | Ê ergibt Е (Eingabe `ê`). Э bleibt ein eigener Buchstabe mit der Eingabe `eh`, ohne Hawar-Entsprechung. Grundlage: LC 2012 (Ê → Е), Wikipedia (de) (Е, Э in Klammern), Bakaev (Wörter mit Ê am Anfang mit Е, zum Beispiel евар), Thackston (бәле, ле); alle Ausschnitt | bestätigt | 2026-12-12 |
| E6 | Eingabe nach Hawar-Latein | Die Eingabevorschläge der Zeichenliste folgen dem Hawar-Latein (Nutzerwunsch). F1 und F2 sind in E10 bestätigt; die übrigen Tasten sind Entwurf. Löst E4 teilweise ab | Entwurf | 2026-12-12 |
| E7 | Latein bei Гʼ und Һʼ | Die Spalte Latein führt Ẍ ẍ (Гʼ) und Ḧ ḧ (Һʼ), eine Erweiterung des Hawar-Alphabets. Grundlage: LC 2012, Ruwiki, de; Wikipedia (en) zeigt in der Vergleichstabelle X x und H h (Diakritika dort vermutlich verloren); alle Ausschnitt | bestätigt | 2026-12-12 |
| E8 | ASCII-Ersatz und Marker für ʼ | ASCII-Ersatz nach Kurdî Nûs: `ch` (ç), `sh` (ş), `ee` (ê), `ii` (î), `uu` (û). Der Marker für alle Zeichen mit ʼ ist `'` statt `` ` `` (Nutzer: g' und h' statt g` und h`, einheitlich für alle). Grundlage: Kurdî Nûs (Ausschnitt) | bestätigt | 2026-12-12 |
| E9 | rr und Trenner | Рʼ hat die Eingaben `rr` und `r'`. Soll `r` plus `r'` oder ein doppeltes рр entstehen, trennt `+` oder `\` (Beispiele `kûltûr+r'onkaê`, `r+r`). Grundlage: `docs/urs-allgemein/trenner-plus.md` (T1, T2); im Code wirkt `+` für `kmr` (`src/49-generic.js`, Blob `4e9eb7d`, gelesen, nicht ausgeführt). Quellen zu rr: Wikipedia (en), Thackston, W3C r12a; alle Ausschnitt | bestätigt | 2026-12-12 |
| E10 | u, û, j, y (F1, F2) | `u` ergibt ӧ, `û` ergibt у; `j` ergibt ж, `y` ergibt й (`zh` bleibt für ж). Grundlage: LC 2012 (U → Ӧ, Û → У), Wikipedia (en, de) Vergleichstabellen (Hawar J = Ж); alle Ausschnitt | bestätigt | 2026-12-12 |
| E11 | Лʼ (F4) | Лʼ лʼ wird aufgenommen: IPA ɫ, Latein `ll` (Hawar), Eingabe `ll`, `l'`, `ł`. Der Trenner `+` verhindert die Kollision mit л plus л (siehe E9). Лʼ steht nicht in der Alphabetliste mit 40 Buchstaben, aber in den Vergleichstabellen von en und de; Grundlage zusätzlich: kurdishwriting.com (Ł ł → Л’ л’), Heritage.KRD (ll für [ɫ]); alle Ausschnitt | bestätigt | 2026-12-12 |
| E12 | c, ts | `c` ergibt щ, `ts` ergibt ц. ц bleibt als Zusatzzeichen und steht nicht in der Alphabetliste | bestätigt | 2026-12-12 |
| E13 | shch, sch (F6) | `shch` und `sch` ergeben weiterhin щ, zusätzlich zu `c`. Das längere Muster gewinnt. Für ш plus ч oder с plus щ trennt `+` (`sh+ch`, `s+ch`) | bestätigt | 2026-12-12 |
| E14 | я, ю, ё (F5) | я, ю und ё bleiben aus der russischen Basis, Eingabe `ya_`, `yo_`, `yu_`; `ya` ergibt weiterhin йа. Sie sind in der Zeichenliste als "nicht kurdisch" markiert: Sie stehen in keiner Alphabetliste mit 40 Buchstaben (Wikipedia en, ru, Ruwiki, Prima Vista); in Thackston (Ausschnitt) steht kein Beleg, Jot und Vokal stehen dort getrennt (йа, йә). Kein е mit Jot | bestätigt | 2026-12-12 |
| E15 | kh | `kh` ergibt к plus һ (кһ), ohne Sonderfall; х hat nur die Eingabe `x`. Grundlage: Das Hawar-Alphabet kennt nur `x` (Wikipedia en und de, kurdishwriting.com); das "x = kh" der EKI gehört zu einer Umschrift des Kyrillischen, nicht zum Hawar-Alphabet; alle Ausschnitt | bestätigt | 2026-12-12 |
| E16 | Loses ' | Ein loser `'` (nicht Teil einer Eingabe mit ʼ) bleibt der ASCII-Apostroph in der Ausgabe (`a'` → а'); er ergibt kein ь mehr, ь ist `i`. Grundlage: E8; Wikipedia (de) (Bedirxan: `'` nur zur Umschrift von ع); Scribd, Kurdish Orthography (Aspiration, ʻayn); alle Ausschnitt | bestätigt | 2026-12-12 |
| E17 | 'e | `'e` (ʻayn vor e) bekommt keine eigene Taste und ergibt `'` plus ә (`'ә`). Nur `e'` ergibt ә' (Zeile 9). Grundlage: Nutzerentscheidung; Scribd, Kurdish Orthography (Ausschnitt) nennt `'e` als Schreibweise, sie wird nicht übernommen | bestätigt | 2026-12-12 |
| E18 | IPA bei Е und Э | Die IPA-Spalte der Zeichenliste folgt bei Е und Э der Entscheidung E5: eː steht bei Е (Zeile 7), bei Э (Zeile 38) steht "-". Wikipedia (en) ordnet eː dem Э zu. Grundlage: E5 | bestätigt | 2026-12-14 |
| E19 | ʼ-Reihe (F10) | Кʼ, Пʼ, Тʼ und Чʼ sind die behauchte Reihe kʰ, pʰ, tʰ, t͡ʃʰ. Die einfachen К, П, Т, Ч sind unbehaucht; nach Thackston haben sie eine leichte Pharyngalisierung, die nicht alle Sprecher beachten (Hinweis, keine IPA-Angabe). Grundlage: LC 2012, Anmerkung 6 (ç’, k’, p’, t’ behaucht), Thackston, De Gruyter (Garshuni-Aufsatz); alle Ausschnitt | bestätigt | 2026-12-18 |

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
| kurdishwriting.com, The Kurdish Alphabet | Ausschnitt |
| Heritage.KRD, The Kurdish Alphabet | Ausschnitt |
| eziin.org, Alphabet | Ausschnitt |
| `docs/urs-allgemein/trenner-plus.md` | vollständig |
| Omniglot | vollständig (2026-12-12; Text, die Zeichentabellen sind Bilder oder Excel und nicht lesbar) |
| Fandom (languages.fandom.com) | nicht gelesen (2026-12-12; Abruf von /wiki/Kurdish fehlgeschlagen, keine passende Seite gefunden) |
| Eurphon (eurphon.info) | vollständig (2026-12-12) |
| `src/32-cyrillic-kartvelian.js` | vollständig |
| `src/49-generic.js` | vollständig |
| Hilfeseite | nicht gefunden (2026-12-12; docs/help/de: Ordner afrika, ostasien, suedasien und zentralasien gelesen, kein Eintrag für Kurmandschi; docs/help/en: nur die Ordnerebene gelesen) |

## Hinweise

- Die Alphabetliste der Quelle hat 40 Buchstaben und enthält Лʼ nicht, die Vergleichstabelle enthält Лʼ (Hawar: Ll). Siehe F4.
- Die Quelle nennt auch das sowjetische Latein (1928 bis 1929 und danach), das arabische und das yezidische Alphabet; sie sind nicht übernommen.
- Die Quelle führt Э in Klammern als Entsprechung von Ê; die Liste folgt der Alphabetliste. Für die Eingabe klärt E5 das.
- Beispiele: siehe Spalte Beispiel und Abschnitt "Hinweise zu den Beispielen" in `kurmandschi-kyrillisch-zeichenliste.md`. Die Wörter stammen aus Thackston (Ausschnitt), die Eingaben sind aus den Hawar-Vorschlägen rückwärts gebildet und nicht mit der Engine berechnet; für Гʼ, Э, Лʼ, Ц, Ё und Ю gibt es nur Annahme-Beispiele.
- Links (2026-12-12): [Omniglot, Kurdish](https://www.omniglot.com/writing/kurdish.htm); [Eurphon, Northern Kurdish (Kurmanji)](https://eurphon.info/languages/html?lang_id=250) (Quelle dort: Thackston 2006, Phoneminventar ohne Schrift). Für Fandom ist kein Link gefunden.

## Offene Punkte

Siehe `kurmandschi-kyrillisch-fragen.md`.
