# Westarmenisch: Zeichenliste

Stand: 2026-12-31 (Zeilen 37, 42, 43, 45 bis 47 und 49: Eingabe und Regel nach HS-W5 und ZL-Z10; zuvor 2026-12-29: Zeilen 42 und 43: W11 bestätigt, IPA und Beispiele bleiben Annahmen; übrige Zeilen 2026-12-24). Status: Entwurf. Issue: #641. Meilenstein: 1.8.8. Thema: `docs/urs/westarmenisch/westarmenisch.md`. Schema-Id: `hyw`.

Quelle dieser Fassung: das Schema `hyw` (`src/35b-western-armenian.js`, Blob `40f96aa5`) und die Entscheidungen W2, W8, W9, W10 und W11 in `westarmenisch.md` (Blob `3904b83b` vor W11). IPA: Wikipedia, Help:IPA/Armenian, westarmenische Spalte (Ausschnitt gelesen, abgerufen 2026-12-24). Latein: wie die Zeichenliste `hy` (Wiktionary, Appendix:Armenian script; Ausschnitt). Beispiele (ZL-B11): Überschriften von Aztag (aztagdaily.com, 2026-12-23) und Asbarez (asbarez.am, 2026-12-04), nur als Suchausschnitte gelesen; Wörter der Help:IPA/Armenian (westarmenische Beispiele). Die Eingaben der Beispiele sind mit einer Nachbildung der Tabelle `hyw` berechnet (Längstes-Zeichen-zuerst), nicht mit der Engine; `c'` für ց und `c` für ձ sind in der Nachbildung ergänzt, der Code kennt sie noch nicht (Issue #723). Zeilen mit Satzzeichen sind Annahmen, weil der Code von `hyw` sie noch nicht hat. Die Zeilen 42 und 43 (W11) sind von Hand gerechnet; ihre IPA-Werte und Beispiele sind Annahmen. Nicht gelesen: eurphon.info, languages.fandom.com, weitere Erstquellen.

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | Ա ա | `[ɑ]` | a | `a` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `ahapegumner` → ահաբեկումներ; `hayasdan` → հայաստան; `sar` → սար | Entwurf (2026-12-24) |
| 2 | Բ բ | `[pʰ]` | b | `p` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `peran` → բերան; `lipananehn` → լիբանանէն | Entwurf (2026-12-24) |
| 3 | Գ գ | `[kʰ]` | g | `k` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `karun` → գարուն; `khmpakragan` → խմբագրական | Entwurf (2026-12-24) |
| 4 | Դ դ | `[tʰ]` | d | `t` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `tu` → դու; `yohtuadzner` → յօդուածներ | Entwurf (2026-12-24) |
| 5 | Ե ե | `[ɛ]`, `[jɛ]` | e | `e`, `ye` | - | heute: Schema; keine Kontextregel (E- und O-Laute positionsunabhängig); IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `ergirneru` → երկիրներու; `ahapegumner` → ահաբեկումներ | Entwurf (2026-12-24) |
| 6 | Զ զ | `[z]` | z | `z` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `zart` → զարդ | Entwurf (2026-12-24) |
| 7 | Է է | `[ɛ]` | ē | `eh`, `ē` | - | heute: Schema; keine Kontextregel (E- und O-Laute positionsunabhängig); IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `mehch` → մէջ; `hanrak'ueh` → հանրաքուէ | Entwurf (2026-12-24) |
| 8 | Ը ը | `[ə]` | ə | `e'`, `ë`, `ə` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `ge'` → կը; `e'rin` → ըրին | Entwurf (2026-12-24) |
| 9 | Թ թ | `[tʰ]` | tʿ | `t'`, `th` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `t'ught'` → թուղթ; `t'ramp'i` → թրամփի | Entwurf (2026-12-24) |
| 10 | Ժ ժ | `[ʒ]` | ž | `zh` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `zhamanag` → ժամանակ | Entwurf (2026-12-24) |
| 11 | Ի ի | `[i]` | i | `i` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `irak'i` → իրաքի; `lipananehn` → լիբանանէն | Entwurf (2026-12-24) |
| 12 | Լ լ | `[l]` | l | `l` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `lurer` → լուրեր; `lusin` → լուսին | Entwurf (2026-12-24) |
| 13 | Խ խ | `[χ]` | x | `kh`, `x` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `khmpakragan` → խմբագրական; `khaghogh` → խաղող | Entwurf (2026-12-24) |
| 14 | Ծ ծ | `[d͡z]` | c | `dz` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `dzidzagh` → ծիծաղ; `yohtuadzner` → յօդուածներ | Entwurf (2026-12-24) |
| 15 | Կ կ | `[ɡ]` | k | `g` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `garravarut'iwne'` → կառավարութիւնը; `gadu` → կատու | Entwurf (2026-12-24) |
| 16 | Հ հ | `[h]` | h | `h` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `hayasdan` → հայաստան; `hanrak'ueh` → հանրաքուէ | Entwurf (2026-12-24) |
| 17 | Ձ ձ | `[t͡sʰ]` | j | `ts`, `c` | - | heute: Schema (`ts`); `c` neu nach W10 (bisher ց; Code folgt, Issue #723); IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `tsew` → ձեւ | Entwurf (2026-12-24) |
| 18 | Ղ ղ | `[ʁ]` | ł | `gh` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `gheg` → ղեկ; `khaghogh` → խաղող | Entwurf (2026-12-24) |
| 19 | Ճ ճ | `[d͡ʒ]` | č | `j` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `janj` → ճանճ | Entwurf (2026-12-24) |
| 20 | Մ մ | `[m]` | m | `m` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `mamuli` → մամուլի; `mehch` → մէջ | Entwurf (2026-12-24) |
| 21 | Յ յ | `[j]` | y | `y` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `yaydararut'iwn` → յայտարարութիւն; `yugh` → յուղ | Entwurf (2026-12-24) |
| 22 | Ն ն | `[n]`, `[ŋ]` | n | `n` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `nurr` → նուռ; `lipananehn` → լիբանանէն | Entwurf (2026-12-24) |
| 23 | Շ շ | `[ʃ]` | š | `sh` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `shun` → շուն; `irawabashdbanner` → իրաւապաշտպաններ | Entwurf (2026-12-24) |
| 24 | Ո ո | `[ɔ]` | o | `o` | - | heute: Schema; keine Kontextregel (E- und O-Laute positionsunabhängig); IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `mak'ron` → մաքրոն; `ovgianos` → ովկիանոս | Entwurf (2026-12-24) |
| 25 | Չ չ | `[t͡ʃʰ]` | čʿ | `ch'` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `ch'amich'` → չամիչ | Entwurf (2026-12-24) |
| 26 | Պ պ | `[b]` | p | `b` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `bad` → պատ; `irawabashdbanner` → իրաւապաշտպաններ | Entwurf (2026-12-24) |
| 27 | Ջ ջ | `[t͡ʃʰ]` | ǰ | `ch` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `chur` → ջուր; `mehch` → մէջ | Entwurf (2026-12-24) |
| 28 | Ռ ռ | `[ɾ]` | ṙ | `rr` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `rrump` → ռումբ; `garravarut'iwne'` → կառավարութիւնը | Entwurf (2026-12-24) |
| 29 | Ս ս | `[s]` | s | `s` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `sar` → սար; `hayasdan` → հայաստան | Entwurf (2026-12-24) |
| 30 | Վ վ | `[v]` | v | `v` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `virawor` → վիրաւոր; `ovgianos` → ովկիանոս | Entwurf (2026-12-24) |
| 31 | Տ տ | `[d]` | t | `d` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `dun` → տուն; `hayasdan` → հայաստան | Entwurf (2026-12-24) |
| 32 | Ր ր | `[ɾ]` | r | `r` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `lurer` → լուրեր; `garravarut'iwne'` → կառավարութիւնը | Entwurf (2026-12-24) |
| 33 | Ց ց | `[t͡sʰ]` | cʿ | `ts'`, `c'` | - | heute: Schema (`ts'`, `c`); `c` ergibt nach W10 ձ, ց heißt `ts'` oder `c'` (Code folgt, Issue #723); IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `ts'ul` → ցուլ | bestätigt (Nutzer, W10, 2026-12-23) |
| 34 | Ու ու | `[u]` | u | `u` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `lurer` → լուրեր; `shun` → շուն | Entwurf (2026-12-24) |
| 35 | Փ փ | `[pʰ]` | pʿ | `p'`, `ph` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `p'at'il` → փաթիլ; `t'ramp'i` → թրամփի | Entwurf (2026-12-24) |
| 36 | Ք ք | `[kʰ]` | kʿ | `k'`, `q` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `k'ami` → քամի; `hanrak'ueh` → հանրաքուէ | Entwurf (2026-12-24) |
| 37 | Եւ եւ | `[ɛv]`, `[jɛv]` | ew | - | - | heute: Schema (`e` plus `w`); klassische Rechtschreibung (W2); keine eigene Eingabe `ew` (W8): եւ entsteht aus `e` und `w`; Großform ԵՒ (W9); IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `ew` → եւ; `minch'ew` → մինչեւ | bestätigt (Nutzer, W2 und W8, 2026-12-23) |
| 38 | Օ օ | `[ɔ]` | ō | `oh`, `ô` | - | heute: Schema; keine Kontextregel (E- und O-Laute positionsunabhängig); IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `ohrehnk'` → օրէնք | Entwurf (2026-12-24) |
| 39 | Ֆ ֆ | `[f]` | f | `f` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `fudpol` → ֆուտբոլ | Entwurf (2026-12-24) |
| 40 | Ւ ւ | `[v]` | w | `w` | - | heute: Schema; IPA: Help:IPA/Armenian (westarmenisch); Latein: Zeichenliste `hy` | `virawor` → վիրաւոր; `garravarut'iwne'` → կառավարութիւնը | Entwurf (2026-12-24) |
| 41 | և | `[ɛv]` | ew | `&` | - | heute: Schema (`&`); Großform ԵՒ (W9); IPA: Annahme (ZL-Z4) | `&` → և (Annahme, kein Beleg im Westarmenischen) | Entwurf (2026-12-24) |
| 42 | Էօ էօ | `[œ]` | ö | - | Regeltyp 15 (Großform kontextabhängig, W11, W12) | neu nach W11 (Namen); IPA: Annahme (Quelle nur als Ausschnitt gelesen); Latein: neu | `Özhehni` → Էօժէնի; `ÖZHEHNI` → ԷՕԺԷՆԻ (Annahme) | bestätigt (Nutzer, W11, 2026-12-29) |
| 43 | Իւ իւ | `[ʏ]`, `[ju]` | ü | - | Regeltyp 15 (Großform kontextabhängig, W11, W12) | neu nach W11 (Namen); `iw` ergibt weiterhin իւ; IPA: Annahme (Quelle nur als Ausschnitt gelesen); Latein: neu | `hür` → հիւր; `Ür` → Իւր; `HÜR` → ՀԻՒՐ (Annahme) | bestätigt (Nutzer, W11, 2026-12-29) |
| 44 | ։ | - | - | `.` | - | wie `hy` (A7); Code für `hyw` fehlt noch (Issue #641) | `hayasdan.` → հայաստան։ (Annahme) | Entwurf (2026-12-24) |
| 45 | ՞ | - | - | - | Regeltyp 13 (Intonationszeichen, Eingabe `?`) | wie `hy` (A7, A14); Code fehlt noch (Issue #641) | `lurer?` → լուրե՞ր (Annahme) | Entwurf (2026-12-24) |
| 46 | ՜ | - | - | - | Regeltyp 13 (Intonationszeichen, Eingabe `!`) | wie `hy`; Code fehlt noch (Issue #641) | `lurer!` → լուրե՜ր (Annahme) | Entwurf (2026-12-24) |
| 47 | ՛ | - | - | - | Regeltyp 13 (Intonationszeichen, Eingabe `^`) | wie `hy` (A7); Code fehlt noch (Issue #641) | `lurer^` → լուրե՛ր (Annahme) | Entwurf (2026-12-24) |
| 48 | ՝ | - | - | `;` | - | wie `hy` (A7, A16); Code fehlt noch (Issue #641) | `lurer;` → լուրեր՝ (Annahme) | Entwurf (2026-12-24) |
| 49 | « » | - | - | - | - | Paar über die Kopfzeile Anführungszeichen (AZ4, W15): `"…"` ergibt « » | `"ashkhadank'"` → «աշխատանք» (Aztag, 2026-12-23) | Entwurf (2026-12-24) |
| 50 | … | - | - | `...` | - | heute: drei Punkte ergeben … | `hayasdan...` → հայաստան… (Annahme) | Annahme (2026-12-24) |
| 51 | ֊ | - | - | - | - | wie `hy` (A15), keine Eingabe; das Schema erzeugt das Zeichen nicht | - | Entwurf (2026-12-24) |
| 52 | ՟ | - | - | - | - | wie `hy` (A15), keine Eingabe; das Schema erzeugt das Zeichen nicht | - | Entwurf (2026-12-24) |
| 53 | ՚ | - | - | - | - | wie `hy` (A15), keine Eingabe; das Schema erzeugt das Zeichen nicht | - | Entwurf (2026-12-24) |
| 54 | ․ | - | - | - | - | wie `hy` (A15), keine Eingabe; das Schema erzeugt das Zeichen nicht | - | Entwurf (2026-12-24) |
