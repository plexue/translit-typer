# Akzente im Altkirchenslavischen (`cu`), Zeichenliste Version 1.8.2

Stand: 2026-11-29. Status: Annahme, nicht gegen UTN #41 Abschnitt 2.4 geprüft; die Codepoints und Namen sind mit Python `unicodedata` (Unicode 15.0.0) geprüft (siehe unten). Aufgeteilt am 2026-11-29 aus `docs/urs/altkirchenslawisch/altkirchenslawisch.md`; Inhalt wörtlich übernommen, danach am 2026-11-29 mit der Prüfung aktualisiert. Die Entscheidungen E3, E6 und E7 zu dieser Liste stehen in `altkirchenslawisch-e01-e10.md`.

## Zeichenliste (Annahme, nicht gegen UTN #41 Abschnitt 2.4 geprüft)

Quellen (nur als Suchauszüge gelesen): UTN #41, Unicode Kapitel 7, Unicode `NamesList.txt`, ponomar.net (Cyrillic Font Summary Table), eine Tastaturbeschreibung für Kirchenslawisch auf sancti.ru, Wikipedia en „Cyrillic script in Unicode“ (nur der Anfang gelesen), fsymbols.com (nicht belegt als Quelle, nur Hinweis). Die Codepoints sind am 2026-11-29 mit Python `unicodedata` (Unicode 15.0.0) geprüft (Name und Klasse); der Abgleich mit UTN #41 Abschnitt 2.4 steht aus.

Gruppe 1: Akzente und Hauchzeichen

| Zeichen | Codepoint | Hinweis |
|---------|-----------|---------|
| Oksia | U+0301 | UTN #41; Wikipedia de nennt U+0341 (siehe A5); U+0341 wird nach NFC zu U+0301 und nie ausgegeben (E20) |
| Varia | U+0300 | UTN #41; Wikipedia de nennt U+0340 (siehe A5); U+0340 wird nach NFC zu U+0300 und nie ausgegeben (E20) |
| Kamora | U+0311 | UTN #41; nicht als U+0302 oder U+0342 kodieren |
| Psili | U+0486 | steht über dem Anfangsvokal |
| Dasia | U+0485 | in einer Quelle als selten bezeichnet |
| Kendema | U+030F | nur für den Buchstaben `ѷ`; nur in einer Tastaturbeschreibung gefunden, nicht in UTN #41 |
| Kendema über `і` | U+0308 | UTN #41 Tabelle 13 (nur über eine Scribd-Kopie gelesen, nicht das Original); ergibt `ї`; nur über Namen, siehe E51 in `altkirchenslawisch.md` |
| Iso | U+0486 plus U+0301 | Reihenfolge: Psili, dann Akzent |
| Apostrof | U+0486 plus U+0300 | wie Iso |
| Großer Apostrof | U+0486 plus U+0311 | wie Iso |

Kombinationen mit der Dasia: nicht belegt.

Gruppe 2: weitere Zeichen über dem Wort

| Zeichen | Codepoint | Hinweis |
|---------|-----------|---------|
| Titlo | U+0483 | Abkürzungszeichen; Unicode nennt für Abkürzungen teils das Vzmet |
| Titlo-Hälften | U+FE2E, U+FE2F | für das Titlo über mehreren Buchstaben |
| Pokrytie | U+0487 | nur mit hochgestellten Titlo-Buchstaben |
| Vzmet | U+A66F | Titlo-Variante |
| Kavyka | U+A67C | Markierung von Wort oder Wortteil |
| Payerok | U+A67D | steht für ein ausgelassenes Jer |
| Palatalisierung | U+0484 | frühe Handschriften; nicht für die Kamora |

Nicht aufgenommen: U+A67E (Cyrillic Kavyka) und U+A67F (Cyrillic Payerok). Laut `unicodedata` sind es keine kombinierenden Zeichen (U+A67E ist ein Satzzeichen, U+A67F ein Modifikatorbuchstabe), sie stehen in der Liste nicht mehr als zweite Codepoints von Kavyka und Payerok.

Gruppe 3: kombinierende Zahlzeichen (Codepoints und Namen mit `unicodedata` geprüft; die Zahlwerte sind Annahme)

| Zeichen | Codepoint | Hinweis |
|---------|-----------|---------|
| Hunderttausender | U+0488 | umschließendes Zeichen (Combining Cyrillic Hundred Thousands Sign) |
| Millionen | U+0489 | umschließendes Zeichen (Combining Cyrillic Millions Sign) |
| Zehntausender | U+20DD | umschließender Kreis (Combining Enclosing Circle; der Wert 10000 ist Annahme) |
| Weitere Zahlzeichen | U+A670 bis U+A672 | Zehn-, Hundert- und Tausend-Millionen (Combining Cyrillic Ten Millions, Hundred Millions und Thousand Millions Sign) |

Gruppe 4: kombinierende Buchstaben (Codepoints und Namen mit `unicodedata` geprüft: 42 kombinierende Zeichen)

| Block | Codepoints | Hinweis |
|-------|------------|---------|
| Cyrillic Extended-A | U+2DE0 bis U+2DFF (32 Zeichen) | hochgestellte Buchstaben über dem Wort |
| Cyrillic Extended-B | U+A674 bis U+A67B (8 Zeichen) | hochgestellte Buchstaben (Combining Cyrillic Letter Ukrainian Ie, I, Yi, U, Hard Sign, Yeru, Soft Sign, Omega) |
| Cyrillic Extended-B | U+A69E, U+A69F | kombinierende Buchstaben (Combining Cyrillic Letter Ef und Iotified E) |

Nicht Teil von E7, offen: das Slavonic Asterisk (U+A673; ein Satzzeichen, kein kombinierendes Zeichen, mit `unicodedata` bestätigt).

## Zeichentabelle Alphabet (Entwurf)

Stand: 2026-12-12. Status: Entwurf. Aufbau nach `docs/urs-allgemein/urs-zeichentabellen.md` Z10 (Entwurf, PR #541) und `urs-beispiele.md` (B2, B4, B6, B10, B11). Schrift: Kyrillisch (frühkyrillisch), 44 Zeilen im Umfang der Wikipedia-Tabelle. Glagolitisch ist nicht aufgenommen (offen). Nicht aufgenommen sind außerdem Ѿ ѿ (in der Wikipedia-Tabelle nicht geführt) und die Zahlzeichen.

Quellen und Lesestand: Wikipedia en „Early Cyrillic alphabet“ (Abschnitt Alphabet mit Umschrift und IPA gelesen, Rest nicht), Wikipedia en „Old Church Slavonic“ (Ausschnitt: Phonologie, Beispieltext), Omniglot „Old Church Slavonic alphabet and language“ (Ausschnitt; die Alphabet-Tabelle steht nicht im Text, kein Vergleich möglich), Fandom ([Slavic Wiki](https://slav.fandom.com/wiki/Old_Church_Slavonic), [Cyrillic Languages Wiki](https://cyrillic-languages.fandom.com/wiki/Early_Cyrillic_Alphabet); nur als Suchauszug), eurphon.info (Startseite gelesen, kein Eintrag für Altkirchenslawisch). IPA und Latein folgen der Wikipedia-Tabelle, nicht gegen eine zweite Quelle geprüft. „heute“ gibt die Zeile `cu` in `src/32-cyrillic-kartvelian.js` (Blob `11d12b7`, vollständig gelesen) wieder. Bei Eingaben aus der Basis `mk` (`src/00-cyrillic-basis.js`, nicht gelesen) ist die Ausgabe Annahme. Die Beispiele stammen aus dem Wikipedia-Beispieltext (Vaterunser). Die Ausgaben sind von Hand nach der Tabelle übertragen, nicht mit der Engine berechnet. † bedeutet: Die Ausgabe nach Tabelle weicht von der Quellschreibung ab (є, оу, ꙑ, ꙁ), siehe Begründung. „-“ bei Beispiel: Im Beispieltext steht kein Wort mit dem Zeichen; keine gezielte Suche nach B11.

| Nr. | Kyrillisch | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|-----|------------|-----|--------|---------|-------|------------|----------|--------|
| 1 | А а | [a] | a | `a` | - | Wikipedia | `namŭ → намъ`; `jako → ꙗко` | Entwurf (2026-12-12) |
| 2 | Б б | [b] | b | `b` | - | Wikipedia | `hlěbŭ → хлѣбъ`; `izbavi → иꙁбави` † | Entwurf (2026-12-12) |
| 3 | В в | [v] | v | `v` | - | Wikipedia | `tvoja → твоꙗ`; `vŭvedi → въвєди` † | Entwurf (2026-12-12) |
| 4 | Г г | [ɡ] | g | `g` | - | Wikipedia; heute `g` → г | `dlŭgy → длъгꙑ` † | Entwurf (2026-12-12) |
| 5 | Д д | [d] | d | `d` | - | Wikipedia | `daždĭ → даждь`; `dĭnĭsĭ → дьньсь` | Entwurf (2026-12-12) |
| 6 | Є є | [ɛ]; [jɛ] ohne Konsonant davor | e | `e` | - | Wikipedia; `e` ist in `cu` Kontextschlüssel, ob е oder є herauskommt, ist nicht gelesen | `nebesěxŭ → нєбєсѣхъ` † | Entwurf (2026-12-12) |
| 7 | Ж ж | [ʒ] | ž | `ž`, `zh` | - | Wikipedia (ž, zh); heute beide → ж | `daždĭ → даждь`; `dlŭžĭnikomŭ → длъжьникомъ` | Entwurf (2026-12-12) |
| 8 | Ѕ ѕ / Ꙃ ꙃ | [dz] | dz | `dz` | - | Wikipedia; heute `dz` → ѕ, ꙃ wird nicht erzeugt | - | Entwurf (2026-12-12) |
| 9 | З з / Ꙁ ꙁ | [z] | z | `z` | - | Wikipedia; ꙁ wird nicht erzeugt, `z` ergibt з | `izbavi → иꙁбави` †; `neprijazni → нєприꙗꙁни` † | Entwurf (2026-12-12) |
| 10 | И и | [i] | i | `i` | - | Wikipedia; heute `i` → и | `našimŭ → нашимъ` | Entwurf (2026-12-12) |
| 11 | І і / Ї ї | [i] | i | `ï`, `i:` | - | Wikipedia; heute `ï` und `i:` → і, ї wird nicht erzeugt | - | Entwurf (2026-12-12) |
| 12 | К к | [k] | k | `k` | - | Wikipedia | `jako → ꙗко`; `dlŭžĭnikomŭ → длъжьникомъ` | Entwurf (2026-12-12) |
| 13 | Л л | [l]; [ʎ] | l | `l` | - | Wikipedia; Palatalisierung wird nicht erzeugt | `hlěbŭ → хлѣбъ` | Entwurf (2026-12-12) |
| 14 | М м | [m] | m | `m` | - | Wikipedia | `namŭ → намъ`; `my → мꙑ` † | Entwurf (2026-12-12) |
| 15 | Н н | [n]; [ɲ] | n | `n` | - | Wikipedia | `našĭ → нашь`; `nasŭ → насъ` | Entwurf (2026-12-12) |
| 16 | О о | [o] | o | `o` | - | Wikipedia | `tvoja → твоꙗ`; `otŭ → отъ` | Entwurf (2026-12-12) |
| 17 | П п | [p] | p | `p` | - | Wikipedia | `otŭpusti → отъпоусти` †; `pridetŭ → придєтъ` † | Entwurf (2026-12-12) |
| 18 | Р р | [r]; [rʲ] | r | `r` | - | Wikipedia | `pridetŭ → придєтъ` † | Entwurf (2026-12-12) |
| 19 | С с | [s] | s | `s` | - | Wikipedia | `nasŭ → насъ`; `dĭnĭsĭ → дьньсь` | Entwurf (2026-12-12) |
| 20 | Т т | [t] | t | `t` | - | Wikipedia | `otŭ → отъ`; `svętitŭ → свѧтитъ` | Entwurf (2026-12-12) |
| 21 | Оу оу / Ꙋ ꙋ | [u] | u | `u` | - | Wikipedia; heute `u` → ѹ (U+0479), weder оу noch ꙋ | `otŭpusti → отъпоусти` † | Entwurf (2026-12-12) |
| 22 | Ф ф | [f] | f | `f` | - | Wikipedia; Basis `f`, Ausgabe nicht gelesen | - | Entwurf (2026-12-12) |
| 23 | Х х | [x] | x | `x`, `h`, `ch` | - | Wikipedia (kh, x, h); heute alle drei → х | `hlěbŭ → хлѣбъ`; `nebesěxŭ → нєбєсѣхъ` † | Entwurf (2026-12-12) |
| 24 | Ѡ ѡ | [o] | ō | `ō`, `w` | - | Wikipedia (ō, w, o, ô); heute beide → ѡ | - | Entwurf (2026-12-12) |
| 25 | Ц ц | [ts] | c | `c` | - | Wikipedia | `cěsar'ĭstvije → цѣсар҄ьствиѥ` † | Entwurf (2026-12-12) |
| 26 | Ч ч | [tʃ] | č | `č` | - | Wikipedia | `otĭče → отьчє` † | Entwurf (2026-12-12) |
| 27 | Ш ш | [ʃ] | š | `š`, `sh` | - | Wikipedia (š, sh); heute beide → ш | `našĭ → нашь`; `našimŭ → нашимъ` | Entwurf (2026-12-12) |
| 28 | Щ щ | [ʃt] | št | `št`, `sht` | - | Wikipedia (št, sht); heute beide → щ | `nasǫštĭnyi → насѫщьнꙑи` † | Entwurf (2026-12-12) |
| 29 | Ъ ъ | [ŭ]; [ʊ] | ŭ | `ŭ`, `"` | - | Wikipedia; heute beide → ъ | `namŭ → намъ`; `vŭvedi → въвєди` † | Entwurf (2026-12-12) |
| 30 | Ꙑ ꙑ | [ɯ] | y | - | - | Wikipedia (ꙑ häufiger, ы selten); heute `y` → ы (U+044B), ꙑ (U+A651) wird nicht erzeugt | `my → мꙑ` † | Entwurf (2026-12-12) |
| 31 | Ь ь | [ĭ]; [ɪ] | ĭ | `ĭ`, `'` | - | Wikipedia; heute beide → ь | `našĭ → нашь`; `dĭnĭsĭ → дьньсь` | Entwurf (2026-12-12) |
| 32 | Ѣ ѣ | [æ] | ě | `ě` | - | Wikipedia; heute `ě` → ѣ | `hlěbŭ → хлѣбъ`; `nebesěxŭ → нєбєсѣхъ` † | Entwurf (2026-12-12) |
| 33 | Ꙗ ꙗ | [ja] | ja | `ja` | - | Wikipedia; heute `ja` → ꙗ | `jako → ꙗко`; `tvoja → твоꙗ` | Entwurf (2026-12-12) |
| 34 | Ѥ ѥ | [jɛ] | je | `je` | - | Wikipedia; heute `je` → ѥ | `jesi → ѥси`; `tvoje → твоѥ` | Entwurf (2026-12-12) |
| 35 | Ю ю | [ju] | ju | `ju` | - | Wikipedia; heute `ju` → ю | - | Entwurf (2026-12-12) |
| 36 | Ѫ ѫ | [ɔ̃] | ǫ | `ǫ` | - | Wikipedia (ǫ, õ); heute `ǫ` → ѫ | `bǫdetŭ → бѫдєтъ` † | Entwurf (2026-12-12) |
| 37 | Ѭ ѭ | [jɔ̃] | jǫ | `jǫ` | - | Wikipedia; heute `jǫ` → ѭ | - | Entwurf (2026-12-12) |
| 38 | Ѧ ѧ | [ɛ̃] | ę | `ę` | - | Wikipedia (ę, ẽ); heute `ę` → ѧ | `svętitŭ → свѧтитъ`; `imę → имѧ` | Entwurf (2026-12-12) |
| 39 | Ѩ ѩ | [jɛ̃] | ję | `ję` | - | Wikipedia; heute `ję` → ѩ | - | Entwurf (2026-12-12) |
| 40 | Ѯ ѯ | [ks] | ks | `ks` | - | Wikipedia (nur für Griechisches); heute `ks` → ѯ | - | Entwurf (2026-12-12) |
| 41 | Ѱ ѱ | [ps] | ps | `ps` | - | Wikipedia (nur für Griechisches); heute `ps` → ѱ | - | Entwurf (2026-12-12) |
| 42 | Ѳ ѳ | [t]; möglich [θ] | θ | `θ`, `th` | - | Wikipedia (θ, th, T, F); heute beide → ѳ | - | Entwurf (2026-12-12) |
| 43 | Ѵ ѵ | [i], [y], [v] | ü | `ü` | - | Wikipedia (ü, v, ỳ); heute `ü` → ѵ | - | Entwurf (2026-12-12) |
| 44 | Ҁ ҁ | - | q | - | - | Wikipedia: nur Zahlzeichen (90), kein Lautwert; wird nicht erzeugt (Z9) | - | Entwurf (2026-12-12) |
