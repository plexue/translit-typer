# Khmer

Stand 2026-12-16. Status: Entwurf. Issue #466, Meilenstein 1.8.5.

Schema: `km` in `src/23-myanmar-khmer.js` (Funktion `convertKhmer`). Weitere Dateien: `khmer-fragen.md` (offene Fragen), `khmer-zeichenliste.md` (Zeichen und Zuordnungen).

## Ist-Stand

Gelesen am 2026-12-11 auf `main` (25a0a9c0), Blob 576c4af1, vollständig.

- Das Schema ist eine Schrifteingabe: Jeder Buchstabe hat eine eigene Eingabe. Groß- und Kleinschreibung unterscheidet die Reihen (klein: â-Reihe, groß: ô-Reihe). Die Eingabe wird nicht in Kleinbuchstaben umgewandelt.
- 33 verschiedene Konsonanten, 16 abhängige Vokalzeichen, 6 Diakritika (`@ : ' ` ^ ~`), Fußformen mit `_` vor dem Konsonanten, Ziffern 0 bis 9 als Khmer-Ziffern, Punkt am Wortende oder vor Leerraum als ។.
- Es fehlen: ឝ und ឞ, die unabhängigen Vokale, weitere Diakritika und Zeichen (siehe `khmer-zeichenliste.md`).
- Auffälligkeiten: `ng` und `Ng` ergeben beide ង, wobei `ng` (Kleinbuchstabe) nicht zur ô-Reihe passt. ណ wird mit `Nn` (Großbuchstabe) eingegeben, gehört aber zur â-Reihe.
- Altlast: `tests/ascii.test.js` erlaubt in der Datei höchstens 119 Nicht-ASCII-Zeichen (Ausschnitt aus der Codesuche). Die Zahl darf nur sinken.
- Trenner `+`: Laut `trenner-plus.md` (T10) ist `+` in Khmer frei und trennt (T12). Für `km` nicht geprüft. `\` wird im Code übersprungen.

## Entscheidungen

Bestätigt sind E6 bis E10. Alle anderen Einträge sind Entwurf oder offen.

| Nr. | Gegenstand | Inhalt | Status | Datum |
|---|---|---|---|---|
| E1 | ណ | Gehört zur â-Reihe (UNGEGN `nâ`, Sak-Humphry erste Reihe). Die Zeichenliste ist entsprechend zu korrigieren. | bestätigt (Nutzer, Option A), siehe E18 | 2026-12-15 |
| E2 | Ziel der Eingabe | Entschieden in E11. | bestätigt (Nutzer, Option A) | 2026-12-25 |
| E3 | Konsonantentasten | Entschieden in E19. | bestätigt (Nutzer, Option A) | 2026-12-26 |
| E4 | Unabhängige Vokale und Zeichen | Offen, siehe F5 und F6. | offen | 2026-12-15 |
| E5 | Aussprachemodus mit Wörterbuch | Ersetzt durch E11: Der Aussprachemodus und das Wörterbuch gehören zu #466. | ersetzt durch E11 | 2026-12-25 |
| E6 | Silbentrenner (Aussprache-Eingabe) | `-` wie bei Thai (E1 in thai.md). | bestätigt | 2026-12-16 |
| E7 | Vokallänge | Die Länge wird durch Doppelung des ersten Vokalbuchstabens eingegeben (`aa`, `ii`, `ee`), wie E9 in thai.md. | bestätigt | 2026-12-16 |
| E8 | ASCII-Laute | `ng` für ŋ, `ny` für ɲ, `q` für den Knacklaut (Huffman-Transkription in ASCII). Die Abbildung der übrigen Zeichen folgt mit F8. | bestätigt | 2026-12-16 |
| E9 | Konverter | Die Konverter ៉ und ៊ entstehen automatisch: Verlangt der Vokalwert eine Reihe, in der der Konsonant kein eigenes Zeichen hat, setzt die Regel den Konverter (`my` → ម៉ី, `sii` → ស៊ី, `paa` → ប៉ា). Ausnahmen aus dem Wörterbuch (Stufe 2) sind eine Annahme. | bestätigt, Ausnahmen Annahme | 2026-12-16 |
| E10 | Unlesbare Silbe | Eine nicht lesbare Silbe bleibt lateinisch stehen, die übrigen Silben desselben Worts werden umgewandelt (wie E42 in thai.md). | bestätigt | 2026-12-16 |
| E11 | Umbau von `km` | `km` wird wie `th` in E70 (thai.md, Branch thai-paiboon-rota, Issue #813) zur Paiboon-Rota-Eingabe umgebaut: Aussprache-Eingabe mit Silbenregeln und Wörterbuch (Stufe 2), `#` als Zählzeichen. Die bisherige Schrifteingabe (Groß- und Kleinschreibung für die Reihen, `_` für Fußformen) entfällt. Kein eigenes Schema `kmp`. Einzelheiten (Eingabesystem F8, Zählgruppen F9, Wörterbuchquelle und Lizenz F10, Zeichen ohne Aussprache-Eingabe) bleiben offen. Der Wortlaut von E70 bis E77 in thai.md ist nicht gelesen. | bestätigt (Nutzer, Option A); Einzelheiten offen | 2026-12-25 |
| E12 | Vokalnamen | Die Vokale der Eingabe heißen Huffman-ähnlich wie bei Thai (`eu`, `oe`, `ae`, `or` und weitere, E9 und E19 in thai.md), mit Doppelung für die Länge nach E7. Die GD-Namen der Vokaltabelle (Entwurf) gelten nicht mehr als Eingabenamen; die Tabelle ist neu zu fassen. Die Kollisionen der GD-Namen (`eu`, `ou`, `e`) löst die Wörterbuchstufe oder `#` (Einzelheiten offen). Die genauen Namen je Vokal sind noch nicht festgelegt. | bestätigt (Nutzer, Option A); Namen offen | 2026-12-25 |
| E13 | Zählzeichen `#` | `#` hinter einem Konsonanten schaltet dessen Varianten im Kreis durch, am Silbenanfang und am Silbenende, wie E23 in thai.md. Die Gruppen kommen aus F9 (Auslaut `p`, `t`, `c`, `k` oder `q`, Anlaut `tʰ`) und werden um `n` und `h` aus Huffman Chart 3 ergänzt. Die Reihenfolge je Gruppe folgt zunächst der Zeichenliste, bis eine Häufigkeitsmessung vorliegt (F10, F11). Offen: weitere Anlautgruppen, Fußformen, selbstständige Vokale, Konverter (E9) und die Reihe von ណ (E1). | bestätigt (Nutzer, Option A); Gruppen und Reihenfolge offen | 2026-12-25 |
| E14 | Referenz für Lautwerte | Bei Widerspruch zwischen den Quellen gilt für den Lautwert Wiktionary (en), weil das Wörterbuch aus Wiktionary kommt (F10) und die Eingabe mit den Wörterbuchdaten übereinstimmen muss. Wikipedia (en, Khmer script) dient als Gegenprobe. Beispiel: ឳ gilt wie ឪ als /ʔəw/ (ឳពុក und ឪពុក /ʔəw.ˈpuk/). ឨ, ឣ und ឤ bleiben draußen (obsolet laut Wikipedia en und Wiktionary). ឩ gilt als /ʔuː/. Offen: Lautwerte von ឥ, ឧ, ឯ, ឰ, ឱ und ឫ bis ឮ (Wiktionary-Seiten nicht gelesen), und die Konsonanten. | bestätigt (Nutzer, Option A); Einzelwerte offen | 2026-12-25 |
| E15 | Unabhängige Vokale | Die unabhängigen Vokale kommen auch über die Silbenregeln in die Eingabe: `q` plus Vokalname, mit `#` als Umschalter wie bei Thai (E11 in thai.md); zusätzlich über das Wörterbuch (Stufe 2). Die Folgen ុំ, ាំ, ុះ, េះ und ោះ brauchen keine eigene Eingabe: Sie entstehen aus Vokal plus Auslaut `m` oder `h` (Kontextwerte in der Vokaltabelle). Belegte Lautwerte bei Wiktionary (E14): ឦ /ʔəj/, ឪ und ឳ /ʔəw/, ឯ /ʔae/, ឬ /rɨː/, ឮ /lɨː/; ឥ /ʔeʔ/ und ឧ /ʔoʔ/ nur als Buchstabennamen; ឩ /ʔuː/ nach Wikipedia. Ohne Wiktionary-Lautwert sind ឫ, ឭ, ឰ, ឱ und ឲ; ihre Eingabe ist offen. | bestätigt (Nutzer, Option B; Empfehlung war A); Lautwerte und Eingaben offen | 2026-12-25 |
| E16 | Zeichen aus F6 | Die Diakritika ៈ ៌ ៍ ៎ ៏ ័ ៑ erhalten keine eigene Eingabe; sie kommen nur über das Wörterbuch (Stufe 2) in die Schrift. Die Satzzeichen ៗ ៕ ៖ ៛ erhalten eine eigene Eingabe, deren Tasten noch offen sind. ៘ ៙ ៚ ៜ ៝ ៓ und ៰ bis ៹ bleiben ohne Eingabe. | bestätigt (Nutzer, Option A; Empfehlung war A); Tasten offen | 2026-12-25 |
| E17 | ឝ und ឞ | Die obsoleten Konsonanten ឝ (/ɕɑː/, nur Sanskrit ś) und ឞ (/ʂɑː/, nur Sanskrit ṣ, Unicode-Name „SSO“, Umschrift ssa) kommen in den `#`-Kreis von `s`: ស ឝ ឞ (Reihenfolge nach der Zeichenliste, bis eine Häufigkeitsmessung vorliegt, F11). Beide gehören zur â-Reihe und haben Fußformen (្ឝ, ្ឞ). Die Eingabe ohne Wörterbuch ist damit möglich. Die Gruppe ergänzt E13. | bestätigt (Nutzer, Option B; Empfehlung war A) | 2026-12-25 |
| E18 | Konsonantenreihen | Die Reihe einer Silbe folgt dem Vokalwert (E9); es gibt keine Reihentasten (Groß- und Kleinschreibung) und keine Eingabe der Konverter ៉ und ៊. ណ gehört zur â-Reihe (Wiktionary, Wikipedia en, UNGEGN, Sok; bestätigt E1) und ist â-Gegenstück zu ន (ô-Reihe). Offen bleibt die Reihe von ឝ: Wikipedia en und Wiktionary führen â (E17), das Unicode-Dokument L2/22-290 listet ឝ bei den Schwachen Konsonanten. | bestätigt (Nutzer, Option A; Empfehlung war A); Reihe von ឝ offen | 2026-12-25 |
| E19 | Konsonanteneingaben | Die Konsonanten werden phonemisch eingegeben (Huffman-ASCII, E8): `k kh ng c ch ny d th n t b p ph m y r l v s h q`. /c/ ist `c`, /cʰ/ ist `ch`. ក und គ sind beide `k`, ដ und ឌ beide `d`, ឋ ថ ឍ ធ alle `th`, ណ und ន beide `n`, ឡ und ល beide `l`; die Reihe bestimmt der Vokal (E18), der Konverter entsteht nach E9. ប ist `b` (/ɓ/), ព und ប៉ sind `p` (/p/). ឝ und ឞ laufen über `s` (E17). Lautwerte nach Wikipedia en (Khmer script, Khmer phonology); die Wiktionary-Seiten der Konsonanten sind nicht gelesen (E14). | bestätigt (Nutzer, Option A; Empfehlung war A); Wiktionary-Abgleich offen | 2026-12-26 |
| E20 | Eingabesystem | Das Eingabesystem ist Huffman-ASCII (E8, E12, E19). Die Vokalnamen kommen als Tabelle mit den 31 Vokalkernen aus Huffman Chart 2 (Kapitel III) in die Vokaltabelle und werden danach zur Bestätigung vorgelegt; E12 bleibt bis dahin offen. Gelesen: Huffman Kapitel II (10 lange Vokale, 10 lange Diphthonge, 8 kurze Vokale, 3 kurze Diphthonge). Offen: eigene Namen für /a/ gegen /ɑ/ und /aa/ gegen /ɑɑ/, Trennung von /ae/ (â-Reihe) und /ɛɛ/ (ô-Reihe) bei ែ. | bestätigt (Nutzer, Option A; Empfehlung war A); Vokalnamen offen | 2026-12-26 |

## Vokaltabelle (Entwurf)

Stand 2026-12-26. Status je Zeile: Entwurf, keine Bestätigung der Eingabenamen; E12 bleibt offen. Grundlage: Huffman Kapitel II und die vom Nutzer bereitgestellten Bilder zu Kapitel IV, Chart 1 bis 4. Die lateinischen Eingaben sind ein eigener Vorschlag, nicht Huffmans Originalschreibung.

Vorgeschlagene ASCII-Regel: ɨ = `eu`, ə = `oe`, ɑ = `ar`, ɔ = `or`, ɛ = `eae`; Länge durch Doppelung des ersten Buchstabens (E7). Gleiter ay, aw, əy, əw, ɨy, ɨw werden als Vokal plus Auslaut `y` oder `w` behandelt, nicht als eigene Kerne.

### Lange Vokale und Diphthonge (20)

| Lautwert (Huffman-Zeichen normalisiert) | Eingabe (Entwurf) | Beispiel | Bedeutung | Beispieleingabe (Entwurf) |
|---|---|---|---|---|
| ii | `ii` | /ciik/ | graben | `ciik` |
| ee | `ee` | /leeŋ/ | spielen | `leeng` |
| ei | `ei` | /kei/ | Erbe | `kei` |
| ɛɛ | `eeae` | /kɛɛ/ | Kropf | `keeae` |
| ɨɨ | `eeu` | /kɨɨ/ | wie folgt | `keeu` |
| əə | `ooe` | /chəə/ | Holz | `chooe` |
| əɨ | `oeu` | /dəɨ/ | Brache | `doeu` |
| aa | `aa` | /taa/ | Großvater | `taa` |
| uu | `uu` | /kuu/ | Paar | `kuu` |
| oo | `oo` | /koo/ | Kuh | `koo` |
| ou | `ou` | /kou/ | umrühren | `kou` |
| ɔɔ | `oor` | /kɔɔ/ | stumm | `koor` |
| ɑɑ | `aar` | /kɑɑ/ | Hals | `kaar` |
| iə | `ia` | /tiəp/ | Schüssel | `tiap` |
| ɨə | `eua` | /tɨə/ | Zwerg | `teua` |
| uə | `ua` | /kuə/ | Hülse | `kua` |
| ae | `ae` | /kmae/ | Khmer | `kmae` |
| aə | `aoe` | /baə/ | wenn | `baoe` |
| ao | `ao` | /kao/ | rasieren | `kao` |
| ɔə | `ora` | nicht gelesen | offen | offen |

### Kurze Vokale (8)

| Lautwert | Eingabe (Entwurf) |
|---|---|
| i | `i` |
| e | `e` |
| ɨ | `eu` |
| ə | `oe` |
| a | `a` |
| ɑ | `ar` |
| u | `u` |
| o | `o` |

### Kurze Diphthonge (3)

| Lautwert | Eingabe (Entwurf) | Beispiel | Bedeutung | Beispieleingabe (Entwurf) |
|---|---|---|---|---|
| ĕə | `ea` | /leəq/ | Gummilack | `leaq` |
| ŏə | `oa` | /toəp/ | Heer | `toap` |
| ŭə | `ue` | /yŭəl/ | verstehen | `yuel` |

Offene Punkte im Entwurf:
- `ua` gilt für das lange /uə/, das kurze /ŭə/ bekommt deshalb `ue`.
- `ooe`, `oeu` und `eua` beginnen mit den Namen anderer Vokale (`oo`, `oe`, `eu`); die Eingabe braucht längste Übereinstimmung zuerst.
- /ɔə/ hat keinen belegten Beispielwert, das Beispiel fehlt.
- Die Betonung (betont gegen unbetont) bestimmt /eq/ gegen /e/ und /oq/ gegen /o/ und kommt nur über das Wörterbuch.

## Testwörter Silbeneingabe (Entwurf)

Stand 2026-12-16, Status: Entwurf. Die Eingaben nutzen die Namen der Vokaltabelle. Abweichend vom Prototyp (Python, nicht im Browser) steht in der Tabelle `e` für េ; der Prototyp nahm `ee`, weil `e` in der a-Reihe auch ិ heißt (Namenskonflikt, offen). Die Doppelung nach E7 ist im Prototyp noch nicht eingebaut. Die Transkriptionen der zweiten Tabelle stammen aus Huffman (Übungen und Charts in Klammern); die Khmer-Schreibung dazu ist gegen Wiktionary (kaikki.org) zu prüfen.

### Im Prototyp simuliert

| Eingabe | Ergebnis | Erwartet | Bewertung |
|---|---|---|---|
| `kei` / `kii` | កី / គី | gleich | stimmt |
| `mei` / `mii` | ម៉ី / មី | gleich | stimmt (Konverter automatisch) |
| `sei` / `sii` | សី / ស៊ី | gleich | stimmt |
| `paa` / `pii` | ប៉ា / ពី | gleich | stimmt |
| `dai` / `bei` / `mae` | ដៃ / បី / ម៉ែ | gleich | stimmt |
| `tuu` / `kuu` | ទូ / គូ | gleich | stimmt |
| `tau` / `tov` | តៅ / ទៅ | gleich | stimmt |
| `kou` | កូ und គោ | beide | zwei Kandidaten (Redundanz) |
| `keu` | កឺ und គើ | beide | zwei Kandidaten (Redundanz) |
| `ke` | កិ und គេ | គេ | Namenskonflikt `e` |
| `tuek` | ទឹក | gleich | stimmt (4 Auslautvarianten) |
| `saal` / `baat` / `baan` | សាល / បាត / បាន | gleich | stimmt |
| `mean` / `tean` / `ngeay` | មាន / ទាន / ងាយ | gleich | stimmt |
| `kit` / `ket` | គិត / កិត | gleich | stimmt (Reihe über den Vokal) |
| `kon` / `kun` | កុន / គុន | gleich | stimmt |
| `luy` / `tuk` / `kaak` | លុយ / ទុក / កាក | gleich | stimmt |
| `sok` | សុក | សុខ | Auslaut `k` hat 4 Zeichen |
| `cuop` | ចួប und ជួប | ជួប | zwei Kandidaten (ួ gleich in beiden Reihen) |
| `cap` | ចប់ und ចាប់ | beide | zwei echte Schreibungen (Huffman Übungen 64 und 72) |
| `cup` | ជុប und ជប់ | beide | zwei echte Schreibungen (Huffman Übung 88) |

Auslautvarianten im Prototyp (Huffman Chart 3): `k` 4 Zeichen, `p` 4, `t` 8, `c` 2, `n` 2, `h` 2, die übrigen eines. Die Reihenfolge nach Häufigkeit ist nicht gemessen.

### Noch nicht simuliert

| Gruppe | Beispiele (Huffman-Transkription) | Was sie prüft |
|---|---|---|
| Diakritika ំ ះ | `cam`, `cum`, `kham`, `tum`, `qam`; `tah`, `teh`, `pah`, `pheh` | Anusvara und Reahmuk, Vokalwert je Reihe (Übungen 101 bis 108) |
| Verbundene Vokale | `dom`, `tum`, `kom` (ុំ); `cam`, `com`, `kam` (ាំ); `ceh`, `cih`, `puh` (ិះ, ុះ); `seh`, `nih` (េះ); `kah`, `kuh` (ោះ) | Vokal, Anusvara und ះ zusammen (Übungen 103 bis 113) |
| Auslaut `q` oder `k` | `kaaq`, `niq`, `miq`, `caaq`, `saaq` gegen `ciik`, `riik`, `meek`, `leek` | Velarer Auslaut nach kurzem oder langem Vokal (Übungen 58 bis 60) |
| Kurzer Vokal mit Bantâk | `caap` gegen `cap`, `lup` gegen `luup`, `kat` gegen `kaat` | Länge nach E7 gegen Bantâk (Übungen 64 bis 78) |
| Stumme Endzeichen | `pii` (ពី und ពីរ), `kaa` (ការ), `kuu` (គូ und គូរ) | Was nur das Wörterbuch weiß (Übung 54, Chart 2) |
| Konverter-Sonderfälle | `faa`, `fei`, `maa`, `naa`, `laa` (ហ្វ, ហ្ម, ហ្ន, ហ្ល), `paccay` (ប ohne Konverter als `p`) | Grenzen von E9 (Übungen 50 und 183) |
| Cluster und Fußformen | `kmae` gegen `kmein`, `pteah`, `kbaal`, `psaa`, `sthaanii` | Aspirierte oder nicht aspirierte Schreibung, Fußformen (Übungen 155 bis 160) |
| Mehrere Silben | `kaafei`, `prateeh`, `kakaay`, `babul`, `qarun` | Trenner `-` (E6), unausgesprochene Vokale und Vorsilben (Übungen 140 bis 143, 185 bis 189) |
| Unabhängige Vokale | `qaoy`, `qwpuk`, `lii`, `rik`, `qout` | F5, `#`-Umschalten (Übungen 123 bis 139) |
| Inhärenter Vokal | `kaa` für ក allein, `koo` für គ allein | Namen für ɑː und ɔː offen |
| Doppelung | `aa` gegen `a`, `ii` gegen `i` | E7 im Prototyp noch nicht eingebaut |
| Randfälle | unlesbare Silbe (E10), Großbuchstaben, Zahlen, ។ ៗ | Rückfall und Zeichen (F6, E10) |

## Hinweise

Umschriftsysteme (Stand der Recherche):
- UNGEGN (1972, Bericht Version 4.0 von 2013): aussprachenah, mit Diakritika, nicht umkehrbar. Vokalwerte je Reihe.
- Geographic Department (GD): wie UNGEGN ohne Diakritika, in Kambodscha gebräuchlich.
- ALA-LC (2013): Zeichen für Zeichen, mit vielen Sonderzeichen, gibt die indischen Lautwerte wieder.
- Lehrbücher: Sak-Humphry (IPA-basiert, eigene Umschrift), Paiboon (Gilbert und Hang), Huffman, Filippi (IPA). Sie folgen der Aussprache und sind nicht umkehrbar.
- Wiktionary `Module:km-translit`: UNGEGN-nah, vereinfacht (Arbeitsquelle, keine Norm).

Quellen mit Stand:

| Quelle | Stand |
|---|---|
| `src/23-myanmar-khmer.js` (main) | vollständig |
| UNGEGN-Bericht, https://eki.ee/wgrs/rom1_km.htm | gelesen (HTML, mit Auslassungen im Abruf) |
| LOC, Khmer Romanization Table 2013, https://www.loc.gov/catdir/cpso/romanization/khmer.doc | gelesen |
| Sak-Humphry, Colloquial Cambodian (Vorschau, S. xi bis 36) | vollständig bis S. 36, Table 3 (Vokale) nicht enthalten |
| Wikipedia de, https://de.wikipedia.org/wiki/Khmer-Schrift | Ausschnitt |
| Wikipedia en, https://en.wikipedia.org/wiki/Khmer_script und https://en.wikipedia.org/wiki/Romanization_of_Khmer | Ausschnitt (Vokaltabelle gelesen) |
| Wikipedia en, https://en.wikipedia.org/wiki/Khmer_language | Ausschnitt (Vokaltabelle) |
| Sok, Basic Khmer, https://openbooks.lib.msu.edu/basickhmer/chapter/vowel-sounds-with-first-and-second-series/ | Ausschnitt (Kapitel 6.5) |
| Omniglot, https://omniglot.com/writing/khmer.htm | Ausschnitt |
| Fandom, https://languages.fandom.com/wiki/Khmer | Ausschnitt (ohne Schriftinhalt) |
| eurphon, https://eurphon.info/languages/html?lang_id=126 | Ausschnitt |
| Wiktionary, https://en.wiktionary.org/wiki/Module:km-translit | Ausschnitt |
| Paiboon, Cambodian for Beginners | OCR-Ausschnitt, nicht vollständig |
| Huffman, Cambodian System of Writing and Beginning Reader (PDF, 153 Seiten) | Ausschnitt (Glyphen in der Textextraktion teilweise unlesbar) |
| kaikki.org, Khmer machine-readable dictionary, https://kaikki.org/dictionary/Khmer/index.html | Ausschnitt (Indexseite und einzelne Einträge) |
| Filippi | nicht gelesen |

Testwörter (Eingabe im Ist-Stand, in einer Python-Nachbildung von `convertKhmer` geprüft, nicht im Browser): អក្សរ `qk_sR`; ខ្មែរ `kh_MaeR`; កម្ពុជា `kM_PuJaa`; មណ្ឌល `MNn_DdL`; ពន្លឺ `PN_Loee`; សន្តិភាព `sN_tiPhaaP`; ជំនឿ `J@Noea`; ទៅ `Tau`.

## Offene Punkte

- F1 bis F11 in `khmer-fragen.md`, davon zuerst F1 und F2.
- Vokalnamen: GD-Namen mit Doppelung oder Huffman-ähnliche Namen wie bei Thai (`eu`, `oe`, `ae`, `or`); Namen für den inhärenten Vokal; Kollisionen (ើ o-Reihe und ឺ a-Reihe `eu`, ោ o-Reihe und ូ a-Reihe `ou`); Namenskonflikt `e` (ិ a-Reihe gegen េ).
- Testwörter: Die Gruppen der zweiten Tabelle sind noch nicht simuliert; die Khmer-Schreibung der Huffman-Beispiele ist gegen Wiktionary zu prüfen.
- Tabellen von Paiboon, Sak-Humphry (Table 3), Huffman (Vokaltabelle, Anhang B) und Filippi fehlen oder sind nur als Ausschnitt gelesen.
- Code-Branch: Ein Branch `version/1.8.5` existiert nicht.
- Hilfeseite und Schema werden erst nach der URS geändert.
