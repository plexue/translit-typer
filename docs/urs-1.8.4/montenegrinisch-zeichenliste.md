# Montenegrinisch: Zeichenliste

Stand: 05.12.2026; Angaben „heute“ am 08.12.2026 mit dem Code auf `main` (`de9e75d8`) abgeglichen. Grundlage sind [Wikipedia en: Montenegrin alphabet](https://en.wikipedia.org/wiki/Montenegrin_alphabet) (Buchstaben, vollständig gelesen) und [Wikipedia en: Gaj's Latin alphabet](https://en.wikipedia.org/wiki/Gaj%27s_Latin_alphabet) (IPA, vollständig gelesen). Die Zeilen 1 bis 32 in A sind am 05.12.2026 bestätigt, ebenso die Abschnitte B bis E (Entscheidungen M5 bis M13 in `montenegrinisch.md`).

Die Spalte „Beispiel“ zeigt Eingabe → Ausgabe, je Zeile zwei bis drei (M14). „(Omniglot)“ heißt: Wort und kyrillische Schreibung stehen im Beispieltext auf der Omniglot-Seite (dort laut Omniglot aus ru.wikipedia übernommen). „(Wikipedia)“ heißt: Wort und kyrillische Schreibung stehen in der Wikipedia-Quelle. „(Annahme)“ bedeutet: Das Wort stammt nicht aus einer gelesenen Quelle und die Ausgabe ist mit einer Nachbildung der Regeln berechnet, nicht mit der Engine. „-“ heißt: Das Schema ändert die Eingabe nicht.

Spalten nach `docs/urs-allgemein/urs-zeichentabellen.md` (Z1 bis Z7, Issue #323). „heute“ in der Begründung gibt den Stand der Karte `cnr` an: `src/32-cyrillic-kartvelian.js` (Blob `293a8391`, Serbisch-Karte plus `ś` und `ź`), `src/32b-montenegrin.js` (Blob `72a110ec`, Ergänzungen M6, M11, M12) und `src/00-cyrillic-basis.js` (Blob `fca42519`, Karte `sr`), `main` `de9e75d8` (08.12.2026).

## A. Buchstaben

| Nr. | Kyrillisch | IPA | Latein | Eingabevorschlag | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|
| 1 | А а | /a/ | A a | `a` | heute `a`, unverändert | `sva` → сва (Omniglot); `ana` → ана (Annahme); `auto` → ауто (Annahme) | bestätigt (05.12.2026) |
| 2 | Б б | /b/ | B b | `b` | heute `b`, unverändert | `bića` → бића (Omniglot); `baba` → баба (Annahme); `brat` → брат (Annahme) | bestätigt (05.12.2026) |
| 3 | В в | /ʋ/ | V v | `v` | heute `v`, unverändert | `pravima` → правима (Omniglot); `voda` → вода (Annahme); `vrata` → врата (Annahme) | bestätigt (05.12.2026) |
| 4 | Г г | /ɡ/ | G g | `g` | heute `g`, unverändert | `drugima` → другима (Omniglot); `grad` → град (Annahme); `gora` → гора (Annahme) | bestätigt (05.12.2026) |
| 5 | Д д | /d/ | D d | `d` | heute `d`, unverändert | `jednaka` → једнака (Omniglot); `dan` → дан (Annahme); `dom` → дом (Annahme) | bestätigt (05.12.2026) |
| 6 | Ђ ђ | /d͡ʑ/ | Đ đ | `đ`, `dj` | heute `đ`, `dj` (von `sr`); `dj` siehe Abschnitt B | `rađaju` → рађају (Omniglot); `đak` → ђак (Annahme); `djevojka` → ђевојка (Annahme) | bestätigt (05.12.2026) |
| 7 | Е е | /e/ | E e | `e` | heute `e`, unverändert | `se` → се (Omniglot); `ime` → име (Annahme); `more` → море (Annahme) | bestätigt (05.12.2026) |
| 8 | Ж ж | /ʒ/ | Ž ž | `ž`, `zh` | heute `ž`, `zh` (von `sr`); `zh` siehe Abschnitt B | `žena` → жена (Annahme); `život` → живот (Annahme); `ruža` → ружа (Annahme) | bestätigt (05.12.2026) |
| 9 | З з | /z/ | Z z | `z` | heute `z`, unverändert | `razumom` → разумом (Omniglot); `zima` → зима (Annahme); `voz` → воз (Annahme) | bestätigt (05.12.2026) |
| 10 | З́ з́ | /ʑ/ | Ź ź | `ź`, `zj` | heute `ź` (32) und `zj` (32b); seit 2009 (Wikipedia); з plus U+0301; `\` trennt `zj` (Abschnitt E); siehe Abschnitt D | `źenica` → з́еница (Annahme); `zjenica` → з́еница (Annahme); `z\jenica` → зјеница (Annahme) | bestätigt (05.12.2026) |
| 11 | И и | /i/ | I i | `i` | heute `i`, unverändert | `jedni` → једни (Omniglot); `ime` → име (Annahme); `riba` → риба (Annahme) | bestätigt (05.12.2026) |
| 12 | Ј ј | /j/ | J j | `j` | heute `j`, unverändert | `jednaka` → једнака (Omniglot); `jama` → јама (Annahme); `maj` → мај (Annahme) | bestätigt (05.12.2026) |
| 13 | К к | /k/ | K k | `k` | heute `k`, unverändert | `kuća` → кућа (Annahme); `kod` → код (Annahme); `jabuka` → јабука (Annahme) | bestätigt (05.12.2026) |
| 14 | Л л | /l/ | L l | `l` | heute `l`, unverändert | `slobodna` → слободна (Omniglot); `lipa` → липа (Annahme); `sol` → сол (Annahme) | bestätigt (05.12.2026) |
| 15 | Љ љ | /ʎ/ | Lj lj | `lj` | heute `lj`, unverändert; Digraph; `\` trennt, Großschreibung siehe Abschnitt E | `ljudska` → људска (Omniglot); `ljeto` → љето (Annahme); `polje` → поље (Annahme) | bestätigt (05.12.2026) |
| 16 | М м | /m/ | M m | `m` | heute `m`, unverändert | `razumom` → разумом (Omniglot); `more` → море (Annahme); `mama` → мама (Annahme) | bestätigt (05.12.2026) |
| 17 | Н н | /n/ | N n | `n` | heute `n`, unverändert | `nos` → нос (Annahme); `dan` → дан (Annahme); `ona` → она (Omniglot) | bestätigt (05.12.2026) |
| 18 | Њ њ | /ɲ/ | Nj nj | `nj` | heute `nj`, unverändert; Digraph; `\` trennt, Großschreibung siehe Abschnitt E | `njiva` → њива (Annahme); `konj` → коњ (Annahme); `in\jekcija` → инјекција (Annahme) | bestätigt (05.12.2026) |
| 19 | О о | /o/ | O o | `o` | heute `o`, unverändert | `ona` → она (Omniglot); `more` → море (Annahme); `oko` → око (Annahme) | bestätigt (05.12.2026) |
| 20 | П п | /p/ | P p | `p` | heute `p`, unverändert | `prema` → према (Omniglot); `put` → пут (Annahme); `pas` → пас (Annahme) | bestätigt (05.12.2026) |
| 21 | Р р | /r/ | R r | `r` | heute `r`, unverändert | `prema` → према (Omniglot); `riba` → риба (Annahme); `rad` → рад (Annahme) | bestätigt (05.12.2026) |
| 22 | С с | /s/ | S s | `s` | heute `s`, unverändert | `su` → су (Omniglot); `sat` → сат (Annahme); `sin` → син (Annahme) | bestätigt (05.12.2026) |
| 23 | С́ с́ | /ɕ/ | Ś ś | `ś`, `sj` | heute `ś` (32) und `sj` (32b); seit 2009 (Wikipedia); с plus U+0301; `\` trennt `sj` (Abschnitt E); siehe Abschnitt D | `śutra` → с́утра (Annahme); `sjutra` → с́утра (Annahme); `s\jutra` → сјутра (Annahme) | bestätigt (05.12.2026) |
| 24 | Т т | /t/ | T t | `t` | heute `t`, unverändert | `treba` → треба (Omniglot); `tata` → тата (Annahme); `stol` → стол (Annahme) | bestätigt (05.12.2026) |
| 25 | Ћ ћ | /t͡ɕ/ | Ć ć | `ć`, `tj`, `cj` | heute `ć` (von `sr`), `tj` und `cj` (32b); `\` trennt `tj` und `cj` (Abschnitt E) | `savješću` → савјешћу (Omniglot); `ćup` → ћуп (Annahme); `tjerati` → ћерати (Annahme) | bestätigt (05.12.2026) |
| 26 | У у | /u/ | U u | `u` | heute `u`, unverändert | `duhu` → духу (Omniglot); `ulica` → улица (Annahme); `kruh` → крух (Annahme) | bestätigt (05.12.2026) |
| 27 | Ф ф | /f/ | F f | `f` | heute `f`, unverändert | `fakultet` → факултет (Annahme); `film` → филм (Annahme); `kafa` → кафа (Annahme) | bestätigt (05.12.2026) |
| 28 | Х х | /x/ | H h | `h` | heute `h`, unverändert | `duhu` → духу (Omniglot); `hlad` → хлад (Annahme); `orah` → орах (Annahme) | bestätigt (05.12.2026) |
| 29 | Ц ц | /t͡s/ | C c | `c` | heute `c`, unverändert | `cvijet` → цвијет (Annahme); `cesta` → цеста (Annahme); `lice` → лице (Annahme) | bestätigt (05.12.2026) |
| 30 | Ч ч | /t͡ʃ/ | Č č | `č`, `ch` | heute `č`, `ch` (von `sr`); `ch` siehe Abschnitt B | `čovjek` → човјек (Annahme); `čaša` → чаша (Annahme); `mač` → мач (Annahme) | bestätigt (05.12.2026) |
| 31 | Џ џ | /d͡ʒ/ | Dž dž | `dž`, `dzh` | heute `dž`, `dzh` (von `sr`); Digraph; `\` trennt, Großschreibung siehe Abschnitt E; `dzh` siehe Abschnitt B | `džep` → џеп (Wikipedia); `džem` → џем (Annahme); `nad\živjeti` → надживјети (Wikipedia) | bestätigt (05.12.2026) |
| 32 | Ш ш | /ʃ/ | Š š | `š`, `sh` | heute `š`, `sh` (von `sr`); `sh` siehe Abschnitt B | `savješću` → савјешћу (Omniglot); `šuma` → шума (Annahme); `miš` → миш (Annahme) | bestätigt (05.12.2026) |

IPA: Wikipedia, Gaj's Latin alphabet (breite Werte); ś und ź: Wikipedia, Montenegrin alphabet.

## B. Aliase

| Eingabe | Ausgabe | Beleg | Status | Beispiele |
|---|---|---|---|---|
| `dj` | ђ | Wikipedia, Gaj's Latin alphabet (ASCII-Schreibung); Entscheidung des Nutzers | bestätigt | `djevojka` → ђевојка (Annahme); `djed` → ђед (Annahme); `medjutim` → међутим (Annahme) |
| `ch` | ч | nicht belegt; Entscheidung des Nutzers | bestätigt | `chovjek` → човјек (Annahme); `chasha` → чаша (Annahme); `mach` → мач (Annahme) |
| `sh` | ш | nicht belegt (Wikipedia nennt `sh` nur für informelles Makedonisch); Entscheidung des Nutzers | bestätigt | `shuma` → шума (Annahme); `mish` → миш (Annahme); `shapa` → шапа (Annahme) |
| `zh` | ж | nicht belegt; Entscheidung des Nutzers | bestätigt | `zhena` → жена (Annahme); `zhivot` → живот (Annahme); `ruzha` → ружа (Annahme) |
| `dzh` | џ | nicht belegt (Wikipedia nennt `dzh` nur für informelles Makedonisch); Entscheidung des Nutzers | bestätigt | `dzhep` → џеп (Annahme); `dzhem` → џем (Annahme); `dzhungla` → џунгла (Annahme) |

## C. q, w, x, y

| Eingabe | Ausgabe | Bedingung | Beispiele (Annahme) |
|---|---|---|---|
| `qu` | кв | das `u` entfällt (M11) | `quiz` → квиз; `quota` → квота; `aqua` → аква |
| `q` | кв | ohne folgendes `u` | `qatar` → кватар; `faq` → факв; `qigong` → квигонг |
| `w` | в | immer | `web` → веб; `wifi` → вифи; `kiwi` → киви |
| `x` | кс | immer | `xerox` → ксерокс; `taxi` → такси; `xenon` → ксенон |
| `y` | ј | direkt vor `a e i o u` (M12) | `yoga` → јога; `yuan` → јуан; `Yemen` → Јемен |
| `y` | и | sonst | `system` → систем; `hobby` → хобби; `gym` → гим |

Großschreibung (M13), alle Beispiele Annahme:

| Eingabe | Ausgabe |
|---|---|
| `Quiz`, `QUIZ` | Квиз, КВИЗ |
| `Qatar`, `QATAR` | Кватар, КВАТАР |
| `Xerox`, `XEROX` | Ксерокс, КСЕРОКС |
| `Web`, `WEB` | Веб, ВЕБ |
| `Yoga`, `YOGA` | Јога, ЈОГА |
| `System`, `SYSTEM` | Систем, СИСТЕМ |

## D. Akut

| Eingabe | Ausgabe | Beleg | Beispiele (Annahme) |
|---|---|---|---|
| `´` (U+00B4) nach einem Buchstaben | Buchstabe plus U+0301 | `akzent-slawisch.md` E2, E5, E10 (bestätigt, Bau nicht gelesen) | `s´utra` → с́утра (dasselbe wie `śutra`); `a´na` → а́на; `i´me` → и́ме |

## E. Trenner und Großschreibung

| Regel | Eingabe | Ausgabe | Beispiele (Annahme, außer Wikipedia) |
|---|---|---|---|
| Trenner `\` (M8) | `nad\živjeti` | надживјети | Wikipedia (Wort); `z\jenica` → зјеница; `s\jutra` → сјутра; `t\jerati` → тјерати; `c\jelina` → цјелина |
| Digraph mit Großbuchstaben (M9) | `Ljubav`, `LJUBAV` | Љубав, ЉУБАВ | `ProLjeće` → ПроЉеће; `NJIVA` → ЊИВА; `Džep` → Џеп; `DŽEP` → ЏЕП; `lJudi` → Људи; `nJiva` → Њива; `dŽep` → Џеп |
