# Miao (Pollard): Zeichenliste

Datum: 2026-12-18. Issue: #616. Status: Entwurf. Thema: `miao-pollard.md` (Entscheidungen E1 bis E24). Offene Punkte: `miao-pollard-fragen.md` (F16 bis F18).

Quellen der Zuordnung: hunterwb.com/miao (Tabellen "A-Hmao initial consonants" und "A-Hmao final vowels"), r12a.github.io/scripts/plrd/hmd.html (Stand 28. April 2026, nach Enwall), ru.wikipedia.org (Письмо Полларда, Письменность ахмао), arhiiv.eki.ee/knab/lat/kblhmd2.pdf (Reimliste der lateinischen Schreibung), Enwall Band 2 (Tonpositionen, E17). Quellen der Beispielwörter: en.wikipedia.org (A-Hmao language, Abschnitt Morphologie): bat, box, bux, dent, daib, ent, et, ghob, git, gangt, hxangd, jox, kak, liax, lol, mongl, mongx, nenx, nial, qat, qut, wangs, wil, xed, yenl. Die Pollard-Schreibung aller Beispiele ist aus den Regeln dieser Liste abgeleitet; keine Quelle belegt sie als Text.

## Hinweise

- Reihenfolge der Zeichen in der Ausgabe: Vorgenasalierung, Anlaut, Aspiration, Reim, Tonposition (r12a, Abschnitt Codepoint sequences).
- Eine Silbe ohne Tonbuchstaben gilt als `d` (E16). Die Zeichen der Tonposition sind unsichtbar; der Reim wird dadurch verschoben.
- Die Spalte Regel nennt Beschreibungen statt der Regeltypen von HS-W6 (nicht gelesen).
- Je Zeile steht ein Beispiel statt zwei bis drei (ZL-B10; F18).
- Die Reime Nr. 73 bis 82 sind aus der Reimliste des EKI (`an`, `ing`, `uo`, `ua`, `ui`) oder den Hanyu-Pinyin-Regeln (`ei`, `un`, `uang`, `ou`, `eng`) abgeleitet. Der Reim [z̩] fehlt (F17). Das EKI schreibt [ei] in der einfachen Schreibung als `ai`; `ei` ist hier ein Vorschlag ohne Beleg.
- Die Ausnahme `Ad` im Namen "Ad Hmaob" steht in F1g.

## Fassung 1936 (Standard)

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | 𖼀 (U+16F00) | [p] | `b` | `b` | - | hunterwb, r12a; heute: neu | `bat` ergibt 𖼀𖽔𖾐; `box` ergibt 𖼀𖽙𖾏 | Entwurf (2026-12-18) |
| 2 | 𖼀𖽑 (U+16F00 U+16F51) | [pʰ] | `p` | `p` | Aspiration | hunterwb, r12a; heute: neu, Beispiel Annahme | `pad` ergibt 𖼀𖽑𖽔𖾑 | Annahme (2026-12-18) |
| 3 | 𖽐𖼀 (U+16F50 U+16F00) | [ᵐp] | `nb` | `nb` | Vorgenasalierung | hunterwb, r12a; heute: neu, Beispiel Annahme | `nbad` ergibt 𖽐𖼀𖽔𖾑 | Annahme (2026-12-18) |
| 4 | 𖽐𖼀𖽑 (U+16F50 U+16F00 U+16F51) | [ᵐpʰ] | `np` | `np` | Vorgenasalierung und Aspiration | hunterwb, r12a; heute: neu, Beispiel Annahme | `npad` ergibt 𖽐𖼀𖽑𖽔𖾑 | Annahme (2026-12-18) |
| 5 | 𖼊 (U+16F0A) | [t] | `d` | `d` | - | hunterwb, r12a; heute: neu | `dent` ergibt 𖼊𖽞𖾐; `daib` ergibt 𖼊𖽹𖾐 | Entwurf (2026-12-18) |
| 6 | 𖼊𖽑 (U+16F0A U+16F51) | [tʰ] | `t` | `t` | Aspiration | hunterwb, r12a; heute: neu, Beispiel Annahme | `tad` ergibt 𖼊𖽑𖽔𖾑 | Annahme (2026-12-18) |
| 7 | 𖽐𖼊 (U+16F50 U+16F0A) | [ⁿt] | `nd` | `nd` | Vorgenasalierung | hunterwb, r12a; heute: neu, Beispiel Annahme | `ndad` ergibt 𖽐𖼊𖽔𖾑 | Annahme (2026-12-18) |
| 8 | 𖽐𖼊𖽑 (U+16F50 U+16F0A U+16F51) | [ⁿtʰ] | `nt` | `nt` | Vorgenasalierung und Aspiration | hunterwb, r12a; heute: neu, Beispiel Annahme | `ntad` ergibt 𖽐𖼊𖽑𖽔𖾑 | Annahme (2026-12-18) |
| 9 | 𖼎 (U+16F0E) | [ʈ] | `dr` | `dr` | - | hunterwb, r12a; heute: neu, Beispiel Annahme | `drad` ergibt 𖼎𖽔𖾑 | Annahme (2026-12-18) |
| 10 | 𖼎𖽑 (U+16F0E U+16F51) | [ʈʰ] | `tr` | `tr` | Aspiration | hunterwb, r12a; heute: neu, Beispiel Annahme | `trad` ergibt 𖼎𖽑𖽔𖾑 | Annahme (2026-12-18) |
| 11 | 𖽐𖼎 (U+16F50 U+16F0E) | [ᶯʈ] | `ndr` | `ndr` | Vorgenasalierung | hunterwb, r12a; heute: neu, Beispiel Annahme | `ndrad` ergibt 𖽐𖼎𖽔𖾑 | Annahme (2026-12-18) |
| 12 | 𖽐𖼎𖽑 (U+16F50 U+16F0E U+16F51) | [ᶯʈʰ] | `ntr` | `ntr` | Vorgenasalierung und Aspiration | hunterwb, r12a; heute: neu, Beispiel Annahme | `ntrad` ergibt 𖽐𖼎𖽑𖽔𖾑 | Annahme (2026-12-18) |
| 13 | 𖼞 (U+16F1E) | [k] | `g` | `g` | - | hunterwb, r12a; heute: neu | `gangt` ergibt 𖼞𖽘𖾐; `git` ergibt 𖼞𖽡𖾐 | Entwurf (2026-12-18) |
| 14 | 𖼞𖽑 (U+16F1E U+16F51) | [kʰ] | `k` | `k` | Aspiration | hunterwb, r12a; heute: neu | `kak` ergibt 𖼞𖽑𖽔 | Entwurf (2026-12-18) |
| 15 | 𖽐𖼞 (U+16F50 U+16F1E) | [ᵑk] | `ng` | `ng` | Vorgenasalierung | hunterwb, r12a; heute: neu, Beispiel Annahme | `ngad` ergibt 𖽐𖼞𖽔𖾑 | Annahme (2026-12-18) |
| 16 | 𖽐𖼞𖽑 (U+16F50 U+16F1E U+16F51) | [ᵑkʰ] | `nk` | `nk` | Vorgenasalierung und Aspiration | hunterwb, r12a; heute: neu, Beispiel Annahme | `nkad` ergibt 𖽐𖼞𖽑𖽔𖾑 | Annahme (2026-12-18) |
| 17 | 𖼡 (U+16F21) | [q] | `gh` | `gh` | - | hunterwb, r12a; heute: neu | `ghob` ergibt 𖼡𖽙𖾐 | Entwurf (2026-12-18) |
| 18 | 𖼡𖽑 (U+16F21 U+16F51) | [qʰ] | `kh` | `kh` | Aspiration | hunterwb, r12a; heute: neu, Beispiel Annahme | `khad` ergibt 𖼡𖽑𖽔𖾑 | Annahme (2026-12-18) |
| 19 | 𖽐𖼡 (U+16F50 U+16F21) | [ᶰq] | `ngh` | `ngh` | Vorgenasalierung | hunterwb, r12a; heute: neu, Beispiel Annahme | `nghad` ergibt 𖽐𖼡𖽔𖾑 | Annahme (2026-12-18) |
| 20 | 𖽐𖼡𖽑 (U+16F50 U+16F21 U+16F51) | [ᶰqʰ] | `nkh` | `nkh` | Vorgenasalierung und Aspiration | hunterwb, r12a; heute: neu, Beispiel Annahme | `nkhad` ergibt 𖽐𖼡𖽑𖽔𖾑 | Annahme (2026-12-18) |
| 21 | 𖼷 (U+16F37) | [t͡s] | `z` | `z` | - | hunterwb, r12a; heute: neu, Beispiel Annahme | `zad` ergibt 𖼷𖽔𖾑 | Annahme (2026-12-18) |
| 22 | 𖼷𖽑 (U+16F37 U+16F51) | [t͡sʰ] | `c` | `c` | Aspiration | hunterwb, r12a; heute: neu, Beispiel Annahme | `cad` ergibt 𖼷𖽑𖽔𖾑 | Annahme (2026-12-18) |
| 23 | 𖽐𖼷 (U+16F50 U+16F37) | [ⁿt͡s] | `nz` | `nz` | Vorgenasalierung | hunterwb, r12a; heute: neu, Beispiel Annahme | `nzad` ergibt 𖽐𖼷𖽔𖾑 | Annahme (2026-12-18) |
| 24 | 𖽐𖼷𖽑 (U+16F50 U+16F37 U+16F51) | [ⁿt͡sʰ] | `nc` | `nc` | Vorgenasalierung und Aspiration | hunterwb, r12a; heute: neu, Beispiel Annahme | `ncad` ergibt 𖽐𖼷𖽑𖽔𖾑 | Annahme (2026-12-18) |
| 25 | 𖼮 (U+16F2E) | [ʈ͡ʂ], [t͡ɕ] | `zh` | `zh`, `j` | - | E11, hunterwb, r12a; heute: neu | `jox` ergibt 𖼮𖽙𖾏 | Entwurf (2026-12-18) |
| 26 | 𖼮𖽑 (U+16F2E U+16F51) | [ʈ͡ʂʰ], [t͡ɕʰ] | `ch` | `ch`, `q` | Aspiration | hunterwb, r12a; heute: neu | `qut` ergibt 𖼮𖽑𖽪𖾐; `qat` ergibt 𖼮𖽑𖽔𖾐 | Entwurf (2026-12-18) |
| 27 | 𖽐𖼮 (U+16F50 U+16F2E) | [ᶯʈ͡ʂ], [ᶮt͡ɕ] | `nzh` | `nzh`, `nj` | Vorgenasalierung | hunterwb, r12a; heute: neu, Beispiel Annahme | `nzhad` ergibt 𖽐𖼮𖽔𖾑 | Annahme (2026-12-18) |
| 28 | 𖽐𖼮𖽑 (U+16F50 U+16F2E U+16F51) | [ᶯʈ͡ʂʰ], [ᶮt͡ɕʰ] | `nch` | `nch`, `nq` | Vorgenasalierung und Aspiration | hunterwb, r12a; heute: neu, Beispiel Annahme | `nchad` ergibt 𖽐𖼮𖽑𖽔𖾑 | Annahme (2026-12-18) |
| 29 | 𖼚 (U+16F1A) | [t͡ɬ] | `dl` | `dl` | - | hunterwb, r12a; heute: neu, Beispiel Annahme | `dlad` ergibt 𖼚𖽔𖾑 | Annahme (2026-12-18) |
| 30 | 𖼚𖽑 (U+16F1A U+16F51) | [t͡ɬʰ] | `tl` | `tl` | Aspiration | hunterwb, r12a; heute: neu, Beispiel Annahme | `tlad` ergibt 𖼚𖽑𖽔𖾑 | Annahme (2026-12-18) |
| 31 | 𖽐𖼚 (U+16F50 U+16F1A) | [ⁿt͡ɬ] | `ndl` | `ndl` | Vorgenasalierung | hunterwb, r12a; heute: neu, Beispiel Annahme | `ndlad` ergibt 𖽐𖼚𖽔𖾑 | Annahme (2026-12-18) |
| 32 | 𖽐𖼚𖽑 (U+16F50 U+16F1A U+16F51) | [ⁿt͡ɬʰ] | `ntl` | `ntl` | Vorgenasalierung und Aspiration | hunterwb, r12a; heute: neu, Beispiel Annahme | `ntlad` ergibt 𖽐𖼚𖽑𖽔𖾑 | Annahme (2026-12-18) |
| 33 | 𖼇 (U+16F07) | [f] | `f` | `f` | - | hunterwb, r12a; heute: neu, Beispiel Annahme | `fad` ergibt 𖼇𖽔𖾑 | Annahme (2026-12-18) |
| 34 | 𖼈 (U+16F08) | [v] | `v` | `v` | - | hunterwb, r12a; heute: neu, Beispiel Annahme | `vad` ergibt 𖼈𖽔𖾑 | Annahme (2026-12-18) |
| 35 | 𖼺 (U+16F3A) | [s] | `s` | `s` | - | hunterwb, r12a; heute: neu, Beispiel Annahme | `sad` ergibt 𖼺𖽔𖾑 | Annahme (2026-12-18) |
| 36 | 𖼻 (U+16F3B) | [z] | `r` | `r` | - | E23, hunterwb, r12a; heute: neu, Beispiel Annahme | `rad` ergibt 𖼻𖽔𖾑 | Annahme (2026-12-18) |
| 37 | 𖼵 (U+16F35) | [ʐ] | `rr` | `rr` | - | E23, r12a; heute: neu, Beispiel Annahme | `rrad` ergibt 𖼵𖽔𖾑 | Annahme (2026-12-18) |
| 38 | 𖼳 (U+16F33) | [ʂ], [ɕ] | `sh` | `sh`, `x` | - | hunterwb, r12a; heute: neu | `xed` ergibt 𖼳𖽳𖾑 | Entwurf (2026-12-18) |
| 39 | 𖼽 (U+16F3D) | [ʑ] | `y` | `y` | - | hunterwb, r12a; heute: neu | `yenl` ergibt 𖼽𖽞 | Entwurf (2026-12-18) |
| 40 | 𖼦 (U+16F26) | [h], [x] | `h` | `h`, `hx` | - | E21, r12a; heute: neu | `hxangd` ergibt 𖼦𖽘𖾑 | Entwurf (2026-12-18) |
| 41 | 𖼘 (U+16F18) | [ɬ] | `hl` | `hl` | - | hunterwb, r12a; heute: neu, Beispiel Annahme | `hlad` ergibt 𖼘𖽔𖾑 | Annahme (2026-12-18) |
| 42 | 𖼖 (U+16F16) | [l] | `l` | `l` | - | hunterwb, r12a; heute: neu | `lol` ergibt 𖼖𖽙; `liax` ergibt 𖼖𖽢𖾏 | Entwurf (2026-12-18) |
| 43 | 𖽂 (U+16F42) | [w] | `w` | `w` | - | hunterwb, r12a; heute: neu | `wil` ergibt 𖽂𖽡; `wangs` ergibt 𖽂𖽘 | Entwurf (2026-12-18) |
| 44 | 𖼄 (U+16F04) | [m] | `m` | `m` | - | hunterwb, r12a; heute: neu | `mongl` ergibt 𖼄𖽙𖽾; `mongx` ergibt 𖼄𖽙𖽾𖾏 | Entwurf (2026-12-18) |
| 45 | 𖼄𖽑 (U+16F04 U+16F51) | [m̥] | `hm` | `hm` | Aspiration | hunterwb, r12a; heute: neu, Beispiel Annahme | `hmad` ergibt 𖼄𖽑𖽔𖾑 | Annahme (2026-12-18) |
| 46 | 𖼐 (U+16F10) | [n], [ɳ] | `n` | `n`, `nr` | - | E22, r12a; heute: neu | `nial` ergibt 𖼐𖽢; `nenx` ergibt 𖼐𖽞𖾏 | Entwurf (2026-12-18) |
| 47 | 𖼐𖽑 (U+16F10 U+16F51) | [n̥] | `hn` | `hn` | Aspiration | hunterwb, r12a; heute: neu, Beispiel Annahme | `hnad` ergibt 𖼐𖽑𖽔𖾑 | Annahme (2026-12-18) |
| 48 | 𖼣 (U+16F23) | [ŋ] | `ngg` | `ngg` | - | hunterwb, r12a; heute: neu, Beispiel Annahme | `nggad` ergibt 𖼣𖽔𖾑 | Annahme (2026-12-18) |
| 49 | 𖼣𖽑 (U+16F23 U+16F51) | [ŋ̊] | `hng` | `hng` | Aspiration | hunterwb, r12a; heute: neu, Beispiel Annahme | `hngad` ergibt 𖼣𖽑𖽔𖾑 | Annahme (2026-12-18) |
| 50 | 𖽃 (U+16F43) | [ʔ] | - | - | Silbe ohne Anlaut | hunterwb, r12a; heute: neu | `ent` ergibt 𖽃𖽞𖾐; `et` ergibt 𖽃𖽳𖾐 | Entwurf (2026-12-18) |
| 51 | 𖽔 (U+16F54) | [a] | `a` | `a` | - | hunterwb, r12a; heute: neu | `bat` ergibt 𖼀𖽔𖾐; `qat` ergibt 𖼮𖽑𖽔𖾐 | Entwurf (2026-12-18) |
| 52 | 𖽹 (U+16F79) | [ai] | `ai` | `ai` | - | hunterwb, r12a; heute: neu | `daib` ergibt 𖼊𖽹𖾐 | Entwurf (2026-12-18) |
| 53 | 𖽻 (U+16F7B) | [au] | `ao` | `ao` | - | hunterwb, r12a; heute: neu, Beispiel Annahme | `baod` ergibt 𖼀𖽻𖾑 | Annahme (2026-12-18) |
| 54 | 𖽘 (U+16F58) | [aɯ] | `ang` | `ang` | - | hunterwb, ru.wikipedia (F16); heute: neu | `gangt` ergibt 𖼞𖽘𖾐; `hxangd` ergibt 𖼦𖽘𖾑 | Entwurf (2026-12-18) |
| 55 | 𖽳 (U+16F73) | [ə] | `e` | `e` | - | hunterwb, r12a; heute: neu | `xed` ergibt 𖼳𖽳𖾑 | Entwurf (2026-12-18) |
| 56 | 𖽠 (U+16F60) | [œy] | `eu` | `eu` | - | hunterwb, r12a; heute: neu, Beispiel Annahme | `beud` ergibt 𖼀𖽠𖾑 | Annahme (2026-12-18) |
| 57 | 𖽞 (U+16F5E) | [en] | `en` | `en` | - | hunterwb, r12a; heute: neu | `dent` ergibt 𖼊𖽞𖾐; `nenx` ergibt 𖼐𖽞𖾏 | Entwurf (2026-12-18) |
| 58 | 𖽡 (U+16F61) | [i] | `i` | `i` | - | hunterwb, r12a; heute: neu | `git` ergibt 𖼞𖽡𖾐; `wil` ergibt 𖽂𖽡 | Entwurf (2026-12-18) |
| 59 | 𖽢 (U+16F62) | [ia] | `ia` | `ia` | - | hunterwb, r12a; heute: neu | `nial` ergibt 𖼐𖽢; `liax` ergibt 𖼖𖽢𖾏 | Entwurf (2026-12-18) |
| 60 | 𖽡𖽹 (U+16F61 U+16F79) | [iai] | `iai` | `iai` | Reim aus zwei Zeichen | hunterwb, r12a; heute: neu, Beispiel Annahme | `biaid` ergibt 𖼀𖽡𖽹𖾑 | Annahme (2026-12-18) |
| 61 | 𖽤 (U+16F64) | [iaɯ] | `iang` | `iang` | - | hunterwb, r12a; heute: neu, Beispiel Annahme | `biangd` ergibt 𖼀𖽤𖾑 | Annahme (2026-12-18) |
| 62 | 𖽡𖽻 (U+16F61 U+16F7B) | [iau] | `iao` | `iao` | Reim aus zwei Zeichen | hunterwb, r12a; heute: neu, Beispiel Annahme | `biaod` ergibt 𖼀𖽡𖽻𖾑 | Annahme (2026-12-18) |
| 63 | 𖽡𖽝 (U+16F61 U+16F5D) | [ie] | `ie` | `ie` | Reim aus zwei Zeichen | r12a, ru.wikipedia (F16); heute: neu, Beispiel Annahme | `bied` ergibt 𖼀𖽡𖽝𖾑 | Annahme (2026-12-18) |
| 64 | 𖽡𖽠 (U+16F61 U+16F60) | [iœy] | `ieu` | `ieu` | Reim aus zwei Zeichen | hunterwb, r12a; heute: neu, Beispiel Annahme | `bieud` ergibt 𖼀𖽡𖽠𖾑 | Annahme (2026-12-18) |
| 65 | 𖽡𖽙 (U+16F61 U+16F59) | [io] | `io` | `io` | Reim aus zwei Zeichen | hunterwb, r12a; heute: neu, Beispiel Annahme | `biod` ergibt 𖼀𖽡𖽙𖾑 | Annahme (2026-12-18) |
| 66 | 𖽨 (U+16F68) | [iu] | `iu` | `iu` | - | hunterwb, r12a; heute: neu, Beispiel Annahme | `biud` ergibt 𖼀𖽨𖾑 | Annahme (2026-12-18) |
| 67 | 𖽡𖽜 (U+16F61 U+16F5C) | [iɯ] | `iw` | `iw` | Reim aus zwei Zeichen | hunterwb, r12a; heute: neu, Beispiel Annahme | `biwd` ergibt 𖼀𖽡𖽜𖾑 | Annahme (2026-12-18) |
| 68 | 𖽙 (U+16F59) | [o] | `o` | `o` | - | hunterwb, r12a; heute: neu | `box` ergibt 𖼀𖽙𖾏; `lol` ergibt 𖼖𖽙 | Entwurf (2026-12-18) |
| 69 | 𖽙𖽾 (U+16F59 U+16F7E) | [oŋ] | `ong` | `ong` | Reim aus zwei Zeichen | hunterwb, r12a; heute: neu | `mongl` ergibt 𖼄𖽙𖽾; `mongx` ergibt 𖼄𖽙𖽾𖾏 | Entwurf (2026-12-18) |
| 70 | 𖽪 (U+16F6A) | [u] | `u` | `u` | - | hunterwb, r12a; heute: neu | `bux` ergibt 𖼀𖽪𖾏; `qut` ergibt 𖼮𖽑𖽪𖾐 | Entwurf (2026-12-18) |
| 71 | 𖽜 (U+16F5C) | [ɯ] | `w` | `w` | - | hunterwb, r12a; heute: neu, Beispiel Annahme | `bwd` ergibt 𖼀𖽜𖾑 | Annahme (2026-12-18) |
| 72 | 𖽱 (U+16F71) | [y] | `yu` | `yu` | - | hunterwb, r12a; heute: neu, Beispiel Annahme | `byud` ergibt 𖼀𖽱𖾑 | Annahme (2026-12-18) |
| 73 | 𖽗 (U+16F57) | [an] | `an` | `an` | - | EKI; heute: neu, Beispiel Annahme | `band` ergibt 𖼀𖽗𖾑; `gand` ergibt 𖼞𖽗𖾑 | Annahme (2026-12-18) |
| 74 | 𖽡𖽾 (U+16F61 U+16F7E) | [in] | `ing` | `ing` | Reim aus zwei Zeichen | EKI, hunterwb; heute: neu, Beispiel Annahme | `bingd` ergibt 𖼀𖽡𖽾𖾑; `gingd` ergibt 𖼞𖽡𖽾𖾑 | Annahme (2026-12-18) |
| 75 | 𖽪𖽙 (U+16F6A U+16F59) | [uo] | `uo` | `uo` | Reim aus zwei Zeichen | EKI; heute: neu, Beispiel Annahme | `buod` ergibt 𖼀𖽪𖽙𖾑; `guod` ergibt 𖼞𖽪𖽙𖾑 | Annahme (2026-12-18) |
| 76 | 𖽫 (U+16F6B) | [ua] | `ua` | `ua` | - | EKI; heute: neu, Beispiel Annahme | `buad` ergibt 𖼀𖽫𖾑; `guad` ergibt 𖼞𖽫𖾑 | Annahme (2026-12-18) |
| 77 | 𖽪𖽺 (U+16F6A U+16F7A) | [uei] | `ui` | `ui` | Reim aus zwei Zeichen | EKI, hunterwb; heute: neu, Beispiel Annahme | `buid` ergibt 𖼀𖽪𖽺𖾑; `guid` ergibt 𖼞𖽪𖽺𖾑 | Annahme (2026-12-18) |
| 78 | 𖽺 (U+16F7A) | [ei] | `ei` | `ei` | - | Pinyin-Regel (F17); heute: neu, Beispiel Annahme | `beid` ergibt 𖼀𖽺𖾑; `geid` ergibt 𖼞𖽺𖾑 | Annahme (2026-12-18) |
| 79 | 𖽪𖽽 (U+16F6A U+16F7D) | [un] | `un` | `un` | Reim aus zwei Zeichen | Pinyin-Regel (F17); heute: neu, Beispiel Annahme | `bund` ergibt 𖼀𖽪𖽽𖾑; `gund` ergibt 𖼞𖽪𖽽𖾑 | Annahme (2026-12-18) |
| 80 | 𖽭 (U+16F6D) | [uaŋ] | `uang` | `uang` | - | Pinyin-Regel (F17); heute: neu, Beispiel Annahme | `buangd` ergibt 𖼀𖽭𖾑; `guangd` ergibt 𖼞𖽭𖾑 | Annahme (2026-12-18) |
| 81 | 𖽼 (U+16F7C) | [ou] | `ou` | `ou` | - | Pinyin-Regel (F17); heute: neu, Beispiel Annahme | `boud` ergibt 𖼀𖽼𖾑; `goud` ergibt 𖼞𖽼𖾑 | Annahme (2026-12-18) |
| 82 | 𖽟 (U+16F5F) | [eŋ] | `eng` | `eng` | - | Pinyin-Regel (F17); heute: neu, Beispiel Annahme | `bengd` ergibt 𖼀𖽟𖾑; `gengd` ergibt 𖼞𖽟𖾑 | Annahme (2026-12-18) |
| 83 | 𖾑 (U+16F91, ABOVE) | - | `d` | `d` | Tonposition hinter dem Reim (Kopf) | E17, Enwall, hunterwb; heute: neu | `xed` ergibt 𖼳𖽳𖾑 | Entwurf (2026-12-18) |
| 84 | 𖾐 (U+16F90, TOP RIGHT) | - | `b` | `b`, `t` | Tonposition hinter dem Reim (Schulter) | E17, Enwall, hunterwb; heute: neu | `bat` ergibt 𖼀𖽔𖾐 | Entwurf (2026-12-18) |
| 85 | 𖾏 (U+16F8F, RIGHT) | - | `x` | `x` | Tonposition hinter dem Reim (Taille) | E17, Enwall, hunterwb; heute: neu | `box` ergibt 𖼀𖽙𖾏 | Entwurf (2026-12-18) |
| 86 | - | - | `l` | `l`, `k`, `s`, `f` | Tonposition Grundlinie, keine Ausgabe | E17, Enwall, hunterwb; heute: neu | `lol` ergibt 𖼖𖽙; `kak` ergibt 𖼞𖽑𖽔 | Entwurf (2026-12-18) |
