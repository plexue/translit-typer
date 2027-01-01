# Zeichenliste IPA Uigurisch arabisch (#235)

Stand: 2026-12-08. Status: Entwurf, außer den Zeilen 34, 35 und 37 (bestätigt). Die Spalte „Eingabevorschlag“ und die Angaben „heute“ geben den Stand der Karte `ugar` in `src/35n-uyghur-arabic.js` (Blob `ac68bd0b`) wieder. Die IPA-Werte folgen der Wikipedia-Konvention (Nutzer, 2026-12-08, eckige Klammern) und weichen bei ئە, ئى, ۋ, ئۇ, ئۈ und ھ von `docs/help/daten/ugar.json` (Blob `ae1e26f`) ab; die JSON-Datei ist nicht angepasst (E1, offen). Spalten nach `docs/urs-allgemein/urs-zeichentabellen.md` (Issue #323); die Spalte Latein entfällt (Z8, Entscheidung des Nutzers vom 2026-12-08). Die Zeilen 1 bis 32 folgen der Reihenfolge der Wikipedia, Zeile 33 (ئ) ist ein Zusatz, die Zeilen 36 und 37 sind Zeichen, die das Schema nicht erzeugt (Z9); die Zeilen 34 und 35 soll das Schema erzeugen, sind aber noch nicht gebaut.

## Quellen

- Wikipedia: [Uyghur Arabic alphabet](https://en.wikipedia.org/wiki/Uyghur_Arabic_alphabet) (vollständig gelesen; IPA, Reihenfolge, Beispiele)
- r12a-ug: [r12a, Arabic (Uighur) orthography notes](https://r12a.github.io/scripts/arab/ug.html) (Ausschnitt; eingeklappte Listen nicht gelesen)
- Omniglot: [Uyghur](https://omniglot.com/writing/uyghur.htm) (Ausschnitt; das Alphabet liegt nur als Grafik oder Excel vor, kein Vergleich möglich)
- Learning Uyghur: [Learning to Read Uyghur, Teil 9](https://www.learninguyghur.com/2020/05/learning-to-read-part-9.html) (Beispielwörter ژ; nicht redaktionell geprüft)
- nk2028: [Uyghur Alphabet](https://nk2028.shn.hk/uyghur/alphabet/zh-CN.html) (Beispielwörter ف; nicht redaktionell geprüft)
- Nicht gelesen: languages.fandom.com, eurphon.info

Die Ausgaben bei „Beispiel“ hat Perplexity mit einem Nachbau von `ugWord` berechnet, nicht mit der Engine. Sie stimmen mit der arabischen Schreibung der genannten Quelle überein. Wikipedia schreibt `seriq` für سېرىق; die Eingabe für ې ist aber `é`, `ë` oder `ee`, `seriq` ergibt سەرىق. Die Beispiele nutzen deshalb `sëriq`. Bei `ijtimaiy`, `renggi`, `etiwar` und `ördek` ist die Eingabe aus der arabischen Schreibung abgeleitet.

## Zeichen

| Nr. | Arabisch | IPA | Eingabevorschlag | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|
| 1 | ا | [ɑ] | `a` | heute `a` → ا; Wikipedia 1 (ئا) | `arislan` → ئارىسلان (Wikipedia) | Entwurf (2026-12-08) |
| 2 | ە | [æ] | `e` | heute `e` → ە; Wikipedia 2 (ئە); r12a und Wiktionary [ɛ] | `Qeshqer` → قەشقەر (Wikipedia) | Entwurf (2026-12-08) |
| 3 | ب | [b] | `b` | heute `b` → ب; wortfinal stimmlos [p] (r12a); Wikipedia 3 | `bughra` → بۇغرا (Wikipedia) | Entwurf (2026-12-08) |
| 4 | پ | [p] | `p` | heute `p` → پ; Wikipedia 4 | `kapir` → كاپىر (Wikipedia) | Entwurf (2026-12-08) |
| 5 | ت | [t] | `t` | heute `t` → ت; Wikipedia 5 | `töt` → تۆت (r12a-ug) | Entwurf (2026-12-08) |
| 6 | ج | [d͡ʒ] | `j` | heute `j` → ج; Wikipedia 6 | `ijtimaiy` → ئىجتىمائىي (r12a-ug) | Entwurf (2026-12-08) |
| 7 | چ | [t͡ʃ] | `ch` | heute `ch` → چ; Wikipedia 7 | `pichaq` → پىچاق (Wikipedia) | Entwurf (2026-12-08) |
| 8 | خ | [χ] | `x` | heute `x` → خ; Wikipedia 8 | `xelq` → خەلق (Wikipedia) | Entwurf (2026-12-08) |
| 9 | د | [d] | `d` | heute `d` → د; wortfinal stimmlos [t] (r12a); Wikipedia 9 | `Dolan` → دولان (Wikipedia) | Entwurf (2026-12-08) |
| 10 | ر | [r] | `r` | heute `r` → ر; Wikipedia 10 | `Maralbëshi` → مارالبېشى (Wikipedia) | Entwurf (2026-12-08) |
| 11 | ز | [z] | `z` | heute `z` → ز; Wikipedia 11 | `zal` → زال (Learning Uyghur) | Entwurf (2026-12-08) |
| 12 | ژ | [ʒ] | `zh` | heute `zh` → ژ; Wikipedia 12; Lehnwortbuchstabe | `zhurnal` → ژۇرنال (Learning Uyghur, nk2028) | Annahme (2026-12-08) |
| 13 | س | [s] | `s` | heute `s` → س; Wikipedia 13 | `sultan` → سۇلتان (Wikipedia) | Entwurf (2026-12-08) |
| 14 | ش | [ʃ] | `sh` | heute `sh` → ش; Wikipedia 14 | `sheher` → شەھەر (Wikipedia, „Alte sheher“) | Entwurf (2026-12-08) |
| 15 | غ | [ʁ] | `gh` | heute `gh` → غ; Wikipedia 15 | `tagh` → تاغ (Learning Uyghur) | Entwurf (2026-12-08) |
| 16 | ف | [f] | `f` | heute `f` → ف; Wikipedia 16; nur in sehr jungen Lehnwörtern (r12a) | `famile` → فامىلە (nk2028) | Annahme (2026-12-08) |
| 17 | ق | [q] | `q` | heute `q` → ق; Wikipedia 17 | `qiz` → قىز (Learning Uyghur) | Entwurf (2026-12-08) |
| 18 | ك | [k] | `k` | heute `k` → ك; Wikipedia 18 | `kündüz` → كۈندۈز (Wikipedia) | Entwurf (2026-12-08) |
| 19 | گ | [ɡ] | `g` | heute `g` → گ; wortfinal stimmlos [k] (r12a); Wikipedia 19 | `renggi` → رەڭگى (r12a-ug) | Entwurf (2026-12-08) |
| 20 | ڭ | [ŋ] | `ng` | heute `ng` → ڭ; Wikipedia 20 | `Yëngisar` → يېڭىسار (Wikipedia) | Entwurf (2026-12-08) |
| 21 | ل | [l] | `l` | heute `l` → ل; Wikipedia 21 | `Alte` → ئالتە (Wikipedia, „Alte sheher“) | Entwurf (2026-12-08) |
| 22 | م | [m] | `m` | heute `m` → م; Wikipedia 22 | `musulman` → مۇسۇلمان (Wikipedia) | Entwurf (2026-12-08) |
| 23 | ن | [n] | `n` | heute `n` → ن; Wikipedia 23 | `din` → دىن (Wikipedia) | Entwurf (2026-12-08) |
| 24 | ھ | [h] | `h` | heute `h` → ھ; Wikipedia 24; r12a nennt in der Phonemtabelle [ɦ] | `Hesen` → ھەسەن (Wikipedia) | Entwurf (2026-12-08) |
| 25 | و | [o] | `o` | heute `o` → و; Wikipedia 25 (ئو) | `Xoten` → خوتەن (Wikipedia) | Entwurf (2026-12-08) |
| 26 | ۇ | [u] | `u` | heute `u` → ۇ; Wikipedia 26 (ئۇ); r12a [u] [ʊ] | `musulman` → مۇسۇلمان (Wikipedia) | Entwurf (2026-12-08) |
| 27 | ۆ | [ø] | `ö`, `oe` | heute `ö`, `oe` → ۆ; Wikipedia 27 (ئۆ) | `ördek` → ئۆردەك (Wikipedia) | Entwurf (2026-12-08) |
| 28 | ۈ | [ʏ] | `ü`, `ue` | heute `ü`, `ue` → ۈ; Wikipedia 28 (ئۈ); r12a [y] [ʏ] | `Yüsüp` → يۈسۈپ (Wikipedia) | Entwurf (2026-12-08) |
| 29 | ۋ | [v~w] | `w` | heute `w` → ۋ; Wikipedia 29; r12a [w], [v] nur in sehr jungen Lehnwörtern | `etiwar` → ئەتىۋار (r12a-ug) | Entwurf (2026-12-08) |
| 30 | ې | [e] | `é`, `ë`, `ee` | heute `é`, `ë`, `ee` → ې; Wikipedia 30 (ئې) | `sëriq` → سېرىق (Wikipedia) | Entwurf (2026-12-08) |
| 31 | ى | [ɪ~ɯ] | `i` | heute `i` → ى; Wikipedia 31 (ئى); r12a [i] [ɪ] | `pichaq` → پىچاق (Wikipedia) | Entwurf (2026-12-08) |
| 32 | ي | [j] | `y` | heute `y` → ي; Wikipedia 32 | `Yüsüp` → يۈسۈپ (Wikipedia) | Entwurf (2026-12-08) |
| 33 | ئ | [ʔ] | automatisch vor Vokal am Wortanfang und nach Vokal; `\` unterdrückt es | heute `a` am Wortanfang → ئا; Wikipedia (Anmerkung zu ئ), r12a (Hamza auf Zahn) | `irade` → ئىرادە (r12a-ug) | Entwurf (2026-12-08) |
| 34 | ۰ bis ۹ | - | `0` bis `9` | ER-Z19; heute nicht im Schema, Ziffern bleiben unverändert; r12a nennt ASCII-Ziffern | - | bestätigt (Nutzer, 2027-01-01) |
| 35 | ، ؛ ؟ | - | `,` `;` `?` | heute nicht im Schema, `,` `;` `?` bleiben unverändert; das Schema soll sie erzeugen (Nutzer, 2026-12-08); r12a nennt ، ؛ ؟ als Satzzeichen | - | bestätigt (2026-12-08); Ausnahme mit `\` bestätigt (2027-01-01, E6) |
| 36 | . ! : ( ) | - | - | heute nicht im Schema, bleiben unverändert; r12a nennt diese ASCII-Zeichen als Satzzeichen der Schrift | - | Entwurf (2026-12-08) |
| 37 | « » | - | - | heute nicht im Schema; r12a nennt « » als Anführungszeichen (mit Vorbehalt, ASCII-Anführungszeichen möglich) | - | bestätigt (2026-12-08) |
