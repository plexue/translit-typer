# Rohingya: Zeichenliste, Hanifi und Arabisch parallel (Entwurf)

Stand: 05.12.2026. Grundlage ist die Tabelle in [Wikipedia en: Hanifi Rohingya script](https://en.wikipedia.org/wiki/Hanifi_Rohingya_script) (vollständig gelesen). Spalten „Arabisch“, „Latein (Wikipedia)“ und „IPA“ sind dort übernommen. Die Spalte „Eingabe“ ist die Rohingyalish-Eingabe nach R1 und R2; Abweichungen von Wikipedia stehen in der Spalte „Hinweis“. Codepoints und Namen: Unicode-Tafel 18.0. Quellengewichtung nach R10. Alle Zeilen: Entwurf, außer wo ein Beschluss genannt ist.

Variantenvorschläge V1 bis V7 stehen am Ende. Sie sind Vorschläge, keine Beschlüsse.

Die Spalte „Beispiel“ zeigt Eingabe → Hanifi / Arabisch. Alle Beispiele sind Annahme (B4, B6), erzeugt aus den Regeln in `rohingya.md`. „-“ heißt: Das Schema ändert die Eingabe nicht, oder die Regel ist offen (F15, F16, R11, R23, Ziffern in Arabisch).

## A. Konsonanten

| Hanifi | Codepoint | Name | Arabisch (Wikipedia) | Latein (Wikipedia) | Eingabe | IPA (Wikipedia) | Hinweis | Beispiel |
|---|---|---|---|---|---|---|---|---|
| 𐴀 | U+10D00 | A | ا, ع | - | (Träger, automatisch, siehe R15); a' (ع) | /ɔ/, /ʔ/ | R17 (bestätigt): nie nacktes 𐴀 aus der Eingabe; Rückweg ohne Vokalzeichen `o` (ɔ); R33 (bestätigt): ع über `a'`, Hanifi F16 | `e` → 𐴀𐴠 / اࣦ |
| 𐴁 | U+10D01 | BA | ب | b | b | /b/ | | `ba` → 𐴁𐴝 / بَ |
| 𐴂 | U+10D02 | PA | پ | p | p | /p/ | | `pa` → 𐴂𐴝 / پَ |
| 𐴃 | U+10D03 | TA | ت, ط | t | t, t' (ط) | /t/ | R33 (bestätigt): ط über `t'`; ث siehe Abschnitt E | `ta` → 𐴃𐴝 / تَ; `t'a` → - / طَ |
| 𐴄 | U+10D04 | TTA | ٹ | th | th | /ʈ/ | | `tha` → 𐴄𐴝 / ٹَ |
| 𐴅 | U+10D05 | JA | ج | j | j | /ɟ/ | | `ja` → 𐴅𐴝 / جَ |
| 𐴆 | U+10D06 | CA | چ | ch | ch | /c/ | | `cha` → 𐴆𐴝 / چَ |
| 𐴇 | U+10D07 | HA | ح, ه | h, h' | h, h' | /h/ | V1; R34 (bestätigt): Arabisch `h` ergibt ه, `h'` ergibt ح; Hanifi beide HA (R24) | `ha` → 𐴇𐴝 / هَ; `h'a` → 𐴇𐴝 / حَ |
| 𐴈 | U+10D08 | KHA | خ | h, kh | kh | /x/ | V1 | `kha` → 𐴈𐴝 / خَ |
| 𐴉 | U+10D09 | FA | ف | f | f | /f/ | | `fa` → 𐴉𐴝 / فَ |
| 𐴊 | U+10D0A | DA | د, ض | d | d, d' (ض) | /d/ | R33 (bestätigt): ض über `d'` | `da` → 𐴊𐴝 / دَ; `d'a` → - / ضَ |
| 𐴋 | U+10D0B | DDA | ڈ | dh | dh | /ɖ/ | | `dha` → 𐴋𐴝 / ڈَ |
| 𐴌 | U+10D0C | RA | ر | r | r | /ɾ/ | | `ra` → 𐴌𐴝 / رَ |
| 𐴍 | U+10D0D | RRA | ڑ | ç | ç | /ɽ/ | | `ça` → 𐴍𐴝 / ڑَ |
| 𐴎 | U+10D0E | ZA | ز, ذ, ظ | z | z, z' (ذ), z'' (ظ) | /z/ | R33 (bestätigt): ذ über `z'`, ظ über `z''` | `za` → 𐴎𐴝 / زَ; `z'a` → - / ذَ; `z''a` → - / ظَ |
| 𐴏 | U+10D0F | SA | س, ص | s | s, s' (ص) | /s/ | R33 (bestätigt): ص über `s'`; ث stand hier und steht nun in Abschnitt E (R35) | `sa` → 𐴏𐴝 / سَ; `s'a` → - / صَ |
| 𐴐 | U+10D10 | SHA | ش | c | c, sh | /ʃ/ | R26 (bestätigt): `sh` ist Alias, Hauptform `c`; Rückweg `c` | `ca` → 𐴐𐴝 / شَ |
| 𐴑 | U+10D11 | KA | ک, ق | k | k, k' (ق) | /k/ | R36 (bestätigt): ق über `k'`, `q` ohne Zuordnung; R38 (bestätigt): ک Standard, ك wird nie erzeugt | `ka` → 𐴑𐴝 / کَ; `k'a` → - / قَ |
| 𐴒 | U+10D12 | GA | گ, غ | g | g, g' (غ) | /ɡ/ | R33 (bestätigt): غ über `g'`; R31 | `ga` → 𐴒𐴝 / گَ; `g'a` → - / غَ |
| 𐴓 | U+10D13 | LA | ل | l | l | /l/ | | `la` → 𐴓𐴝 / لَ |
| 𐴔 | U+10D14 | MA | م | m | m | /m/ | | `ma` → 𐴔𐴝 / مَ |
| 𐴕 | U+10D15 | NA | ن | n | n | /n/ | | `na` → 𐴕𐴝 / نَ |
| 𐴖 | U+10D16 | WA | و | v | w, v | /ʋ/, /v/ | R8 (bestätigt): `w` Hauptform | `wa` → 𐴖𐴝 / وَ |
| 𐴗 | U+10D17 | KINNA WA | و | u | `au`, `eu`, `iu` (R16) | /u̯/ (Cluster oder Diphthong) | R28: am Wortende WA (U+10D16) statt KINNA WA (Annahme) | `baun` → 𐴁𐴝𐴗𐴕 / بَون; `bau` → 𐴁𐴝𐴖 / بَو |
| 𐴘 | U+10D18 | YA | ي | y | y | /j/ | | `ya` → 𐴘𐴝 / يَ |
| 𐴙 | U+10D19 | KINNA YA | ي | i | `ai`, `ei`, `oi`, `ui` (R16) | /i̯/ (Cluster oder Diphthong) | R28 (bestätigt): am Wortende YA (U+10D18) statt KINNA YA (U+10D19); Rückweg YA ergibt `y` | `bain` → 𐴁𐴝𐴙𐴕 / بَين; `bai` → 𐴁𐴝𐴘 / بَي |
| 𐴚 | U+10D1A | NGA (gan) | ڠ | ng | ng | /ŋ/ | R30 (bestätigt): heimischer Buchstabe | `nga` → 𐴚𐴝 / ڠَ |
| 𐴛 | U+10D1B | NYA (nayya) | ني | ny | ny | /ɲ/ | | `nya` → 𐴛𐴝 / نيَ |
| 𐴜 | U+10D1C | VA (U+10D1C) | ڤ | — | `v'` (R19) | — | R19 (bestätigt, Variante B): Variante von WA; Rückweg VA ergibt `v'`. Wikipedia führt VA nicht in der Tabelle; Aufnahme nach R3. R31 (bestätigt): Arabisch ڤ (Wikipedia, Arabisch-Seite) | `v'a` → 𐴜𐴝 / ڤَ |

## B. Vokale

| Hanifi | Codepoint | Name | Arabisch (Wikipedia) | Latein (Wikipedia) | Eingabe | IPA (Wikipedia) | Hinweis | Beispiel |
|---|---|---|---|---|---|---|---|---|
| 𐴝 | U+10D1D | aa-for | ◌َ | a | a | /a/ | R13: `aa` ergibt ein Zeichen | `ba` → 𐴁𐴝 / بَ |
| 𐴞 | U+10D1E | i-for | ◌ِ | i | i | /i/ | R13: `ii` ergibt ein Zeichen | `bi` → 𐴁𐴞 / بِ |
| 𐴟 | U+10D1F | u-for | ◌ُ | u | u | /u/ | R13: `uu` ergibt ein Zeichen | `bu` → 𐴁𐴟 / بُ |
| 𐴠 | U+10D20 | e-for | ◌ࣦ | e | e | /e/ | R13: `ee` ergibt ein Zeichen | `be` → 𐴁𐴠 / بࣦ |
| 𐴡 | U+10D21 | o-for | ◌ࣤ, ◌ࣥ | o | o | /o/ | R16 (bestätigt): `ou` = O, fällt mit `o` zusammen. R13: `oo` ergibt ein Zeichen | `bo` → 𐴁𐴡 / بࣤ |

## C. Zeichen und Töne

| Hanifi | Codepoint | Name | Arabisch (Wikipedia) | Latein (Wikipedia) | Eingabe | IPA (Wikipedia) | Hinweis | Beispiel |
|---|---|---|---|---|---|---|---|---|
| 𐴢 | U+10D22 | Sakin | ◌ۡ | none | `^` nach Konsonant | keine | Vokalunterdrückung. R11 (bestätigt): nie automatisch, beim Rückweg ignoriert | `ot^` → 𐴀𐴡𐴃𐴢 / - |
| 𐴣 | U+10D23 | Na Khonna | ں, ◌ً, ◌ࣧ, ◌ٍ, ◌ࣩ, ◌ٌ, ◌ࣨ | ñ (volle Letter) | ñ, ~ | /◌̃/ | R23 (bestätigt, Variante B): nur nach Vokalzeichen, Rückweg `ñ`. Nasalierung; V3. Gegenüber dem Stand vom 05.12.2026 korrigiert: ◌ٌ statt ◌ࣱ (so in Wikipedia) | `bañ` → 𐴁𐴝𐴣 / - |
| 𐴤 | U+10D24 | HARBAHAY (Harbai) | ◌࣪ / ◌࣭ | á (Akut) | á | /˥/ kurzer hoher Ton | R4; R14 (bestätigt): auch für ein einzelnes `á`; R22 | `bá` → 𐴁𐴝𐴤 / - |
| 𐴥 | U+10D25 | TAHALA (Tela) | ◌࣫ / ◌࣮ | áa (Akut am ersten) | áa | /˥˩/ langer fallender Ton | R4; R14; R22; V6 (bestätigt) | `báa` → 𐴁𐴝𐴥 / - |
| 𐴦 | U+10D26 | TANA | ◌࣬ / ◌࣯ | aá (Akut am zweiten) | aá | /˨˦/ langer steigender Ton | R4; R22; V6 (bestätigt) | `baá` → 𐴁𐴝𐴦 / - |
| 𐴧 | U+10D27 | Tassi | (nicht in der Tabelle; im Beispieltext Schadda ◌ّ) | (nicht in der Tabelle) | Doppelbuchstabe (V4) | Gemination | R18 (bestätigt, Variante A): Konsonant plus Tassi, Rückweg verdoppelter Buchstabe; Arabisch Schadda Annahme | `bba` → 𐴁𐴧𐴝 / بَّ |

## D. Ziffern

| Ziffer | Codepoint | Zahlname Latein (Wikipedia) | Zahlname Hanifi | Zahlname Arabisch | Beispiel |
|---|---|---|---|---|---|
| 𐴰 (0) | U+10D30 | sifír | 𐴏𐴞𐴉𐴞𐴥𐴌 | سِفِ࣭رۡ | `0` → 𐴰 / - |
| 𐴱 (1) | U+10D31 | ek | 𐴀𐴠𐴑 | اࣦكۡ | `1` → 𐴱 / - |
| 𐴲 (2) | U+10D32 | dui | 𐴊𐴟𐴘 | دُيۡ | `2` → 𐴲 / - |
| 𐴳 (3) | U+10D33 | tin | 𐴃𐴞𐴕 | تِنۡ | `3` → 𐴳 / - |
| 𐴴 (4) | U+10D34 | sair | 𐴏𐴝𐴙𐴌 | سَيۡرۡ | `4` → 𐴴 / - |
| 𐴵 (5) | U+10D35 | fañs | 𐴉𐴝𐴣𐴏𐴢 | فَنسۡ | `5` → 𐴵 / - |
| 𐴶 (6) | U+10D36 | só | 𐴏𐴡𐴥 | سࣤ࣪ | `6` → 𐴶 / - |
| 𐴷 (7) | U+10D37 | háñt | 𐴇𐴝𐴥𐴣𐴃𐴢 | حَ࣪نتۡ | `7` → 𐴷 / - |
| 𐴸 (8) | U+10D38 | añctho | 𐴀𐴝𐴣𐴐𐴄𐴡 | اَنشۡٹࣤ | `8` → 𐴸 / - |
| 𐴹 (9) | U+10D39 | no | 𐴕𐴡 | نࣤ | `9` → 𐴹 / - |

Ziffern im Arabischen: Wikipedia nennt nur die Zahlnamen, keine arabischen Ziffernzeichen; offen (F10). Hanifi (R20, bestätigt, Variante A): ASCII `0` bis `9` ergeben 𐴰 bis 𐴹, Rückweg umgekehrt; die Hanifi-Ziffern laufen von links nach rechts (r12a). Browserdarstellung ungeprüft.

## E. Zusätzliche arabische Zeichen

Zeichen ohne eigene Zeile in Abschnitt A. Quelle: Wikipedia en: Rohingya Arabic alphabet (vollständig gelesen). Entscheidungen R30 bis R38 in `rohingya.md`.

| Arabisch | Name (Wikipedia) | Hanifi | Latein (Wikipedia) | Eingabe | Hinweis | Beispiel |
|---|---|---|---|---|---|---|
| ث | tse | 𐴃𐴃 (zwei TA) | ts | `ts` | R35 (bestätigt): arabisches Lehnwort; Rückweg ث ergibt `ts`, 𐴃𐴃 ergibt `tt`; IPA /ts ~ θ/ | `tsa` → 𐴃𐴃𐴝 / ثَ |
| غ | gen | 𐴒 (GA) | g | `g'` | R31, R33 (bestätigt): arabisches Lehnwort; IPA /g ~ ɣ/ | `g'a` → - / غَ |
| ڤ | va | 𐴜 (VA) | v | `v'` | R19, R31 (bestätigt): europäisches Lehnwort; IPA /v/ | `v'a` → 𐴜𐴝 / ڤَ |
| ࢪ | bottya re | 𐴌 (RA) | r | `r'` | R31, R32 (bestätigt): Wikipedia-Tabelle nennt RA; nicht am Wortanfang; IPA /ɽ/ | `bar'a` → - / بَࢪَ |
| ࢫ | bottya vav | 𐴗 (KINNA WA) | w | `w'` | R31, R32 (bestätigt): Tabelle nennt WA (𐴖), Beispiel `tollwa` KINNA WA; IPA /w/ | `baw'a` → - / بَࢫَ |
| ࢬ | bottya ya | 𐴙 (KINNA YA) | y | `y'` | R31, R32 (bestätigt): Tabelle nennt YA (𐴘), Beispiel `Ruáingga` KINNA YA; nicht nach د ر و; IPA /j/ | `bay'a` → - / بَࢬَ |

## F. Satzzeichen

Nach R25 (bestätigt, Variante A). Quelle: r12a. Browserdarstellung im rechtsläufigen Text ungeprüft.

| Eingabe | Ausgabe | Hinweis | Beispiel |
|---|---|---|---|
| `,` | ، | Rückweg `,` | `ba, ba` → 𐴁𐴝، 𐴁𐴝 / بَ، بَ |
| `;` | ؛ | Rückweg `;` | `ba; ba` → 𐴁𐴝؛ 𐴁𐴝 / بَ؛ بَ |
| `?` | ؟ | Rückweg `?` | `ba?` → 𐴁𐴝؟ / بَ؟ |
| `.` `!` `:` `(` `)` | unverändert (ASCII) | | - |
| Anführungszeichen | unverändert | werden nicht gespiegelt (r12a) | - |
| (keine) | ۔ | wird nie erzeugt; Rückweg `.` | - |
| (keine) | ـ (Tatweel) | wird nie erzeugt; Rückweg ignoriert | - |

## Variantenvorschläge (Vorschlag, nicht beschlossen)

| Nr. | Vorschlag | Begründung | Status |
|---|---|---|---|
| V1 | Eingabe `h` ergibt HA (𐴇), `kh` ergibt KHA (𐴈). Wikipedia nennt `h` für beide. | Eindeutige Eingabe; `h'` bleibt HA. | bestätigt, siehe R24 |
| V2 | `ou` ergibt O (𐴡), im Arabischen ◌ࣥ; `o` ergibt O, im Arabischen ◌ࣤ; `oi` ergibt O plus KINNA YA (𐴡𐴙). Wikipedia nennt für O beide arabischen Zeichen und kein `ou`. | Folgt der Wikipedia-Tabelle und dem IOM-Wörterbuch; `ou` ist in Rohingyalish ein Vokal, kein Diphthong. Ändert R9 (Variante A, O plus KINNA WA). | bestätigt, siehe R16 |
| V3 | Wo Wikipedia mehrere arabische Zeichen nennt (zum Beispiel ت, ط), gilt das erste als Standard bei der Ausgabe; die übrigen sind Zusatzzeichen. | Ohne Regel ist die Ausgabe nicht eindeutig. | ersetzt durch R33 bis R38 (bestätigt) |
| V4 | Tassi: Doppelbuchstabe in der Eingabe (kk, tt, gg) ergibt Konsonant plus Tassi; im Arabischen die Schadda. | Beispieltext Wikipedia (beggun, Schadda im arabischen Text). | bestätigt (Variante A), siehe R18; Arabisch Annahme |
| V5 | Zahlnamen als Beispielwörter für die Beispiele (genau drei) nutzen. | Wikipedia liefert die Zahlnamen in drei Schriften. | Vorschlag |
| V6 | Die Tonzeichen folgen Wikipedia (Tela: lang fallend, Tana: lang steigend). Der Unicode-Antrag (Pandey) nennt Tela steigend und Tana fallend. | R4 sagt „nach Wikipedia“. Widerspruch bleibt in F3 und wird dort notiert. | bestätigt (Unicode-Tafel 18.0 und r12a: TAHALA lang fallend, TANA lang steigend; der Antrag ist nicht neu gelesen) |
| V7 | Das alleinstehende A (𐴀) steht nur als Träger (F12), nicht als Wert ɔ aus der Eingabe. | Der Unicode-Antrag sagt: A ist nur Träger. | bestätigt, siehe R17 |
