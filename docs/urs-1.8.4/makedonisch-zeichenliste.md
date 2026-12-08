# Makedonisch: Zeichenliste

Stand: 06.12.2026; Angaben „heute“ am 08.12.2026 mit dem Code auf `main` (`de9e75d8`) abgeglichen. Status: bestätigt (Zeilen 1 bis 31 und Abschnitte B bis E am 06.12.2026 durchgegangen; Beispiele ohne Quellenangabe sind Annahmen). Grundlage sind [Wikipedia en: Macedonian alphabet](https://en.wikipedia.org/wiki/Macedonian_alphabet) (31 Buchstaben mit IPA, vollständig gelesen) und [mylanguages.org: Macedonian Alphabet](https://mylanguages.org/macedonian_alphabet.php) (31 Buchstaben mit Latein-Entsprechung, ohne IPA, vollständig gelesen).

Die Spalte „Beispiel“ zeigt Eingabe → Ausgabe, je Zeile zwei bis drei. „(Omniglot)“ heißt: Wort und kyrillische Schreibung stehen im Beispieltext der Omniglot-Seite (Makedonisch; dort in Kyrillisch und in lateinischer Umschrift). „(Wikipedia)“ heißt: Wort und kyrillische Schreibung stehen in der Wikipedia-Quelle. „(Annahme)“ bedeutet: Das Wort stammt nicht aus einer gelesenen Quelle und die Ausgabe ist mit einer Nachbildung der Regeln berechnet, nicht mit der Engine. „-“ heißt: Das Schema ändert die Eingabe nicht. Der kyrillische Beispieltext von Omniglot enthält in der abgerufenen Fassung lateinische Buchstaben (a, e, o, x, T) anstelle kyrillischer; die Ausgabe des Schemas gleicht dem Text nach Ersatz dieser Buchstaben.

IPA: Wikipedia en, Macedonian alphabet (Entscheidung K2). Bei л nennt die Quelle /ɫ/ und /l/; beide Werte bleiben (K11).

Spalten nach `docs/urs-allgemein/urs-zeichentabellen.md` (Z1 bis Z7, Issue #323). „heute“ in der Begründung gibt den Stand der Karte `mk` an: `src/00-cyrillic-basis.js` (Blob `fca42519`) plus die Ergänzungen in `src/33b-slavic-q.js` (Blob `d924ba36`), `main` `de9e75d8` (08.12.2026).

## A. Buchstaben

| Nr. | Kyrillisch | IPA | Latein | Eingabevorschlag | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|
| 1 | А а | /a/ | A a | `a` | heute `a`, unverändert | `prava` → права (Omniglot); `da` → да (Omniglot); `na` → на (Omniglot) | bestätigt (06.12.2026) |
| 2 | Б б | /b/ | B b | `b` | heute `b`, unverändert | `slobodni` → слободни (Omniglot); `obdareni` → обдарени (Omniglot); `treba` → треба (Omniglot) | bestätigt (06.12.2026) |
| 3 | В в | /v/ | V v | `v` | heute `v`, unverändert | `sovest` → совест (Omniglot); `vo` → во (Omniglot); `prava` → права (Omniglot) | bestätigt (06.12.2026) |
| 4 | Г г | /ɡ/ | G g | `g` | heute `g`, unverändert | `drug` → друг (Omniglot); `grad` → град (Annahme); `gora` → гора (Annahme) | bestätigt (06.12.2026) |
| 5 | Д д | /d/ | D d | `d` | heute `d`, unverändert | `da` → да (Omniglot); `slobodni` → слободни (Omniglot); `eden` → еден (Omniglot) | bestätigt (06.12.2026) |
| 6 | Ѓ ѓ | /ɟ/ | Gj gj | `gj`, `ǵ` | heute `gj` (00) und `ǵ` (33b, nach K6), siehe Abschnitt B; in einigen Dialekten /dʑ/ (Wikipedia); `\` trennt (K7); Großschreibung siehe Abschnitt E | `ragjaat` → раѓаат (Omniglot); `gjubre` → ѓубре (Annahme); `megju` → меѓу (Annahme) | bestätigt (06.12.2026) |
| 7 | Е е | /ɛ/ | E e | `e` | heute `e`, unverändert | `se` → се (Omniglot); `eden` → еден (Omniglot); `treba` → треба (Omniglot) | bestätigt (06.12.2026) |
| 8 | Ж ж | /ʒ/ | Ž ž | `ž`, `zh` | heute `ž`, `zh`, unverändert; `zh` siehe Abschnitt B | `žena` → жена (Annahme); `život` → живот (Annahme); `zhena` → жена (Annahme) | bestätigt (06.12.2026) |
| 9 | З з | /z/ | Z z | `z` | heute `z`, unverändert | `razum` → разум (Omniglot); `zima` → зима (Annahme); `voz` → воз (Annahme) | bestätigt (06.12.2026) |
| 10 | Ѕ ѕ | /d͡z/ | Dz dz | `dz` | heute `dz`, unverändert; eigener Buchstabe, nicht gleich д plus з (Wikipedia); `\` trennt (K7); Großschreibung siehe Abschnitt E | `dzver` → ѕвер (Annahme); `dzvezda` → ѕвезда (Annahme); `dzvono` → ѕвоно (Annahme) | bestätigt (06.12.2026) |
| 11 | И и | /i/ | I i | `i` | heute `i`, unverändert | `i` → и (Omniglot); `tie` → тие (Omniglot); `dostoinstvo` → достоинство (Omniglot) | bestätigt (06.12.2026) |
| 12 | Ј ј | /j/ | J j | `j` | heute `j`, unverändert | `jazik` → јазик (Annahme); `maj` → мај (Annahme); `jabolko` → јаболко (Annahme) | bestätigt (06.12.2026) |
| 13 | К к | /k/ | K k | `k` | heute `k`, unverändert | `kon` → кон (Omniglot); `ednakvi` → еднакви (Omniglot); `kafe` → кафе (Annahme) | bestätigt (06.12.2026) |
| 14 | Л л | /ɫ/, /l/ | L l | `l` | heute `l`, unverändert; zwei Werte nach Wikipedia, beide bleiben (K11) | `slobodni` → слободни (Omniglot); `lipa` → липа (Annahme); `sol` → сол (Annahme) | bestätigt (06.12.2026) |
| 15 | Љ љ | /ʎ/ | Lj lj | `lj` | heute `lj`, unverändert; Digraph; `\` trennt (K7); Großschreibung siehe Abschnitt E | `ljubov` → љубов (Annahme); `ljubezen` → љубезен (Annahme); `pol\jak` → полјак (Annahme) | bestätigt (06.12.2026) |
| 16 | М м | /m/ | M m | `m` | heute `m`, unverändert | `razum` → разум (Omniglot); `mama` → мама (Annahme); `more` → море (Annahme) | bestätigt (06.12.2026) |
| 17 | Н н | /n/ | N n | `n` | heute `n`, unverändert | `na` → на (Omniglot); `eden` → еден (Omniglot); `kon` → кон (Omniglot) | bestätigt (06.12.2026) |
| 18 | Њ њ | /ɲ/ | Nj nj | `nj` | heute `nj`, unverändert; Digraph; `\` trennt (K7); Großschreibung siehe Abschnitt E | `njiva` → њива (Annahme); `konj` → коњ (Annahme); `in\jekcija` → инјекција (Annahme) | bestätigt (06.12.2026) |
| 19 | О о | /ɔ/ | O o | `o` | heute `o`, unverändert | `po` → по (Omniglot); `so` → со (Omniglot); `kon` → кон (Omniglot) | bestätigt (06.12.2026) |
| 20 | П п | /p/ | P p | `p` | heute `p`, unverändert | `po` → по (Omniglot); `prava` → права (Omniglot); `pripadnost` → припадност (Omniglot) | bestätigt (06.12.2026) |
| 21 | Р р | /r/ | R r | `r` | heute `r`, unverändert | `drug` → друг (Omniglot); `razum` → разум (Omniglot); `treba` → треба (Omniglot) | bestätigt (06.12.2026) |
| 22 | С с | /s/ | S s | `s` | heute `s`, unverändert | `se` → се (Omniglot); `so` → со (Omniglot); `site` → сите (Omniglot) | bestätigt (06.12.2026) |
| 23 | Т т | /t/ | T t | `t` | heute `t`, unverändert | `tie` → тие (Omniglot); `treba` → треба (Omniglot); `sovest` → совест (Omniglot) | bestätigt (06.12.2026) |
| 24 | Ќ ќ | /c/ | Kj kj | `kj`, `ḱ` | heute `kj` (00) und `ḱ` (33b, nach K6), siehe Abschnitt B; in einigen Dialekten /tɕ/ (Wikipedia); `\` trennt (K7); Großschreibung siehe Abschnitt E | `kjerka` → ќерка (Annahme); `shekjer` → шеќер (Wikipedia); `nokj` → ноќ (Annahme) | bestätigt (06.12.2026) |
| 25 | У у | /u/ | U u | `u` | heute `u`, unverändert | `duhot` → духот (Omniglot); `sushtestva` → суштества (Omniglot); `drug` → друг (Omniglot) | bestätigt (06.12.2026) |
| 26 | Ф ф | /f/ | F f | `f` | heute `f`, unverändert | `fakultet` → факултет (Annahme); `film` → филм (Annahme); `kafe` → кафе (Annahme) | bestätigt (06.12.2026) |
| 27 | Х х | /x/ | H h | `h` | heute `h`, unverändert | `duhot` → духот (Omniglot); `hrana` → храна (Annahme); `hartija` → хартија (Annahme) | bestätigt (06.12.2026) |
| 28 | Ц ц | /t͡s/ | C c | `c` | heute `c`, unverändert | `cvet` → цвет (Annahme); `lice` → лице (Annahme); `sonce` → сонце (Annahme) | bestätigt (06.12.2026) |
| 29 | Ч ч | /t͡ʃ/ | Č č | `č`, `ch` | heute `č`, `ch`, unverändert; `ch` siehe Abschnitt B | `čovek` → човек (Annahme); `chovechki` → човечки (Omniglot); `mach` → мач (Annahme) | bestätigt (06.12.2026) |
| 30 | Џ џ | /d͡ʒ/ | Dž dž | `dž`, `dzh` | heute `dž`, `dzh`, unverändert; Digraph; `\` trennt (K7); Großschreibung siehe Abschnitt E; `dzh` siehe Abschnitt B | `džeb` → џеб (Annahme); `dzhem` → џем (Annahme); `dzhudo` → џудо (Annahme) | bestätigt (06.12.2026) |
| 31 | Ш ш | /ʃ/ | Š š | `š`, `sh` | heute `š`, `sh`, unverändert; `sh` siehe Abschnitt B | `sushtestva` → суштества (Omniglot); `opshto` → општо (Omniglot); `šuma` → шума (Annahme) | bestätigt (06.12.2026) |

## B. Aliase und zusätzliche Eingaben

| Eingabe | Ausgabe | Beleg | Status | Beispiele (Annahme) |
|---|---|---|---|---|
| `ch` | ч | Karte `mk`; Omniglot (Umschrift: `chovechki`) und mylanguages.org (`ch`) | bestätigt (06.12.2026) | `chovek` → човек; `chasha` → чаша; `mach` → мач |
| `sh` | ш | Karte `mk`; Omniglot (`sushtestva`) und mylanguages.org (`sh`) | bestätigt (06.12.2026) | `shuma` → шума; `mish` → миш; `shapka` → шапка |
| `zh` | ж | Karte `mk`; mylanguages.org (`zh`) | bestätigt (06.12.2026) | `zhena` → жена; `zhivot` → живот; `ruzha` → ружа |
| `dzh` | џ | Karte `mk`; mylanguages.org (`dzh`) | bestätigt (06.12.2026) | `dzhem` → џем; `dzheb` → џеб; `dzhudo` → џудо |
| `ǵ` | ѓ | nach K6, in der Karte `mk` (33b); Wikipedia schreibt `šeḱer` (шеќер); vorkomponiertes Zeichen U+01F5 (die Eingabe als `g` plus U+0301 ist nicht geprüft) | bestätigt (06.12.2026) | `ǵubre` → ѓубре; `Ǵubre` → Ѓубре |
| `ḱ` | ќ | nach K6, in der Karte `mk` (33b); Wikipedia: `šeḱer` (шеќер); vorkomponiertes Zeichen U+1E31 (die Eingabe als `k` plus U+0301 ist nicht geprüft) | bestätigt (06.12.2026) | `šeḱer` → шеќер; `Ḱerka` → Ќерка |

## C. q, w, x, y

Regeln wie M11 und M12 in `montenegrinisch.md` (Entscheidung K5, bestätigt). Keine der gelesenen Quellen nennt `q w x y` für Makedonisch.

| Eingabe | Ausgabe | Bedingung | Beispiele (Annahme) |
|---|---|---|---|
| `qu` | кв | das `u` entfällt | `quiz` → квиз; `quota` → квота; `aqua` → аква |
| `q` | кв | ohne folgendes `u` | `qatar` → кватар; `faq` → факв; `qigong` → квигонг |
| `w` | в | immer | `web` → веб; `wifi` → вифи; `kiwi` → киви |
| `x` | кс | immer | `xerox` → ксерокс; `taxi` → такси; `xenon` → ксенон |
| `y` | ј | direkt vor `a e i o u` | `yoga` → јога; `yuan` → јуан; `Yemen` → Јемен |
| `y` | и | sonst | `system` → систем; `hobby` → хобби; `gym` → гим |

Großschreibung (nach M13 von Montenegrinisch, bestätigt), alle Beispiele Annahme:

| Eingabe | Ausgabe |
|---|---|
| `Quiz`, `QUIZ` | Квиз, КВИЗ |
| `Qatar`, `QATAR` | Кватар, КВАТАР |
| `Xerox`, `XEROX` | Ксерокс, КСЕРОКС |
| `Web`, `WEB` | Веб, ВЕБ |
| `Yoga`, `YOGA` | Јога, ЈОГА |
| `System`, `SYSTEM` | Систем, СИСТЕМ |

## E. Trenner und Großschreibung

| Regel | Eingabe | Ausgabe | Beispiele (Annahme) |
|---|---|---|---|
| Trenner `\` verhindert Digraphe und `gj`, `kj`, `dz` (K7) | `pol\jak` | полјак | `in\jekcija` → инјекција; `kon\junktiv` → конјунктив; `g\jubre` → гјубре (ohne Trenner ѓубре) |
| Digraph mit Großbuchstaben: `lj`, `nj`, `dž` (K5, wie M9) | `Ljubov`, `LJUBOV` | Љубов, ЉУБОВ | `lJudi` → Људи; `nJiva` → Њива; `NJIVA` → ЊИВА; `Džeb` → Џеб; `DŽEB` → ЏЕБ; `dŽeb` → Џеб |
| Digraph mit Großbuchstaben: `gj`, `kj`, `dz` (K8) | `Gjubre`, `GJUBRE` | Ѓубре, ЃУБРЕ | `gJubre` → Ѓубре; `Kjerka` → Ќерка; `KJERKA` → ЌЕРКА; `kJerka` → Ќерка; `Dzver` → Ѕвер; `DZVER` → ЅВЕР; `dZver` → Ѕвер |
