# Bopomofo: Zeichenliste

Datum: 2026-12-28. Issue: #628. Status: Taiwanesisch im Entwurf (T1 bis T55); Mandarin, Hakka und Kantonesisch: Zeilen folgen. Spalten nach `docs/urs-allgemein/zeichenlisten.md` (ZL-Z10); Sprachen nach ZL-B9 (volle Tabelle je Abschnitt). Quellen der Beispiele: je Abschnitt.

## Mandarin (`bopo`)

Quellen: Code `src/31-bopomofo-lisu.js`. Zeilen folgen.

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|---|

## Taiwanesisch

Quellen: en.wikipedia.org, Taiwanese Phonetic Symbols (Ausschnitt); zh.wikipedia.org, 臺灣方音符號 (Ausschnitt); nicht gelesen: Handbuch des Ministeriums zu den Taiwanesischen Phonetischen Symbolen. Eingabe: Tâi-lô mit ASCII-Zeichen (E2) und Tonziffern (E7). Status aller Zeilen: Entwurf, außer T14 bis T21, T24, T26, T51 und T55 (bestätigt).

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
| T32 | ㆯ | ɑ̃ũ | aunn | `aunn` | selten | nasaliertes ㄠ | Beispiel offen | Entwurf |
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

Quellen: noch nicht gelesen. Zeilen folgen.

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|---|

## Kantonesisch

Quellen: noch nicht gelesen. Zeilen folgen.

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|---|
