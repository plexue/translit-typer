# Bosnisch, Serbisch, Kroatisch: Zeichenliste

Stand: 2027-01-01, übernommen aus `serbisch-zeichenliste.md` (Stand 06.12.2026; Angaben „heute“ am 08.12.2026 mit dem Code auf `main` (`de9e75d8`) abgeglichen, vor #479). Status: bestätigt (Zeilen 1 bis 30 und Abschnitte B bis E am 06.12.2026 durchgegangen; Beispiele ohne Quellenangabe sind Annahmen). Gilt für `bsc` (früher `sr` und `bs`, gleiche Karte, siehe F3 in `bsc-fragen.md`). Grundlage sind [Wikipedia en: Serbian Cyrillic alphabet](https://en.wikipedia.org/wiki/Serbian_Cyrillic_alphabet) (30 Buchstaben, vollständig gelesen), [mylanguages.org: Serbian Alphabet](https://mylanguages.org/serbian_alphabet.php) (30 Buchstaben, vollständig gelesen) und [Wikipedia en: Gaj's Latin alphabet](https://en.wikipedia.org/wiki/Gaj%27s_Latin_alphabet) (IPA, zuletzt für Montenegrinisch vollständig gelesen).

Die Spalte „Beispiel“ zeigt Eingabe → Ausgabe, je Zeile zwei bis drei. „(Omniglot)“ heißt: Wort und kyrillische Schreibung stehen im Beispieltext der Omniglot-Seite (Serbisch; dort in Kyrillisch und Latein). „(Wikipedia)“ heißt: Wort und kyrillische Schreibung stehen in der Wikipedia-Quelle. „(Annahme)“ bedeutet: Das Wort stammt nicht aus einer gelesenen Quelle und die Ausgabe ist mit einer Nachbildung der Regeln berechnet, nicht mit der Engine. „-“ heißt: Das Schema ändert die Eingabe nicht.

IPA: Gaj's Latin alphabet (breite Werte), wie bei Montenegrinisch (Entscheidung S4). Die Wikipedia-Seite zu Serbisch nennt für ж, ч, џ, ш /ʐ/, /t͡ʂ/, /d͡ʐ/, /ʂ/ und für в /v/; mylanguages.org nennt /ʒ/, /tʃ/, /dʒ/, /ʃ/ und /ʋ/.

Spalten nach `docs/urs-allgemein/urs-zeichentabellen.md` (Z1 bis Z7, Issue #323). „heute“ in der Begründung gibt den Stand der Karte `sr` an: `src/00-cyrillic-basis.js` (Blob `fca42519`) plus die Ergänzungen in `src/33b-slavic-q.js` (Blob `d924ba36`), `main` `de9e75d8` (08.12.2026). Seit #479 steht die Karte als `bsc` in `src/00-cyrillic-basis.js` (`q w x y`, `tj`, `cj` eingeschlossen).

## A. Buchstaben

| Nr. | Kyrillisch | IPA | Latein | Eingabevorschlag | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|
| 1 | А а | /a/ | A a | `a` | heute `a`, unverändert | `sva` → сва (Omniglot); `ana` → ана (Annahme); `auto` → ауто (Annahme) | bestätigt (06.12.2026) |
| 2 | Б б | /b/ | B b | `b` | heute `b`, unverändert | `bića` → бића (Omniglot); `baba` → баба (Annahme); `brat` → брат (Annahme) | bestätigt (06.12.2026) |
| 3 | В в | /ʋ/ | V v | `v` | heute `v`, unverändert | `pravima` → правима (Omniglot); `voda` → вода (Annahme); `vrata` → врата (Annahme) | bestätigt (06.12.2026) |
| 4 | Г г | /ɡ/ | G g | `g` | heute `g`, unverändert | `drugima` → другима (Omniglot); `grad` → град (Annahme); `gora` → гора (Annahme) | bestätigt (06.12.2026) |
| 5 | Д д | /d/ | D d | `d` | heute `d`, unverändert | `jednaka` → једнака (Omniglot); `dan` → дан (Annahme); `dom` → дом (Annahme) | bestätigt (06.12.2026) |
| 6 | Ђ ђ | /d͡ʑ/ | Đ đ | `đ`, `dj` | heute `đ`, `dj`, unverändert; `dj` siehe Abschnitt B | `rađaju` → рађају (Omniglot); `đak` → ђак (Annahme); `đavo` → ђаво (Annahme) | bestätigt (06.12.2026) |
| 7 | Е е | /e/ | E e | `e` | heute `e`, unverändert | `se` → се (Omniglot); `ime` → име (Annahme); `more` → море (Annahme) | bestätigt (06.12.2026) |
| 8 | Ж ж | /ʒ/ | Ž ž | `ž`, `zh` | heute `ž`, `zh`, unverändert; `zh` siehe Abschnitt B | `žena` → жена (Annahme); `život` → живот (Annahme); `ruža` → ружа (Annahme) | bestätigt (06.12.2026) |
| 9 | З з | /z/ | Z z | `z` | heute `z`, unverändert | `razumom` → разумом (Omniglot); `zima` → зима (Annahme); `voz` → воз (Annahme) | bestätigt (06.12.2026) |
| 10 | И и | /i/ | I i | `i` | heute `i`, unverändert | `jedni` → једни (Omniglot); `ime` → име (Annahme); `riba` → риба (Annahme) | bestätigt (06.12.2026) |
| 11 | Ј ј | /j/ | J j | `j` | heute `j`, unverändert | `jednaka` → једнака (Omniglot); `jama` → јама (Annahme); `maj` → мај (Annahme) | bestätigt (06.12.2026) |
| 12 | К к | /k/ | K k | `k` | heute `k`, unverändert | `kuća` → кућа (Annahme); `kod` → код (Annahme); `jabuka` → јабука (Annahme) | bestätigt (06.12.2026) |
| 13 | Л л | /l/ | L l | `l` | heute `l`, unverändert | `slobodna` → слободна (Omniglot); `lipa` → липа (Annahme); `sol` → сол (Annahme) | bestätigt (06.12.2026) |
| 14 | Љ љ | /ʎ/ | Lj lj | `lj` | heute `lj`, unverändert; Digraph; `\` trennt, Großschreibung siehe Abschnitt E | `ljudska` → лјудска (Omniglot); `ljubav` → љубав (Annahme); `polje` → поље (Annahme) | bestätigt (06.12.2026) |
| 15 | М м | /m/ | M m | `m` | heute `m`, unverändert | `razumom` → разумом (Omniglot); `more` → море (Annahme); `mama` → мама (Annahme) | bestätigt (06.12.2026) |
| 16 | Н н | /n/ | N n | `n` | heute `n`, unverändert | `nos` → нос (Annahme); `dan` → дан (Annahme); `ona` → она (Omniglot) | bestätigt (06.12.2026) |
| 17 | Њ њ | /ɲ/ | Nj nj | `nj` | heute `nj`, unverändert; Digraph; `\` trennt, Großschreibung siehe Abschnitt E | `njiva` → њива (Annahme); `konj` → коњ (Annahme); `in\jekcija` → инјекција (Annahme) | bestätigt (06.12.2026) |
| 18 | О о | /o/ | O o | `o` | heute `o`, unverändert | `ona` → она (Omniglot); `more` → море (Annahme); `oko` → око (Annahme) | bestätigt (06.12.2026) |
| 19 | П п | /p/ | P p | `p` | heute `p`, unverändert | `prema` → према (Omniglot); `put` → пут (Annahme); `pas` → пас (Annahme) | bestätigt (06.12.2026) |
| 20 | Р р | /r/ | R r | `r` | heute `r`, unverändert | `prema` → према (Omniglot); `riba` → риба (Annahme); `rad` → рад (Annahme) | bestätigt (06.12.2026) |
| 21 | С с | /s/ | S s | `s` | heute `s`, unverändert | `su` → су (Omniglot); `sat` → сат (Annahme); `sin` → син (Annahme) | bestätigt (06.12.2026) |
| 22 | Т т | /t/ | T t | `t` | heute `t`, unverändert | `treba` → треба (Omniglot); `tata` → тата (Annahme); `stol` → стол (Annahme) | bestätigt (06.12.2026) |
| 23 | Ћ ћ | /t͡ɕ/ | Ć ć | `ć`, `tj`, `cj` | heute `ć` (00), `tj` und `cj` (33b, nach S9), siehe Abschnitt B; `\` trennt (S9) | `svešću` → свешћу (Omniglot); `ćup` → ћуп (Annahme); `tjup` → ћуп (Annahme); `notj` → ноћ (Annahme) | bestätigt (06.12.2026) |
| 24 | У у | /u/ | U u | `u` | heute `u`, unverändert | `duhu` → духу (Omniglot); `ulica` → улица (Annahme); `kruh` → крух (Annahme) | bestätigt (06.12.2026) |
| 25 | Ф ф | /f/ | F f | `f` | heute `f`, unverändert | `fakultet` → факултет (Annahme); `film` → филм (Annahme); `kafa` → кафа (Annahme) | bestätigt (06.12.2026) |
| 26 | Х х | /x/ | H h | `h` | heute `h`, unverändert | `duhu` → духу (Omniglot); `hleb` → хлеб (Annahme); `orah` → орах (Annahme) | bestätigt (06.12.2026) |
| 27 | Ц ц | /t͡s/ | C c | `c` | heute `c`, unverändert | `cvet` → цвет (Annahme); `cena` → цена (Annahme); `lice` → лице (Annahme) | bestätigt (06.12.2026) |
| 28 | Ч ч | /t͡ʃ/ | Č č | `č`, `ch` | heute `č`, `ch`, unverändert; `ch` siehe Abschnitt B | `čovek` → човек (Annahme); `čaša` → чаша (Annahme); `mač` → мач (Annahme) | bestätigt (06.12.2026) |
| 29 | Џ џ | /d͡ʒ/ | Dž dž | `dž`, `dzh` | heute `dž`, `dzh`, unverändert; Digraph; `\` trennt, Großschreibung siehe Abschnitt E; `dzh` siehe Abschnitt B | `džep` → џеп (Annahme); `džem` → џем (Annahme); `nad\živeti` → надживети (Annahme) | bestätigt (06.12.2026) |
| 30 | Ш ш | /ʃ/ | Š š | `š`, `sh` | heute `š`, `sh`, unverändert; `sh` siehe Abschnitt B | `svešću` → свешћу (Omniglot); `šuma` → шума (Annahme); `miš` → миш (Annahme) | bestätigt (06.12.2026) |

## B. Aliase und zusätzliche Eingaben

| Eingabe | Ausgabe | Beleg | Status | Beispiele (Annahme) |
|---|---|---|---|---|
| `dj` | ђ | Eintrag der Karte `sr` (`src/00-cyrillic-basis.js`); Gaj's Latin alphabet nennt ASCII-Schreibung (zuletzt für Montenegrinisch gelesen) | bestätigt (06.12.2026) | `djak` → ђак; `djavo` → ђаво; `medju` → међу |
| `ch` | ч | Karte `sr`; in keiner gelesenen Quelle belegt; bleibt (S8) | bestätigt (06.12.2026) | `chovek` → човек; `chasha` → чаша; `mach` → мач |
| `sh` | ш | Karte `sr`; in keiner gelesenen Quelle belegt; bleibt (S8) | bestätigt (06.12.2026) | `shuma` → шума; `mish` → миш; `shapa` → шапа |
| `zh` | ж | Karte `sr`; in keiner gelesenen Quelle belegt; bleibt (S8) | bestätigt (06.12.2026) | `zhena` → жена; `zhivot` → живот; `ruzha` → ружа |
| `dzh` | џ | Karte `sr`; in keiner gelesenen Quelle belegt; bleibt (S8) | bestätigt (06.12.2026) | `dzhep` → џеп; `dzhem` → џем; `dzhungla` → џунгла |
| `tj` | ћ | nach S9 (wie M6 bei Montenegrinisch); in der Karte `sr` und `bs` (33b) | bestätigt (06.12.2026) | `tjup` → ћуп; `notj` → ноћ; `Tjup` → Ћуп |
| `cj` | ћ | nach S9 (wie M6 bei Montenegrinisch); in der Karte `sr` und `bs` (33b) | bestätigt (06.12.2026) | `cjup` → ћуп; `Cjup` → Ћуп; `CJUP` → ЋУП |

## C. q, w, x, y

Regeln wie M11 und M12 in `montenegrinisch.md` (Entscheidung S6, bestätigt).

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
| Trenner `\` verhindert Digraphe (M8) | `nad\živeti` | надживети | `in\jekcija` → инјекција; `kon\junktiv` → конјунктив |
| Trenner `\` verhindert `tj` und `cj` (S9, M17) | `c\jelina` | цјелина | `t\jelo` → тјело; `cjelina` → ћелина (ohne Trenner) |
| Digraph mit Großbuchstaben (M9) | `Ljubav`, `LJUBAV` | Љубав, ЉУБАВ | `NJIVA` → ЊИВА; `Džep` → Џеп; `DŽEP` → ЏЕП; `lJudi` → Људи; `nJiva` → Њива; `dŽep` → Џеп |
