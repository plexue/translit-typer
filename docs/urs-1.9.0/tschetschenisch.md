# Tschetschenisch (Überarbeitung)

Datum: 2026-12-03. Status: Entwurf. Issue: #197 (arabische Schrift).

Gelesen am 2026-12-03: Die bisherige Umsetzung ist die Zeile `ce` in `src/04-cyrillic-more.js` (Blob-SHA 7a61148b715cbd9b6c502715c5ed101adc4d0d23) mit der Basis aus `src/00-cyrillic-basis.js` (Blob-SHA 6a823454719f59f229253b80f2875d79511f47bf). Die Spalte "Bestand" ist aus diesen Schema-Zeilen abgeleitet; die Engine ist nicht gelesen, das tatsächliche Verhalten ist nicht geprüft. Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Registrierung, Hilfeseiten, README.md, NOTICE.md. Die Fandom-Seite war nicht abrufbar.

## Stand

Stand 2026-12-03: Gruppen 1 bis 4 (Nr. 1 bis 28) der kyrillischen Tabelle sind besprochen und bestätigt; die übrigen Zeilen sind Vorschläge (Status "Vorschlag", nichts bestätigt). Die arabische Tabelle hat noch keine Eingaben ("—").

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| T1 | Wird die arabische Schrift für Tschetschenisch aufgenommen? | Ja, zusätzlich zur kyrillischen Schrift | bestätigt (Nutzer 2026-12-03, Issue #197) |
| T2 | Welche arabische Variante? | Offen. Wikipedia nennt mehrere Reformen (1910, 1920, 1922); die Tabelle unten folgt der letzten Fassung vor 1925 | offen |
| T3 | Wie wird die Palochka eingegeben und ausgegeben? | Standard: Jede einzelne Palochka ergibt Ӏ (U+04C0); ein Button am Ausgabefeld schaltet auf den Umgebungsmodus um (wie K15 im Kabardinischen, Issue #170). Bestand: `\|` ergibt kleines ӏ (U+04CF) | bestätigt (Nutzer 2026-12-03) |
| T4 | Werden Юь und Яь aufgenommen? | Wikipedia: seit der Orthografie 2022 ersetzen йа, йаь, йу, йуь die Buchstaben я, яь, ю, юь außer in Fremdwörtern und Namen. Die Alphabet-Tabelle dort führt Юь und Яь noch auf, der Text nennt sie ausgeschlossen. Der Bestand hat beide | offen |
| T5 | Wie werden Ю und Я eingegeben? | Bestand: `yu` → ю, `ya` → я, dagegen `ju` → йу, `ja` → йа. Im Kabardinischen (K17) ist es umgekehrt. Für Е und Ё gelten `ye`, `je` und `yo`, `jo` (Zeilen 8, 9) | Е und Ё bestätigt (Nutzer 2026-12-03); Ю und Я offen |
| T6 | Gelten die Regeln des Kabardinischen (K9 bis K18) auch hier? | Offen; Bestand nutzt `\|` für die Palochka, `'` für ь | offen |
| T7 | Lateinische (1925, 1992) und georgische Schrift | Nicht Teil dieses Entwurfs | offen |
| T8 | Trennzeichen | `\` trennt Folgen, die sonst einen anderen Buchstaben ergäben: `a\e` (а+е), `o\e` (о+е), `u\e` (у+е), `z\h` (з+х), `g\h` (г+х), `j\e` (й+е), `j\o` (й+о), `q\'` (кх+Ӏ), `t\s` (т+с), `u\o` (у+о), `ue\oe` und `ü\ö` (уь+оь) | bestätigt (Nutzer 2026-12-03) für `a\e`, `o\e`, `u\e`, `z\h`, `q\'`, `t\s`; `g\h`, `j\e`, `j\o`, `u\o`, `ue\oe`, `ü\ö` folgen aus den Zeilen 6, 8, 9, 21, 22, Annahme |

## Zeichentabelle Kyrillisch (Entwurf)

Grundlage: Wikipedia (en), Abschnitte Cyrillic script und Comparison chart; Lautwerte aus der Vergleichstabelle. "Bestand" nach `ce` (abgeleitet). "—" heißt: noch nicht besprochen. Щ, Ъ, Ы und Ь stehen bei Wikipedia als optional oder nur in russischen Wörtern.

Vorschlag (2026-12-03, nicht bestätigt): Palochka hinter Buchstaben als `'` (wie Kabardinisch K9), einzelne Palochka `'` und `|` (K12), ь als Backtick (K13), ъ bleibt `"`, `\` trennt Folgen (K10). Ю, Я, Е und Ё bleiben bei `y`, anders als Kabardinisch K17, weil йа und йу regulär geschrieben werden. Das ändert den Bestand bei den Palochka-Zeilen und bei ь.

| Nr. | Buchstabe | Lautwert | Bestand | Eingabe neu | Status | Hinweis |
|-----|-----------|----------|---------|-------------|--------|---------|
| 1 | А а | /ɑ/, /ɑː/ | `a` | `a` | bestätigt | |
| 2 | Аь аь | /æ/, /æː/ | `ae`, `ä` | `ae`, `ä` | bestätigt | а+е als `a\e` |
| 3 | Б б | /b/ | `b` | `b` | bestätigt | |
| 4 | В в | /v/ | `v` | `v` | bestätigt | |
| 5 | Г г | /g/ | `g` | `g` | bestätigt | |
| 6 | ГӀ гӀ | /ɣ/ | `g\|` | `gh`, `g'` | bestätigt | Bestand: kleines ӏ; kein eigener Eintrag; `g\|` entfällt; г+х als `g\h` |
| 7 | Д д | /d/ | `d` | `d` | bestätigt | |
| 8 | Е е | /e/, /ɛː/, /je/, /ie/ | `e`, `ye` | `e`, `ye`, `je` | bestätigt | Bestand: `je` ergab йе; й+е als `j\e` |
| 9 | Ё ё | /jo/ | `yo` | `yo`, `jo` | bestätigt | Bestand: `jo` ergab йо; й+о als `j\o` |
| 10 | Ж ж | /ʒ/, /d͡ʒ/ | `zh` | `zh` | bestätigt | |
| 11 | З з | /z/, /d͡z/ | `z` | `z` | bestätigt | з+х als `z\h` |
| 12 | И и | /i/ | `i` | `i` | bestätigt | nur `i` |
| 13 | Й й | /j/ | `j` | `j` | bestätigt | |
| 14 | К к | /k/ | `k` | `k` | bestätigt | |
| 15 | Кх кх | /q/ | `qh` | `q` | bestätigt | `qh` entfällt; im Bestand ergab `q` къ |
| 16 | Къ къ | /qʼ/ | `q` | `q'` | bestätigt | eigener Eintrag, keine Folge aus `q` und Palochka; кх+Ӏ als `q\'` |
| 17 | КӀ кӀ | /kʼ/ | `k\|` | `k'` | bestätigt | Bestand: kleines ӏ; kein eigener Eintrag; `k\|` entfällt; keine zweite Eingabe |
| 18 | Л л | /l/ | `l` | `l` | bestätigt | |
| 19 | М м | /m/ | `m` | `m` | bestätigt | |
| 20 | Н н | /n/, /ŋ/ | `n` | `n` | bestätigt | keine weitere Eingabe für /ŋ/ |
| 21 | О о | /o/, /ɔː/, /wo/, /uo/ | `o` | `o`, `uo` | bestätigt | о+е als `o\e`; у+о als `u\o`; Folge `uoe` mehrdeutig (о+е oder у+оь), Auflösung offen |
| 22 | Оь оь | /ø/, /œː/, /ɥø/, /yø/ | `oe`, `ö` | `oe`, `ö`, `üö`, `ueoe` | bestätigt | уь+оь als `ue\oe` oder `ü\ö`; Nutzer nannte "Ueoe", eingetragen als `ueoe` |
| 23 | П п | /p/ | `p` | `p` | bestätigt | |
| 24 | ПӀ пӀ | /pʼ/ | `p\|` | `p'` | bestätigt | Bestand: kleines ӏ; kein eigener Eintrag; `p\|` entfällt; keine zweite Eingabe |
| 25 | Р р | /r/ | `r` | `r` | bestätigt | |
| 26 | С с | /s/ | `s` | `s` | bestätigt | |
| 27 | Т т | /t/ | `t` | `t` | bestätigt | т+с als `t\s` |
| 28 | ТӀ тӀ | /tʼ/ | `t\|` | `t'` | bestätigt | Bestand: kleines ӏ; kein eigener Eintrag; `t\|` entfällt; keine zweite Eingabe |
| 29 | У у | /u/ | `u` | `u` | Vorschlag | |
| 30 | Уь уь | /y/ | `ue`, `ü` | `ue`, `ü` | Vorschlag | |
| 31 | Ф ф | /f/ | `f` | `f` | Vorschlag | |
| 32 | Х х | /x/ | `x`, `h`, `kh` | `x`, `h`, `kh` | Vorschlag | |
| 33 | Хь хь | /ħ/ | `xh` | `xh` | Vorschlag | |
| 34 | ХӀ хӀ | /h/ | `x\|`, `h\|`, `kh\|` | `x'`, `h'`, `kh'` | Vorschlag | Bestand: kleines ӏ; kein eigener Eintrag |
| 35 | Ц ц | /t͡s/ | `c`, `ts` | `c`, `ts` | Vorschlag | |
| 36 | ЦӀ цӀ | /t͡sʼ/ | `c\|`, `ts\|` | `c'`, `ts'` | Vorschlag | Bestand: kleines ӏ; kein eigener Eintrag |
| 37 | Ч ч | /t͡ʃ/ | `ch` | `ch` | Vorschlag | |
| 38 | ЧӀ чӀ | /t͡ʃʼ/ | `ch\|` | `ch'` | Vorschlag | Bestand: kleines ӏ; kein eigener Eintrag |
| 39 | Ш ш | /ʃ/ | `sh` | `sh` | Vorschlag | |
| 40 | Щ щ | — | `shch`, `sch` | `shch`, `sch` | Vorschlag | nur Fremdwörter |
| 41 | Ъ ъ | /ʔ/ (nur Fremdwörter) | `"` | `"` | Vorschlag | |
| 42 | Ы ы | — | `y` | `y` | Vorschlag | nur Fremdwörter |
| 43 | Ь ь | — | `'` | `` ` `` | Vorschlag | nur Fremdwörter; Vorschlag ändert ь von `'` auf Backtick (K13) |
| 44 | Э э | /e/ | `eh` | `eh` | Vorschlag | |
| 45 | Ю ю | /ju/ | `yu` | `yu` | Vorschlag | `ju` ergibt йу; seit 2022 nur Fremdwörter und Namen (T4) |
| 46 | Юь юь | /jy/ | `yue`, `yü` | `yue`, `yü` | Vorschlag | Aufnahme offen (T4) |
| 47 | Я я | /ja/ | `ya` | `ya` | Vorschlag | `ja` ergibt йа; seit 2022 nur Fremdwörter und Namen (T4) |
| 48 | Яь яь | /jæ/ | `yae`, `yä` | `yae`, `yä` | Vorschlag | Aufnahme offen (T4) |
| 49 | Ӏ ӏ | /ʕ/ | `\|` | `'` und `\|` | Vorschlag | Palochka; Zeichen nach T3 |

Buchstabenfolgen, die laut Wikipedia keine eigenen Buchstaben sind: ий, кк, ккх, ов, пп, рхӀ, сс, тт, ув, уьй.

## Zeichentabelle Arabisch (Entwurf)

Grundlage: Wikipedia (en), Abschnitt Arabic script, "Chechen Arabic alphabet (Pre-1925)", 41 Buchstaben, dazu die Vokaltabelle. Die Wikipedia-Zuordnung zum Kyrillischen ist übernommen und nicht geprüft; einzelne Angaben der Quelle sind uneinheitlich (zum Beispiel ص und ض, die bei Wikipedia auf Lehnwörter beschränkt sind). Das Zeichen für Ц ist die Grundform ر mit einem Zusatzzeichen; die genaue Zeichenfolge ist am Original zu prüfen und hier nicht eingetragen.

| Nr. | Arabisch | Kyrillisch | Lautwert | Eingabe | Status | Hinweis |
|-----|----------|------------|----------|---------|--------|---------|
| 1 | آ / ا | А а | [ɑ], [ɑː] | — | — | |
| 2 | ب | Б б | [b] | — | — | |
| 3 | ت | Т т | [t] | — | — | |
| 4 | ث | С с | [s] | — | — | |
| 5 | ج | Ж ж | [ʒ], [d͡ʒ] | — | — | |
| 6 | ح | Хь хь | [ħ] | — | — | |
| 7 | خ | Х х | [x] | — | — | |
| 8 | چ | Ч ч | [t͡ʃ] | — | — | |
| 9 | ڃ | ЧӀ чӀ | [t͡ʃʼ] | — | — | 1920 eingeführt |
| 10 | د | Д д | [d] | — | — | |
| 11 | ذ | З з | [z], [d͡z] | — | — | |
| 12 | ر | Р р | [r] | — | — | |
| 13 | ز | З з | [z], [d͡z] | — | — | |
| 14 | ر mit Zusatzzeichen | Ц ц | [t͡s] | — | — | 1910 eingeführt; Zeichenfolge offen |
| 15 | ڗ | ЦӀ цӀ | [t͡sʼ] | — | — | 1920 eingeführt |
| 16 | س | С с | [s] | — | — | |
| 17 | ش | Ш ш | [ʃ] | — | — | |
| 18 | ص | S s | [s] | — | — | nur Lehnwörter aus dem Arabischen |
| 19 | ض | З з | [z], [d͡z] | — | — | nur Lehnwörter aus dem Arabischen |
| 20 | ط | ТӀ тӀ | [tʼ] | — | — | |
| 21 | ظ | З з | [z], [d͡z] | — | — | |
| 22 | ع | Ӏ ӏ | [ʕ] | — | — | |
| 23 | غ | ГӀ гӀ | [ɣ] | — | — | |
| 24 | ف | П п, Ф ф | [p], [f] | — | — | |
| 25 | ڢ | ПӀ пӀ | [pʼ] | — | — | 1910 eingeführt |
| 26 | ق | Кх кх | [q] | — | — | |
| 27 | ڨ | Къ къ | [qʼ] | — | — | |
| 28 | ک | К к | [k] | — | — | |
| 29 | گ | Г г | [g] | — | — | 1910 eingeführt |
| 30 | ࢰ | КӀ кӀ | [kʼ] | — | — | |
| 31 | ل | Л л | [l] | — | — | |
| 32 | م | М м | [m] | — | — | |
| 33 | ن | Н н | [n] | — | — | |
| 34 | و | В в | [w], [v] | — | — | |
| 35 | او / و | У у | [u] | — | — | Vokal |
| 36 | اوٓ / وٓ | О о | [o], [ɔː] | — | — | Vokal |
| 37 | ھ | ХӀ хӀ | [h] | — | — | |
| 38 | اە / ە | Е е, Э э | [e], [ɛː] | — | — | Vokal |
| 39 | ی | Й й | [j] | — | — | |
| 40 | ای / ی | И и | [i] | — | — | Vokal |
| 41 | ئ | Ъ ъ | [ʔ] | — | — | |

Weitere Vokale laut Wikipedia: Аь, Оь, Уь (Zeichenfolgen siehe dort); sie sind hier noch nicht übernommen.

## Quellen

- Wikipedia (en): https://en.wikipedia.org/wiki/Chechen_language
- Omniglot: https://omniglot.com/writing/chechen.htm
- Fandom: https://languages.fandom.com/wiki/Chechen (nicht abrufbar, nicht gelesen)
- Wikipedia (de) und wikipedia.ru: Links nicht geprüft, noch einzufügen.
