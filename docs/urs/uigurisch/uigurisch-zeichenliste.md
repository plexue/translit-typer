# Uigurisch, Zeichenliste

Stand: 2026-12-13. Status: Entwurf. Format: ZL-Z10 (neun Spalten). Der erste Abschnitt (Arabisch) ist der Standard (ZL-B9). Entscheidungen: `uigurisch.md`.

## Arabisch (Schema `ugar`, Standard)

Quellen: Wikipedia, Uyghur Arabic alphabet (Ausschnitt; IPA, Reihenfolge, Beispiele); r12a, Arabic (Uighur) orthography notes (Ausschnitt); Omniglot, Uyghur (Ausschnitt; das Alphabet liegt nur als Grafik vor); Learning Uyghur, Teil 9 (Beispielwörter ژ; nicht redaktionell geprüft); nk2028, Uyghur Alphabet (Beispielwörter ف; nicht redaktionell geprüft); Uyghurman, Wörterbuch (Ausschnitt; Beispielwörter Nr. 22, 26, 27, 29, 31; nicht redaktionell geprüft); everyalphabet.com, Uyghur (Ausschnitt; Zahlwörter Nr. 17, 26, 27, 32; nicht redaktionell geprüft); Teklimakandin Salam, A Handbook of Modern Uyghur (Ausschnitt; Nr. 17). Nicht gelesen: languages.fandom.com, eurphon.info.

Eingabe und "heute": Stand der Karte `ugar` in `src/35n-uyghur-arabic.js` (Blob `ac68bd0b`). IPA in eckigen Klammern nach der Wikipedia-Konvention (Nutzer, 2026-12-08). Die Ausgaben bei Beispiel hat Perplexity mit einem Nachbau von `ugWord` berechnet, nicht mit der Engine. Ausgenommen sind die Satzzeichen in den Beispielen Nr. 34, 35 und 36 (2026-12-17): Die Wörter sind berechnet, ، ؛ ؟ von Hand gebildet, weil das Schema sie noch nicht erzeugt (E5). Die Beispiele Nr. 17, 22, 26, 27, 29, 31 und 32 wurden am 2026-12-17 mit dem Nachbau nachgerechnet und stimmen mit den Quellen überein. Bei `ijtimaiy`, `renggi`, `saet` und `irade` ist die Eingabe aus der arabischen Schreibung der Quelle abgeleitet. Wikipedia schreibt `seriq` für سېرىق; die Eingabe für ې ist aber `é`, `ë` oder `ee`, daher steht `sëriq`.

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | ا | [ɑ] | `a` | `a` | - | heute `a` → ا; Wikipedia 1 (ئا) | `arislan` → ئارىسلان | Entwurf (2026-12-08) |
| 2 | ە | [æ] | `e` | `e` | - | heute `e` → ە; Wikipedia 2 (ئە); r12a und Wiktionary [ɛ] | `Qeshqer` → قەشقەر | Entwurf (2026-12-08) |
| 3 | ب | [b] | `b` | `b` | - | heute `b` → ب; wortfinal stimmlos [p] (r12a); Wikipedia 3 | `bughra` → بۇغرا | Entwurf (2026-12-08) |
| 4 | پ | [p] | `p` | `p` | - | heute `p` → پ; Wikipedia 4 | `kapir` → كاپىر | Entwurf (2026-12-08) |
| 5 | ت | [t] | `t` | `t` | - | heute `t` → ت; Wikipedia 5 | `töt` → تۆت | Entwurf (2026-12-08) |
| 6 | ج | [d͡ʒ] | `j` | `j` | - | heute `j` → ج; Wikipedia 6 | `ijtimaiy` → ئىجتىمائىي | Entwurf (2026-12-08) |
| 7 | چ | [t͡ʃ] | `ch` | `ch` | - | heute `ch` → چ; Wikipedia 7 | `pichaq` → پىچاق | Entwurf (2026-12-08) |
| 8 | خ | [χ] | `x` | `x` | - | heute `x` → خ; Wikipedia 8 | `xelq` → خەلق | Entwurf (2026-12-08) |
| 9 | د | [d] | `d` | `d` | - | heute `d` → د; wortfinal stimmlos [t] (r12a); Wikipedia 9 | `Dolan` → دولان | Entwurf (2026-12-08) |
| 10 | ر | [r] | `r` | `r` | - | heute `r` → ر; Wikipedia 10 | `Maralbëshi` → مارالبېشى | Entwurf (2026-12-08) |
| 11 | ز | [z] | `z` | `z` | - | heute `z` → ز; Wikipedia 11 | `zal` → زال | Entwurf (2026-12-08) |
| 12 | ژ | [ʒ] | `zh` | `zh` | - | heute `zh` → ژ; Wikipedia 12; Lehnwortbuchstabe | `zhurnal` → ژۇرنال | Annahme (2026-12-08) |
| 13 | س | [s] | `s` | `s` | - | heute `s` → س; Wikipedia 13 | `sultan` → سۇلتان | Entwurf (2026-12-08) |
| 14 | ش | [ʃ] | `sh` | `sh` | - | heute `sh` → ش; Wikipedia 14 | `sheher` → شەھەر | Entwurf (2026-12-08) |
| 15 | غ | [ʁ] | `gh` | `gh` | - | heute `gh` → غ; Wikipedia 15 | `tagh` → تاغ | Entwurf (2026-12-08) |
| 16 | ف | [f] | `f` | `f` | - | heute `f` → ف; Wikipedia 16; nur in sehr jungen Lehnwörtern (r12a) | `famile` → فامىلە | Annahme (2026-12-08) |
| 17 | ق | [q] | `q` | `q` | - | heute `q` → ق; Wikipedia 17 | `toqquz` → توققۇز; `qatnash` → قاتناش | Entwurf (2026-12-13) |
| 18 | ك | [k] | `k` | `k` | - | heute `k` → ك; Wikipedia 18 | `kündüz` → كۈندۈز | Entwurf (2026-12-08) |
| 19 | گ | [ɡ] | `g` | `g` | - | heute `g` → گ; wortfinal stimmlos [k] (r12a); Wikipedia 19 | `renggi` → رەڭگى | Entwurf (2026-12-08) |
| 20 | ڭ | [ŋ] | `ng` | `ng` | - | heute `ng` → ڭ; Wikipedia 20 | `Yëngisar` → يېڭىسار | Entwurf (2026-12-08) |
| 21 | ل | [l] | `l` | `l` | - | heute `l` → ل; Wikipedia 21 | `Alte` → ئالتە | Entwurf (2026-12-08) |
| 22 | م | [m] | `m` | `m` | - | heute `m` → م; Wikipedia 22 | `mektep` → مەكتەپ; `salam` → سالام | Entwurf (2026-12-13) |
| 23 | ن | [n] | `n` | `n` | - | heute `n` → ن; Wikipedia 23 | `din` → دىن | Entwurf (2026-12-08) |
| 24 | ھ | [h] | `h` | `h` | - | heute `h` → ھ; Wikipedia 24; r12a nennt in der Phonemtabelle [ɦ] | `Hesen` → ھەسەن | Entwurf (2026-12-08) |
| 25 | و | [o] | `o` | `o` | - | heute `o` → و; Wikipedia 25 (ئو) | `Xoten` → خوتەن | Entwurf (2026-12-08) |
| 26 | ۇ | [u] | `u` | `u` | - | heute `u` → ۇ; Wikipedia 26 (ئۇ); r12a [u] [ʊ] | `su` → سۇ; `toqquz` → توققۇز | Entwurf (2026-12-13) |
| 27 | ۆ | [ø] | `ö` | `ö`, `oe` | - | heute `ö`, `oe` → ۆ; Wikipedia 27 (ئۆ) | `öy` → ئۆي; `nöl` → نۆل | Entwurf (2026-12-13) |
| 28 | ۈ | [ʏ] | `ü` | `ü`, `ue` | - | heute `ü`, `ue` → ۈ; Wikipedia 28 (ئۈ); r12a [y] [ʏ] | `Yüsüp` → يۈسۈپ | Entwurf (2026-12-08) |
| 29 | ۋ | [v~w] | `w` | `w` | - | heute `w` → ۋ; Wikipedia 29; r12a [w], [v] nur in sehr jungen Lehnwörtern | `weten` → ۋەتەن | Entwurf (2026-12-13) |
| 30 | ې | [e] | `ë` | `é`, `ë`, `ee` | - | heute `é`, `ë`, `ee` → ې; Wikipedia 30 (ئې) | `sëriq` → سېرىق | Entwurf (2026-12-08) |
| 31 | ى | [ɪ~ɯ] | `i` | `i` | - | heute `i` → ى; Wikipedia 31 (ئى); r12a [i] [ɪ] | `kitab` → كىتاب; `til` → تىل | Entwurf (2026-12-13) |
| 32 | ي | [j] | `y` | `y` | - | heute `y` → ي; Wikipedia 32 | `yette` → يەتتە | Entwurf (2026-12-13) |
| 33 | ئ | [ʔ] | `-` | `'` | Hamza vor Vokal (ugar): Träger ئ; Auslöser Wortanfang vor Vokal, nach Vokal, `'` an jeder Stelle; `\` unterdrückt | heute `a` am Wortanfang → ئا, `'` wird ignoriert; neu: `'` erzeugt ئ (Nutzer, 2026-12-13); Wikipedia (Anmerkung zu ئ), r12a (Hamza auf Zahn) | `irade` → ئىرادە; `saet` → سائەت; `sa'et` → سائەت | Entwurf (2026-12-17) |
| 34 | ، | - | `-` | `,` | - | heute nicht im Schema, `,` bleibt unverändert; das Schema soll es erzeugen (Nutzer, 2026-12-08); r12a nennt ، ؛ ؟ als Satzzeichen; Ausnahme mit `\` bestätigt (E5, 2026-12-13; A10, E6, 2027-01-01) | `ot, yol` → ئوت، يول | bestätigt (2026-12-08); Beispiel Annahme (2026-12-17) |
| 35 | ؛ | - | `-` | `;` | - | wie Nr. 34 | `ot; yol` → ئوت؛ يول; `yaxshi; rehmet` → ياخشى؛ رەھمەت; `kündüz; tün` → كۈندۈز؛ تۈن | bestätigt (2026-12-08); Beispiele Annahme (2026-12-13) |
| 36 | ؟ | - | `-` | `?` | - | wie Nr. 34 | `nëme?` → نېمە؟ | bestätigt (2026-12-08); Beispiel Annahme (2026-12-13) |

## Kyrillisch (Schema `ug`)

Quellen: Wikipedia (en), Uyghur Cyrillic alphabet (Ausschnitt; IPA aus der Buchstabentabelle); Kontovas, Reading Uyghur (nur als Suchausschnitt gelesen; Zuordnung von ULY `j` und `zh`); Beispielwörter aus Wikipedia (ug), uygur.com, Wiktionary (Kategorie), Tilachar-Wörterbuch, Katalog der Nationalbibliothek Kasachstans, fsymbols (Nr. 36; Sammelseite, kein Wörterbuch), Baidu Baike und Wikipedia (ru) (je Ausschnitt; nicht redaktionell geprüft). Nicht gelesen: languages.fandom.com, eurphon.info.

Eingabe und "heute": Stand des Schemas `ug` und der Basis `cyr` (`src/00-cyrillic-basis.js`, Blob `fca42519`). Änderungen nach Nutzerentscheidung (2026-12-13) stehen in der Begründung. IPA in eckigen Klammern (ZL-Z11); g als ɡ, Affrikaten mit Bogen. Beispiele: zwei bis drei je Zeile (ZL-B10); die kyrillische Form stammt aus der Quelle oder wurde von Perplexity von Hand aus der Eingabe gebildet, nicht mit der Engine berechnet. Einige Beispiele nutzen die geplanten Regeln E7, E11 und E12. Die Spalte Latein nennt die erste Eingabe als Grundform (Annahme, ZL-Z10). Nr. 37 bis 41 sind Lehnwortbuchstaben (ZL-Z3), die das Schema erzeugt; IPA "-", weil keine gelesene Quelle einen uigurischen Lautwert nennt (ZL-Z4 offen). Die Beispiele zu Nr. 9, 10, 29 und 37 bis 41 sind Annahmen ohne uigurischen Beleg.

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | А а | [ɑ], [a] | `a` | `a` | - | heute: a | `adäm` → адәм; `ular` → улар; `tarixqa` → тарихқа | Entwurf (2026-12-13) |
| 2 | Ә ә | [ɛ], [æ] | `e` | `e`, `ae`, `ä` | - | heute: ae, ä; neu auch e, angeglichen an Arabisch (Nutzer, 2026-12-13, E11) | `äqilgä` → әқилгә; `mäktäp` → мәктәп; `shähär` → шәһәр | Entwurf (2026-12-13) |
| 3 | Б б | [b] | `b` | `b` | - | heute: b | `bilän` → билән; `bapbaravär` → бапбаравәр | Entwurf (2026-12-13) |
| 4 | В в | [w], [v] | `v` | `v` | - | heute: v | `vijdangha` → виҗданға; `bapbaravär` → бапбаравәр | Entwurf (2026-12-13) |
| 5 | Г г | [ɡ] | `g` | `g` | - | heute: g | `tüzgüchi` → түзгүчи | Entwurf (2026-12-13) |
| 6 | Ғ ғ | [ʁ], [ɣ] | `gh` | `gh` | - | heute: gh | `tughulghan` → туғулған; `lughät` → луғәт; `chaghatay` → чағатай | Entwurf (2026-12-13) |
| 7 | Д д | [d] | `d` | `d` | - | heute: d | `därsliki` → дәрслики; `dölät` → дөләт; `adäm` → адәм | Entwurf (2026-12-13) |
| 8 | Е е | [e] | `ë` | `é`, `ë`, `ee` | - | heute: e, ye; neu é, ë, ee, angeglichen an Arabisch; `ye` entfällt (Nutzer, 2026-12-13, E11); je ergibt künftig җе (heute же) | `ëlinghan` → елинған; `këräk` → керәк; `qërindashliq` → қериндашлиқ | Entwurf (2026-12-13) |
| 9 | Ё ё | [jo] | `yo` | `yo` | - | heute: yo; jo ergibt künftig җо (heute жо) | `yolka` → ёлка | Annahme (2026-12-13) |
| 10 | Ж ж | [ʒ] | `zh` | `zh` | - | heute: j, zh; neu nur zh (Nutzer, 2026-12-13) | `zhurnal` → журнал | Annahme (2026-12-13) |
| 11 | Җ җ | [d͡ʒ] | `j` | `j` | - | heute: keine Taste; neu j (Nutzer, 2026-12-13); ULY j entspricht җ (Kontovas) | `jumhuriyiti` → җумһурийити; `shinjang` → шинҗаң; `vijdangha` → виҗданға | Entwurf (2026-12-13) |
| 12 | З з | [z] | `z` | `z` | - | heute: z | `zanidinla` → занидинла; `izzät` → иззәт; `uzaq` → узақ | Entwurf (2026-12-13) |
| 13 | И и | [i], [ɨ] | `i` | `i` | - | heute: i | `igä` → игә; `bir` → бир; `tüzgüchi` → түзгүчи | Entwurf (2026-12-13) |
| 14 | Й й | [j] | `y` | `y` | - | heute: y | `yëtäkchisi` → йетәкчиси; `uyghur` → уйғур; `Xitay` → Хитай | Entwurf (2026-12-13) |
| 15 | К к | [k] | `k` | `k` | - | heute: k | `këräk` → керәк; `mäktäp` → мәктәп; `sözlük` → сөзлүк | Entwurf (2026-12-13) |
| 16 | Қ қ | [q] | `q` | `q` | - | heute: q | `qazan` → қазан; `äqilgä` → әқилгә; `qërindashliq` → қериндашлиқ | Entwurf (2026-12-13) |
| 17 | Л л | [l] | `l` | `l` | - | heute: l | `lughät` → луғәт; `ular` → улар; `til` → тил | Entwurf (2026-12-13) |
| 18 | М м | [m] | `m` | `m` | - | heute: m | `mäktäp` → мәктәп; `hämmä` → һәммә; `adäm` → адәм | Entwurf (2026-12-13) |
| 19 | Н н | [n] | `n` | `n` | - | heute: n | `näshriyati` → нәшрийати; `munasivitigä` → мунасивитигә; `bilän` → билән | Entwurf (2026-12-13) |
| 20 | Ң ң | [ŋ] | `ng` | `ng`, `ñ` | - | heute: ng, ñ | `jungxua` → җуңхуа; `shinjang` → шинҗаң | Entwurf (2026-12-13) |
| 21 | О о | [o], [ɔ] | `o` | `o` | - | heute: o | `ottura` → оттура; `bolup` → болуп | Entwurf (2026-12-13) |
| 22 | Ө ө | [ø] | `oe` | `oe`, `ö` | - | heute: oe, ö | `özbäkistan` → өзбәкистан; `hörmät` → һөрмәт; `dölät` → дөләт | Entwurf (2026-12-13) |
| 23 | П п | [p] | `p` | `p` | - | heute: p | `päri` → пәри; `bapbaravär` → бапбаравәр; `bolup` → болуп | Entwurf (2026-12-13) |
| 24 | Р р | [r], [ɾ] | `r` | `r` | - | heute: r | `rät` → рәт; `urush` → уруш; `shähär` → шәһәр | Entwurf (2026-12-13) |
| 25 | С с | [s] | `s` | `s` | - | heute: s | `sözlük` → сөзлүк; `dastixan` → дастихан | Entwurf (2026-12-13) |
| 26 | Т т | [t] | `t` | `t` | - | heute: t | `tughulghan` → туғулған; `ottura` → оттура; `hörmät` → һөрмәт | Entwurf (2026-12-13) |
| 27 | У у | [u], [ʊ] | `u` | `u` | - | heute: u | `ular` → улар; `burun` → бурун; `qollinilidu` → қоллинилиду | Entwurf (2026-12-13) |
| 28 | Ү ү | [y], [ʏ] | `ue` | `ue`, `ü` | - | heute: ue, ü | `üzüm` → үзүм; `tüzgüchi` → түзгүчи | Entwurf (2026-12-13) |
| 29 | Ф ф | [f], [ɸ] | `f` | `f` | - | heute: f | `familä` → фамилә | Annahme (2026-12-13) |
| 30 | Х х | [χ], [x] | `x` | `x`, `kh` | - | heute: x, kh (h ergibt һ) | `xälq` → хәлқ; `tarixqa` → тарихқа | Entwurf (2026-12-13) |
| 31 | Һ һ | [h], [ɦ] | `h` | `h` | - | heute: h | `hämmä` → һәммә; `shähär` → шәһәр; `roh` → роһ | Entwurf (2026-12-13) |
| 32 | Ц ц | [t͡s] | `ts` | `ts` | - | heute: ts | `Tsunvazo` → Цунвазо | Entwurf (2026-12-13) |
| 33 | Ч ч | [t͡ʃ] | `ch` | `ch` | - | heute: ch | `chaghatay` → чағатай; `uyghurchä` → уйғурчә | Entwurf (2026-12-13) |
| 34 | Ш ш | [ʃ] | `sh` | `sh` | - | heute: sh | `shinjang` → шинҗаң; `qërindashliq` → қериндашлиқ; `urush` → уруш | Entwurf (2026-12-13) |
| 35 | Ю ю | [ju] | `yu` | `yu` | - | heute: yu; ju ergibt künftig җу (heute жу) | `milyun` → милюн | Entwurf (2026-12-13) |
| 36 | Я я | [ja] | `ya` | `ya` | - | heute: ya; ja ergibt künftig җа (heute жа); Wikipedia (en) und (ru) [ja]; Kontovas ULY `ya`; Beispiel bei fsymbols (Sammelseite, kein Wörterbuch) | `yaxshi` → яхши | Entwurf (2026-12-13) |
| 37 | Ы ы | - | `ı` | `ı` | - | heute: ı; Lehnwortbuchstabe; Zuordnung aus dem Schema, kein Beleg gelesen | `tı` → ты | Annahme (2026-12-13) |
| 38 | Э э | - | `eh` | `eh` | - | heute: eh (Basis `cyr`); Lehnwortbuchstabe; Zuordnung aus dem Schema, kein Beleg gelesen | `ehra` → эра | Annahme (2026-12-13) |
| 39 | Щ щ | - | `shch` | `shch`, `sch` | - | heute: shch, sch (Basis `cyr`); Lehnwortbuchstabe; Zuordnung aus dem Schema, kein Beleg gelesen | `borshch` → борщ | Annahme (2026-12-13) |
| 40 | Ъ ъ | - | ``` `` ``` | ``` `` ``` | - | heute: `"` (Basis `cyr`); neu zwei Backticks, `"` entfällt (Nutzer, 2026-12-13, E12); Lehnwortbuchstabe; Zuordnung aus dem Schema, kein Beleg gelesen | ``` s``ezd ``` → съезд | Entwurf (2026-12-13) |
| 41 | Ь ь | - | `` ` `` | `` ` `` | - | heute: `'` (Basis `cyr`); neu ein Backtick, `'` entfällt (Nutzer, 2026-12-13, E12); Lehnwortbuchstabe; Zuordnung aus dem Schema, kein Beleg gelesen | `` fil`m `` → фильм | Entwurf (2026-12-13) |
