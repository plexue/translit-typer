# Lisu (Fraser), Entscheidungen

Stand: 2026-12-31 (E13 neu, #370; E12 ergänzt, bestätigt, 2026-12-31; E11 ergänzt, bestätigt, 2026-12-31; Schemafelder für Regeltyp 11 ergänzt, Annahme, 2026-12-24; Richtung im Kopf ergänzt, Annahme, 2026-12-24; Kopf, Regeln und Beispiele an HS-W14 angepasst, 2026-12-20; Verweise auf main abgestimmt, 2026-12-20). Status: Entwurf. Issue: #618.
Alle Einträge sind Entwurf oder Annahme, außer E3, E6, E7, E8, E9, E10, E11 und E12 (bestätigt).
Beispiele: Die Ausgaben sind nicht mit der Engine berechnet; die Beispiele stehen auch in der Spalte Beispiel von `lisu-zeichenliste.md`.

## Kopf

- Schema-Id: `lisu`
- Bezeichnung: Lisu (Fraser)
- Region: Ostasien
- Schriftgruppe: Bopomofo, Yi und Lisu
- Richtung: links-nach-rechts
- Anführungszeichen: `《` `》`
- Code: Schema in `src/31-bopomofo-lisu.js` (Blob `e79d74a5`), Region in `src/34-regions.js`, Schriftgruppe in `src/35-scriptgroups.js` (Schriftgruppe: Annahme, aus dem Code gelesen, 2026-12-20).
- Ordner: `docs/urs/lisu/` (AU-O2). Hilfeseite: keine in `docs/help/de/ostasien` (dort liegt nur `xiaoerjing.md`; nur die Dateiliste gelesen).
- Zeichenliste: `lisu-zeichenliste.md`. Fragen: `lisu-fragen.md`.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- 48 Einträge: 30 Konsonanten, 10 Vokale, die Töne `^1` bis `^6`, `,` und `.`. Sie decken den Unicode-Block Lisu (U+A4D0 bis U+A4FF) ab.
- `noCase:true`: keine Groß- und Kleinschreibung.
- Der Code-Eintrag gilt `^5` = ꓼ (U+A4FC) und `^6` = ꓽ (U+A4FD), also die Reihenfolge im Block. E3 gilt in der Schemadatei `src/schemes/lisu.json`; der Code-Eintrag bleibt als Rückfall unverändert (E12).
- `tests/golden.json` (Blob `2f3d5d0b`) enthält in der Lisu-Zeile 2 die Ausgabe `ꓻ ꓼ ꓽ` für `^4 ^5 ^6`; sie bleibt, weil der Code-Eintrag unverändert bleibt (E12). Weitere Tests: nicht gelesen.
- E10 ersetzt die Eingabe `^1` bis `^6` durch die Ziffern `1` bis `6`. Die Eingabe `4 5 6` nach einem Leerzeichen wäre danach keine Tonziffer; der Code-Eintrag und `tests/golden.json` behalten die `^`-Töne (E12).

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 40 Buchstaben (30 Konsonanten, 10 Vokale), 6 Tonzeichen sowie Komma ꓾ und Punkt ꓿: der Block Lisu mit 48 Zeichen. Quellen: r12a, Wikipedia (en). Zeichenliste siehe `lisu-zeichenliste.md` | Annahme | 2026-12-18 |
| E2 | Ordnername und Schema-Id | Ordner `lisu`, Schema-Id `lisu` | Annahme | 2026-12-18 |
| E3 | Zählung der Tonzeichen | `^1` bis `^6` entsprechen Frasers Tönen 1 bis 6: ꓸ ꓹ ꓺ ꓻ ꓽ ꓼ. Also `^5` = ꓽ (tief, gleichmäßig; Doppelpunkt) und `^6` = ꓼ (tief, abrupt; Semikolon). Beleg: Fraser (1922), Abschnitt "Tones" (OCR, Scribd); Bradley (2005, S. xxvii), zitiert in WG2 N3326. Die Reihenfolge im Unicode-Block (ꓼ vor ꓽ) ist nicht die Fraser-Zählung. Die Eingabe der Töne regelt E10 (Ziffern `1` bis `6` ohne `^`). | bestätigt (Nutzer, Option B, 2026-12-18) | 2026-12-18 |
| E4 | Ziffern | ASCII-Ziffern bleiben unverändert (ER-Z4); r12a: Lisu nutzt ASCII-Ziffern. Ausnahme: Tonziffern nach E10 | Annahme; Ausnahme bestätigt (Nutzer, 2026-12-18) | 2026-12-18 |
| E5 | Groß- und Kleinschreibung | Keine Unterscheidung (r12a: no case distinction) | Annahme | 2026-12-18 |
| E6 | IPA | Nach r12a (Stand 18. Mai 2026), mit einer Ausnahme: ꓦ ist [h̃] (Tabain und Bradley 2018; Wikipedia (en)); ꓨ bleibt [ɦ] (F8). Abweichungen der Quellen und Dialekte: `lisu-fragen.md` F2 und die Hinweise unten. Tonzeichen ohne IPA, weil die Tonhöhen dialektabhängig sind | bestätigt (Nutzer, F2 und F8, 2026-12-18) für ꓙ, ꓚ, ꓛ, ꓦ, ꓨ und ꓳ; die übrigen IPA-Werte bestätigt (Nutzer, Zeichenliste Zeile 1 bis 51, 2026-12-18), ꓣ mit dem Beleg im Hinweis (Zeile 20) | 2026-12-18 |
| E7 | Zeichen ohne Eingabe | 𑾰 (U+11FB0, Lisu Supplement, Naxi) bekommt die Eingabe `yh` (SG-G1). Die Folge ꓬ+ꓦ, die bisher `yh` ergab, braucht dann den Trenner `y+h` oder `y\h`. Belege: Unicode-Namensliste ("used for the Naxi language"), Skript Lisu seit Unicode 13.0, Antrag L2/18-338R (WG2 N5025) | bestätigt (Nutzer, F3, Option A, 2026-12-18) | 2026-12-18 |
| E8 | Kombinierte Töne | Doppeltöne entstehen aus zwei Tonziffern (E10): erste Ziffer 1 bis 4, zweite Ziffer 5 oder 6, also acht Folgen `15 16 25 26 35 36 45 46`. Beispiel `bi26` → ꓐꓲꓹꓼ (Ausgabe Annahme). Nach Unicode ist ꓹꓼ die einzige noch gebräuchliche Kombination; die Option B2 mit nur `16 26 36 46` wurde nicht gewählt | bestätigt (Nutzer, Option B1, 2026-12-18) | 2026-12-18 |
| E9 | Eingabe für ʼ und ˍ | `'` ergibt ʼ (U+02BC, Nasalierung), `_` ergibt ˍ (U+02CD, zweiter Vokal). Beleg: r12a (beide Zeichen gehören zur Orthografie). Im Markdown-Modus beginnt `_` hinter einem Buchstaben oder einer Ziffer, etwa in `yi_` oder `bi4_`, keinen Kursivtext; aus `script.js` gelesen, nicht ausgeführt. Mit `\_` wird ein `_` als Text maskiert. | bestätigt (Nutzer, Option A, 2026-12-18) | 2026-12-18 |
| E10 | Eingabe der Töne | Tonziffer (Regeltyp 11, HS-W13): Die Ziffern `1` bis `6` ergeben ꓸ ꓹ ꓺ ꓻ ꓽ ꓼ, wenn sie unmittelbar hinter einem Lisu-Buchstaben (U+A4D0 bis U+A4F7), hinter 𑾰 (U+11FB0), ʼ oder ˍ stehen, als zweite Ziffer 5 oder 6 hinter einem Ton 1 bis 4 (E8). Das Präfix `^` entfällt, ohne Alias. `+` oder `\` vor der Ziffer unterdrückt die Umwandlung. Andere Ziffern bleiben unverändert (E4). Regeln: `docs/urs-allgemein/hilfe-und-schema.md` (HS-W13) | bestätigt (Nutzer, Option A ohne Alias, 2026-12-18); Auslöser nach 𑾰: bestätigt (Nutzer, F7, Option A, 2026-12-18) | 2026-12-18 |
| E11 | Ziffer hinter Ton 5, Ton 6 oder einem Doppelton | Die Ziffer bleibt eine ASCII-Ziffer und wird kein weiterer Ton: `bi55` ergibt ꓐꓲꓽ5, `bi263` ergibt ꓐꓲꓹꓼ3 (Ausgaben nicht mit der Engine berechnet). Folge aus E10: Auslöser sind nur Lisu-Buchstaben, 𑾰, ʼ und ˍ; ꓽ und ꓼ sind keine Auslöser. Die Doppeltöne nach E8 bleiben die einzige Tonfolge. | bestätigt (Nutzer, Option A, 2026-12-31) | 2026-12-31 |
| E12 | Code-Eintrag `lisu` beim Umstieg auf die Schemadatei | Der Code-Eintrag in `src/31-bopomofo-lisu.js` bleibt wörtlich unverändert als Rückfall bei einem Ladefehler, wie bei `uk` und `thaa` (Kommentar in `src/engines/schema-lader.js`: E87, E88, E94; `docs/urs/editor/editor.md` nicht gelesen). `lisu` wird in die Liste der Schriften aus der Schemadatei aufgenommen; `tests/golden.json` bleibt gleich. Folge: Beim Rückfall gilt die alte Eingabe (`^1` bis `^6`, `^5` = ꓼ). | bestätigt (Nutzer, Option A, 2026-12-31) | 2026-12-31 |
| E13 | Anführungszeichen in `lisu` | `lisu` hat das Paar 《 》 (U+300A öffnet, U+300B schließt; Kopfzeile "Anführungszeichen", AZ12). r12a nennt 《 》 nur als Zeichen für Buchtitel; für wörtliche Rede ist in den gelesenen Quellen kein Paar belegt. Nach AZ3 bis AZ5 ergibt `"…"` dieses Paar; `<<` und `>>` gelten nach AZ9. Beispiel: `"bi"` ergibt 《ꓐꓲ》 (nicht mit der Engine berechnet). Der Code-Eintrag bleibt als Rückfall unverändert (E12). | bestätigt (Nutzer, Option B, 2026-12-31); Paar für wörtliche Rede: Annahme | 2026-12-31 |

## Quellen (Lesestand 2026-12-18)

| Quelle | Stand |
|---|---|
| r12a, Lisu orthography notes (https://r12a.github.io/scripts/lisu/lis.html) | vollständig |
| Wikipedia (en), Fraser script | Ausschnitt |
| Wikipedia (en), Lisu language | Ausschnitt |
| Wikipedia (en), Voiceless glottal fricative | Ausschnitt |
| Wikipedia (de), Fraser-Alphabet | Ausschnitt |
| Omniglot, Lisu und Fraser alphabet | Ausschnitt |
| hunterwb.com/lisu | Ausschnitt |
| Tabain und Bradley (2018), Central Lisu, Journal of the IPA (Cambridge Core) | Ausschnitt (Zusammenfassung und Tabellentext) |
| Unicode 18, Kapitel 18 (Tabelle 18-13); Diagramm A4D0 | Ausschnitt |
| Unicode 18, Lisu Supplement (Namensliste, Codechart 11FB0) | Ausschnitt |
| Evans und Rees (2019), Proposal to encode LISU LETTER YHA, L2/18-338R = WG2 N5025 | Ausschnitt (Abbildungen nicht lesbar) |
| compart.com und fileformat.info, U+11FB0 | Ausschnitt |
| WG2 N3317, WG2 N3326 | Ausschnitt |
| Fraser (1922), Handbook of the Lisu (Yawyin) Language, Abschnitt "Tones" (OCR auf Scribd) | Ausschnitt |
| Fraser (1922), Seitenbilder (archive.org, Rosetta Project) | nicht gelesen (nicht abrufbar) |
| Bradley (2005), Southern Lisu Dictionary | Ausschnitt (Tonzeichen-Tabelle schlecht lesbar; Tabelle aus WG2 N3326) |
| eurphon.info, Lisu (Flowery), nach Bradley (2003) | Ausschnitt |
| languages.fandom.com | nicht gefunden |
| Erstquellen in Lisu (ZL-B12 Punkt 2) | nur der Beispieltext von Bible.is, wie ihn r12a zeigt |
| `src/31-bopomofo-lisu.js`, `src/34-regions.js`, `src/49-generic.js` | vollständig |
| `docs/urs-allgemein/hilfe-und-schema.md` (HS-W13, Regeltyp 11), Stand auf `main` (Blob `6402e7e1`), gelesen 2026-12-20 | vollständig |
| `script.js` (Blob `498a5d4e`) | Ausschnitt (Markdown-Teil vollständig; die Datei bricht in der Sprachauswahl ab) |
| Hilfeseite, weitere Tests | nicht gelesen |

## Hinweise

- Lisu hat drei Hauptdialekte (Nördlich, Zentral, Südlich). Die Tonhöhen von Ton 3 und Ton 4 und die Glottalisierung unterscheiden sich zwischen Nord und Süd; die Zeichen und ihre Eingaben bleiben gleich.
- Die Quellen widersprechen sich bei den Tonhöhen: Unicode 18 nennt 55, 35, 44, 33, 42 und 31, r12a und Fraser (1922) beschreiben die Töne anders. Darum steht in der Zeichenliste kein IPA bei den Tonzeichen.
- Die Unicode-Namen der Tonzeichen (Mya Ti, Na Po, Mya Cya, Mya Bo, Mya Na, Mya Jeu) folgen der Blockreihenfolge, nicht Frasers Nummern (E3).
- Silben stehen mit Leerzeichen getrennt, Eigennamen mit Bindestrich. Das Lisu-Komma ist ꓾, der Lisu-Punkt ꓿. ASCII-Zeichen wie `?`, `!` und Klammern werden unverändert verwendet (r12a).
- ꓮ ist Konsonant (Glottalverschluss) und Vokal [ɑ]; ꓭ ist im Naxi ein Vokal und im Lisu ein Konsonant.
- E9 und die Apostroph-Normalisierung: `convertGeneric` (`src/49-generic.js`, Blob `8ee40a97`) ersetzt ʻ, ʼ, ’ und ‘ vor der Umwandlung durch `'`. Mit E9 ergeben deshalb auch diese typografischen Apostrophe ʼ, und ein Apostroph als Anführungszeichen im Lisu-Text ebenso (aus dem Code gelesen, nicht ausgeführt). Heute bleibt `'` unverändert.
- E9 und der Markdown-Modus: Der Parser liest den Latein-Text vor der Umwandlung. Ein einzelnes `_` öffnet nur, wenn davor weder Buchstabe noch Ziffer steht und danach kein Leerzeichen folgt. Hinter Buchstaben, Ziffern und ʼ bleibt es Text und wird zu ˍ. Ein `_` nach ASCII-`'`, gefolgt von einem Buchstaben und einem zweiten `_` weiter hinten, kann Kursivtext bilden (aus dem Code gelesen, nicht ausgeführt).
- E10 und Zahlen: Eine Zahl direkt hinter einem Lisu-Buchstaben ohne Trenner (zum Beispiel `bi2026`) würde als Folge von Tonzeichen gelesen; der Trenner `+` oder `\` verhindert das.
- E6 und Dialekte (F2): Im Zentral-Lisu stehen die retroflexen /tʂ tʂʰ dʐ/ vor den hinteren Vokalen /u o ɑ ɤ/, die alveolo-palatalen /tɕ tɕʰ dʑ/ vor Vordervokalen (Tabain und Bradley 2018). Im Südlichen Lisu sind es vor zentralen und hinteren Vokalen [tʃ tʃʰ dʒ] (Bradley 2005). Die Zeichenliste führt die palatalen Werte nach r12a. ꓳ ist [o] (Tabain und Bradley 2018, Wikipedia (en) zur Lisu-Sprache, eurphon.info); Wikipedia (en) zur Fraser-Schrift nennt [ʊ]. ꓦ ist das häufige /h/ und nasaliert den folgenden Vokal; Beleg: ꓦꓻ [h̃ɑ˦] im Südlichen Lisu (Wikipedia (en), Voiceless glottal fricative).
- ꓨ (F8): Das seltene /h/ einer Imperativpartikel ist nach Tabain und Bradley (2018) [h] oder [x] und nach Bradley (2005) [h], aus /x/ entstanden; r12a und Wikipedia (en) zur Fraser-Schrift nennen [ɦ]. Dass die Beschreibung bei Tabain und Bradley ꓨ meint, ist aus Wikipedia (en) geschlossen. Entschieden: [ɦ] bleibt (Nutzer, Option A, 2026-12-18); [ɦ] erscheint bei Tabain und Bradley nur als mögliche Aussprache von ꓦ.
- ꓠꓬ (F9): r12a nennt das palatale [ɲ] und führt die Folge ꓠꓬ in der Konsonantenübersicht auf. Sie hat keine eigene Zeile; die Eingabe `ny` ergibt ꓠꓬ aus ꓠ und ꓬ (aus dem Schema gelesen, nicht ausgeführt). Entschieden: Option A, nur Hinweis (Nutzer, 2026-12-18).
- ꓣ (Zeile 20): [ʒ] nach r12a. Die Konsonantentabelle führt [ʒ] post-alveolar neben [ʃ] (ꓫ), und der Beispielabschnitt nennt [ʒɑ] mit dem Beispiel ꓣꓼ. Die Zuordnung ꓣꓼ = [ʒɑ] ist aus der Reihenfolge der Beispiele geschlossen; die IPA-Zelle zu ꓣ in der Zuordnung war im Abruf leer. Entschieden: bestätigt (Nutzer, 2026-12-18).
- E7 (F3): 𑾰 ist im Skript Lisu kodiert (Unicode 13.0) und nach der Unicode-Namensliste für Naxi gedacht. Der Antrag nennt Naxi-Texte aus den 1920er und 1930er Jahren (Markus-Evangelium: 360-mal 𑾰, 1.062-mal ꓬ). `yh` folgt der Aspiratkonvention (`ph`, `th`, `kh`, `ch`, `tsh`). Die Folge ꓬ+ꓦ ist wegen der Silbentrennung mit Leerzeichen vermutlich selten (nicht an Texten geprüft). E10 gilt auch nach 𑾰 (F7); Belege für Töne im Naxi-Text liegen nicht vor.

## Regeln

### Regeltyp 11 (Tonziffer)

Regeln: E3, E8 und E10 (oben) und `docs/urs-allgemein/hilfe-und-schema.md` (HS-W13, Regeltyp 11). Status: je Zeile (HS-W6, Parameter je Regeltyp).

| Parameter | Wert | Quelle | Status |
|---|---|---|---|
| Zuordnung | `1` ꓸ, `2` ꓹ, `3` ꓺ, `4` ꓻ, `5` ꓽ, `6` ꓼ | E3 | bestätigt (Nutzer, 2026-12-18) |
| Auslöser | ASCII-Ziffer `1` bis `6` unmittelbar hinter einem Lisu-Buchstaben (U+A4D0 bis U+A4F7), hinter 𑾰 (U+11FB0), ʼ (U+02BC) oder ˍ (U+02CD) | E10 | bestätigt (Nutzer, 2026-12-18) |
| Doppelton | Ziffer `5` oder `6` unmittelbar hinter einem Ton 1 bis 4; acht Folgen `15 16 25 26 35 36 45 46` | E8 | bestätigt (Nutzer, B1, 2026-12-18) |
| Unterdrückung | `+` oder `\` vor der Ziffer; sie bleibt eine ASCII-Ziffer | E10 | bestätigt (Nutzer, 2026-12-18) |
| Andere Stellen | Ziffern bleiben unverändert | E4, ER-Z4 | Annahme; Ausnahme bestätigt (Nutzer, 2026-12-18) |
| Ziffer nach Ton 5 oder 6 oder nach einem Doppelton (`bi55`, `bi263`) | Die Ziffer bleibt eine ASCII-Ziffer, kein weiterer Ton (`bi55` ergibt ꓐꓲꓽ5, `bi263` ergibt ꓐꓲꓹꓼ3; Ausgaben nicht mit der Engine berechnet) | E11 | bestätigt (Nutzer, Option A, 2026-12-31) |

Schemafelder (SS-F32): Zuordnung `digits`, Auslöser `after`, Doppelton `double`, Unterdrückung `suppress`. Status: Annahme (2026-12-24).

## Beispiele

| Eingabe | Ausgabe | Quelle | Status |
|---|---|---|---|
| `jue5` | ꓙꓵꓽ | r12a-Text; Eingabe Annahme (Zeichenliste Zeile 10) | Annahme |
| `c16` | ꓚꓸꓼ | r12a ([t͡ɕ́᷆]); Eingabe Annahme (Zeile 11) | Annahme |
| `chi` | ꓛꓲ | r12a-Text; Eingabe Annahme (Zeile 12) | Annahme |
| `li-su` | ꓡꓲ-ꓢꓴ | Omniglot; Ausgabe Annahme (Zeilen 18, 19, 35, 37) | Annahme |
| `zh6` | ꓣꓼ | r12a-Text [ʒɑ]; Eingabe Annahme (Zeile 20) | Annahme |
| `h4` | ꓦꓻ | Wikipedia (en), Südlich [h̃ɑ˦]; Ausgabe Annahme (Zeile 23) | Annahme |
| `hhw` | ꓨꓪ | r12a-Text [ɦwɑ]; Eingabe Annahme (Zeile 25) | Annahme |
| `tsai` | ꓝꓮꓲ | r12a-Text [t͡sɑi]; Eingabe Annahme (Zeile 31) | Annahme |
| `leo` | ꓡꓰꓳ | r12a-Text [leo]; Eingabe Annahme (Zeile 33) | Annahme |
| `go` | ꓖꓳ | r12a-Text; Eingabe Annahme (Zeile 36) | Annahme |
| `nuo` | ꓠꓴꓳ | r12a-Text [nuo]; Eingabe Annahme (Zeile 37) | Annahme |
| `shueo` | ꓫꓵꓳ | r12a-Text [ʃyo]; Eingabe Annahme (Zeile 38) | Annahme |
| `koeo` | ꓗꓷꓳ | r12a-Text [kəo]; Eingabe Annahme (Zeile 40) | Annahme |
| `yh4` | 𑾰ꓻ | nicht belegt; nicht mit der Engine berechnet (Zeile 49) | Annahme |
| `muh'4` | ꓟꓶʼꓻ | r12a; Ausgabe Annahme (Zeile 50) | Annahme |
| `yi_` | ꓬꓲˍ | r12a; Ausgabe Annahme (Zeile 51) | Annahme |
| `bi26` | ꓐꓲꓹꓼ | Doppelton, E8; Ausgabe Annahme (Zeile 46) | Annahme |

## Offene Punkte

Siehe `lisu-fragen.md`.
