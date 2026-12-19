# Armenisch (Ostarmenisch, reformiert): Zeichenliste

Stand: 2026-12-19. Status: Entwurf. Issue: #633. Meilenstein: 1.8.8. Thema: `docs/urs/armenisch/armenisch.md`. Schema-Id: `hy`.

Quelle dieser Fassung: das Schema `hy` (`src/00b-kartvelian-armenian.js`, Blob `461a9480`), die Nachbearbeitung `src/48-punctuation.js` (Blob `42e74fe7`) und die Entscheidungen A4 bis A8 in `armenisch.md`. Die Spalte IPA folgt A6 (Wikipedia, Help:IPA/Armenian, ostarmenisch; Ausschnitt gelesen, abgerufen 2026-12-19); der Wert von և stammt aus Wikipedia, Yew (letter). Latein: Wiktionary, Appendix:Armenian script (2025-09-09; Ausschnitt). Die Beispiele (ZL-B11) sind echte Wörter von Nachrichtenseiten: Azatutyun (azatutyun.am, Meldungen vom 2026-12-14 bis 2026-12-18) und Armenpress (armenpress.am/hy, 2026-12-18), beide nur als Suchausschnitte gelesen. Beispiele für ւ: fsymbols.com und de.wikipedia (Rechtschreibreform), klassische Schreibung. Weitere Quellen der Satzzeichen: kactyl.com (2026-09-29), LernLaterne und hayoclezugrakanutyun.wordpress.com (2021-03-03). Die Ausgaben sind mit einer Nachbildung des Codes von `main` berechnet (`src/49-generic.js`, `src/48-punctuation.js`; Hilfsfunktionen angenommen), nicht mit der Engine. Die Zeilen mit `^` und `;` sind von Hand gerechnet, weil A7 sie noch nicht im Code hat. Nicht gelesen: eurphon.info und languages.fandom.com.

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | Ա ա | `[ɑ]` | a | `a` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `masin` → մասին; `ays` → այս; `mard` → մարդ | Entwurf (2026-12-19) |
| 2 | Բ բ | `[b]` | b | `b` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `baci` → բացի; `shabath` → շաբաթ; `bardzr` → բարձր | Entwurf (2026-12-19) |
| 3 | Գ գ | `[ɡ]` | g | `g` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `angam` → անգամ; `gnum` → գնում; `go+h` → գոհ | Entwurf (2026-12-19) |
| 4 | Դ դ | `[d]` | d | `d` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `dem` → դեմ; `mard` → մարդ; `dram` → դրամ | Entwurf (2026-12-19) |
| 5 | Ե ե | `[ɛ]`, `[jɛ]` | e | `e` | - | heute: Schema; IPA: A6; Latein: Wiktionary; [jɛ] am Wortanfang (Help:IPA/Armenian) | `heto` → հետո; `teghi` → տեղի; `mek` → մեկ | Entwurf (2026-12-19) |
| 6 | Զ զ | `[z]` | z | `z` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `mez` → մեզ; `uzum` → ուզում; `nvazum` → նվազում | Entwurf (2026-12-19) |
| 7 | Է է | `[ɛ]` | ē | `eh` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `ehin` → էին; `ehlektramobilneri` → էլեկտրամոբիլների; `Ehdgar` → Էդգար | Entwurf (2026-12-19) |
| 8 | Ը ը | `[ə]` | ə | `e'`, `ə` | - | heute: Schema; IPA: A6; Latein: Wiktionary; `e'` und `ə` ergeben beide ը | `harce'` → հարցը; `berre'` → բեռը; `meke'` → մեկը | Entwurf (2026-12-19) |
| 9 | Թ թ | `[tʰ]` | tʿ | `th` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `thuyl` → թույլ; `thogh` → թող; `shabath` → շաբաթ | Entwurf (2026-12-19) |
| 10 | Ժ ժ | `[ʒ]` | ž | `zh` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `uzhi` → ուժի; `zhamanak` → ժամանակ; `ayzhm` → այժմ | Entwurf (2026-12-19) |
| 11 | Ի ի | `[i]` | i | `i` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `talis` → տալիս; `masin` → մասին; `teghi` → տեղի | Entwurf (2026-12-19) |
| 12 | Լ լ | `[l]` | l | `l` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `thuyl` → թույլ; `lav` → լավ; `talis` → տալիս | Entwurf (2026-12-19) |
| 13 | Խ խ | `[χ]` | x | `x`, `kh` | - | heute: Schema; IPA: A6; Latein: Wiktionary; `x` und `kh` ergeben beide խ | `xaghagh` → խաղաղ; `xosqe'` → խոսքը; `xndire'` → խնդիրը | Entwurf (2026-12-19) |
| 14 | Ծ ծ | `[t͡s]` | c | `ts` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `catsr` → ցածր; `amenamets` → ամենամեծ; `katarats` → կատարած | Entwurf (2026-12-19) |
| 15 | Կ կ | `[k]` | k | `k` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `mek` → մեկ; `karogh` → կարող; `petakan` → պետական | Entwurf (2026-12-19) |
| 16 | Հ հ | `[h]` | h | `h` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `heto` → հետո; `hamar` → համար; `hima` → հիմա | Entwurf (2026-12-19) |
| 17 | Ձ ձ | `[d͡z]` | j | `dz` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `dzaynere'` → ձայները; `bardzr` → բարձր; `arrandzin` → առանձին | Entwurf (2026-12-19) |
| 18 | Ղ ղ | `[ʁ]` | ł | `gh` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `xaghagh` → խաղաղ; `teghi` → տեղի; `eghel` → եղել | Entwurf (2026-12-19) |
| 19 | Ճ ճ | `[t͡ʃ]` | č | `tch` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `gnatchi` → գնաճի; `astitchane'` → աստիճանը; `atche'` → աճը | Entwurf (2026-12-19) |
| 20 | Մ մ | `[m]` | m | `m` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `masin` → մասին; `dram` → դրամ; `hima` → հիմա | Entwurf (2026-12-19) |
| 21 | Յ յ | `[j]` | y | `y` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `ays` → այս; `ayn` → այն; `thuyl` → թույլ | Entwurf (2026-12-19) |
| 22 | Ն ն | `[n]`, `[ŋ]` | n | `n` | - | heute: Schema; IPA: A6; Latein: Wiktionary; [ŋ] in մենք (Help:IPA/Armenian) | `nor` → նոր; `masin` → մասին; `ayn` → այն | Entwurf (2026-12-19) |
| 23 | Շ շ | `[ʃ]` | š | `sh` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `shat` → շատ; `shabath` → շաբաթ; `shurj` → շուրջ | Entwurf (2026-12-19) |
| 24 | Ո ո | `[ɔ]`, `[vɔ]` | o | `o` | - | heute: Schema; IPA: A6; Latein: Wiktionary; [vɔ] am Wortanfang (Help:IPA/Armenian) | `nor` → նոր; `heto` → հետո; `chors` → չորս | Entwurf (2026-12-19) |
| 25 | Չ չ | `[t͡ʃʰ]` | čʿ | `ch` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `chors` → չորս; `chen` → չեն; `inche'` → ինչը | Entwurf (2026-12-19) |
| 26 | Պ պ | `[p]` | p | `p` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `petq` → պետք; `piti` → պիտի; `pashton` → պաշտոն | Entwurf (2026-12-19) |
| 27 | Ջ ջ | `[d͡ʒ]` | ǰ | `j` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `mijew` → միջև; `arraj` → առաջ; `mej` → մեջ | Entwurf (2026-12-19) |
| 28 | Ռ ռ | `[r]` | ṙ | `rr` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `arraj` → առաջ; `berre'` → բեռը; `rruseren` → ռուսերեն | Entwurf (2026-12-19) |
| 29 | Ս ս | `[s]` | s | `s` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `ays` → այս; `e'st` → ըստ; `chors` → չորս | Entwurf (2026-12-19) |
| 30 | Վ վ | `[v]` | v | `v` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `lav` → լավ; `tarva` → տարվա; `veranal` → վերանալ | Entwurf (2026-12-19) |
| 31 | Տ տ | `[t]` | t | `t` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `talis` → տալիս; `tari` → տարի; `heto` → հետո | Entwurf (2026-12-19) |
| 32 | Ր ր | `[ɹ~ɻ~ɾ]` | r | `r` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `nor` → նոր; `mard` → մարդ; `tari` → տարի | Entwurf (2026-12-19) |
| 33 | Ց ց | `[t͡sʰ]` | cʿ | `c` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `catsr` → ցածր; `baci` → բացի; `harce'` → հարցը | Entwurf (2026-12-19) |
| 34 | Ու ու | `[u]` | u | `u` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `uzhi` → ուժի; `uzum` → ուզում; `utenq` → ուտենք | Entwurf (2026-12-19) |
| 35 | Փ փ | `[pʰ]` | pʿ | `ph` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `phakenq` → փակենք; `phoxvel` → փոխվել; `chaphelu` → չափելու | Entwurf (2026-12-19) |
| 36 | Ք ք | `[kʰ]` | kʿ | `q` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `qnnel` → քննել; `menq` → մենք; `enq` → ենք | Entwurf (2026-12-19) |
| 37 | և (Groß: Եվ, in Großschrift ԵՎ) | `[ɛv]`, `[jɛv]` | ew | `ew` | Großschreibung (A8, noch nicht im Code) | heute: Schema; heute `Ew` → ԵՒ (A8 fordert Եվ); IPA: A6 (Wikipedia, Yew (letter)); Latein: Wiktionary | `mijew` → միջև; `minchew` → մինչև; `naew` → նաև | Entwurf (2026-12-19) |
| 38 | Օ օ | `[ɔ]` | ō | `oh` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `ohre'` → օրը; `aysohr` → այսօր; `ohrenq` → օրենք | Entwurf (2026-12-19) |
| 39 | Ֆ ֆ | `[f]` | f | `f` | - | heute: Schema; IPA: A6; Latein: Wiktionary | `fonin` → ֆոնին; `franseren` → ֆրանսերեն | Entwurf (2026-12-19) |
| 40 | Ւ ւ | `[v]` | w | `w` | - | heute: Schema; Bestandseingabe nach A4 (reformiert nur in ու und և); IPA: Help:IPA/Armenian (վ, ւ); Latein: Wiktionary | `aweli` → աւելի (klassisch; fsymbols.com); `E+wropa` → Եւրոպա (klassisch; de.wikipedia, Rechtschreibreform 1922–1924) | Annahme (2026-12-19) |
| 41 | ։ | - | - | `.` | - | heute: `.` ergibt ։, außer zwischen Ziffern (`src/48-punctuation.js`); Quelle: Wikipedia, Armenian alphabet (verjaket) | `hima.` → հիմա։; `dram.` → դրամ։ | Entwurf (2026-12-19) |
| 42 | ՞ | - | - | `?` | Intonationszeichen auf dem Vokal (neuer Regeltyp, offen) | heute: `?` hinter einem armenischen Wort setzt ՞ auf den letzten Vokal. Abweichung: Bei ու setzt der Code das Zeichen hinter ւ (դու՞), die Quellen hinter ո (դո՞ւ; LernLaterne, Azatutyun) | `ov?` → ո՞վ; `orqa?n` → որքա՞ն; `e'ntruthyu?n` → ընտրությու՞ն (Quelle: ընտրությո՞ւն) | Entwurf (2026-12-19) |
| 43 | ՜ | - | - | `!` | Intonationszeichen auf dem Vokal (neuer Regeltyp, offen) | heute: `!` hinter einem armenischen Wort setzt ՜ auf den letzten Vokal; bei ու wie ՞ | `vay!` → վա՜յ; `mard!` → մա՜րդ | Annahme (2026-12-19) |
| 44 | ՛ | - | - | `^` | Intonationszeichen auf dem Vokal (neuer Regeltyp, offen) | A7: neu, nicht im Code; wie `?` auf dem letzten Vokal | `apres^` → ապրե՛ս (kactyl.com, 2026-09-29); `ari^` → արի՛ (LernLaterne) | Entwurf (2026-12-19) |
| 45 | ՝ | - | - | `;` | - | A7: neu, nicht im Code; steht direkt hinter dem Wort (hayoclezugrakanutyun.wordpress.com, 2021-03-03) | `asac; chem ga` → ասաց՝ չեմ գա; `ayspisov;` → այսպիսով՝ | Entwurf (2026-12-19) |
| 46 | « | - | - | `"` | Paarung der Anführungszeichen (Nachbearbeitung) | heute: ein Paar ASCII-Anführungszeichen ergibt « » | `"Uzhegh Hayastani"` → «Ուժեղ Հայաստանի» (Azatutyun, 2026-12-18) | Entwurf (2026-12-19) |
| 47 | » | - | - | `"` | Paarung der Anführungszeichen (Nachbearbeitung) | heute: wie « | `"Uzhegh Hayastani"` → «Ուժեղ Հայաստանի» (Azatutyun, 2026-12-18) | Entwurf (2026-12-19) |
| 48 | … | - | - | `...` | - | heute: drei Punkte ergeben … | `heto...` → հետո… | Annahme (2026-12-19) |
| 49 | ֊ | - | - | - | - | Yentamna (Armenischer Bindestrich), U+058A; das Schema erzeugt das Zeichen nicht; Eingabe offen (A7) | - | Entwurf (2026-12-19) |
| 50 | ՟ | - | - | - | - | Abkürzungszeichen, U+055F; das Schema erzeugt das Zeichen nicht; Eingabe offen (A7) | - | Entwurf (2026-12-19) |
| 51 | ՚ | - | - | - | - | Apostroph, U+055A; das Schema erzeugt das Zeichen nicht; Eingabe offen (A7) | - | Entwurf (2026-12-19) |
| 52 | ․ | - | - | - | - | Mittelpunkt, U+2024 (Annahme); das Schema erzeugt das Zeichen nicht; Eingabe offen (A7) | - | Entwurf (2026-12-19) |
