# Tschetschenisch (Neufassung)

Datum: 2026-12-03. Status: Entwurf. Issue: #197 (arabische Schrift).

Grundlage: die vom Nutzer gelieferte Wikipedia-Tabelle (Chechen alphabet, Abschnitt Alphabet). Eingabe erfolgt über das Schema Latein 1992–2000 (Nutzer 2026-12-03). Die frühere Fassung dieser Datei (Gruppen 1 bis 4, Entscheidungen T3 bis T8, Commit 3560ec5421c9424e6c1a91c1328a3bacea292aaa) entfällt.

Gelesen am 2026-12-03: Die bisherige Umsetzung ist die Zeile `ce` in `src/04-cyrillic-more.js` (Blob-SHA 7a61148b715cbd9b6c502715c5ed101adc4d0d23) mit der Basis aus `src/00-cyrillic-basis.js` (Blob-SHA 6a823454719f59f229253b80f2875d79511f47bf). Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Registrierung, Hilfeseiten, README.md, NOTICE.md.

## Stand

Stand 2026-12-03: Tabelle übernommen. Die Spalte "Latein 1992–2000" ist die Eingabegrundlage. Die Spalte "ASCII-Ersatz" ist ein Vorschlag für Buchstaben, die sich nicht direkt tippen lassen. Mehrere Konflikte sind offen (T5 bis T11).

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| T1 | Wird die arabische Schrift für Tschetschenisch aufgenommen? | Ja, zusätzlich zur kyrillischen Schrift | bestätigt (Nutzer 2026-12-03, Issue #197) |
| T2 | Welches Schema gilt für die Eingabe? | Latein 1992–2000 nach der Wikipedia-Tabelle | bestätigt (Nutzer 2026-12-03) |
| T3 | Welche arabische Variante? | Die Spalte "Arabisch 1922–1925" der Wikipedia-Tabelle | Grundlage (Nutzer 2026-12-03) |
| T4 | Wie werden Buchstaben mit Diakritika ohne Sondertasten eingegeben? | Vorschlag: `ae` für Ä, `gh` für Ġ, `zh` für Ƶ, `q'` für Q̇, `c'` für Ċ, `ch` für Ç, `ch'` für Ç̇, `sh` für Ş, `shch` für Şç, `xh` für Ẋ, `oe` und `ue` für Ö und Ü, `ueoe` für Üö, `yae` und `yue` für Yä und Yü. Die Zeichen mit Diakritika selbst bleiben als Eingabe möglich | Vorschlag |
| T5 | Е und Э haben beide E e. Was ergibt `e`? | Offen | offen |
| T6 | И hat I i, Ы hat i. Was ergibt `i`? | Offen; im Bestand ist `y` ы | offen |
| T7 | Y steht für Й; Ye, Yo, Yu, Ya, Yä, Yü stehen für Е, Ё, Ю, Я, Яь, Юь. Wie wird й plus Vokal getrennt? | Vorschlag: `\` trennt (`y\e`, `y\o`, `y\u`, `y\a`) | Vorschlag |
| T8 | Kh, Ph, Th stehen für КӀ, ПӀ, ТӀ; Ç steht für Ч. Folgen aus к, п, т, ц plus ХӀ (`h`) und что sonst übereinstimmt? | Vorschlag: `\` trennt (`k\h`, `p\h`, `t\h`, `c\h`) | Vorschlag |
| T9 | Palochka und Ausgabe | Ӏ hat J j. Ausgabe: Annahme aus der Vorfassung, Standard Ӏ (U+04C0), ein Button schaltet auf den Umgebungsmodus um (wie K15 im Kabardinischen, Issue #170) | Annahme |
| T10 | Ə ə (bei А) und Ŋ ŋ (bei Н) | Ohne ASCII-Eingabe; nur das Zeichen selbst | offen |
| T11 | `'` steht für Ъ; zugleich als Suffix für Punktbuchstaben (T4). | Vorschlag: einzelnes `'` ist ъ, nach einem Buchstaben ist es Suffix; ъ nach Buchstaben als `\'` | Vorschlag |
| T12 | Werden Юь und Яь aufgenommen? | Ja, sie stehen in der Tabelle; Wikipedia nennt sie seit der Orthografie 2022 als entfallend | Annahme |

## Zeichentabelle (Entwurf)

Kyrillisch, Latein, Arabisch und IPA aus der Wikipedia-Tabelle. In Klammern: laut Quelle optional oder nur in russischen Wörtern. "Eingabe" ist die Spalte "Latein 1992–2000"; "ASCII-Ersatz" ist ein Vorschlag (T4).

| Nr. | Kyrillisch | Latein 1992–2000 (Eingabe) | ASCII-Ersatz | Latein 1925–1938 | Arabisch 1922–1925 | IPA | Status | Hinweis |
|-----|------------|--------------------------|--------------|-------------------|--------------------|-----|--------|---------|
| 1 | А а | A a, Ə ə | `a` | A a | آ | /ɑ/, /ɑː/ | Eingabe Grundlage | Ə ə siehe T10 |
| 2 | Аь аь | Ä ä | `ae`, `ä` | Ä ä | ا | /æ/, /æː/ | Eingabe Grundlage; ASCII Vorschlag | |
| 3 | Б б | B b | `b` | B b | ب | /b/ | Eingabe Grundlage | |
| 4 | В в | V v | `v` | V v | و | /v/ | Eingabe Grundlage | |
| 5 | Г г | G g | `g` | G g | گ | /g/ | Eingabe Grundlage | |
| 6 | ГӀ гӀ | Ġ ġ | `gh` | Gh gh | غ | /ɣ/ | Eingabe Grundlage; ASCII Vorschlag | g+хӀ als `g\h` |
| 7 | Д д | D d | `d` | D d | د | /d/ | Eingabe Grundlage | |
| 8 | Е е | E e, Ie ie, Ye ye | `e`, `ie`, `ye` | E e, Je je | ە | /e/, /ɛː/, /je/, /ie/ | Eingabe Grundlage | `e` auch bei Э (T5); `ye` gegen й+е (T7) |
| 9 | Ё ё | Yo yo | `yo` | — | یوٓ | /jo/ | Eingabe Grundlage | gegen й+о (T7) |
| 10 | Ж ж | Ƶ ƶ | `zh` | Ž ž | ج | /ʒ/, /d͡ʒ/ | Eingabe Grundlage; ASCII Vorschlag | |
| 11 | З з | Z z | `z` | Z z | ز | /z/, /d͡z/ | Eingabe Grundlage | |
| 12 | И и | I i | `i` | I i | ای | /i/ | Eingabe Grundlage | `i` auch bei Ы (T6) |
| 13 | Й й | Y y | `y` | J j | ی | /j/ | Eingabe Grundlage | |
| 14 | К к | K k | `k` | K k | ک | /k/ | Eingabe Grundlage | |
| 15 | Кх кх | Q q | `q` | Q q | ق | /q/ | Eingabe Grundlage | |
| 16 | Къ къ | Q̇ q̇ | `q'` | Qh qh | ڨ | /qʼ/ | Eingabe Grundlage; ASCII Vorschlag | `'` siehe T11 |
| 17 | КӀ кӀ | Kh kh | `kh` | Kh kh | ࢰ | /kʼ/ | Eingabe Grundlage | gegen к+хӀ (T8) |
| 18 | Л л | L l | `l` | L l | ل | /l/ | Eingabe Grundlage | |
| 19 | М м | M m | `m` | M m | م | /m/ | Eingabe Grundlage | |
| 20 | Н н | N n, Ŋ ŋ | `n` | N n, Ŋ ŋ | ن | /n/, /ŋ/ | Eingabe Grundlage | Ŋ ŋ siehe T10 |
| 21 | О о | O o, Uo uo | `o`, `uo` | O o | اوٓ | /o/, /ɔː/, /wo/, /uo/ | Eingabe Grundlage | `uo` gegen у+о |
| 22 | Оь оь | Ö ö, Üö üö | `oe`, `ö`, `üö`, `ueoe` | Ö ö | اوٓ | /ø/, /œː/, /ɥø/, /yø/ | Eingabe Grundlage; ASCII Vorschlag | |
| 23 | П п | P p | `p` | P p | ف | /p/ | Eingabe Grundlage | |
| 24 | ПӀ пӀ | Ph ph | `ph` | Ph ph | ڢ | /pʼ/ | Eingabe Grundlage | gegen п+хӀ (T8) |
| 25 | Р р | R r | `r` | R r | ر | /r/ | Eingabe Grundlage | |
| 26 | С с | S s | `s` | S s | س | /s/ | Eingabe Grundlage | |
| 27 | Т т | T t | `t` | T t | ت | /t/ | Eingabe Grundlage | |
| 28 | ТӀ тӀ | Th th | `th` | Th th | ط | /tʼ/ | Eingabe Grundlage | gegen т+хӀ (T8) |
| 29 | У у | U u | `u` | U u | او | /u/ | Eingabe Grundlage | |
| 30 | Уь уь | Ü ü | `ue`, `ü` | Ü ü | او | /y/ | Eingabe Grundlage; ASCII Vorschlag | |
| 31 | Ф ф | F f | `f` | F f | ف | /f/ | Eingabe Grundlage | |
| 32 | Х х | X x | `x` | X x | خ | /x/ | Eingabe Grundlage | |
| 33 | Хь хь | Ẋ ẋ | `xh` | X̌ x̌ (Ꞧ ꞧ) | ح | /ħ/ | Eingabe Grundlage; ASCII Vorschlag | |
| 34 | ХӀ хӀ | H h | `h` | H h | ھ | /h/ | Eingabe Grundlage | |
| 35 | Ц ц | C c | `c` | C c | ر̤ | /t͡s/ | Eingabe Grundlage | Arabisch wie in der Vorlage; c+хӀ als `c\h` (T8) |
| 36 | ЦӀ цӀ | Ċ ċ | `c'` | Ch ch | ڗ | /t͡sʼ/ | Eingabe Grundlage; ASCII Vorschlag | `'` siehe T11 |
| 37 | Ч ч | Ç ç | `ch` | Č č | چ | /t͡ʃ/ | Eingabe Grundlage; ASCII Vorschlag | |
| 38 | ЧӀ чӀ | Ç̇ ç̇ | `ch'` | Čh čh | ڃ | /t͡ʃʼ/ | Eingabe Grundlage; ASCII Vorschlag | `'` siehe T11 |
| 39 | Ш ш | Ş ş | `sh` | Š š | ش | /ʃ/ | Eingabe Grundlage; ASCII Vorschlag | |
| 40 | (Щ щ) | Şç şç | `shch` | Šč šč | — | — | Eingabe Grundlage; ASCII Vorschlag | nur russische Wörter |
| 41 | (Ъ ъ) | ' | `'` | — | ئ | /ʔ/ | Eingabe Grundlage | `'` siehe T11 |
| 42 | (Ы ы) | i | `i` | — | — | — | Eingabe Grundlage | `i` auch bei И (T6) |
| 43 | (Ь ь) | — | — | — | — | — | offen | in der Quelle ohne Latein-Eintrag |
| 44 | Э э | E e | `e` | E e | اە | /e/ | Eingabe Grundlage | `e` auch bei Е (T5) |
| 45 | Ю ю | Yu yu | `yu` | Ju ju | یو | /ju/ | Eingabe Grundlage | gegen й+у (T7) |
| 46 | Юь юь | Yü yü | `yue`, `yü` | Jü jü | یو | /jy/ | Eingabe Grundlage; ASCII Vorschlag | T12 |
| 47 | Я я | Ya ya | `ya` | Ja ja | یا | /ja/ | Eingabe Grundlage | gegen й+а (T7) |
| 48 | Яь яь | Yä yä | `yae`, `yä` | Jä jä | یا | /jæ/ | Eingabe Grundlage; ASCII Vorschlag | T12 |
| 49 | Ӏ ӏ | J j | `j` | Y y | ع | /ʕ/ | Eingabe Grundlage | Palochka; Ausgabe nach T9 |

## Buchstabenfolgen

Diese Folgen zählen laut Wikipedia nicht als eigene Buchstaben. Latein ist die moderne Schreibweise.

| Kyrillisch | Latein | Arabisch (vor 1925) | IPA | Eingabe |
|------------|--------|---------------------|-----|---------|
| Ий ий | Iy iy | یی | /iː/ | `iy`, ergibt sich aus и und й |
| Кк кк | Kk kk | کک | /kː/ | `kk`, ergibt sich aus к und к |
| Ккх ккх | Qq qq | قق | /qː/ | `qq`, Sonderfall: ohne eigenen Eintrag wäre es кх plus кх (Annahme) |
| Ов ов | Ov ov | وٓو | /ɔʊ/ | `ov`, ergibt sich aus о und в |
| Пп пп | Pp pp | فف | /pː/ | `pp`, ergibt sich aus п und п |
| РхӀ рхӀ | Rh rh | رھ | /r̥/ | `rh`, ergibt sich aus р und хӀ |
| Сс сс | Ss ss | سس | /sː/ | `ss`, ergibt sich aus с und с |
| Тт тт | Tt tt | تت | /tː/ | `tt`, ergibt sich aus т und т |
| Ув ув | Uv uv | وو | /uː/ | `uv`, ergibt sich aus у und в |
| Уьй уьй | Üy üy | و | /yː/ | `üy`, ergibt sich aus уь und й; Arabisch wie in der Vorlage |

## Quellen

- Wikipedia (en): https://en.wikipedia.org/wiki/Chechen_language
- Omniglot: https://omniglot.com/writing/chechen.htm
- Fandom: https://languages.fandom.com/wiki/Chechen (nicht abrufbar, nicht gelesen)
- Wikipedia (de) und wikipedia.ru: Links nicht geprüft, noch einzufügen.
