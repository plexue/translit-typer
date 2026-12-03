# Tschetschenisch (Überarbeitung)

Datum: 2026-12-03. Status: Entwurf. Issue: #197 (arabische Schrift).

Gelesen am 2026-12-03: Die bisherige Umsetzung ist die Zeile `ce` in `src/04-cyrillic-more.js` (Blob-SHA 7a61148b715cbd9b6c502715c5ed101adc4d0d23) mit der Basis aus `src/00-cyrillic-basis.js` (Blob-SHA 6a823454719f59f229253b80f2875d79511f47bf). Die Spalte "Bestand" ist aus diesen Schema-Zeilen abgeleitet; die Engine ist nicht gelesen, das tatsächliche Verhalten ist nicht geprüft. Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Registrierung, Hilfeseiten, README.md, NOTICE.md. Die Fandom-Seite war nicht abrufbar.

## Stand

Stand 2026-12-03: Erster Entwurf der Tabellen. Eingaben sind noch nicht besprochen; die Spalte "Eingabe neu" ist leer ("—").

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| T1 | Wird die arabische Schrift für Tschetschenisch aufgenommen? | Ja, zusätzlich zur kyrillischen Schrift | bestätigt (Nutzer 2026-12-03, Issue #197) |
| T2 | Welche arabische Variante? | Offen. Wikipedia nennt mehrere Reformen (1910, 1920, 1922); die Tabelle unten folgt der letzten Fassung vor 1925 | offen |
| T3 | Wie wird die Palochka eingegeben und ausgegeben? | Bestand: `\|` ergibt kleines ӏ (U+04CF). Wikipedia: am Computer meist nur Ӏ (U+04C0). Vergleich K15 im Kabardinischen und Issue #170 | offen |
| T4 | Werden Юь und Яь aufgenommen? | Wikipedia: seit der Orthografie 2022 ersetzen йа, йаь, йу, йуь die Buchstaben я, яь, ю, юь außer in Fremdwörtern und Namen. Die Alphabet-Tabelle dort führt Юь und Яь noch auf, der Text nennt sie ausgeschlossen. Der Bestand hat beide | offen |
| T5 | Wie werden Ю und Я eingegeben? | Bestand: `yu` → ю, `ya` → я, dagegen `ju` → йу, `ja` → йа. Im Kabardinischen (K17) ist es umgekehrt | offen |
| T6 | Gelten die Regeln des Kabardinischen (K9 bis K18) auch hier? | Offen; Bestand nutzt `\|` für die Palochka, `'` für ь | offen |
| T7 | Lateinische (1925, 1992) und georgische Schrift | Nicht Teil dieses Entwurfs | offen |

## Zeichentabelle Kyrillisch (Entwurf)

Grundlage: Wikipedia (en), Abschnitte Cyrillic script und Comparison chart; Lautwerte aus der Vergleichstabelle. "Bestand" nach `ce` (abgeleitet). "—" heißt: noch nicht besprochen. Щ, Ъ, Ы und Ь stehen bei Wikipedia als optional oder nur in russischen Wörtern.

| Nr. | Buchstabe | Lautwert | Bestand | Eingabe neu | Status | Hinweis |
|-----|-----------|----------|---------|-------------|--------|---------|
| 1 | А а | /ɑ/, /ɑː/ | `a` | — | — | |
| 2 | Аь аь | /æ/, /æː/ | `ae`, `ä` | — | — | |
| 3 | Б б | /b/ | `b` | — | — | |
| 4 | В в | /v/ | `v` | — | — | |
| 5 | Г г | /g/ | `g` | — | — | |
| 6 | ГӀ гӀ | /ɣ/ | `g\|` | — | — | Bestand: kleines ӏ; kein eigener Eintrag |
| 7 | Д д | /d/ | `d` | — | — | |
| 8 | Е е | /e/, /ɛː/, /je/, /ie/ | `e`, `ye` | — | — | `je` ergibt йе |
| 9 | Ё ё | /jo/ | `yo` | — | — | `jo` ergibt йо |
| 10 | Ж ж | /ʒ/, /d͡ʒ/ | `zh` | — | — | |
| 11 | З з | /z/, /d͡z/ | `z` | — | — | |
| 12 | И и | /i/ | `i` | — | — | |
| 13 | Й й | /j/ | `j` | — | — | |
| 14 | К к | /k/ | `k` | — | — | |
| 15 | Кх кх | /q/ | `qh` | — | — | |
| 16 | Къ къ | /qʼ/ | `q` | — | — | |
| 17 | КӀ кӀ | /kʼ/ | `k\|` | — | — | Bestand: kleines ӏ; kein eigener Eintrag |
| 18 | Л л | /l/ | `l` | — | — | |
| 19 | М м | /m/ | `m` | — | — | |
| 20 | Н н | /n/, /ŋ/ | `n` | — | — | |
| 21 | О о | /o/, /ɔː/, /wo/, /uo/ | `o` | — | — | |
| 22 | Оь оь | /ø/, /œː/, /ɥø/, /yø/ | `oe`, `ö` | — | — | |
| 23 | П п | /p/ | `p` | — | — | |
| 24 | ПӀ пӀ | /pʼ/ | `p\|` | — | — | Bestand: kleines ӏ; kein eigener Eintrag |
| 25 | Р р | /r/ | `r` | — | — | |
| 26 | С с | /s/ | `s` | — | — | |
| 27 | Т т | /t/ | `t` | — | — | |
| 28 | ТӀ тӀ | /tʼ/ | `t\|` | — | — | Bestand: kleines ӏ; kein eigener Eintrag |
| 29 | У у | /u/ | `u` | — | — | |
| 30 | Уь уь | /y/ | `ue`, `ü` | — | — | |
| 31 | Ф ф | /f/ | `f` | — | — | |
| 32 | Х х | /x/ | `x`, `h`, `kh` | — | — | |
| 33 | Хь хь | /ħ/ | `xh` | — | — | |
| 34 | ХӀ хӀ | /h/ | `x\|`, `h\|`, `kh\|` | — | — | Bestand: kleines ӏ; kein eigener Eintrag |
| 35 | Ц ц | /t͡s/ | `c`, `ts` | — | — | |
| 36 | ЦӀ цӀ | /t͡sʼ/ | `c\|`, `ts\|` | — | — | Bestand: kleines ӏ; kein eigener Eintrag |
| 37 | Ч ч | /t͡ʃ/ | `ch` | — | — | |
| 38 | ЧӀ чӀ | /t͡ʃʼ/ | `ch\|` | — | — | Bestand: kleines ӏ; kein eigener Eintrag |
| 39 | Ш ш | /ʃ/ | `sh` | — | — | |
| 40 | Щ щ | — | `shch`, `sch` | — | — | nur Fremdwörter |
| 41 | Ъ ъ | /ʔ/ (nur Fremdwörter) | `"` | — | — | |
| 42 | Ы ы | — | `y` | — | — | nur Fremdwörter |
| 43 | Ь ь | — | `'` | — | — | nur Fremdwörter |
| 44 | Э э | /e/ | `eh` | — | — | |
| 45 | Ю ю | /ju/ | `yu` | — | — | `ju` ergibt йу; seit 2022 nur Fremdwörter und Namen (T4) |
| 46 | Юь юь | /jy/ | `yue`, `yü` | — | — | Aufnahme offen (T4) |
| 47 | Я я | /ja/ | `ya` | — | — | `ja` ergibt йа; seit 2022 nur Fremdwörter und Namen (T4) |
| 48 | Яь яь | /jæ/ | `yae`, `yä` | — | — | Aufnahme offen (T4) |
| 49 | Ӏ ӏ | /ʕ/ | `\|` | — | — | Palochka; Zeichen nach T3 |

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
