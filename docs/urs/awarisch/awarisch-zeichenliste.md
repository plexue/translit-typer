# Awarisch, Zeichenliste

Issue: #396. Hauptdatei: awarisch.md. Stand: 2026-12-12. Status: Entwurf. Ersetzt die Fassung vom 2026-12-11 (Blob 5692bd2).

Aufbau nach `docs/urs-allgemein/urs-zeichentabellen.md` (Z1, Z2, Z7), `urs-beispiele.md` (B2, B4, B6, B10).

## Zeichentabelle (Entwurf)

Schrift: Kyrillisch (57 Einträge, Wikipedia en, Cyrillic alphabet). Die Zeichenspalte zeigt Groß- und Kleinbuchstaben; die Palochka steht als Ӏ (U+04C0) und ӏ (U+04CF) nach `palochka.md` B2. IPA nach der Cyrillic-Tabelle von Wikipedia en. Latein: Entsprechung im Einheitlichen Alphabet (1928 bis 1938) nach der Latein- und der Arabisch-Tabelle von Wikipedia en, nicht gegen eine zweite Quelle geprüft. Eingabe nach der Aussprache (vom Nutzer am 2026-12-12 ausdrücklich bestätigt, IPA, Latein und Beispiele nicht ausdrücklich): Ejektive und Palochka mit Apostroph `'` (wie Kabardinisch K9 und Tschetschenisch), Digraphe nach dem ähnlichsten Laut in Tschetschenisch, Inguschisch und Kabardinisch. Auf dem deutschen Layout liegen `|` und `\` auf AltGr, `'` auf Umschalt+#. Ь steht deshalb auf dem Backtick. Der Bestand der Dagestan-Schemata (AV1 in awarisch.md) ist damit ersetzt, soweit die Eingabe abweicht. Beispiele nach `urs-beispiele.md` B11 (Entwurf): echte, belegte Wörter; nur wo keines gefunden wurde, steht eine Annahmekombination mit dem Vermerk "(Annahme)". Quellen der Wörter: Omniglot (Beispieltext), Wikipedia en (Beispielsätze und Beispieltext), Wiktionary (Avar Swadesh list), avar.me (философияб). Die Quellen schreiben die Palochka teils als I oder Ӏ; die Beispiele zeigen die Ausgabe nach `palochka.md` B3 mit ӏ (U+04CF) im Kleinschreibwort. Die Ausgaben sind mit einem eigenen Mapper nach den Regeln dieser Datei berechnet, nicht mit der Engine.

| Nr. | Kyrillisch | IPA | Latein | Eingabe | Begründung | Beispiel | Status |
|-----|------------|-----|--------|---------|------------|----------|--------|
| 1 | А а | /a/ | A a | `a` | Wikipedia en | `amru → амру`; `dahab → дагьаб`; `ratl'a → ракьа` | Eingabe bestätigt (2026-12-12) |
| 2 | Б б | /b/ | B b | `b` | Wikipedia en | `ber → бер`; `dahab → дагьаб`; `henib → гьениб` | Eingabe bestätigt (2026-12-12) |
| 3 | В в | /w/ | V v | `v`,`w` | Wikipedia en | `vix'ana → вихьана`; `ceve → цеве`; `unew → унев` | Eingabe bestätigt (2026-12-12) |
| 4 | Г г | /ɡ/ | G g | `g` | Wikipedia en | `guro → гуро`; `bugo → буго`; `kinalgo → киналго` | Eingabe bestätigt (2026-12-12) |
| 5 | Гъ гъ | /ʁ/ | Ƣ ƣ | `gh` | Wikipedia en; Bestand; wie Tschetschenisch ГӀ und Kabardinisch Гъ | `ghoba → гъоба`; `ghvet' → гъветӏ`; `t'aramaghadiseb → тӏарамагъадисеб` | Eingabe bestätigt (2026-12-12) |
| 6 | Гь гь | /h/ | H h | `h` | Wikipedia en; Bestand; wie Tschetschenisch ХӀ; heute ergibt `h` х | `hab → гьаб`; `henib → гьениб`; `dahab → дагьаб` | Eingabe bestätigt (2026-12-12) |
| 7 | ГӀ гӏ | /ʕ/ | Ⱨ ⱨ | `g'` | Wikipedia en; Vorschlag nach Aussprache; Palochka `'` wie Kabardinisch K9 | `g'in → гӏин`; `meg'er → мегӏер`; `cchug'a → ччугӏа` | Eingabe bestätigt (2026-12-12) |
| 8 | Д д | /d/ | D d | `d` | Wikipedia en | `dun → дун`; `kida → кида`; `bida → бида` | Eingabe bestätigt (2026-12-12) |
| 9 | Е е | /e/, /je/ | E e, Je je | `e` (im Wort und am Wortende), `ye` | Wikipedia en; `e` im Wort und am Wortende, `ye` am Wortanfang (Nutzer 2026-12-12); е am Wortanfang = [je] (Aleksejev/Atajev) | `ceve → цеве`; `ber → бер`; `yeb → еб` (Annahme) | Eingabe bestätigt (2026-12-12) |
| 10 | Ё ё | /jo/ | Jo jo | `yo` | Wikipedia en | `byo → бё` (Annahme); `yob → ёб` (Annahme) | Eingabe bestätigt (2026-12-12) |
| 11 | Ж ж | /ʒ/ | Ƶ ƶ | `zh` | Wikipedia en | `zhaq'a → жакъа`; `nizh → ниж`; `ch'uzhu → чӏужу` | Eingabe bestätigt (2026-12-12) |
| 12 | З з | /z/ | Z z | `z` | Wikipedia en | `zobalazda → зобалазда`; `ganch'azda → ганчӏазда`; `g'adamaz → гӏадамаз` | Eingabe bestätigt (2026-12-12) |
| 13 | И и | /i/ | I i | `i` | Wikipedia en | `chi → чи`; `lhimer → лъимер`; `kib → киб` | Eingabe bestätigt (2026-12-12) |
| 14 | Й й | /j/ | J j | `j` | Wikipedia en | `ehj → эй`; `hoj → гьой`; `shchij → щий` | Eingabe bestätigt (2026-12-12) |
| 15 | К к | /k/ | K k | `k` | Wikipedia en | `kin → кин`; `kvar → квар`; `kida → кида` | Eingabe bestätigt (2026-12-12) |
| 16 | Къ къ | /q͡χʼː/ | Q q | `q'` | Wikipedia en; Vorschlag nach Aussprache; wie Tschetschenisch Къ | `q'val → къвал`; `unq'go → ункъго`; `zhaq'a → жакъа` | Eingabe bestätigt (2026-12-12) |
| 17 | Кь кь | /t͡ɬʼː/ | Ꝗ ꝗ | `tl'` | Wikipedia en; Vorschlag nach Aussprache, ohne Vorlage (Annahme) | `tl'alda → кьалда`; `matl'ilh → макьилъ`; `ratl'a → ракьа` | Eingabe bestätigt (2026-12-12) |
| 18 | КӀ кӏ | /kʼ/ | Ⱪ ⱪ | `k'` | Wikipedia en; Vorschlag nach Aussprache; wie Kabardinisch Кӏ | `k'al → кӏал`; `bak'ab → бакӏаб`; `k'anc'uleb → кӏанцӏулеб` | Eingabe bestätigt (2026-12-12) |
| 19 | КӀкӀ кӏкӏ | /kʼː/ | Ⱪⱪ ⱪⱪ | `kk'` | Wikipedia en; Doppelbuchstabe (AV3) | `kk'alaqxan → кӏкӏалахъан`; `rikk'agi → рикӏкӏаги` | Eingabe bestätigt (2026-12-12) |
| 20 | Кк кк | /kː/ | Kk kk | `kk` | Wikipedia en; Doppelbuchstabe (AV3) | `kkolev → кколев`; `kka → кка` (Annahme) | Eingabe bestätigt (2026-12-12) |
| 21 | Л л | /l/ | L l | `l` | Wikipedia en | `baleb → балеб`; `xalatab → халатаб`; `k'al → кӏал` | Eingabe bestätigt (2026-12-12) |
| 22 | ЛӀ лӏ | /t͡ɬː/ | Ꝉ̧ ꝉ̧ | `tl` | Wikipedia en; Vorschlag nach Aussprache, ohne Vorlage (Annahme) | `tlar → лӏар`; `nitl → нилӏ` | Eingabe bestätigt (2026-12-12) |
| 23 | Лъ лъ | /ɬ/ | Ļ ļ | `lh` | Wikipedia en; Vorschlag nach Aussprache; wie Kabardinisch Лъ; Latein- und Arabisch-Tabelle: /t͡ɬ/ | `lhabgo → лъабго`; `lhimer → лъимер`; `malh → малъ` | Eingabe bestätigt (2026-12-12) |
| 24 | Лълъ лълъ | /ɬː/ | Ļļ ļļ | `llh` | Wikipedia en; Doppelbuchstabe (AV3); Latein- und Arabisch-Tabelle: /t͡ɬː/ | `billhanqxagi → билълъанхъаги`; `llha → лълъа` (Annahme) | Eingabe bestätigt (2026-12-12) |
| 25 | М м | /m/ | M m | `m` | Wikipedia en | `mun → мун`; `matl'ilh → макьилъ`; `amru → амру` | Eingabe bestätigt (2026-12-12) |
| 26 | Н н | /n/ | N n | `n` | Wikipedia en | `nuzh → нуж`; `unev → унев`; `dun → дун` | Eingabe bestätigt (2026-12-12) |
| 27 | О о | /o/ | O o | `o` | Wikipedia en | `doba → доба`; `box → бох`; `xono → хоно` | Eingabe bestätigt (2026-12-12) |
| 28 | П п | /p/ | P p | `p` | Wikipedia en | `piqx → пихъ`; `xhaparo → хӏапаро`; `parcchaxhlhi → парччахӏлъи` | Eingabe bestätigt (2026-12-12) |
| 29 | Р р | /r/ | R r | `r` | Wikipedia en | `ros → рос`; `borox' → борохь`; `tlar → лӏар` | Eingabe bestätigt (2026-12-12) |
| 30 | С с | /s/ | S s | `s` | Wikipedia en | `ras → рас`; `son → сон`; `g'us → гӏус` | Eingabe bestätigt (2026-12-12) |
| 31 | Сс сс | /sː/ | Ss ss | `ss` | Wikipedia en; Doppelbuchstabe (AV3) | `ssa → сса` (Annahme); `assa → асса` (Annahme) | Eingabe bestätigt (2026-12-12) |
| 32 | Т т | /t/ | T t | `t` | Wikipedia en | `xalatab → халатаб`; `bicatab → бицатаб`; `qxat → хъат` | Eingabe bestätigt (2026-12-12) |
| 33 | ТӀ тӏ | /tʼ/ | Ţ ţ | `t'` | Wikipedia en; Vorschlag nach Aussprache; wie Kabardinisch Тӏ | `t'il → тӏил`; `bet'er → бетӏер`; `ghvet' → гъветӏ` | Eingabe bestätigt (2026-12-12) |
| 34 | У у | /u/ | U u | `u` | Wikipedia en | `unev → унев`; `dun → дун`; `guro → гуро` | Eingabe bestätigt (2026-12-12) |
| 35 | Ф ф | /f/ | F f | `f` | Wikipedia en | `filosofiyab → философияб`; `fa → фа` (Annahme) | Eingabe bestätigt (2026-12-12) |
| 36 | Х х | /χ/ | X x | `x` | Wikipedia en | `xalatab → халатаб`; `xer → хер`; `box → бох` | Eingabe bestätigt (2026-12-12) |
| 37 | Хх хх | /χː/ | Xx xx | `xx` | Wikipedia en; Doppelbuchstabe (AV3) | `chvaxxuleb → чваххулеб`; `xxa → хха` (Annahme) | Eingabe bestätigt (2026-12-12) |
| 38 | Хъ хъ | /q͡χː/ | Ӿ ӿ | `qx` | Wikipedia en; Vorschlag nach Aussprache; Eingabe vom Nutzer am 2026-12-12 geändert (vorher `q`, wie Tschetschenisch Кх) | `qxat → хъат`; `piqx → пихъ`; `kk'alaqxan → кӏкӏалахъан` | Eingabe bestätigt (2026-12-12) |
| 39 | Хь хь | /x/ | Ҳ ҳ | `x'` | Wikipedia en; Eingabe vom Nutzer am 2026-12-12 geändert (vorher `xj`, Bestand) | `x'on → хьон`; `vix'ana → вихьана`; `rox' → рохь` | Eingabe bestätigt (2026-12-12) |
| 40 | Хьхь хьхь | /xː/ | Ҳҳ ҳҳ | `xx'` | Wikipedia en; Doppelbuchstabe (AV3) | `xx'a → хьхьа` (Annahme); `axx'a → ахьхьа` (Annahme) | Eingabe bestätigt (2026-12-12) |
| 41 | ХӀ хӏ | /ħ/ | Ħ ħ | `xh` | Wikipedia en; Vorschlag nach Aussprache; wie Tschetschenisch und Inguschisch Хь | `xhajvan → хӏайван`; `xhaparo → хӏапаро`; `xhet'e → хӏетӏе` | Eingabe bestätigt (2026-12-12) |
| 42 | Ц ц | /t͡s/ | Ꟊ ꟊ (Latein-Tabelle); Ꞩ ꞩ (Arabisch-Tabelle) | `c` | Wikipedia en; Latein-Spalte: Quellen widersprechen sich | `ca → ца`; `co → цо`; `dica → дица` | Eingabe bestätigt (2026-12-12) |
| 43 | Цц цц | /t͡sː/ | Ꞩꞩ ꞩꞩ | `cc` | Wikipedia en; Doppelbuchstabe (AV3) | `cca → цца` (Annahme); `acca → ацца` (Annahme) | Eingabe bestätigt (2026-12-12) |
| 44 | ЦӀ цӏ | /t͡sʼ/ | Ⱬ ⱬ | `c'` | Wikipedia en; Vorschlag nach Aussprache; wie Tschetschenisch ЦӀ | `c'ar → цӏар`; `nac' → нацӏ`; `c'une → цӏуне` | Eingabe bestätigt (2026-12-12) |
| 45 | ЦӀцӀ цӏцӏ | /t͡sʼː/ | Ⱬⱬ ⱬⱬ | `cc'` | Wikipedia en; Doppelbuchstabe (AV3) | `vecc'un → вецӏцӏун`; `cc'a → цӏцӏа` (Annahme) | Eingabe bestätigt (2026-12-12) |
| 46 | Ч ч | /t͡ʃ/ | C c | `ch` | Wikipedia en | `chango → чанго`; `chi → чи`; `chabxil → чабхил` | Eingabe bestätigt (2026-12-12) |
| 47 | Чч чч | /t͡ʃː/ | Cc cc | `cch` | Wikipedia en; Doppelbuchstabe (AV3) | `cchug'a → ччугӏа`; `parcchaxhlhi → парччахӏлъи` | Eingabe bestätigt (2026-12-12) |
| 48 | ЧӀ чӏ | /t͡ʃʼ/ | Ꞓ ꞓ | `ch'` | Wikipedia en; Vorschlag nach Aussprache; wie Tschetschenisch ЧӀ | `ch'van → чӏван`; `ch'uzhu → чӏужу`; `xhinch' → хӏинчӏ` | Eingabe bestätigt (2026-12-12) |
| 49 | ЧӀчӀ чӏчӏ | /t͡ʃʼː/ | Çç çç | `cch'` | Wikipedia en; Doppelbuchstabe (AV3) | `racch' → рачӏчӏ`; `cch'a → чӏчӏа` (Annahme) | Eingabe bestätigt (2026-12-12) |
| 50 | Ш ш | /ʃ/ | Ş ş | `sh` | Wikipedia en | `shisha → шиша`; `ish → иш` | Eingabe bestätigt (2026-12-12) |
| 51 | Щ щ | /ʃː/ | Şş şş | `shch`, `sch` | Wikipedia en | `shchib → щиб`; `shchugo → щуго`; `shchiv → щив` | Eingabe bestätigt (2026-12-12) |
| 52 | Ъ ъ | /ʔ/ | ʼ | ` `` ` | Wikipedia en | ``` ``a → ъа ``` (Annahme); ``` a``a → аъа ``` (Annahme) | Eingabe bestätigt (2026-12-12) |
| 53 | Ы ы | /ɨ/ | Y y | `y` | Wikipedia en | `by → бы` (Annahme); `yb → ыб` (Annahme) | Eingabe bestätigt (2026-12-12) |
| 54 | Ь ь | /ʲ/ | J j | `` ` `` | Wikipedia en; Vorschlag: `'` ist jetzt Palochka, wie Kabardinisch K13 und Tschetschenisch T11 | `` `a → ьа `` (Annahme); `` a`a → аьа `` (Annahme) | Eingabe bestätigt (2026-12-12) |
| 55 | Э э | /e/ | E e | `eh`, `e` (nur am Wortanfang) | Wikipedia en; `e` am Wortanfang (Nutzer 2026-12-12); э am Wortanfang = [e] ohne й (Aleksejev/Atajev) | `ev → эв`; `ehbel → эбел`; `emen → эмен` | Eingabe bestätigt (2026-12-12) |
| 56 | Ю ю | /ju/ | Ju ju | `yu` | Wikipedia en | `byu → бю` (Annahme); `yub → юб` (Annahme) | Eingabe bestätigt (2026-12-12) |
| 57 | Я я | /ja/ | Ja ja | `ya` | Wikipedia en | `ya → я`; `bya → бя` (Annahme) | Eingabe bestätigt (2026-12-12) |
