# Tschetschenisch (Neufassung)

Datum: 2026-12-03. Status: Entwurf. Issue: #197 (arabische Schrift).

Grundlage: die vom Nutzer gelieferte Wikipedia-Tabelle (Chechen alphabet, Abschnitt Alphabet). Eingabe erfolgt über das Schema Latein 1992–2000 (Nutzer 2026-12-03). Die frühere Fassung dieser Datei (Gruppen 1 bis 4, Entscheidungen T3 bis T8, Commit 3560ec5421c9424e6c1a91c1328a3bacea292aaa) entfällt.

Gelesen am 2026-12-03: Die bisherige Umsetzung ist die Zeile `ce` in `src/04-cyrillic-more.js` (Blob-SHA 7a61148b715cbd9b6c502715c5ed101adc4d0d23) mit der Basis aus `src/00-cyrillic-basis.js` (Blob-SHA 6a823454719f59f229253b80f2875d79511f47bf). Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Registrierung, Hilfeseiten, README.md, NOTICE.md.

## Stand

Stand 2026-12-03: Die Entscheidungen T1 bis T13 zur kyrillischen Eingabe sind getroffen. Offen: die genaue Definition von "Silbenanfang" in T5, die Zuordnung der arabischen Schrift (Eingabe und Ausgabe, Vokalstellung) und die Prüfung gegen `engine.js`. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| T1 | Wird die arabische Schrift für Tschetschenisch aufgenommen? | Ja, zusätzlich zur kyrillischen Schrift | bestätigt (Nutzer 2026-12-03, Issue #197) |
| T2 | Welches Schema gilt für die Eingabe? | Latein 1992–2000 nach der Wikipedia-Tabelle | bestätigt (Nutzer 2026-12-03) |
| T3 | Welche arabische Variante? | Die Spalte "Arabisch 1922–1925" der Wikipedia-Tabelle | Grundlage (Nutzer 2026-12-03) |
| T4 | Wie werden Buchstaben mit Diakritika ohne Sondertasten eingegeben? | Jeder Buchstabe mit Diakritikon bekommt einen ASCII-Ersatz: `ae` für Ä, `gh` für Ġ, `zh` für Ƶ, `q'` für Q̇, `c'` für Ċ, `ch` für Ç, `ch'` für Ç̇, `sh` für Ş, `shch` für Şç, `xh` für Ẋ, `oe` und `ue` für Ö und Ü, `ueoe` für Üö, `yae` und `yue` für Yä und Yü. Die Zeichen mit Diakritika selbst bleiben als Eingabe möglich (Ausnahme T10). Folgen, die mit einem Ersatz verwechselt werden können, trennt `\` | bestätigt (Nutzer 2026-12-03) |
| T5 | Е und Э haben beide E e. Was ergibt `e`? | Positionsregel: `e` am Wort- oder Silbenanfang ergibt Э, `e` nach Konsonant ergibt Е. `ie` und `ye` ergeben immer Е. Quellen: Mott (Э am Wortanfang), Komen (Э am Silbenanfang, Е nach Konsonant und nach j). Offen: Definition von Silbenanfang | bestätigt (Nutzer 2026-12-03); Silbenanfang offen |
| T6 | И hat I i, Ы hat i. Was ergibt `i`? | `i` ergibt И. Ы bekommt `ı` (i ohne Punkt, U+0131). Ы kommt nur in Lehnwörtern vor | bestätigt (Nutzer 2026-12-03) |
| T7 | Y steht für Й; Ye, Yo, Yu, Ya, Yä, Yü stehen für Е, Ё, Ю, Я, Яь, Юь. Wie wird й plus Vokal getrennt? | `\` trennt: `y\e`, `y\o`, `y\u`, `y\a`, `y\ue`, `y\ae` | bestätigt (Nutzer 2026-12-03) |
| T8 | Kh, Ph, Th, Ç, Ş, Ƶ, Ġ, Ẋ enden auf `h`. Wie wird Buchstabe plus ХӀ (`h`) getrennt? | `\` trennt: `k\h`, `p\h`, `t\h`, `c\h`, `s\h`, `z\h`, `g\h`, `x\h`. Р+ХӀ (`rh`) braucht keinen Trenner | bestätigt (Nutzer 2026-12-03) |
| T9 | Palochka und Ausgabe | Ӏ hat J j. Ausgabe: Standard Ӏ (U+04C0), ein Button schaltet auf den Umgebungsmodus um (wie K15 im Kabardinischen, Issue #170) | bestätigt (Nutzer 2026-12-03) |
| T10 | Ə ə (bei А) und Ŋ ŋ (bei Н) | Nicht eingebbar. `a` und `n` genügen. Beide Zeichen stehen nur in der Spalte "Latein" als Quellenangabe | bestätigt (Nutzer 2026-12-03) |
| T11 | Eingabe für Ejektive, Ь und Ъ | Ejektive bleiben `q'`, `c'`, `ch'`. Ь ist `` ` `` (Backtick), Ъ ist ``` `` ``` (doppelter Backtick) | bestätigt (Nutzer 2026-12-03) |
| T12 | Werden Юь und Яь aufgenommen? | Ja, mit dem Hinweis: Seit der Rechtschreibreform 2022 werden ю, я, юь, яь in einheimischen Wörtern durch йу, йа, йуь, йаь ersetzt (ru.wikipedia; die Quellen widersprechen sich teilweise, siehe Quellen) | bestätigt (Nutzer 2026-12-03) |
| T13 | Weitere Trenner und Sonderfolgen | `\` trennt: `a\e`, `o\e`, `u\e`, `u\o`, `i\e`, `ue\oe` (auch `ü\ö`), `sh\ch`. Sonderfälle: `qq` ergibt ккх, `qq'` ergibt ккъ | bestätigt (Nutzer 2026-12-03) |

## Zeichentabelle (Entwurf)

Kyrillisch, Latein, Arabisch und IPA aus der Wikipedia-Tabelle. In Klammern: laut Quelle optional oder nur in russischen Wörtern. "Eingabe" ist die Spalte "Latein 1992–2000"; "ASCII-Ersatz" gilt nach T4. Spalte "Hinweis": Trenner und Folgen.

| Nr. | Kyrillisch | Latein 1992–2000 (Eingabe) | ASCII-Ersatz | Latein 1925–1938 | Arabisch 1922–1925 | IPA | Status | Hinweis |
|-----|------------|--------------------------|--------------|-------------------|--------------------|-----|--------|---------|
| 1 | А а | A a, Ə ə | `a` | A a | آ | /ɑ/, /ɑː/ | bestätigt (T2) | Ə ə nicht eingebbar (T10) |
| 2 | Аь аь | Ä ä | `ae`, `ä` | Ä ä | ا | /æ/, /æː/ | bestätigt (T4) | а+е als `a\e` (T13) |
| 3 | Б б | B b | `b` | B b | ب | /b/ | bestätigt (T2) | |
| 4 | В в | V v | `v` | V v | و | /v/ | bestätigt (T2) | |
| 5 | Г г | G g | `g` | G g | گ | /g/ | bestätigt (T2) | |
| 6 | ГӀ гӀ | Ġ ġ | `gh`, `ġ` | Gh gh | غ | /ɣ/ | bestätigt (T4) | г+хӀ als `g\h` (T8) |
| 7 | Д д | D d | `d` | D d | د | /d/ | bestätigt (T2) | |
| 8 | Е е | E e, Ie ie, Ye ye | `e` (nach Konsonant), `ie`, `ye` | E e, Je je | ە | /e/, /ɛː/, /je/, /ie/ | bestätigt (T5) | й+е als `y\e` (T7); и+е als `i\e` (T13) |
| 9 | Ё ё | Yo yo | `yo` | — | یوٓ | /jo/ | bestätigt (T2) | й+о als `y\o` (T7) |
| 10 | Ж ж | Ƶ ƶ | `zh`, `ƶ` | Ž ž | ج | /ʒ/, /d͡ʒ/ | bestätigt (T4) | з+хӀ als `z\h` (T8) |
| 11 | З з | Z z | `z` | Z z | ز | /z/, /d͡z/ | bestätigt (T2) | |
| 12 | И и | I i | `i` | I i | ای | /i/ | bestätigt (T6) | |
| 13 | Й й | Y y | `y` | J j | ی | /j/ | bestätigt (T2) | |
| 14 | К к | K k | `k` | K k | ک | /k/ | bestätigt (T2) | |
| 15 | Кх кх | Q q | `q` | Q q | ق | /q/ | bestätigt (T2) | `qq` ergibt ккх (T13) |
| 16 | Къ къ | Q̇ q̇ | `q'`, `q̇` | Qh qh | ڨ | /qʼ/ | bestätigt (T4, T11) | `qq'` ergibt ккъ (T13) |
| 17 | КӀ кӀ | Kh kh | `kh` | Kh kh | ࢰ | /kʼ/ | bestätigt (T2) | к+хӀ als `k\h` (T8) |
| 18 | Л л | L l | `l` | L l | ل | /l/ | bestätigt (T2) | |
| 19 | М м | M m | `m` | M m | م | /m/ | bestätigt (T2) | |
| 20 | Н н | N n, Ŋ ŋ | `n` | N n, Ŋ ŋ | ن | /n/, /ŋ/ | bestätigt (T10) | Ŋ ŋ nicht eingebbar (T10) |
| 21 | О о | O o, Uo uo | `o`, `uo` | O o | اوٓ | /o/, /ɔː/, /wo/, /uo/ | bestätigt (T2) | у+о als `u\o` (T13) |
| 22 | Оь оь | Ö ö, Üö üö | `oe`, `ö`, `üö`, `ueoe` | Ö ö | اوٓ | /ø/, /œː/, /ɥø/, /yø/ | bestätigt (T4) | о+е als `o\e`; уь+оь als `ue\oe` oder `ü\ö` (T13) |
| 23 | П п | P p | `p` | P p | ف | /p/ | bestätigt (T2) | |
| 24 | ПӀ пӀ | Ph ph | `ph` | Ph ph | ڢ | /pʼ/ | bestätigt (T2) | п+хӀ als `p\h` (T8) |
| 25 | Р р | R r | `r` | R r | ر | /r/ | bestätigt (T2) | |
| 26 | С с | S s | `s` | S s | س | /s/ | bestätigt (T2) | |
| 27 | Т т | T t | `t` | T t | ت | /t/ | bestätigt (T2) | |
| 28 | ТӀ тӀ | Th th | `th` | Th th | ط | /tʼ/ | bestätigt (T2) | т+хӀ als `t\h` (T8) |
| 29 | У у | U u | `u` | U u | او | /u/ | bestätigt (T2) | |
| 30 | Уь уь | Ü ü | `ue`, `ü` | Ü ü | او | /y/ | bestätigt (T4) | у+е als `u\e` (T13) |
| 31 | Ф ф | F f | `f` | F f | ف | /f/ | bestätigt (T2) | |
| 32 | Х х | X x | `x` | X x | خ | /x/ | bestätigt (T2) | |
| 33 | Хь хь | Ẋ ẋ | `xh`, `ẋ` | X̌ x̌ (Ꜧ ꜧ) | ح | /ħ/ | bestätigt (T4) | х+хӀ als `x\h` (T8) |
| 34 | ХӀ хӀ | H h | `h` | H h | ھ | /h/ | bestätigt (T2) | |
| 35 | Ц ц | C c | `c` | C c | ر̤ | /t͡s/ | bestätigt (T2) | ц+хӀ als `c\h` (T8); Arabisch wie in der Vorlage |
| 36 | ЦӀ цӀ | Ċ ċ | `c'`, `ċ` | Ch ch | ڗ | /t͡sʼ/ | bestätigt (T4, T11) | |
| 37 | Ч ч | Ç ç | `ch`, `ç` | Č č | چ | /t͡ʃ/ | bestätigt (T4) | |
| 38 | ЧӀ чӀ | Ç̇ ç̇ | `ch'`, `ç̇` | Čh čh | ڃ | /t͡ʃʼ/ | bestätigt (T4, T11) | |
| 39 | Ш ш | Ş ş | `sh`, `ş` | Š š | ش | /ʃ/ | bestätigt (T4) | с+хӀ als `s\h` (T8) |
| 40 | (Щ щ) | Şç şç | `shch`, `şç` | Šč šč | — | — | bestätigt (T4) | ш+ч als `sh\ch` (T13); nur Lehnwörter |
| 41 | (Ъ ъ) | ' | ``` `` ``` | — | ئ | /ʔ/ | bestätigt (T11) | nur Lehnwörter; Latein-Apostroph nicht Eingabe |
| 42 | (Ы ы) | i | `ı` | — | — | — | bestätigt (T6) | nur Lehnwörter |
| 43 | (Ь ь) | — | `` ` `` | — | — | — | bestätigt (T11) | nur Lehnwörter; Latein-Spalte der Quelle leer |
| 44 | Э э | E e | `e` (am Wort- oder Silbenanfang) | E e | اە | /e/ | bestätigt (T5) | |
| 45 | Ю ю | Yu yu | `yu` | Ju ju | یو | /ju/ | bestätigt (T2) | й+у als `y\u` (T7) |
| 46 | Юь юь | Yü yü | `yue`, `yü` | Jü jü | یو | /jy/ | bestätigt (T4, T12) | seit 2022 in einheimischen Wörtern durch йуь ersetzt (`y\ue`); й+уь als `y\ue` (T7) |
| 47 | Я я | Ya ya | `ya` | Ja ja | یا | /ja/ | bestätigt (T2) | й+а als `y\a` (T7) |
| 48 | Яь яь | Yä yä | `yae`, `yä` | Jä jä | یا | /jæ/ | bestätigt (T4, T12) | seit 2022 in einheimischen Wörtern durch йаь ersetzt (`y\ae`) |
| 49 | Ӏ ӏ | J j | `j` | Y y | ع | /ʕ/ | bestätigt (T2, T9) | Palochka; Ausgabe nach T9 |

## Buchstabenfolgen

Diese Folgen zählen laut Wikipedia nicht als eigene Buchstaben. Latein ist die moderne Schreibweise.

| Kyrillisch | Latein | Arabisch (vor 1925) | IPA | Eingabe |
|------------|--------|---------------------|-----|---------|
| Ий ий | Iy iy | یی | /iː/ | `iy`, ergibt sich aus и und й |
| Кк кк | Kk kk | کک | /kː/ | `kk`, ergibt sich aus к und к |
| Ккх ккх | Qq qq | قق | /qː/ | `qq`, eigener Eintrag (bestätigt T13): sonst wäre es кх plus кх |
| Ккъ ккъ | — | — | /qʼː/ (aus T13 abgeleitet) | `qq'`, eigener Eintrag (bestätigt T13). Die BGN/PCGN-Tabelle nennt q̇ in ккъ, Wikipedia nicht |
| Ов ов | Ov ov | وٓو | /ɔʊ/ | `ov`, ergibt sich aus о und в |
| Пп пп | Pp pp | فف | /pː/ | `pp`, ergibt sich aus п und п |
| РхӀ рхӀ | Rh rh | رھ | /r̥/ | `rh`, ergibt sich aus р und хӀ |
| Сс сс | Ss ss | سس | /sː/ | `ss`, ergibt sich aus с und с |
| Тт тт | Tt tt | تت | /tː/ | `tt`, ergibt sich aus т und т |
| Ув ув | Uv uv | وو | /uː/ | `uv`, ergibt sich aus у und в |
| Уьй уьй | Üy üy | و | /yː/ | `üy`, ergibt sich aus уь und й; Arabisch wie in der Vorlage |

## Quellen

- Wikipedia (en): https://en.wikipedia.org/wiki/Chechen_language
- Wikipedia (ru): https://ru.wikipedia.org/wiki/Чеченский_язык (Ы, Щ, Ё, Ф nur in Lehnwörtern); Rechtschreibreform 2022: https://ru.ruwiki.ru/wiki/Чеченская_письменность
- Omniglot: https://omniglot.com/writing/chechen.htm
- BGN/PCGN-Tabelle (Anmerkungen zu Ə, Ŋ, q̇): https://assets.publishing.service.gov.uk/media/65b78e360c75e30012d8019c/TABLE_OF_CORRESPONDENCES_FOR_CHECHEN.pdf
- Komen, Chechen orthography (Э am Silbenanfang): https://cls.ru.nl/staff/ekomen/doc/2007_CheOrthography-Komen.pdf
- Mott, Selbstlernbuch (Э am Wortanfang): https://theswissbay.ch/pdf/Books/Linguistics/Mega%20linguistics%20pack/Caucasian/
- Wiktionary, Chechen transliteration (ʲ für Ь): https://en.wiktionary.org/wiki/Wiktionary:Chechen_transliteration
- Fandom: https://languages.fandom.com/wiki/Chechen (nicht abrufbar, nicht gelesen)
- Wikipedia (de): Link nicht geprüft, noch einzufügen.
