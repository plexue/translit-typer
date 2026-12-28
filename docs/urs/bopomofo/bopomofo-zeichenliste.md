# Bopomofo: Zeichenliste

Datum: 2026-12-28. Issue: #628. Status: Taiwanesisch (T1 bis T55), Hakka (H1 bis H51) und Kantonesisch (K1 bis K85) im Entwurf; Mandarin: Zeilen folgen. Spalten nach `docs/urs-allgemein/zeichenlisten.md` (ZL-Z10); Sprachen nach ZL-B9 (volle Tabelle je Abschnitt). Quellen der Beispiele: je Abschnitt.

## Mandarin (`bopo`)

Quellen: Code `src/31-bopomofo-lisu.js`. Zeilen folgen.

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|---|

## Taiwanesisch

Quellen: en.wikipedia.org, Taiwanese Phonetic Symbols (Ausschnitt); zh.wikipedia.org, 臺灣方音符號 (Ausschnitt); nicht gelesen: Handbuch des Ministeriums zu den Taiwanesischen Phonetischen Symbolen. Eingabe: Tâi-lô mit ASCII-Zeichen (E2) und Tonziffern (E7). Status aller Zeilen: Entwurf, außer T14 bis T21, T24, T26, T32, T51 und T55 (bestätigt).

Regeln für alle Zeilen:

- `ts`, `tsh`, `s` und `j` ergeben vor Reimen mit i (`i`, `inn`, `ing`, `in` und ähnlich) ㄐ, ㄑ, ㄒ und ㆢ, sonst ㄗ, ㄘ, ㄙ und ㆡ.
- `ng` ergibt als Anlaut vor Vokal ㄫ, als Reim oder Silbe ㆭ.
- `o` vor `a` oder `e` ergibt ㄨ (`oa` ergibt ㄨㄚ, `oe` ergibt ㄨㆤ).
- `o` ergibt ㄜ, vor `k` oder `p` (`ok`, `op`) dagegen ㆦ.
- Ton 6 ist wie Ton 2 (Spalte "2(6)" der Quelle). Ton 4 und 8 stehen nur an den Endungen T46 bis T49.

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|---|
| T1 | ㄅ | p | p | `p` | | Wert wie Mandarin | `pinn1` ergibt ㄅㆪ | Entwurf |
| T2 | ㆠ | b | b | `b` | | stimmhaftes ㄅ | `bun5` ergibt ㆠㄨㄣˊ | Entwurf |
| T3 | ㄆ | pʰ | ph | `ph` | | Wert wie Mandarin | `phue5` ergibt ㄆㄨㆤˊ | Entwurf |
| T4 | ㄇ | m | m | `m` | | Wert wie Mandarin | `mi5` ergibt ㄇㄧˊ | Entwurf |
| T5 | ㄉ | t | t | `t` | | Wert wie Mandarin | `tua7` ergibt ㄉㄨㄚ˫ | Entwurf |
| T6 | ㄊ | tʰ | th | `th` | | Wert wie Mandarin | `thinn1` ergibt ㄊㆪ | Entwurf |
| T7 | ㄋ | n | n | `n` | | Wert wie Mandarin | `ni5` ergibt ㄋㄧˊ | Entwurf |
| T8 | ㄌ | l | l | `l` | | Wert wie Mandarin | `lai5` ergibt ㄌㄞˊ | Entwurf |
| T9 | ㄍ | k | k | `k` | | Wert wie Mandarin | `kua1` ergibt ㄍㄨㄚ | Entwurf |
| T10 | ㆣ | g | g | `g` | | stimmhaftes ㄍ | `gi7` ergibt ㆣㄧ˫ | Entwurf |
| T11 | ㄎ | kʰ | kh | `kh` | | Wert wie Mandarin | `khoo2` ergibt ㄎㆦˋ | Entwurf |
| T12 | ㄫ | ŋ | ng | `ng` | Anlaut vor Vokal | Zeichen aus altem Mandarin | `ngoo5` ergibt ㄫㆦˊ | Entwurf |
| T13 | ㄏ | h | h | `h` | | in Mandarin [x], hier [h] | `hi2` ergibt ㄏㄧˋ | Entwurf |
| T14 | ㄐ | t͡ɕ | tsi | `ts` | vor i-Reim | Wert wie Mandarin | `tsinn5` ergibt ㄐㆪˊ | bestätigt (Nutzer, Option A, 2026-12-28) |
| T15 | ㆢ | d͡ʑ | ji | `j` | vor i-Reim | stimmhaftes ㄐ | `ji7` ergibt ㆢㄧ˫ | bestätigt (Nutzer, Option A, 2026-12-28) |
| T16 | ㄑ | t͡ɕʰ | tshi | `tsh` | vor i-Reim | Wert wie Mandarin | `tshiu2` ergibt ㄑㄧㄨˋ | bestätigt (Nutzer, Option A, 2026-12-28) |
| T17 | ㄒ | ɕ | si | `s` | vor i-Reim | Wert wie Mandarin | `sia2` ergibt ㄒㄧㄚˋ | bestätigt (Nutzer, Option A, 2026-12-28) |
| T18 | ㄗ | t͡s | ts | `ts` | sonst | Wert wie Mandarin | `tsun5` ergibt ㄗㄨㄣˊ | bestätigt (Nutzer, Option A, 2026-12-28) |
| T19 | ㆡ | d͡z | j | `j` | sonst | stimmhaftes ㄗ | `juan2` ergibt ㆡㄨㄢˋ | bestätigt (Nutzer, Option A, 2026-12-28) |
| T20 | ㄘ | t͡sʰ | tsh | `tsh` | sonst | Wert wie Mandarin | `tshoo3` ergibt ㄘㆦ˪ | bestätigt (Nutzer, Option A, 2026-12-28) |
| T21 | ㄙ | s | s | `s` | sonst | Wert wie Mandarin | `sann1` ergibt ㄙㆩ | bestätigt (Nutzer, Option A, 2026-12-28) |
| T22 | ㄚ | a | a | `a` | | Wert wie Mandarin | `tsha5` ergibt ㄘㄚˊ | Entwurf |
| T23 | ㆩ | ã | ann | `ann` | | nasaliertes ㄚ | `sann1` ergibt ㄙㆩ | Entwurf |
| T24 | ㆦ | ɔ | oo | `oo`, `o` vor k oder p | | nur Taiwanesisch, aus ㄛ | `oo1` ergibt ㆦ | bestätigt (Nutzer, Option A, 2026-12-28) |
| T25 | ㆧ | ɔ̃ | onn | `onn` | | nasaliertes ㆦ | `onn1` ergibt ㆧ | Entwurf |
| T26 | ㄜ | ə | o | `o` | sonst | Wert [ə]; Nutzerwahl Option A | `ko1` ergibt ㄍㄜ | bestätigt (Nutzer, Option A, 2026-12-28) |
| T27 | ㆤ | e | e | `e` | | nur Taiwanesisch | `le2` ergibt ㄌㆤˋ | Entwurf |
| T28 | ㆥ | ẽ | enn | `enn` | | nasaliertes ㆤ | `senn1` ergibt ㄙㆥ | Entwurf |
| T29 | ㄞ | ai | ai | `ai` | | Wert wie Mandarin | `ai3` ergibt ㄞ˪ | Entwurf |
| T30 | ㆮ | ãĩ | ainn | `ainn` | | nasaliertes ㄞ | `phainn2` ergibt ㄆㆮˋ | Entwurf |
| T31 | ㄠ | ɑu | au | `au` | | Wert wie Mandarin | `gau5` ergibt ㆣㄠˊ | Entwurf |
| T32 | ㆯ | ãũ | aunn | `aunn` | nur in `iaunn` (ㄧㆯ), selten | nasaliertes ㄠ | `iaunn1` ergibt ㄧㆯ | bestätigt (Nutzer, Option A, 2026-12-28) |
| T33 | ㆰ | am | am | `am` | | ㄚ und ㆬ | `am3` ergibt ㆰ˪ | Entwurf |
| T34 | ㆱ | ɔm | om | `om` | selten | ㆦ und ㆬ | `om1` ergibt ㆱ | Entwurf |
| T35 | ㆬ | m̩ | m | `m` | Reim oder Silbe | Ableitung von ㄇ | `m2` ergibt ㆬˋ | Entwurf |
| T36 | ㄢ | an | an | `an` | | Wert wie Mandarin | `an1` ergibt ㄢ | Entwurf |
| T37 | ㄣ | n | n | `n` | nur in `in` und `un` | in Mandarin anders ausgesprochen | `in1` ergibt ㄧㄣ | Entwurf |
| T38 | ㄤ | aŋ | ang | `ang` | | Wert wie Mandarin | `lang5` ergibt ㄌㄤˊ | Entwurf |
| T39 | ㆲ | ɔŋ | ong | `ong` | | nur Taiwanesisch | `ong5` ergibt ㆲˊ | Entwurf |
| T40 | ㄥ | əŋ | ng | `ng` | nur in `ing` (ㄧㄥ) | nur in ㄧㄥ | `ing1` ergibt ㄧㄥ | Entwurf |
| T41 | ㆭ | ŋ̍ | ng | `ng` | Reim oder Silbe | Ableitung von ㄫ | `sng1` ergibt ㄙㆭ | Entwurf |
| T42 | ㄧ | i | i | `i` | | Wert wie Mandarin | `i1` ergibt ㄧ | Entwurf |
| T43 | ㆪ | ĩ | inn | `inn` | | nasaliertes ㄧ | `inn5` ergibt ㆪˊ | Entwurf |
| T44 | ㄨ | u | u | `u`, `o` vor a oder e | | Wert wie Mandarin | `u1` ergibt ㄨ | Entwurf |
| T45 | ㆫ | ũ | unn | `unn` | nur in `iunn` (ㄧㆫ) | nasaliertes ㄨ | `tiunn1` ergibt ㄉㄧㆫ | Entwurf |
| T46 | ㆴ | p̚ | p | `p` am Ende | Ton 4 oder 8 | kleines ㄅ | `jip8` ergibt ㆢㄧㆴ̇ | Entwurf |
| T47 | ㆵ | t̚ | t | `t` am Ende | Ton 4 oder 8 | kleines ㄉ | `tshut4` ergibt ㄘㄨㆵ | Entwurf |
| T48 | ㆻ | k̚ | k | `k` am Ende | Ton 4 oder 8 | kleines ㄍ; ㆻ (U+31BB) statt ㆶ | `tok4` ergibt ㄉㆦㆻ | Entwurf |
| T49 | ㆷ | ʔ | h | `h` am Ende | Ton 4 oder 8 | kleines ㄏ | `ah4` ergibt ㄚㆷ | Entwurf |
| T50 | (ohne) | | | `1` | Ton 1 | Quelle: kein Zeichen | `tong1` ergibt ㄉㆲ | Entwurf |
| T51 | ˋ | | | `2`, `6` | Ton 2; 6 wie 2 | Quelle: Zeichen für Ton 2 | `kong2` ergibt ㄍㆲˋ | bestätigt (Nutzer, Option A, 2026-12-28) |
| T52 | ˪ | | | `3` | Ton 3 | Quelle: Zeichen für Ton 3 | `tong3` ergibt ㄉㆲ˪ | Entwurf |
| T53 | ˊ | | | `5` | Ton 5 | Quelle: Zeichen für Ton 5 | `tong5` ergibt ㄉㆲˊ | Entwurf |
| T54 | ˫ | | | `7` | Ton 7 | Quelle: Zeichen für Ton 7 | `tiam7` ergibt ㄉㄧㆰ˫ | Entwurf |
| T55 | Punkt oben (U+0307) | | | `8` | Ton 8 | Quelle: Punkt über der Endung | `tok8` ergibt ㄉㆦㆻ̇ | bestätigt (Nutzer, Option A, 2026-12-28) |

## Hakka

Quellen: Bildungsministerium, 臺灣客家語拼音方案 D002 (vollständig gelesen); Bildungsministerium, 臺灣客語拼音方案使用手冊 (Ausschnitt); zh.wikipedia.org, 臺灣客語拼音方案 (Ausschnitt); zh.wikipedia.org, 臺灣方音符號 (Ausschnitt); nicht gelesen: Silbentabellen des Handbuchs, 哈客網路學院. Eingabe: Hakka Pinyin (Tonziffern nach Dialekt). Status: Entwurf, außer den Zeilen mit "bestätigt".

Regeln für alle Zeilen:

- Dialekte: Sixian, Süd-Sixian, Hailu, Dabu, Raoping, Zhao'an (sechs amtliche Dialekte, bestätigt Nutzer, Option A, 2026-12-28).
- `j`, `q` und `x` gelten nur in Sixian und Süd-Sixian; die anderen Dialekte verwenden `z`, `c` und `s`.
- `zh`, `ch`, `sh` und `rh` gelten in Dabu, Hailu, Raoping und Zhao'an; Dabu gibt `zh`, `ch`, `sh` als ㄓ, ㄔ, ㄕ aus (bestätigt Nutzer, Option A, 2026-12-28).
- `bb`, `ee`, `oo` und `nn` gelten nur in Zhao'an; `er` nur in Hailu und Raoping; `r` nur in Süd-Sixian.
- Töne: Ziffern 1 bis 7 in der Spaltenfolge Yinping, Yangping, Shangsheng, Yinqu, Yangqu, Yinru, Yangru; in Dabu ist 8 der Ton "超陰平" (Annahme). Die Zuordnung steht in der Tontabelle nach der Zeilentabelle.
- `-m`, `-n` und `-ng` am Silbenende ergeben ㄇ, ㄋ, ㄫ (bestätigt Nutzer, Option A, 2026-12-28).
- Ton 7 (Yangru) an `-b`, `-d` und `-g` erhält nur das Tonzeichen der Tontabelle, keinen Punkt (bestätigt Nutzer, Option A, 2026-12-28).

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|---|
| H1 | ㄅ | p | b | `b` | | Wert wie Mandarin | `ba1` ergibt ㄅㄚˊ (Sixian) | Entwurf |
| H2 | ㄆ | pʰ | p | `p` | | Wert wie Mandarin | `pa1` ergibt ㄆㄚˊ (Sixian) | Entwurf |
| H3 | ㄇ | m | m | `m` | | Wert wie Mandarin | `ma1` ergibt ㄇㄚˊ (Sixian) | Entwurf |
| H4 | ㄈ | f | f | `f` | | Wert wie Mandarin | `fa1` ergibt ㄈㄚˊ (Sixian) | Entwurf |
| H5 | ㄪ | v | v | `v` | | Bopomofo-Zeichen statt amtlichem 万 | `va1` ergibt ㄪㄚˊ (Sixian) | bestätigt (Nutzer, frühere Entscheidung) |
| H6 | ㆠ | b | bb | `bb` | nur Zhao'an | stimmhaftes ㄅ | `bba1` ergibt ㆠㄚˇ (Zhao'an) | Entwurf |
| H7 | ㄉ | t | d | `d` | | Wert wie Mandarin | `da1` ergibt ㄉㄚˊ (Sixian) | Entwurf |
| H8 | ㄊ | tʰ | t | `t` | | Wert wie Mandarin | `ta1` ergibt ㄊㄚˊ (Sixian) | Entwurf |
| H9 | ㄋ | n | n | `n` | | Wert wie Mandarin | `na1` ergibt ㄋㄚˊ (Sixian) | Entwurf |
| H10 | ㄌ | l | l | `l` | | Wert wie Mandarin | `la1` ergibt ㄌㄚˊ (Sixian) | Entwurf |
| H11 | ㄍ | k | g | `g` | | Wert wie Mandarin | `ga1` ergibt ㄍㄚˊ (Sixian) | Entwurf |
| H12 | ㄎ | kʰ | k | `k` | | Wert wie Mandarin | `ka1` ergibt ㄎㄚˊ (Sixian) | Entwurf |
| H13 | ㄫ | ŋ | ng | `ng` | Anlaut | Bopomofo-Zeichen statt amtlichem 兀 | `nga1` ergibt ㄫㄚˊ (Sixian) | bestätigt (Nutzer, frühere Entscheidung) |
| H14 | ㄬ | ɲ | ngi | `ngi` | Anlaut, allein ㄬ | Quelle zh.wikipedia | `ngi1` ergibt ㄬˊ (Sixian) | bestätigt (Nutzer, Option A, 2026-12-28) |
| H15 | ㄏ | h | h | `h` | | Wert wie Mandarin | `ha1` ergibt ㄏㄚˊ (Sixian) | Entwurf |
| H16 | ㄐ | ʨ | j | `j` | nur Sixian, Süd-Sixian | Quelle D002 | `ji1` ergibt ㄐㄧˊ (Sixian) | Entwurf |
| H17 | ㄑ | ʨʰ | q | `q` | nur Sixian, Süd-Sixian | Quelle D002 | `qi1` ergibt ㄑㄧˊ (Sixian) | Entwurf |
| H18 | ㄒ | ɕ | x | `x` | nur Sixian, Süd-Sixian | Quelle D002 | `xi1` ergibt ㄒㄧˊ (Sixian) | Entwurf |
| H19 | ㄗ | ʦ | z | `z` | | Wert wie Mandarin | `za1` ergibt ㄗㄚˊ (Sixian) | Entwurf |
| H20 | ㄘ | ʦʰ | c | `c` | | Wert wie Mandarin | `ca1` ergibt ㄘㄚˊ (Sixian) | Entwurf |
| H21 | ㄙ | s | s | `s` | | Wert wie Mandarin | `sa1` ergibt ㄙㄚˊ (Sixian) | Entwurf |
| H22 | ㄓ | ʧ | zh | `zh` | Dabu, Hailu, Raoping, Zhao'an | Quelle D002 | `zha1` ergibt ㄓㄚˋ (Hailu) | bestätigt (Nutzer, Option A, 2026-12-28) |
| H23 | ㄔ | ʧʰ | ch | `ch` | Dabu, Hailu, Raoping, Zhao'an | Quelle D002 | `cha1` ergibt ㄔㄚˋ (Hailu) | bestätigt (Nutzer, Option A, 2026-12-28) |
| H24 | ㄕ | ʃ | sh | `sh` | Dabu, Hailu, Raoping, Zhao'an | Quelle D002 | `sha1` ergibt ㄕㄚˋ (Hailu) | bestätigt (Nutzer, Option A, 2026-12-28) |
| H25 | ㄖ | ʒ | rh | `rh` | Dabu, Hailu, Raoping, Zhao'an | Quelle D002 | `rha1` ergibt ㄖㄚˋ (Hailu) | Entwurf |
| H26 | ㄧ | j | r | `r` | nur Süd-Sixian | Quelle zh.wikipedia; das Handbuch beschreibt einen Reibelaut ohne Zeichen | `ra1` ergibt ㄧㄚ˖ (Süd-Sixian) | bestätigt (Nutzer, Option B, 2026-12-28) |
| H27 | ㄭ | ɨ | ii | `ii` | | Zeichen im Bopomofo-Block statt 帀 | `zii1` ergibt ㄗㄭˊ (Sixian) | bestätigt (Nutzer, Option A, 2026-12-28) |
| H28 | ㄧ | i | i | `i` | | Wert wie Mandarin | `bi1` ergibt ㄅㄧˊ (Sixian) | Entwurf |
| H29 | ㄝ | e | e | `e` | | Wert wie Mandarin | `be1` ergibt ㄅㄝˊ (Sixian) | Entwurf |
| H30 | ㆤ | ɛ | ee | `ee` | nur Zhao'an | Quelle zh.wikipedia | `bee1` ergibt ㄅㆤˇ (Zhao'an) | bestätigt (Nutzer, Option A, 2026-12-28) |
| H31 | ㄚ | a | a | `a` | | Wert wie Mandarin | siehe H1 | Entwurf |
| H32 | ㄛ | o | o | `o` | | Wert wie Mandarin | `bo1` ergibt ㄅㄛˊ (Sixian) | Entwurf |
| H33 | ㆦ | ɔ | oo | `oo` | nur Zhao'an | Quelle zh.wikipedia | `boo1` ergibt ㄅㆦˇ (Zhao'an) | bestätigt (Nutzer, Option A, 2026-12-28) |
| H34 | ㄨ | u | u | `u` | | Wert wie Mandarin | `bu1` ergibt ㄅㄨˊ (Sixian) | Entwurf |
| H35 | ㄜ | ə | er | `er` | nur Hailu, Raoping | Quelle D002 | `ber1` ergibt ㄅㄜˋ (Hailu) | Entwurf |
| H36 | (ohne) | | | `nn` | nur Zhao'an | amtliche Quellen nennen kein Zeichen | nicht belegt; `nn` bleibt unverändert | bestätigt (Nutzer, Option A, 2026-12-28) |
| H37 | ㄇ | m | -m | `m` am Ende | | Quelle D002; zusammengesetzte Zeichen (zh.wikipedia, 臺灣方音符號) verworfen | `am` ergibt ㄚㄇ (D002) | bestätigt (Nutzer, Option A, 2026-12-28) |
| H38 | ㄋ | n | -n | `n` am Ende | | Quelle D002; zusammengesetzte Zeichen (zh.wikipedia, 臺灣方音符號) verworfen | `an` ergibt ㄚㄋ (D002) | bestätigt (Nutzer, Option A, 2026-12-28) |
| H39 | ㄫ | ŋ | -ng | `ng` am Ende | | Quelle D002; zusammengesetzte Zeichen (zh.wikipedia, 臺灣方音符號) verworfen | `ang` ergibt ㄚㄫ (D002) | bestätigt (Nutzer, Option A, 2026-12-28) |
| H40 | ㆴ | p̚ | -b | `b` am Ende | | kleines ㄅ, wie T46 | `ab6` ergibt ㄚㆴˋ (Sixian) | bestätigt (Nutzer, Option A, 2026-12-28) |
| H41 | ㆵ | t̚ | -d | `d` am Ende | | kleines ㄉ, wie T47 | `ad6` ergibt ㄚㆵˋ (Sixian) | bestätigt (Nutzer, Option A, 2026-12-28) |
| H42 | ㆻ | k̚ | -g | `g` am Ende | | kleines ㄍ, wie T48 | `hag6` ergibt ㄏㄚㆻˋ (Sixian) | bestätigt (Nutzer, Option A, 2026-12-28) |
| H43 | ㄇ | m̩ | m | `m` als Silbe | | Quelle Handbuch | `m2` ergibt ㄇˇ (Sixian) | bestätigt (Nutzer, Option B, 2026-12-28) |
| H44 | ㄋ | n̩ | n | `n` als Silbe | | Quelle Handbuch | `n2` ergibt ㄋˇ (Sixian) | bestätigt (Nutzer, Option B, 2026-12-28) |
| H45 | ㄫ | ŋ̩ | ng | `ng` als Silbe | | Handbuch 兀; Bopomofo-Zeichen ㄫ | `ng2` ergibt ㄫˇ (Sixian) | bestätigt (Nutzer, Option B, 2026-12-28) |
| H46 | (ohne) | | | Ziffer, die laut Tontabelle "–" ergibt | | Quelle: Ton ohne Zeichen | `ga4` ergibt ㄍㄚ (Sixian) | Entwurf |
| H47 | ˊ | | | Ziffer laut Tontabelle | | Quelle D002 | siehe H1 | Entwurf |
| H48 | ˇ | | | Ziffer laut Tontabelle | | Quelle D002 | `toi2` ergibt ㄊㄛㄧˇ (Sixian) | Entwurf |
| H49 | ˋ | | | Ziffer laut Tontabelle | | Quelle D002 | `hag6` ergibt ㄏㄚㆻˋ (Sixian) | Entwurf |
| H50 | ˖ | | | Ziffer laut Tontabelle | Ton 33 | Quelle zh.wikipedia statt `+` in D002 | `ga1` ergibt ㄍㄚ˖ (Süd-Sixian) | bestätigt (Nutzer, Option A, 2026-12-28) |
| H51 | ˆ | | | Ziffer laut Tontabelle | Ton 31 | Quelle zh.wikipedia statt `^` in D002 | `ga3` ergibt ㄍㄚˆ (Dabu) | bestätigt (Nutzer, Option A, 2026-12-28) |

Tontabelle (Ziffer, Zeichen; "–" bedeutet kein Zeichen; Quelle zh.wikipedia, Spalte "Dabu 8" laut D002; Zuordnung der Ziffern Annahme):

| Dialekt | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Sixian | ˊ | ˇ | ˋ | – | – | ˋ | – | |
| Süd-Sixian | ˖ | ˇ | ˋ | – | – | ˋ | – | |
| Hailu | ˋ | – | ˊ | ˇ | ˖ | – | ˋ | |
| Dabu | ˖ | ˇ | ˆ | ˋ | ˋ | ˆ | ˋ | ˊ |
| Raoping | ˇ | – | ˋ | ˋ | ˊ | ˋ | – | |
| Zhao'an | ˇ | ˋ | ˆ | ˆ | – | ˊ | ˋ | |

## Kantonesisch

Quellen: en.wikipedia.org, Cantonese bopomofo (Ausschnitt); zh.wikipedia.org, 粵語注音符號 (Ausschnitt); en.wikipedia.org, Bopomofo (Ausschnitt); unicode.org, Bopomofo Extended (Ausschnitt); nicht gelesen: Handbuch und amtliche Quellen. Eingabe: Jyutping mit Tonziffern. System: Volksregierung (bestätigt Nutzer, Option A, 2026-12-28). Status: Entwurf, außer den unten genannten Entscheidungen. Belegte Wörter: 你好, 廣州話 (en.wikipedia); die übrigen Beispielwörter und alle Jyutping-Lesungen sind Annahme (ZL-B11).

Regeln für alle Zeilen:

- Endungen `-m`, `-n`, `-ng`, `-p`, `-t`, `-k` ergeben ㄇ, ㄋ, ㄫ, ㄆ, ㄊ, ㄎ, gefolgt von einem Mittelpunkt (U+00B7) (bestätigt Nutzer, Option B, 2026-12-28). Die Endungen `-i` und `-u` stehen ohne Punkt.
- `j` vor `i` und `yu` sowie `w` vor `u` ergeben kein eigenes Zeichen, weil ㄧ, ㄩ und ㄨ dort schon stehen (`ji` ergibt ㄧ, `jyu` ergibt ㄩ, `wu` ergibt ㄨ) (Quelle zh.wikipedia: Nullanlaut; Annahme für die Zuordnung zu `j` und `w`).
- Tonziffern 1 bis 6 gelten für alle Silben. Nach `-p`, `-t`, `-k` gelten 1 oder 7, 3 oder 8 und 6 oder 9 (bestätigt Nutzer, Option A, 2026-12-28). Ton 1 und Ton 8 haben kein Zeichen (bestätigt Nutzer, Option A, 2026-12-28).
- Die Reime `eu`, `em`, `en`, `ep`, `et` sind analog gebildet (Entwurf, Nutzer, 2026-12-28).
- Die Quelle setzt in ihren Textbeispielen keinen Mittelpunkt; die Tabelle der Quelle beschreibt ihn.

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|---|
| K1 | ㄅ | [p] | b | `b` | | Wert wie Mandarin | `baa1` ergibt ㄅㄚ; `bak1` ergibt ㄅㆿㄎ·˙ | Entwurf |
| K2 | ㄆ | [pʰ] | p | `p` | | Wert wie Mandarin | `pei4` ergibt ㄆㄝㄧˊ; `paa3` ergibt ㄆㄚˋ | Entwurf |
| K3 | ㄇ | [m] | m | `m` | Anlaut | Wert wie Mandarin | `maa1` ergibt ㄇㄚ; `mai5` ergibt ㄇㄟ˘ | Entwurf |
| K4 | ㄈ | [f] | f | `f` | | Wert wie Mandarin | `faa1` ergibt ㄈㄚ; `fei1` ergibt ㄈㄝㄧ | Entwurf |
| K5 | ㄉ | [t] | d | `d` | | Wert wie Mandarin | `do1` ergibt ㄉㄛ; `daai6` ergibt ㄉㄞˆ | Entwurf |
| K6 | ㄊ | [tʰ] | t | `t` | | Wert wie Mandarin | `taa1` ergibt ㄊㄚ; `tin1` ergibt ㄊㄧㄋ· | Entwurf |
| K7 | ㄋ | [n] | n | `n` | | Wert wie Mandarin | `nei5` ergibt ㄋㄝㄧ˘; `nin4` ergibt ㄋㄧㄋ·ˊ | Entwurf |
| K8 | ㄌ | [l] | l | `l` | | Wert wie Mandarin | `loi4` ergibt ㄌㄛㄧˊ; `luk6` ergibt ㄌㄨㄎ·ʻ | Entwurf |
| K9 | ㄍ | [k] | g | `g` | | Wert wie Mandarin | `gaa1` ergibt ㄍㄚ; `gau2` ergibt ㄍㄡˇ | Entwurf |
| K10 | ㄎ | [kʰ] | k | `k` | | Wert wie Mandarin | `kaa1` ergibt ㄎㄚ; `kau4` ergibt ㄎㄡˊ | Entwurf |
| K11 | ㄫ | [ŋ] | ng | `ng` | Anlaut | Zeichen aus altem Mandarin | `ngo5` ergibt ㄫㄛ˘; `ngaa4` ergibt ㄫㄚˊ | Entwurf |
| K12 | ㄏ | [h] | h | `h` | | Wert wie Mandarin (dort [x]) | `hou2` ergibt ㄏㄛㄨˇ; `hiu2` ergibt ㄏㄧㄨˇ | Entwurf |
| K13 | ㄐ | [t͡s] | z | `z` | | Volksregierung: ㄐ für z | `zyu2` ergibt ㄐㄩˇ; `zo2` ergibt ㄐㄛˇ | Entwurf |
| K14 | ㄑ | [t͡sʰ] | c | `c` | | Volksregierung: ㄑ für c | `cyun4` ergibt ㄑㄩㄋ·ˊ; `ceon1` ergibt ㄑㆾㄋ· | Entwurf |
| K15 | ㄒ | [s] | s | `s` | | Volksregierung: ㄒ für s | `saam1` ergibt ㄒㄚㄇ·; `siu2` ergibt ㄒㄧㄨˇ | Entwurf |
| K16 | ㆼ | [kʷ] | gw | `gw` | | Unicode 13.0 (U+31BC) | `gwong2` ergibt ㆼㄛㄫ·ˇ; `gwok3` ergibt ㆼㄛㄎ· | Entwurf |
| K17 | ㆽ | [kʷʰ] | kw | `kw` | | Unicode 13.0 (U+31BD) | `kwong4` ergibt ㆽㄛㄫ·ˊ; `kwan3` ergibt ㆽㄣˋ | Entwurf |
| K18 | ㄧ | [j] | j | `j` | Halbvokal | Quelle: Halbvokal ㄧ | `jaa5` ergibt ㄧㄚ˘; `jan4` ergibt ㄧㄣˊ | Entwurf |
| K19 | ㄨ | [w] | w | `w` | Halbvokal | Quelle: Halbvokal ㄨ | `waa1` ergibt ㄨㄚ; `wo4` ergibt ㄨㄛˊ | Entwurf |
| K20 | ㄚ | [aː] | aa | `aa` | | Wert wie Mandarin | `gaa1` ergibt ㄍㄚ; `maa5` ergibt ㄇㄚ˘ | Entwurf |
| K21 | ㄞ | [aːi] | aai | `aai` | | Wert wie Mandarin | `daai6` ergibt ㄉㄞˆ; `gaai1` ergibt ㄍㄞ | Entwurf |
| K22 | ㄠ | [aːu] | aau | `aau` | | Wert wie Mandarin | `gaau3` ergibt ㄍㄠˋ; `maau1` ergibt ㄇㄠ | Entwurf |
| K23 | ㄚㄇ· | [aːm] | aam | `aam` | | Endung -m mit Mittelpunkt | `saam1` ergibt ㄒㄚㄇ·; `naam4` ergibt ㄋㄚㄇ·ˊ | Entwurf |
| K24 | ㄢ | [aːn] | aan | `aan` | | Wert wie Mandarin | `saan1` ergibt ㄒㄢ; `maan5` ergibt ㄇㄢ˘ | Entwurf |
| K25 | ㄤ | [aːŋ] | aang | `aang` | | Wert wie Mandarin | `saang1` ergibt ㄒㄤ; `laang5` ergibt ㄌㄤ˘ | Entwurf |
| K26 | ㄚㄆ· | [aːp̚] | aap | `aap` | | Endung -p mit Mittelpunkt | `aap3` ergibt ㄚㄆ·; `caap3` ergibt ㄑㄚㄆ· | Entwurf |
| K27 | ㄚㄊ· | [aːt̚] | aat | `aat` | | Endung -t mit Mittelpunkt | `baat3` ergibt ㄅㄚㄊ·; `faat3` ergibt ㄈㄚㄊ· | Entwurf |
| K28 | ㄚㄎ· | [aːk̚] | aak | `aak` | | Endung -k mit Mittelpunkt | `baak6` ergibt ㄅㄚㄎ·ʻ; `haak3` ergibt ㄏㄚㄎ· | Entwurf |
| K29 | ㄟ | [ɐi] | ai | `ai` | | Quelle: ㄟ für [ɐi] | `gai1` ergibt ㄍㄟ; `mai5` ergibt ㄇㄟ˘ | Entwurf |
| K30 | ㄡ | [ɐu] | au | `au` | | Quelle: ㄡ für [ɐu] | `gau2` ergibt ㄍㄡˇ; `sau2` ergibt ㄒㄡˇ | Entwurf |
| K31 | ㆿㄇ· | [ɐm] | am | `am` | | ㆿ (U+31BF) nur vor einer Endung | `sam1` ergibt ㄒㆿㄇ·; `gam1` ergibt ㄍㆿㄇ· | Entwurf |
| K32 | ㄣ | [ɐn] | an | `an` | | Quelle: ㄣ für [ɐn] | `jan4` ergibt ㄧㄣˊ; `ngan4` ergibt ㄫㄣˊ | Entwurf |
| K33 | ㄥ | [ɐŋ] | ang | `ang` | | Quelle: ㄥ für [ɐŋ] | `pang4` ergibt ㄆㄥˊ; `dang1` ergibt ㄉㄥ | Entwurf |
| K34 | ㆿㄆ· | [ɐp̚] | ap | `ap` | | ㆿ vor Endung | `sap6` ergibt ㄒㆿㄆ·ʻ; `gap1` ergibt ㄍㆿㄆ·˙ | Entwurf |
| K35 | ㆿㄊ· | [ɐt̚] | at | `at` | | ㆿ vor Endung | `jat1` ergibt ㄧㆿㄊ·˙; `cat1` ergibt ㄑㆿㄊ·˙ | Entwurf |
| K36 | ㆿㄎ· | [ɐk̚] | ak | `ak` | | ㆿ vor Endung | `bak1` ergibt ㄅㆿㄎ·˙; `hak1` ergibt ㄏㆿㄎ·˙ | Entwurf |
| K37 | ㄝ | [ɛː] | e | `e` | | Wert wie Mandarin | `se1` ergibt ㄒㄝ; `ce1` ergibt ㄑㄝ | Entwurf |
| K38 | ㄝㄧ | [ei] | ei | `ei` | | Quelle: ㄝㄧ für [ei] | `nei5` ergibt ㄋㄝㄧ˘; `dei6` ergibt ㄉㄝㄧˆ | Entwurf |
| K39 | ㄝㄨ | [ɛːu] | eu | `eu` | Reim nicht im Plan | analog gebildet (Quelle: Fußnote) | `deu6` ergibt ㄉㄝㄨˆ | Annahme |
| K40 | ㄝㄇ· | [ɛːm] | em | `em` | Reim nicht im Plan | analog gebildet (Quelle: Fußnote) | `lem2` ergibt ㄌㄝㄇ·ˇ | Annahme |
| K41 | ㄝㄋ· | [ɛːn] | en | `en` | Reim nicht im Plan | analog gebildet (Quelle: Fußnote) | `ben1` ergibt ㄅㄝㄋ· | Annahme |
| K42 | ㄝㄫ· | [ɛːŋ] | eng | `eng` | | Endung -ng mit Mittelpunkt | `geng3` ergibt ㄍㄝㄫ·ˋ; `beng2` ergibt ㄅㄝㄫ·ˇ | Entwurf |
| K43 | ㄝㄆ· | [ɛːp̚] | ep | `ep` | Reim nicht im Plan | analog gebildet (Quelle: Fußnote) | `gep2` ergibt ㄍㄝㄆ·ˇ | Annahme |
| K44 | ㄝㄊ· | [ɛːt̚] | et | `et` | Reim nicht im Plan | analog gebildet (Quelle: Fußnote) | `bet6` ergibt ㄅㄝㄊ·ʻ | Annahme |
| K45 | ㄝㄎ· | [ɛːk̚] | ek | `ek` | | Endung -k mit Mittelpunkt | `hek3` ergibt ㄏㄝㄎ·; `cek3` ergibt ㄑㄝㄎ· | Entwurf |
| K46 | ㄧ | [iː] | i | `i`, `ji` | | Wert wie Mandarin | `ji1` ergibt ㄧ; `si3` ergibt ㄒㄧˋ | Entwurf |
| K47 | ㄧㄨ | [iːu] | iu | `iu` | | Quelle: ㄧㄨ | `siu2` ergibt ㄒㄧㄨˇ; `niu5` ergibt ㄋㄧㄨ˘ | Entwurf |
| K48 | ㄧㄇ· | [iːm] | im | `im` | | Endung -m mit Mittelpunkt | `dim3` ergibt ㄉㄧㄇ·ˋ; `tim4` ergibt ㄊㄧㄇ·ˊ | Entwurf |
| K49 | ㄧㄋ· | [iːn] | in | `in` | | Endung -n mit Mittelpunkt | `tin1` ergibt ㄊㄧㄋ·; `bin1` ergibt ㄅㄧㄋ· | Entwurf |
| K50 | ㄧㄫ· | [ɪŋ] | ing | `ing` | | Endung -ng mit Mittelpunkt | `jing1` ergibt ㄧㄫ·; `sing1` ergibt ㄒㄧㄫ· | Entwurf |
| K51 | ㄧㄆ· | [iːp̚] | ip | `ip` | | Endung -p mit Mittelpunkt | `jip6` ergibt ㄧㄆ·ʻ; `zip3` ergibt ㄐㄧㄆ· | Entwurf |
| K52 | ㄧㄊ· | [iːt̚] | it | `it` | | Endung -t mit Mittelpunkt | `jit6` ergibt ㄧㄊ·ʻ; `git3` ergibt ㄍㄧㄊ· | Entwurf |
| K53 | ㄧㄎ· | [ɪk̚] | ik | `ik` | | Endung -k mit Mittelpunkt | `jik1` ergibt ㄧㄎ·˙; `lik6` ergibt ㄌㄧㄎ·ʻ | Entwurf |
| K54 | ㄛ | [ɔː] | o | `o` | | Wert wie Mandarin | `do1` ergibt ㄉㄛ; `ngo5` ergibt ㄫㄛ˘ | Entwurf |
| K55 | ㄛㄧ | [ɔːi] | oi | `oi` | | Quelle: ㄛㄧ | `loi4` ergibt ㄌㄛㄧˊ; `oi3` ergibt ㄛㄧˋ | Entwurf |
| K56 | ㄛㄨ | [ou] | ou | `ou` | | Quelle: ㄛㄨ für [ou] | `hou2` ergibt ㄏㄛㄨˇ; `lou6` ergibt ㄌㄛㄨˆ | Entwurf |
| K57 | ㄛㄋ· | [ɔːn] | on | `on` | | Endung -n mit Mittelpunkt | `hon3` ergibt ㄏㄛㄋ·ˋ; `on1` ergibt ㄛㄋ· | Entwurf |
| K58 | ㄛㄫ· | [ɔːŋ] | ong | `ong` | | Endung -ng mit Mittelpunkt | `tong4` ergibt ㄊㄛㄫ·ˊ; `gwong2` ergibt ㆼㄛㄫ·ˇ | Entwurf |
| K59 | ㄛㄊ· | [ɔːt̚] | ot | `ot` | | Endung -t mit Mittelpunkt | `hot3` ergibt ㄏㄛㄊ·; `got3` ergibt ㄍㄛㄊ· | Entwurf |
| K60 | ㄛㄎ· | [ɔːk̚] | ok | `ok` | | Endung -k mit Mittelpunkt | `ok3` ergibt ㄛㄎ·; `gok3` ergibt ㄍㄛㄎ· | Entwurf |
| K61 | ㄨ | [uː] | u | `u`, `wu` | | Wert wie Mandarin | `wu1` ergibt ㄨ; `gu2` ergibt ㄍㄨˇ | Entwurf |
| K62 | ㄨㄧ | [uːi] | ui | `ui` | | Quelle: ㄨㄧ | `wui4` ergibt ㄨㄧˊ; `bui1` ergibt ㄅㄨㄧ | Entwurf |
| K63 | ㄨㄋ· | [uːn] | un | `un` | | Endung -n mit Mittelpunkt | `wun2` ergibt ㄨㄋ·ˇ; `bun3` ergibt ㄅㄨㄋ·ˋ | Entwurf |
| K64 | ㄨㄫ· | [ʊŋ] | ung | `ung` | | Endung -ng mit Mittelpunkt | `fung1` ergibt ㄈㄨㄫ·; `tung4` ergibt ㄊㄨㄫ·ˊ | Entwurf |
| K65 | ㄨㄊ· | [uːt̚] | ut | `ut` | | Endung -t mit Mittelpunkt | `wut6` ergibt ㄨㄊ·ʻ; `fut3` ergibt ㄈㄨㄊ· | Entwurf |
| K66 | ㄨㄎ· | [ʊk̚] | uk | `uk` | | Endung -k mit Mittelpunkt | `uk1` ergibt ㄨㄎ·˙; `luk6` ergibt ㄌㄨㄎ·ʻ | Entwurf |
| K67 | ㆾ | [œː] | oe | `oe` | | Unicode 13.0 (U+31BE) | `hoe1` ergibt ㄏㆾ; `goe3` ergibt ㄍㆾˋ | Entwurf |
| K68 | ㆾㄫ· | [œːŋ] | oeng | `oeng` | | Endung -ng mit Mittelpunkt | `hoeng1` ergibt ㄏㆾㄫ·; `soeng2` ergibt ㄒㆾㄫ·ˇ | Entwurf |
| K69 | ㆾㄎ· | [œːk̚] | oek | `oek` | | Endung -k mit Mittelpunkt | `joek3` ergibt ㄧㆾㄎ·; `goek3` ergibt ㄍㆾㄎ· | Entwurf |
| K70 | ㆾㄧ | [ɵy] | eoi | `eoi` | | Quelle: ㆾㄧ | `seoi2` ergibt ㄒㆾㄧˇ; `deoi3` ergibt ㄉㆾㄧˋ | Entwurf |
| K71 | ㆾㄋ· | [ɵn] | eon | `eon` | | Endung -n mit Mittelpunkt | `ceon1` ergibt ㄑㆾㄋ·; `seon6` ergibt ㄒㆾㄋ·ˆ | Entwurf |
| K72 | ㆾㄊ· | [ɵt̚] | eot | `eot` | | Endung -t mit Mittelpunkt | `ceot1` ergibt ㄑㆾㄊ·˙; `leot6` ergibt ㄌㆾㄊ·ʻ | Entwurf |
| K73 | ㄩ | [yː] | yu | `yu`, `jyu` | | Wert wie Mandarin | `zyu2` ergibt ㄐㄩˇ; `jyu5` ergibt ㄩ˘ | Entwurf |
| K74 | ㄩㄋ· | [yːn] | yun | `yun` | | Endung -n mit Mittelpunkt | `cyun4` ergibt ㄑㄩㄋ·ˊ; `jyun4` ergibt ㄩㄋ·ˊ | Entwurf |
| K75 | ㄩㄊ· | [yːt̚] | yut | `yut` | | Endung -t mit Mittelpunkt | `jyut6` ergibt ㄩㄊ·ʻ; `syut3` ergibt ㄒㄩㄊ· | Entwurf |
| K76 | ㄇ | [m̩] | m | `m` | Silbe | Quelle: ㄇ für [m̩] | `m4` ergibt ㄇˊ; `m4 goi1` ergibt ㄇˊ ㄍㄛㄧ | Entwurf |
| K77 | ㄫ | [ŋ̍] | ng | `ng` | Silbe | Quelle: ㄫ für [ŋ̍] | `ng4` ergibt ㄫˊ; `ng5` ergibt ㄫ˘ | Entwurf |
| K78 | ˇ | | | `2` | Ton 2 | Quelle: ˇ (U+02C7) | `gau2` ergibt ㄍㄡˇ | Entwurf |
| K79 | ˋ | | | `3` | Ton 3, ohne -p/-t/-k | Quelle: ˋ (U+02CB) | `gaau3` ergibt ㄍㄠˋ | Entwurf |
| K80 | ˊ | | | `4` | Ton 4 | Quelle: ˊ (U+02CA) | `kau4` ergibt ㄎㄡˊ | Entwurf |
| K81 | ˘ | | | `5` | Ton 5 | Quelle: ˘ (U+02D8) | `ngo5` ergibt ㄫㄛ˘ | Entwurf |
| K82 | ˆ | | | `6` | Ton 6, ohne -p/-t/-k | Quelle: ˆ (U+02C6) | `daai6` ergibt ㄉㄞˆ | Entwurf |
| K83 | ˙ | | | `1`, `7` | nach -p/-t/-k | Quelle: ˙ (U+02D9) für 上陰入 | `bak1` ergibt ㄅㆿㄎ·˙ | Entwurf |
| K84 | ʻ | | | `6`, `9` | nach -p/-t/-k | Quelle: ʻ für 陽入 | `luk6` ergibt ㄌㄨㄎ·ʻ | Entwurf |
| K85 | (ohne) | | | `1`; `3`, `8` nach -p/-t/-k | Ton 1, Ton 8 | Quelle: kein Zeichen | `gaa1` ergibt ㄍㄚ; `gok3` ergibt ㄍㄛㄎ· | Entwurf |
