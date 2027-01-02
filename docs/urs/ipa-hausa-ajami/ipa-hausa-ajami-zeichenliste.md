# Zeichenliste IPA Hausa Ajami (#235)

Stand: 2026-12-05. Status: Entwurf (alle Zeilen). Maßgeblich sind die gültigen Anforderungen und Entscheidungen dieser URS sowie die allgemeinen Regeln in `docs/urs-allgemein/hilfe-und-schema.md`. Abweichungen bestehender Hilfedaten werden als Umsetzungsaufgabe behandelt; sie ändern die Anforderungen nicht. Die Spalte „Arabisch“ und die Angaben „heute“ geben den Stand der Karte `hau` in `src/35g-hausa-ajami.js` (Blob `6250f3c1`) wieder, nicht den von `hau.json`. Spalten nach `docs/urs-allgemein/urs-zeichentabellen.md` (Issue #323); die Spalte Latein entfällt (Z8, Entscheidung des Nutzers vom 2026-12-08, Eintrag in der URS folgt).

## Quellen

- r12a-ha: [r12a, Arabic (Hausa, Warsh Kano) orthography notes](https://r12a.github.io/scripts/arab/ha.html)
- r12a-latn: [r12a, Hausa (boko) orthography notes](https://r12a.github.io/scripts/latn/ha.html), Beispielwörter (nur Suchauszug gelesen)
- Lingocard: [Lingocard, The Hausa Alphabet](https://lingocard.com/hausa-alphabet), Beispielwort je Buchstabe (Seite gelesen; nicht redaktionell geprüft)
- Test: `tests/hausa.test.js` (Eingabe und erwartete Ausgabe stehen im Test; die Engine wurde nicht ausgeführt)

Die Ausgaben bei „Lingocard“ und „r12a-latn“ hat Perplexity mit einem Nachbau von `haWord` und `convertHausa` berechnet, nicht mit der Engine. Der Nachbau liefert die zwölf Testfälle aus `tests/hausa.test.js` gleich. Bei „Test“ stammt die Ausgabe aus dem Test.

## Zeichen

| Nr. | Arabisch | IPA | Eingabevorschlag | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|
| 1 | ب | [b] | `b` | heute `b` → ب; r12a-ha | `baba` → بَبَ (Lingocard) | Entwurf (2026-12-05) |
| 2 | ݑ | [ɓ] | `ɓ`, `b'` | heute `ɓ`, `b'` → ݑ; Warsh-Form, Hafs nutzt ٻ; r12a-ha | `ɓera` → ݑٜرَ (Lingocard); `raɓa` → رَݑَ (r12a-latn) | Entwurf (2026-12-05) |
| 3 | ت | [t] | `t` | heute `t` → ت; r12a-ha | `tauraro` → تَوْرَرُ (Lingocard) | Entwurf (2026-12-05) |
| 4 | د | [d] | `d` | heute `d` → د; r12a-ha | `dare` → دَرٜ (Lingocard); `tsada` → ڟَدَ (Test) | Entwurf (2026-12-05) |
| 5 | ط | [ɗ] | `ɗ`, `d'` | heute `ɗ`, `d'` → ط; gelegentlich auch د; r12a-ha | `ɗan` → طَࢽْ (Test); `ɗaya` → طَیَ (r12a-latn) | Entwurf (2026-12-05) |
| 6 | ث | [t͡ʃ] | `c` | heute `c` → ث; r12a-ha | `ciki` → ثِکِ (Lingocard) | Entwurf (2026-12-05) |
| 7 | ج | [d͡ʒ] | `j` | heute `j` → ج; r12a-ha | `jaki` → جَکِ (Lingocard) | Entwurf (2026-12-05) |
| 8 | ک | [k] | `k` | heute `k` → ک; r12a-ha | `kare` → کَرٜ (Lingocard); `kai` → کَیْ (Test) | Entwurf (2026-12-05) |
| 9 | ࢼ | [kʼ] | `ƙ`, `k'` | heute `ƙ`, `k'` → ࢼ; Warsh-Form, Hafs nutzt ق; r12a-ha | `ƙasa` → ࢼَسَ (Test); `ƙofa` → ࢼُࢻَ (Lingocard) | Entwurf (2026-12-05) |
| 10 | غ | [ɡ] | `g` | heute `g` → غ; r12a-ha | `gida` → غِدَ (Lingocard); `shiga` → شِغَ (Test) | Entwurf (2026-12-05) |
| 11 | ع | [ʔ] | `ʼ`, `'` | heute `ʼ`, `'` → ع; r12a-ha | `sa'a` → سَعَ (Lingocard) | Entwurf (2026-12-05) |
| 12 | ࢻ | [f~ɸ] | `f` | heute `f` → ࢻ; Warsh-Form, Hafs nutzt ف; r12a-ha | `fure` → ࢻُرٜ (Lingocard) | Entwurf (2026-12-05) |
| 13 | س | [s] | `s` | heute `s` → س; r12a-ha | `sabo` → سَبُ (Lingocard) | Entwurf (2026-12-05) |
| 14 | ز | [z] | `z` | heute `z` → ز; r12a-ha | `zuciya` → زُثِیَ (Lingocard) | Entwurf (2026-12-05) |
| 15 | ح | [h] | `h` | heute `h` → ح; bei Koranischen Namen oft ه; r12a-ha | `hausa` → حَوْسَ (Test); `hannu` → حَࢽُّ (Lingocard) | Entwurf (2026-12-05) |
| 16 | م | [m] | `m` | heute `m` → م; r12a-ha | `mace` → مَثٜ (Lingocard) | Entwurf (2026-12-05) |
| 17 | ࢽ | [n] | `n` | heute `n` → ࢽ; Warsh-Form, Hafs nutzt ن; r12a-ha | `nama` → ࢽَمَ (Lingocard) | Entwurf (2026-12-05) |
| 18 | و | [w] | `w` | heute `w` → و; r12a-ha | `wuta` → وُتَ (Lingocard) | Entwurf (2026-12-05) |
| 19 | ر | [ɾ] [ɽ] | `r` | heute `r` → ر; r12a-ha | `rana` → رَࢽَ (Lingocard) | Entwurf (2026-12-05) |
| 20 | ل | [l] | `l` | heute `l` → ل; r12a-ha | `lokaci` → لُکَثِ (Lingocard) | Entwurf (2026-12-05) |
| 21 | ی | [j] | `y` | heute `y` → ی; r12a-ha | `yara` → یَرَ (Lingocard) | Entwurf (2026-12-05) |
| 22 | ۑ | [ʔʲ] | `ƴ`, `'y` | heute `ƴ`, `'y` → ۑ; IPA-Notation uneinheitlich (ʔʲ, j̰); r12a-ha | `ƴa` → ۑَ (Test); `'ya` → ۑَ (Lingocard) | Entwurf (2026-12-05) |
| 23 | ش | [ʃ] | `sh` | heute `sh` → ش; r12a-ha | `shiga` → شِغَ (Test); `shuɗi` → شُطِ (Lingocard) | Entwurf (2026-12-05) |
| 24 | ڟ | [sʼ~t͡sʼ] | `ts` | heute `ts` → ڟ; Kano-Dialekt t͡sʼ, sonst sʼ; r12a-ha | `tsada` → ڟَدَ (Test); `tsuntsu` → ڟُࢽْڟُ (Lingocard) | Entwurf (2026-12-05) |
| 25 | ݣ | [kʷ] [kʲ] | `kw` | heute `kw` → ݣ; wenig belegt, meist ungeschrieben; r12a-ha | `kwai` → ݣَیْ (Lingocard) | Entwurf (2026-12-05) |
| 26 | ࣃ | [ɡʷ] [ɡʲ] | `gw` | heute `gw` → ࣃ; wenig belegt, meist ungeschrieben; r12a-ha | `gwani` → ࣃَࢽِ (Lingocard) | Entwurf (2026-12-05) |
| 27 | ࣄ | [kʷʼ] [kʲʼ] | `ƙw`, `k'w` | heute `ƙw`, `k'w` → ࣄ; wenig belegt, meist ungeschrieben; r12a-ha | `ƙwarya` → ࣄَرْیَ (Lingocard) | Entwurf (2026-12-05) |
| 28 | ◌َ | [a~ɐ~ə] | `a` | heute `a` → U+064E; r12a-ha | `allo` → اَلُّ (Lingocard) | Entwurf (2026-12-05) |
| 29 | ◌ٜ | [e] | `e` | heute `e` → U+065C; r12a-ha | `ee` → اٜی (Lingocard) | Entwurf (2026-12-05) |
| 30 | ◌ِ | [i~ɪ~ɨ] | `i` | heute `i` → U+0650; r12a-ha | `ido` → اِدُ (Lingocard) | Entwurf (2026-12-05) |
| 31 | ◌ُ | [o] | `o` | heute `o` → U+064F; gleiches Zeichen wie `u`; Beispiel ist ein Lehnwort; r12a-ha | `ofis` → اُࢻِسْ (Lingocard) | Entwurf (2026-12-05) |
| 32 | ◌ُ | [u~ʊ~ʉ] | `u` | heute `u` → U+064F; gleiches Zeichen wie `o`; r12a-ha | `uwa` → اُوَ (Lingocard) | Entwurf (2026-12-05) |
