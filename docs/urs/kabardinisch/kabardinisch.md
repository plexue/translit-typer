# Kabardinisch (Neuumsetzung)

Datum: 2026-12-02. Status: Entwurf. Issue: #172.

Auftrag des Nutzers (2026-12-02): Kabardinisch wird überarbeitet; die bisherige Umsetzung wird verworfen und neu gemacht. Referenz laut Nutzer: https://languages.fandom.com/wiki/Kabardian, auch für die Vokale (vergleiche Wikipedia und wikipedia.ru).

Gelesen am 2026-12-02: Die bisherige Umsetzung ist die Zeile `kbd` in `src/04-cyrillic-more.js` (Blob-SHA 7a61148b715cbd9b6c502715c5ed101adc4d0d23). Sie ist zeichengleich mit der Zeile für Awarisch (`av`). Weitere Fundstellen (Beispieltexte, Notizen, Registrierung, `engine.js`, Tests, Hilfeseiten, README.md, NOTICE.md) sind nicht gelesen.

## Stand

Stand 2027-01-01: Alle Gruppen sind besprochen. Die Tastenzuordnung (Schritt 1, PR #1072) ist gemergt; die Palochka ergibt dabei vorerst immer ӏ (U+04CF). Offen im Code: K15 (Standard Ӏ/ӏ) und K18, beide nach K20 in Version 1.8.5. Das Dropdown aus K15 folgt mit #170.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| K1 | Was geschieht mit der bisherigen Umsetzung? | Sie wird verworfen und neu gemacht | bestätigt (Auftrag 2026-12-02) |
| K2 | Welche Schrift? | Kyrillisch, 59 Buchstaben nach der Tabelle unten | Annahme |
| K3 | Welche Quellen? | Fandom (vom Nutzer genannt), Wikipedia, Omniglot; für Vokale zusätzlich wikipedia.ru | bestätigt (Auftrag 2026-12-02), wikipedia.ru nicht gelesen |
| K4 | Wird Чӏ aufgenommen? | Ja, als dialektale Variante; Eingabe `ch'` | bestätigt (Nutzer 2026-12-02) |
| K5 | Wie wird eingegeben? | Konsonanten in Dreiergruppen (Gruppen 1 bis 9), ab Gruppe 10 in Gruppen zu sieben (Gruppe 13: Vokale А, Э, Е, Ё, И, О, У; Gruppe 14: Ы, Ю); ъ und die einzelne Palochka siehe K11 und K12 | in Arbeit |
| K6 | Gibt es weitere Schriften (Latein nach ADDER, Perso-Arabisch)? | Nicht Teil dieses Entwurfs | offen |
| K7 | Dialektale Lautwerte von Кӏ und Дж | Betreffen die Aussprache, nicht die Schreibung; die Tabelle nennt beide | Annahme |
| K8 | Zeichen im Code | Nicht-ASCII als `\uXXXX` (Palochka Ӏ U+04C0, ӏ U+04CF) nach der Zeichenregel | Annahme |
| K9 | Welche Taste steht für die Palochka in Buchstabenfolgen? | `'` (U+0027), also `k'`, `ch'`, `p'`, `t'`, `c'`, `f'`, `l'`, `shch'`; `\|` entfällt. Spätere Entscheidungen gehen vor: K12 führt `|` wieder als Eingabe der Palochka, K13 und Zeile 52 nennen `sh'` statt `shch'`. | bestätigt (Nutzer 2026-12-02) |
| K10 | Trennzeichen | `\` trennt Folgen, die sonst einen anderen Buchstaben ergäben | bestätigt (Nutzer 2026-12-02, "wie immer"); Beispiele wie `d\j` und `k\x` sind Annahme |
| K11 | Eingabe für ъ | `"` (U+0022), wie in der Basisbelegung. Die ъ-Buchstaben ergeben sich ohne eigenen Eintrag: `g"` → гъ, `k"` → къ, `l"` → лъ, `x"` → хъ. Wegen des Kürzels `kx` (Annahme: längste Übereinstimmung, K14) ergäbe `kx"` ein doppeltes ъ; кх+ъ als `k\x"` | bestätigt (Nutzer 2026-12-03) |
| K12 | Eingaben für die einzelne Palochka | `'` (U+0027) und `|` (U+007C); in Buchstabenfolgen gilt `'` (K9); Ӏ oder ӏ bestimmt K15 | bestätigt (Nutzer 2026-12-03) |
| K13 | Eingabe für ь | Der Backtick bedeutet ь (allgemeine Taste). жь: ``zh` `` (ж+ь); щ: ``sh` ``; ш+ь als ``sh\` ``. `zj` und `shj` entfallen; з+й, з+ё, з+ю, з+я und ш+й, ш+ё, ш+ю, ш+я brauchen dadurch keinen Trenner | bestätigt (Nutzer 2026-12-02, Variante A); `zj` und `shj` entfallen (Nutzer 2026-12-03) |
| K14 | Kürzel als eigene Einträge | `gh`, `dj`, `q`, `kx`, `lh` (Vorschlag); `kh` bleibt х nach der Basisbelegung; Annahme: bei der Eingabe gewinnt die längste Übereinstimmung, `engine.js` nicht gelesen | Annahme |
| K15 | Palochka: Groß- und Kleinform | Standard ist die Groß- und Kleinschreibung nach `docs/urs-1.8.8/palochka.md` B3: Ӏ (U+04C0), wenn direkt danach ein Großbuchstabe folgt oder das Wortende eines komplett großgeschriebenen Wortes (wie K18), sonst ӏ (U+04CF). Leerzeichen, Satzzeichen und Ziffern zählen nicht als Großbuchstabe. Ein Dropdown (Variante, kein Button) bietet "Nur groß" (jede einzelne Palochka ergibt Ӏ) und "Nur klein" (jede einzelne Palochka ergibt ӏ). Issue: #170 | bestätigt (Nutzer 2026-12-02); Standard und Dropdown geändert (Nutzer 2026-12-12) |
| K16 | Vokale ohne Trenner | О nur `o`; У `u` und `w`. `wa`, `ua`, `aw` (О) und `wy`, `yw`, `uy` (У) entfallen. Dadurch: `ua` und `wa` → уэ, `uaa` → уа, `aw` → эу, `yw` → ыу. Ändert die früheren Bestätigungen für О und У (Zeilen 32, 39); zu `y` siehe K17 | bestätigt (Nutzer 2026-12-03) |
| K17 | y nur noch ы | `y` ist nur noch ы: `ya` → ыэ, `yaa` → ыа, `yu` → ыу, `yo` → ыо, `ye` → ые. Е: `ja`, `je`, `e`; Ё: `jo`; Ю: `ju`; Я: `jaa`. Entfallen: `ya`, `ye` (Е), `yo` (Ё), `yu` (Ю), `yaa` (Я). й+э als `j\a`, й+а als `j\aa`, й+о als `j\o`, й+у als `jw`. Ändert die früheren Bestätigungen in den Zeilen 12, 13, 56, 57 | bestätigt (Nutzer 2026-12-03) |
| K18 | Großschreibung bei mehrzeichiger Ausgabe | Gilt für eine Eingabe aus einem einzelnen Großbuchstaben, deren Ausgabe aus mehreren Buchstaben besteht (`H` → Хь, `Q` → Къ). Folgt direkt ein Kleinbuchstabe, wird nur das erste Zeichen groß (Хь, Къ). Folgt ein Großbuchstabe oder das Wortende bei einem komplett großgeschriebenen Wort, wird alles groß (ХЬ, КЪ). Annahme: Eingaben aus mehreren Zeichen folgen ihrer eigenen Schreibweise (`Gh` → Гъ, `GH` → ГЪ). Palochka nach K15 | bestätigt (Nutzer 2026-12-03); letzter Satz Annahme |
| K19 | `e` bei Regeltyp 15 (HS-W20) | `e` ergibt е ohne Kontext (Zeile 12, K17); `kbd` gehört nicht zum Standardfall der `e`-Regel. Der Code (`src/41-context.js`) gibt `e` am Wortanfang als э; Abweichung, Issue #745 | bestätigt (Nutzer, Option A, 2026-12-24) |
| K20 | Umfang von K15 und K18 in Version 1.8.5 | Der Standard von K15 (Ӏ, U+04C0, vor einem Großbuchstaben oder am Ende eines Wortes in Großbuchstaben, sonst ӏ, U+04CF) und K18 werden in 1.8.5 umgesetzt, ohne Dropdown. Das Dropdown "Nur groß" und "Nur klein" (K15, docs/urs-1.8.8/palochka.md B3) folgt mit #170 in 1.8.9 | bestätigt (Nutzer 2027-01-01, Option A) |
| K21 | Allein stehendes großes H oder Q (K18) | Besteht ein Wort nur aus einem großen `H` oder `Q`, gilt die Regel für das Wortende bei einem komplett großgeschriebenen Wort: `H` → ХЬ, `Q` → КЪ, wie bei der Palochka nach K15. `Ha` ergibt weiter Хь, `HA` ergibt ХЬЭ | bestätigt (Nutzer 2027-01-01, Option B) |

## Zeichentabelle (Entwurf)

Grundlage: Wikipedia (en), Abschnitt Cyrillic alphabet; Abweichungen zu Fandom stehen in der letzten Spalte. "—" heißt: noch nicht besprochen.

| Nr. | Buchstabe | Lautwert | Eingabe | Status Eingabe | Hinweis |
|-----|-----------|----------|---------|----------------|---------|
| 1 | А а | [aː] | `aa` | bestätigt | э+э als `a\a` |
| 2 | Э э | [a] | `a` und `eh` | bestätigt | überschreibt `a`→а der Basis; `eh` bleibt aus der Basis |
| 3 | Б б | [b] | `b` | bestätigt | |
| 4 | В в | [v] | `v` | bestätigt | |
| 5 | Г г | [ɣ] | `g` | bestätigt | |
| 6 | Гу гу | [ɡʷ] | `gu` | bestätigt | |
| 7 | Гъ гъ | [ʁ] | `gh` | bestätigt | Kürzel |
| 8 | Гъу гъу | [ʁʷ] | `ghu` | bestätigt | |
| 9 | Д д | [d] | `d` | bestätigt | |
| 10 | Дж дж | [d͡ʒ] oder [ɡʲ] | `dj` | bestätigt | dialektal; Kürzel |
| 11 | Дз дз | [d͡z] | `dz` | bestätigt | |
| 12 | Е е | [ja/aj] | `ja`, `e`, `je` | bestätigt (K17) | `e`, `je` aus der Basis; `ya` und `ye` entfallen (ы+э, ы+е); е+э als `ja\a` |
| 13 | Ё ё | [jo] | `jo` | bestätigt (K17) | Basis; `yo` entfällt (ы+о); й+о als `j\o` |
| 14 | Ж ж | [ʒ] | `zh` | bestätigt | |
| 15 | Жь жь | [ʑ] | ``zh` `` | bestätigt (K13) | ж+ь; `zj` entfällt, з+й als `zj` |
| 16 | З з | [z] | `z` | bestätigt | |
| 17 | И и | [jə/əj] | `i`, `jy`, `yj` | bestätigt | й+ы als `j\y`, ы+й als `y\j` |
| 18 | Й й | [j] | `j` | bestätigt | |
| 19 | К к | [k] | `k` | bestätigt | |
| 20 | Ку ку | [kʷ] | `ku` | bestätigt | |
| 21 | Къ къ | [q] | `q` | Annahme | Kürzel |
| 22 | Къу къу | [qʷ] | `qu` | Annahme | |
| 23 | Кхъ кхъ | [q͡χ] | `kx` | bestätigt | Kürzel; к+х als `k\x` |
| 24 | Кхъу кхъу | [q͡χʷ] | `kxu` | Annahme | |
| 25 | Кӏ кӏ | [t͡ʃʼ] oder [kʲʼ] | `k'` | bestätigt | dialektal |
| 26 | Кӏу кӏу | [kʷʼ] | `k'u` | bestätigt | |
| 27 | Л л | [ɮ] oder [l] | `l` | bestätigt | |
| 28 | Лъ лъ | [ɬ] | `lh` | bestätigt | Kürzel |
| 29 | Лӏ лӏ | [ɬʼ] | `l'` oder `lh'` | bestätigt | |
| 30 | М м | [m] | `m` | bestätigt | |
| 31 | Н н | [n] | `n` | bestätigt | |
| 32 | О о | [ɜw] / [wa] | `o` | bestätigt (K16) | Fandom: [aw/wa]; `wa`, `ua`, `aw` entfallen: sie ergeben у+э, у+э und э+у |
| 33 | П п | [p] | `p` | bestätigt | |
| 34 | Пӏ пӏ | [pʼ] | `p'` | bestätigt | |
| 35 | Р р | [r] | `r` | bestätigt | |
| 36 | С с | [s] | `s` | bestätigt | |
| 37 | Т т | [t] | `t` | bestätigt | т+с als `t\s` |
| 38 | Тӏ тӏ | [tʼ] | `t'` | bestätigt | |
| 39 | У у | [w/əw] | `u` und `w` | bestätigt (K16) | `wy`, `yw`, `uy` entfallen; у+ы als `uy` oder `wy`, ы+у als `yw`; у+А als `uaa` |
| 40 | Ф ф | [f] | `f` | bestätigt | |
| 41 | Фӏ фӏ | [fʼ] | `f'` | bestätigt | |
| 42 | Х х | [x] | `x` | bestätigt | |
| 43 | Ху ху | [xʷ] | `xu` | bestätigt | |
| 44 | Хъ хъ | [χ] | `xh` | bestätigt | |
| 45 | Хъу хъу | [χʷ] | `xhu` | bestätigt | |
| 46 | Хь хь | [ħ] | `h` | bestätigt | |
| 47 | Ц ц | [t͡s] | `ts` oder `c` | bestätigt | |
| 48 | Цӏ цӏ | [t͡sʼ] | `ts'` oder `c'` | bestätigt | |
| 49 | Ч ч | [t͡ʃ] | `ch` | bestätigt | |
| 50 | Ш ш | [ʃ] | `sh` | bestätigt | |
| 51 | Щ щ | [ɕ] | ``sh` `` | bestätigt (K13) | `shj` entfällt, ш+й als `shj`; ш+ь als ``sh\` `` |
| 52 | Щӏ щӏ | [ɕʼ] | `sh'` | bestätigt (K13) | `shj'` entfällt; auch `` sh`' `` ergibt щӏ |
| 53 | Ъ ъ | [ˠ] | `"` | bestätigt (K11) | Basis; Modifikator; ъ-Buchstaben als `g"`, `k"`, `l"`, `x"` |
| 54 | Ы ы | [ə] | `y`, `ı` und `ə` | bestätigt | `y` aus der Basis; `ı` (ADDER) und `ə` (wissenschaftlich) als Zusatz; im Code `\u0131` und `\u0259`; ы+э als `ya`, ы+а als `yaa`, ы+е als `ye`, ы+о als `yo`, ы+у als `yu` oder `yw` (alle ohne Trenner, K17) |
| 55 | Ь ь | [ʲ] | `` ` `` | bestätigt (K13) | Modifikator |
| 56 | Ю ю | [ju] | `ju` | bestätigt (K17) | Basis; `yu` entfällt (ы+у); й+у als `jw` |
| 57 | Я я | [jaː] | `jaa` | bestätigt (K17) | `yaa` entfällt (ы+а); й+а als `j\aa` |
| 58 | Ӏ ӏ | [ʔ] | `'` und `|` | bestätigt (K12) | Palochka; Zeichen nach K15 |
| 59 | Ӏу ӏу | [ʔʷ] | `'u` und `|u` | bestätigt (K12) | Folge aus Ӏ und у |
| zusätzlich | Чӏ чӏ | [t͡ʃʼ] | `ch'` | bestätigt | dialektale Variante, nur bei Fandom (K4) |

## Quellen

- Wikipedia (en): https://en.wikipedia.org/wiki/Kabardian_language
- Fandom: https://languages.fandom.com/wiki/Kabardian
- Omniglot: https://omniglot.com/writing/kabardian.htm
- Wikipedia (de) und wikipedia.ru: Links nicht geprüft, noch einzufügen.
