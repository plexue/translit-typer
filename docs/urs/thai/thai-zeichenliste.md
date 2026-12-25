# Thai, Zeichenliste Paiboon-Rota (`th`, Stand 2026-12-25, Entwurf)

Grundlage der Eingabe ist Paiboon, nicht ISO 11940. Das Schema `th` hat das Label "Thai (Paiboon-Rota)" (thai.md E74, E78); das Wörterbuch (Stufe 2) ist über einen Schalter zuschaltbar, Standard "an" (E79). Diese Liste beschreibt die Silbenregeln und die Zeichen. Status: Entwurf, alle Eingaben sind Vorschläge. Issue #366, Meilenstein 1.8.8; Umbau zu Paiboon-Rota: Issue #813.
Quellen: Wiktionary "Thai romanization" (Paiboon-Werte, Tonklassen, Tontabelle), vollständig gelesen am 2026-12-09. Paiboon Publishing (Primärquelle): nicht gelesen und nicht verwendet; die Paiboon-Werte stammen aus Wiktionary (thai.md E18). Das Wiktionary-Feld Paiboon ist eine Mischform aus Paiboon und Paiboon+ (bestätigt, thai.md E20, thai-fragen.md Frage 13). Die Reihenfolge beim Durchzählen der Anlaute ist eine Annahme (geschätzte Häufigkeit, nicht belegt); die der Auslaute k, t, p, n, m, ng, j ist gemessen (thai.md E16). Die Fassung mit ISO 11940 steht im Commit c3ef1fb9 dieses Branches.

## Durchzählen
Das Zählzeichen steht direkt hinter der Grundeingabe: ohne Zeichen gilt der erste Buchstabe, jedes Zählzeichen schaltet zur nächsten Variante weiter, nach der letzten wieder zur ersten (bestätigt 2026-12-10, thai.md E23); ein Kleinbuchstabe dreht durch alle Varianten, ein Großbuchstabe durch die der hohen Klasse. Zählzeichen: # (bestätigt 2026-12-10, thai.md E13). Silbentrenner ist - (bestätigt 2026-12-09, thai.md E1). Der Ton wird aus Klasse, Silbentyp und Ton berechnet; die Klasse ergibt sich aus dem gewählten Buchstaben; ein Kleinbuchstabe ohne # kann bei nicht schreibbarem Ton die Klasse wechseln (E28). Alternativ wählt ein Großbuchstabe am Silbenanfang die hohe Klasse (bestätigt 2026-12-09, thai.md E6).

## Konsonanten im Anlaut (Z8, thai.md E22)
Quellen (Lesestand 2026-12-10): Wiktionary "Thai romanization" (Klassen, Paiboon-Werte), vollständig; Wiktionary "Appendix:Thai script" (IPA, Buchstabennamen), vollständig; Wikipedia "Thai script", Ausschnitt; Omniglot, vollständig; [Fandom (en)](https://laskon.fandom.com/wiki/Thai_language), Ausschnitt; [EURPhon (en)](https://eurphon.info/languages/html?lang_id=382), nur Kopfzeile. Beispiele: "Name" = Wort aus dem Namen des Buchstabens im Appendix, "Annahme" = aus den Regeln abgeleitet, nicht aus einer Quelle belegt. Eingabe: Die hohe Klasse wählt wahlweise ein Großbuchstabe (E6) oder die Zählung mit #; die Zählung nach einem Großbuchstaben ist bei ฃ und ฐ eine Annahme. Die Reihenfolge beim Durchzählen (Annahme, siehe oben) gilt unverändert.

| Nr. | Thai | IPA | Eingabe | Begründung | Beispiel (Eingabe → Thai) | Status |
|---|---|---|---|---|---|---|
| 1 | ก | k | `g` | mittel; Paiboon g | `gai2` → ไก่ (Name); `gaa` → กา, `gin` → กิน (Annahme) | Entwurf (2026-12-10) |
| 2 | ข | kʰ | `K` oder `k#` | hoch; Paiboon k | `Kai2` → ไข่ (Name); `Kaao` → ขาว (Annahme) | Entwurf (2026-12-10) |
| 3 | ฃ | kʰ | `K#` oder `k####` | hoch, veraltet; Paiboon k; Zählung nach Großbuchstabe: Annahme | `k####` → ฃ (Annahme, kein Wort) | Entwurf (2026-12-10) |
| 4 | ค | kʰ | `k` | tief; Paiboon k | `kon` → คน (Wort aus dem Namen von ฅ); `kaa` → คา (Annahme) | Entwurf (2026-12-10) |
| 5 | ฅ | kʰ | `k###` | tief, veraltet; Paiboon k | `k###` → ฅ (Annahme, kein Wort) | Entwurf (2026-12-10) |
| 6 | ฆ | kʰ | `k##` | tief; Paiboon k | `ra-k##ang` → ระฆัง (Name); `k##aa3` → ฆ่า (Annahme) | Entwurf (2026-12-10) |
| 7 | ง | ŋ | `ng` | tief; Paiboon ng | `nguu` → งู (Name); `ngaan` → งาน, `ngaai3` → ง่าย (Annahme) | Entwurf (2026-12-10) |
| 8 | จ | tɕ | `j` | mittel; Paiboon j | `jaan` → จาน (Name); `jon` → จน, `jin` → จิน (Annahme) | Entwurf (2026-12-10) |
| 9 | ฉ | tɕʰ | `Ch` oder `ch#` | hoch; Paiboon ch | `ch#ing2` → ฉิ่ง (Name); `ch#an` → ฉัน (Annahme) | Entwurf (2026-12-10) |
| 10 | ช | tɕʰ | `ch` | tief; Paiboon ch | `chaang4` → ช้าง (Name); `chaai` → ชาย, `chon` → ชน (Annahme) | Entwurf (2026-12-10) |
| 11 | ซ | s | `s###` | tief; Paiboon s | `s###oo3` → โซ่ (Name); `s###ii` → ซี, `s###up` → ซุป (Annahme) | Entwurf (2026-12-10) |
| 12 | ฌ | tɕʰ | `ch##` | tief; Paiboon ch | `ch##eer` → เฌอ (Name) | Entwurf (2026-12-10) |
| 13 | ญ | j | `y#` | tief; Paiboon y; mit ห davor `Y#` (E6) | `Y#ing` → หญิง (Name); `Y#aa3` → หญ้า (Annahme) | Entwurf (2026-12-10) |
| 14 | ฎ | d | `d#` | mittel; Paiboon d | `cha-d#aa` → ชฎา (Name); `d#ii-gaa` → ฎีกา (Annahme) | Entwurf (2026-12-10) |
| 15 | ฏ | t | `dt#` | mittel; Paiboon dt | `bpa-dt#ak` → ปฏัก (Name); `bpa-dt#i-tin` → ปฏิทิน (Annahme) | Entwurf (2026-12-10) |
| 16 | ฐ | tʰ | `T#` oder `t####` | hoch; Paiboon t; Zählung nach Großbuchstabe: Annahme | `t####aan` → ฐาน (Name); `t####aa-na` → ฐานะ (Annahme) | Entwurf (2026-12-10) |
| 17 | ฑ | tʰ | `t###` | tief; Paiboon t; Quellen uneinig, Wikipedia und eine Fandom-Seite nennen auch [d] | `mon###-t###oo` → มณโฑ (Name, Eingabe Annahme); `t###` → ฑ (Annahme) | Entwurf (2026-12-10) |
| 18 | ฒ | tʰ | `t#####` | tief; Paiboon t | `p#uu3-t#####ao3` → ผู้เฒ่า (Name, Eingabe Annahme); `t#####ao3` → เฒ่า (Annahme) | Entwurf (2026-12-10) |
| 19 | ณ | n | `n#` | tief; Paiboon n | `n#een#` → เณร (Name, Eingabe Annahme); `n#a` → ณ (Annahme) | Entwurf (2026-12-10) |
| 20 | ด | d | `d` | mittel; Paiboon d | `dek` → เด็ก (Name); `daa` → ดา, `dii` → ดี (Annahme) | Entwurf (2026-12-10) |
| 21 | ต | t | `dt` | mittel; Paiboon dt | `dtao2` → เต่า (Name); `dtaa` → ตา, `dtii` → ตี (Annahme) | Entwurf (2026-12-10) |
| 22 | ถ | tʰ | `T` oder `t#` | hoch; Paiboon t | `t#ung` → ถุง (Name); `t#ai` → ไถ (Annahme) | Entwurf (2026-12-10) |
| 23 | ท | tʰ | `t` | tief; Paiboon t | `taan` → ทาน, `tii` → ที, `taa` → ทา (Annahme) | Entwurf (2026-12-10) |
| 24 | ธ | tʰ | `t##` | tief; Paiboon t | `t##ong` → ธง (Name) | Entwurf (2026-12-10) |
| 25 | น | n | `n` | tief; Paiboon n; mit ห davor `N` (E6) | `Nuu` → หนู (Name); `naa` → นา, `nam4` → น้ำ (Annahme) | Entwurf (2026-12-10) |
| 26 | บ | b | `b` | mittel; Paiboon b | `baan3` → บ้าน, `bin` → บิน, `bun##` → บุญ (Annahme) | Entwurf (2026-12-10) |
| 27 | ป | p | `bp` | mittel; Paiboon bp | `bpai` → ไป, `bpaa2` → ป่า, `bpii` → ปี (Annahme) | Entwurf (2026-12-10) |
| 28 | ผ | pʰ | `P` oder `p#` | hoch; Paiboon p | `p#eung3` → ผึ้ง (Name); `p#aa3` → ผ้า, `p#ai2` → ไผ่ (Annahme) | Entwurf (2026-12-10) |
| 29 | ฝ | f | `F` oder `f#` | hoch; Paiboon f | `f#aa` → ฝา (Name); `f#on` → ฝน, `f#aai` → ฝาย (Annahme) | Entwurf (2026-12-10) |
| 30 | พ | pʰ | `p` | tief; Paiboon p | `paan` → พาน (Name); `pii3` → พี่, `pan` → พัน (Annahme) | Entwurf (2026-12-10) |
| 31 | ฟ | f | `f` | tief; Paiboon f | `fan` → ฟัน (Name); `fai` → ไฟ (Annahme) | Entwurf (2026-12-10) |
| 32 | ภ | pʰ | `p##` | tief; Paiboon p | `Sam-p##ao` → สำเภา (Name); `p##aa-s##aa` → ภาษา (Annahme) | Entwurf (2026-12-10) |
| 33 | ม | m | `m` | tief; Paiboon m; mit ห davor `M` (E6) | `maa4` → ม้า (Name); `maa` → มา, `mii` → มี (Annahme) | Entwurf (2026-12-10) |
| 34 | ย | j | `y` | tief; Paiboon y; mit ห davor `Y` (E6) | `yaa` → ยา, `yaak` → ยาก, `yaai` → ยาย (Annahme) | Entwurf (2026-12-10) |
| 35 | ร | r | `r` | tief; Paiboon r; mit ห davor `R` (E6) | `reeua` → เรือ (Name); `riian` → เรียน, `raan4` → ร้าน (Annahme) | Entwurf (2026-12-10) |
| 36 | ล | l | `l` | tief; Paiboon l; mit ห davor `L` (E6) | `ling` → ลิง (Name); `laa` → ลา, `lek` → เล็ก (Annahme) | Entwurf (2026-12-10) |
| 37 | ว | w | `w` | tief; Paiboon w; mit ห davor `W` (E6) | `Wään` → แหวน (Name); `wan` → วัน, `wai` → ไว (Annahme) | Entwurf (2026-12-10) |
| 38 | ศ | s | `S#` oder `s#` | hoch; Paiboon s; gleiche Zählung wie klein | `s#aa-laa` → ศาลา (Name); `s#oork` → ศอก (Annahme) | Entwurf (2026-12-10) |
| 39 | ษ | s | `S##` oder `s##` | hoch; Paiboon s; gleiche Zählung wie klein | `reeu#-s##ii` → ฤๅษี (Name); `p##aa-s##aa` → ภาษา (Annahme) | Entwurf (2026-12-10) |
| 40 | ส | s | `S` oder `s` | hoch; Paiboon s | `seeua` → เสือ (Name); `sii` → สี, `saam` → สาม (Annahme) | Entwurf (2026-12-10) |
| 41 | ห | h | `H` oder `h` | hoch; Paiboon h | `hiip` → หีบ (Name); `haa` → หา, `hok` → หก (Annahme) | Entwurf (2026-12-10) |
| 42 | ฬ | l | `l#` | tief; Paiboon l | `ju-l#aa` → จุฬา (Name); `gii-l#aa` → กีฬา (Annahme) | Entwurf (2026-12-10) |
| 43 | อ | ʔ | automatisch bei vokalischem Anlaut (E11); als einzelner Konsonant `q` (E83) | mittel, im Anlaut stumm | `aang2` → อ่าง (Name); `aa` → อา, `an` → อัน (Annahme) | Entwurf (2026-12-10) |
| 44 | ฮ | h | `h#` | tief; Paiboon h | `nok-h#uuk` → นกฮูก (Name); `h#oor` → ฮอ (Annahme) | Entwurf (2026-12-10) |
| 45 | อย | j | `y##` | mittel (อ นำ, E34); Paiboon y | `y##aa2` → อย่า, `y##uu2` → อยู่, `y##aak` → อยาก (Annahme, Wörter aus A4) | Entwurf (2026-12-11) |

Anlaut อ (mittel, im Anlaut stumm): wird bei vokalischem Silbenanfang automatisch gesetzt. ฤ, ฦ, ฤๅ, ฦๅ: `reu#`, `reeu#`, `leu#`, `leeu#`; ohne # gelten sie als รึ, รือ, ลึ, ลือ (E11, bestätigt 2026-12-10, thai.md).

## Vokale (Z8, thai.md E22, E24, E27, E44, E45)
Quellen (Lesestand 2026-12-10): Wiktionary "Thai romanization" (Paiboon-Werte), vollständig; Wiktionary "Appendix:Thai script" (IPA), vollständig; Wikipedia "Thai script", Vokaltabelle vollständig; [Fandom (en)](https://laskon.fandom.com/wiki/Thai_language), Vokaltabelle gelesen; [EURPhon (en)](https://eurphon.info/languages/html?lang_id=382), vollständig. IPA nach Wikipedia und EURPhon: ai, am, ao als [aj], [am], [aw] (der Appendix schreibt [ɑj], [ɑm]); ia, ɯa, ua ohne Längenzeichen (der Appendix schreibt [iːa], [ɯːa]). ASCII-Eingabe und Umlaute: thai.md E9 und E19. Beispiele: alle aus den Regeln abgeleitet (Annahme), keines ist im Appendix mit Paiboon belegt. Offen steht für die Form ohne Endkonsonant, geschlossen für die Form mit Endkonsonant; die Spalte Thai nennt beide mit "/".

| Nr. | Thai (offen / geschlossen) | IPA | Eingabe | Begründung | Beispiel (Eingabe → Thai) | Status |
|---|---|---|---|---|---|---|
| 1 | ◌ะ / ◌ั | [aʔ] / [a] | `a` | Paiboon a | `ga` → กะ, `gan` → กัน, `jak` → จัก (Annahme) | Entwurf (2026-12-10) |
| 2 | ◌า | [aː] | `aa` | Paiboon aa | `maa` → มา, `baan3` → บ้าน, `jaan` → จาน (Annahme) | Entwurf (2026-12-10) |
| 3 | ◌ิ | [i] | `i` | Paiboon i | `gin` → กิน, `bin` → บิน (Annahme) | Entwurf (2026-12-10) |
| 4 | ◌ี | [iː] | `ii` | Paiboon ii | `dii` → ดี, `mii` → มี, `sii` → สี (Annahme) | Entwurf (2026-12-10) |
| 5 | ◌ึ | [ɯ] | `eu` oder `ü` | Paiboon ʉ (E9, E19) | `deung` → ดึง, `dteuk` → ตึก, `Neung2` → หนึ่ง (Annahme) | Entwurf (2026-12-10) |
| 6 | ◌ือ / ◌ื | [ɯː] | `eeu` oder `üü` | Paiboon ʉʉ | `meeu` → มือ, `keeun` → คืน, `leeum` → ลืม (Annahme) | Entwurf (2026-12-10) |
| 7 | ◌ุ | [u] | `u` | Paiboon u | `Kun` → ขุน, `bun##` → บุญ, `s###up` → ซุป (Annahme) | Entwurf (2026-12-10) |
| 8 | ◌ู | [uː] | `uu` | Paiboon uu | `duu` → ดู, `nguu` → งู, `Nuu` → หนู (Annahme) | Entwurf (2026-12-10) |
| 9 | เ◌ะ / เ◌็ | [eʔ] / [e] | `e` | Paiboon e | `dte` → เตะ, `dek` → เด็ก, `bpen` → เป็น (Annahme) | Entwurf (2026-12-10) |
| 10 | เ◌ | [eː] | `ee` | Paiboon ee | `leen3` → เล่น, `een` → เอน (Annahme) | Entwurf (2026-12-10) |
| 11 | แ◌ะ / แ◌็ | [ɛʔ] / [ɛ] | `ae` oder `ä` | Paiboon ɛ (E9, E19) | `pae` → แพะ, `Kaeng` → แข็ง (Annahme) | Entwurf (2026-12-10) |
| 12 | แ◌ | [ɛː] | `aae` oder `ää` | Paiboon ɛɛ | `Wään` → แหวน, `Kääk` → แขก, `mää3` → แม่ (Annahme) | Entwurf (2026-12-10) |
| 13 | โ◌ะ / (ohne Zeichen) | [oʔ] / [o] | `o` | Paiboon o | `dto4` → โต๊ะ, `bon` → บน, `jon` → จน (Annahme) | Entwurf (2026-12-10) |
| 14 | โ◌ | [oː] | `oo` | Paiboon oo | `dtoo` → โต, `s###oo3` → โซ่ (Annahme) | Entwurf (2026-12-10) |
| 15 | เ◌าะ / ◌อ, mit `#` ◌็อ | [ɔʔ] / [ɔ] | `or` oder `O` | Paiboon ɔ (E2, E9); `or#` nur geschlossen (E45) | `ngor4` → เงาะ, `lor#k` → ล็อก, `gor#p#` → ก็อป (Annahme) | Entwurf (2026-12-11) |
| 16 | ◌อ | [ɔː] | `oor` oder `OO` | Paiboon ɔɔ | `noorn` → นอน, `Koor` → ขอ, `toorng4` → ท้อง (Annahme) | Entwurf (2026-12-10) |
| 17 | เ◌อะ / เ◌ิ | [ɤʔ] / [ɤ] | `er`, `oe` oder `ö` | Paiboon ə (E9, E19) | `jer` → เจอะ, `ler4` → เลอะ (Annahme) | Entwurf (2026-12-10) |
| 18 | เ◌อ / เ◌ิ | [ɤː] | `eer`, `ooe` oder `öö` | Paiboon əə | `jeer` → เจอ, `t##eer` → เธอ, `geern` → เกิน (Annahme) | Entwurf (2026-12-10) |
| 19 | เ◌ียะ / เ◌ีย | [iaʔ] / [ia] | `ia` | Paiboon ia, kurz (E44) | `gia4` → เกี๊ยะ (Annahme) | Entwurf (2026-12-11) |
| 20 | เ◌ีย | [ia] | `iia` | Paiboon iia (E20) | `miia` → เมีย, `riian` → เรียน, `siiang` → เสียง (Annahme) | Entwurf (2026-12-10) |
| 21 | เ◌ือะ / เ◌ือ | [ɯaʔ] / [ɯa] | `eua` | Paiboon ʉa, kurz (E44) | `peua` → เพือะ (Annahme, kein Wort belegt) | Entwurf (2026-12-11) |
| 22 | เ◌ือ | [ɯa] | `eeua` | Paiboon ʉʉa (E20) | `seeua` → เสือ, `reeua` → เรือ, `meeuang` → เมือง (Annahme) | Entwurf (2026-12-10) |
| 23 | ◌ัวะ / ◌ว | [uaʔ] / [ua] | `ua` | Paiboon ua, kurz (E44) | `p#ua` → ผัวะ (Annahme, Lautmalerei) | Entwurf (2026-12-11) |
| 24 | ◌ัว / ◌ว | [ua] | `uua` | Paiboon uua (E20) | `wuua` → วัว, `dtuua` → ตัว, `suuan` → สวน (Annahme) | Entwurf (2026-12-10) |
| 25 | ◌ำ | [am] | `am` | Paiboon am | `dam` → ดำ, `tam` → ทำ, `nam4` → น้ำ (Annahme) | Entwurf (2026-12-10) |
| 26 | ไ◌ | [aj] | `ai` | Paiboon ai (E24) | `fai` → ไฟ, `bpai` → ไป, `wai` → ไว (Annahme) | Entwurf (2026-12-10) |
| 27 | ใ◌ | [aj] | `ai#` | Paiboon ai; nur etwa 20 Wörter (E24) | `jai#` → ใจ, `nai#` → ใน (Annahme) | Entwurf (2026-12-10) |
| 28 | เ◌า | [aw] | `ao` | Paiboon ao | `rao` → เรา, `dtao2` → เต่า, `Kao` → เขา (Annahme) | Entwurf (2026-12-10) |
| 29 | ◌รร | [an] / [a] | `a#` | Paiboon a; Ro han, Schreibung von /a/ in Sanskritwörtern; nur geschlossen; bei Auslaut `n` ist das น mitgemeint (E27) | `ga#m` → กรรม, `t##a#m` → ธรรม, `pa#k#` → พรรค, `sa#n` → สรร (Annahme) | Entwurf (2026-12-10) |
| 30 | ◌ัย | [aj] | `ay` | Paiboon ai; ไ◌ bleibt `ai` (E24, E39) | `p##ay` → ภัย, `chay` → ชัย (Annahme) | Entwurf (2026-12-11) |
| 31 | ◌าย | [aːj] | `aai` | Paiboon aai | `chaai` → ชาย, `yaai` → ยาย (Annahme) | Entwurf (2026-12-11) |
| 32 | ◌าว | [aːw] | `aao` | Paiboon aao | `Kaao` → ขาว, `daao` → ดาว (Annahme) | Entwurf (2026-12-11) |
| 33 | ◌ิว | [iw] | `iu` | Paiboon iu | `Hiu` → หิว (Annahme) | Entwurf (2026-12-11) |
| 34 | ◌ึย | [ɯj] | `eui` oder `üi` | Paiboon ʉi (E9, E19) | – | Entwurf (2026-12-11) |
| 35 | ◌ุย | [uj] | `ui` | Paiboon ui | `t#ui` → ถุย (Annahme) | Entwurf (2026-12-11) |
| 36 | ◌ูย | [uːj] | `uui` | Paiboon uui | – | Entwurf (2026-12-11) |
| 37 | เ◌็ว | [ew] | `eo` | Paiboon eo | `reo` → เร็ว (Annahme) | Entwurf (2026-12-11) |
| 38 | เ◌ว | [eːw] | `eeo` | Paiboon eeo | `leeo` → เลว (Annahme) | Entwurf (2026-12-11) |
| 39 | แ◌ว | [ɛw] | `aeo`, `aaeo`, `äo` oder `ääo` | Paiboon ɛo und ɛɛo (E4, E9, E19) | `määo` → แมว (Annahme) | Entwurf (2026-12-11) |
| 40 | โ◌ย | [oːj] | `ooi` | Paiboon ooi | `dooi` → โดย (Annahme) | Entwurf (2026-12-11) |
| 41 | ◌อย, mit `#` ◌็อย | [ɔːj] / [ɔj] | `oori`, `ori`, `OOi` oder `Oi` | Paiboon ɔɔi und ɔi (E8, E9) | `kori3` → ค่อย (Annahme) | Entwurf (2026-12-11) |
| 42 | เ◌ย | [ɤːj] | `eeri`, `eri`, `ooei`, `oei`, `ööi` oder `öi` | Paiboon əəi und əi (E3, E9, E19) | `leeri` → เลย, `Keeri` → เขย (Annahme) | Entwurf (2026-12-11) |
| 43 | เ◌ียว | [iaw] | `iao` oder `iiao` | Paiboon iao (E3, E20) | `bpriao3` → เปรี้ยว (Annahme) | Entwurf (2026-12-11) |
| 44 | เ◌ือย | [ɯaj] | `euai` oder `eeuai` | Paiboon ʉai (E3, E20) | `Neuai2` → เหนื่อย (Annahme) | Entwurf (2026-12-11) |
| 45 | ◌วย | [uaj] | `uai` oder `uuai` | Paiboon uai (E3, E20) | `suai` → สวย (Annahme) | Entwurf (2026-12-11) |
| 46 | ◌ัม | [am] | `am#` | Paiboon am; Umschalter gegen ◌ำ (E43) | `gam#` → กัม (Annahme, Wort nicht geprüft) | Entwurf (2026-12-11) |

Diphthonge: ◌ัย ay (E39), ◌าย aai, ◌าว aao, ◌ิว iu, ◌ึย ʉi, ◌ุย ui, ◌ูย uui, เ◌็ว eo, เ◌ว eeo, แ◌ว ɛo und ɛɛo (bestätigt 2026-12-09, thai.md E4), โ◌ย ooi, ◌อย ɔi und ɔɔi, mit # ◌็อย (E8, bestätigt 2026-12-10, thai.md), เ◌ย əəi und əi, เ◌ียว iao (auch iiao), เ◌ือย ʉai (auch ʉʉai), ◌วย uai (auch uuai) (E3 bestätigt 2026-12-09, thai.md).

## Auslaute (Z8, thai.md E5, E16, E22, E26, E81)
Quellen (Lesestand 2026-12-10): Wiktionary "Thai romanization" (Paiboon-Werte, Auslaute), vollständig; Wiktionary "Appendix:Thai script" (IPA), vollständig; Wikipedia "Thai script", Ausschnitt; [Fandom (en)](https://laskon.fandom.com/wiki/Thai_language), Ausschnitt; [EURPhon (en)](https://eurphon.info/languages/html?lang_id=382), vollständig. IPA: [k̚], [t̚], [p̚] sind nicht gelöste Verschlusslaute. Hart heißt tote, klingend lebende Silbe. Die Eingabe folgt E5 und E16, das Durchzählen E23. Beispiele: alle aus den Regeln abgeleitet (Annahme); Zeilen ohne belegtes Wort stehen allein mit dem Buchstaben. Abweichungen der Quellen: Wikipedia nennt ฉ als Auslaut nie belegt, Wiktionary setzt den Wert in Klammern (nur theoretisch); die Zeile 30 bleibt wegen E5 und E16. Wikipedia nennt bei ล neben [n] auch [w].

| Nr. | Thai | IPA | Eingabe | Begründung | Beispiel (Eingabe → Thai) | Status |
|---|---|---|---|---|---|---|
| 1 | ก | [k̚] | `k` | hart | `bpaak` → ปาก, `yaak` → ยาก, `luuk` → ลูก (Annahme) | Entwurf (2026-12-10) |
| 2 | ค | [k̚] | `k#` | hart | `chook#` → โชค (Annahme) | Entwurf (2026-12-10) |
| 3 | ข | [k̚] | `k##` | hart | `suk##` → สุข, `muk##` → มุข (Annahme) | Entwurf (2026-12-10) |
| 4 | ฆ | [k̚] | `k###` | hart | `meek###` → เมฆ (Annahme) | Entwurf (2026-12-10) |
| 5 | ด | [t̚] | `t` | hart | `jut` → จุด, `Kut` → ขุด, `rat` → รัด (Annahme) | Entwurf (2026-12-10) |
| 6 | ต | [t̚] | `t#` | hart | `jit#` → จิต (Annahme) | Entwurf (2026-12-10) |
| 7 | ท | [t̚] | `t##` | hart | `waat##` → วาท (Annahme) | Entwurf (2026-12-10) |
| 8 | ฐ | [t̚] | `t###` | hart | `rat###` → รัฐ (Annahme) | Entwurf (2026-12-10) |
| 9 | ธ | [t̚] | `t####` | hart | `put####` → พุธ (Annahme) | Entwurf (2026-12-10) |
| 10 | ถ | [t̚] | `t#####` | hart | `rot#####` → รถ (Annahme) | Entwurf (2026-12-10) |
| 11 | ฏ | [t̚] | `t######` | hart | `bpraa-got######` → ปรากฏ (Annahme) | Entwurf (2026-12-10) |
| 12 | ฒ | [t̚] | `t#######` | hart, selten | `t#######` → ฒ (Annahme, kein Wort) | Entwurf (2026-12-10) |
| 13 | ฎ | [t̚] | `t########` | hart | `got########` → กฎ (Annahme) | Entwurf (2026-12-10) |
| 14 | ฑ | [t̚] | `t#########` | hart, selten | `t#########` → ฑ (Annahme, kein Wort) | Entwurf (2026-12-10) |
| 15 | บ | [p̚] | `p` | hart | `rop` → รบ, `gop` → กบ (Annahme) | Entwurf (2026-12-10) |
| 16 | ป | [p̚] | `p#` | hart | `baap#` → บาป, `ruup#` → รูป (Annahme) | Entwurf (2026-12-10) |
| 17 | พ | [p̚] | `p##` | hart | `p##aap##` → ภาพ, `teep##` → เทพ (Annahme) | Entwurf (2026-12-10) |
| 18 | ภ | [p̚] | `p###` | hart | `laap###` → ลาภ, `loop###` → โลภ (Annahme) | Entwurf (2026-12-10) |
| 19 | น | [n] | `n` | klingend | `kon` → คน, `gin` → กิน, `bin` → บิน (Annahme) | Entwurf (2026-12-10) |
| 20 | ร | [n] | `n#` | klingend; nach ɔɔ als ◌ร ohne อ (E26) | `gaan#` → การ, `t##aan#` → ธาร, `joorn#` → จร (Annahme) | Entwurf (2026-12-10) |
| 21 | ญ | [n] | `n##` | klingend | `bun##` → บุญ (Annahme) | Entwurf (2026-12-10) |
| 22 | ณ | [n] | `n###` | klingend | `kun###` → คุณ (Annahme) | Entwurf (2026-12-10) |
| 23 | ม | [m] | `m` | klingend | `jom` → จม, `lom` → ลม, `nom` → นม (Annahme) | Entwurf (2026-12-10) |
| 24 | ง | [ŋ] | `ng` | klingend | `rang` → รัง, `gaang` → กาง (Annahme) | Entwurf (2026-12-10) |
| 25 | จ | [t̚] | `j` | hart | `nij` → นิจ (Annahme) | Entwurf (2026-12-10) |
| 26 | ล | [n] | `l` oder `n####` | klingend; Wikipedia nennt auch [w]; `n####` zusätzlich, weil Wiktionary-Paiboon diese Wörter mit n schreibt (thai.md E63) | `meel` → เมล, `gaal` → กาล, `s###eel` → เซล, `gon####` → กล (Annahme) | Entwurf (2026-12-12) |
| 27 | ฬ | [n] | `l#` oder `n#####` | klingend; `n#####` zusätzlich (thai.md E63) | `gaal#` → กาฬ, `gaan#####` → กาฬ (Annahme) | Entwurf (2026-12-12) |
| 28 | ฟ | [p̚] | `f` | hart | `eef` → เอฟ (Annahme) | Entwurf (2026-12-10) |
| 29 | ช | [t̚] | `ch` | hart | `raach` → ราช, `deech` → เดช (Annahme) | Entwurf (2026-12-10) |
| 30 | ฉ | [t̚] | `ch#` | hart; als Auslaut nicht belegt (Wikipedia) | `raach#` → ราฉ (Annahme, kein Wort) | Entwurf (2026-12-10) |
| 31 | ฌ | [t̚] | `ch##` | hart, selten | `raach##` → ราฌ (Annahme, kein Wort) | Entwurf (2026-12-10) |
| 32 | ส | [t̚] | `s` | hart | `ros` → รส (Annahme) | Entwurf (2026-12-10) |
| 33 | ซ | [t̚] | `s#` | hart | `gaas#` → กาซ, `gaas#4` → ก๊าซ (Annahme) | Entwurf (2026-12-10) |
| 34 | ศ | [t̚] | `s##` | hart | `pees##` → เพศ, `bpra-tees##` → ประเทศ (Annahme) | Entwurf (2026-12-10) |
| 35 | ษ | [t̚] | `s###` | hart | `wi-s#ees###` → วิเศษ, `pi-s#ees###` → พิเศษ (Annahme) | Entwurf (2026-12-10) |
| 36 | ฎ | [t̚] | `d#` | hart; zusätzlich zur Zählung bei `t` (thai.md E81) | `god#` → กฎ (Annahme) | Entwurf (2026-12-25) |
| 37 | ฏ | [t̚] | `dt#` | hart; zusätzlich zur Zählung bei `t` (thai.md E81) | `bpraa-godt#` → ปรากฏ (Annahme) | Entwurf (2026-12-25) |

Vor l, f und ch entfällt ็ (เซล, เมล, เอฟ), außer bei Eingabe mit #. Endcluster (ks, ns, ps) und stumme Endbuchstaben (ล์) lösen die Regeln nicht; sie bleiben dem Wörterbuch.

Die Reihenfolge folgt der Häufigkeit (Messung 2026-12-10 an 2.282 einsilbigen Wörtern der Rohdaten, thai.md E17). Bei mehrsilbigen Wörtern ist nur die letzte Silbe gemessen (Messung 2026-12-12, thai.md E63, Abschnitt Messwerte Auslaute). Der Zähler bei `n` läuft durch น ร ญ ณ ล ฬ und beginnt danach wieder bei น (thai.md E63). ็ entfällt nur vor l, f und ch; in den Daten steht es nur vor k, t, p, n, m und ng.

## Leerzeichen und Satzzeichen (Z8, thai.md E29, E30)
Quellen (Lesestand 2026-12-11): Unicode-Spezifikation (Format Characters), Ausschnitt; Issue #385. IPA entfällt (Eintrag "–"). Beispiele: aus den Regeln abgeleitet (Annahme). ‹ZWSP› steht für U+200B.

| Nr. | Zeichen | IPA | Eingabe | Begründung | Beispiel (Eingabe → Thai) | Status |
|---|---|---|---|---|---|---|
| 1 | ZWSP (U+200B) | – | erstes Leerzeichen | Wortgrenze (E29, E69) | `gin Kaao3` → กิน‹ZWSP›ข้าว (Annahme) | Entwurf (2026-12-25) |
| 2 | Leerzeichen | – | zwei Leerzeichen ergeben ein Leerzeichen, jedes weitere fügt eines an | E69 | `Pom5  gin` (zwei Leerzeichen) → ผม‹Leerzeichen›กิน (Annahme) | Entwurf (2026-12-25) |
| 3 | `. , ! ? : ; ( ) [ ]` | – | gleiche Zeichen | unverändert (E30) | `Pom5 gin.` → ผม‹ZWSP›กิน. (Annahme) | Entwurf (2026-12-11) |
| 4 | `"` | – | `"` | Anführungszeichen (E30) | `"Pom5"` → "ผม" (Annahme) | Entwurf (2026-12-11) |
| 5 | `'` | – | `'` | nur hinter Silbenende Tonzeichen für hoch, sonst unverändert (E10, E30) | `bpaa'` → ป๊า; `'Pom5` → 'ผม (Annahme) | Entwurf (2026-12-11) |

## Zeichen und Zahlen (Z8, thai.md E12, E75, E77)
Quellen (Lesestand 2026-12-25): Wiktionary-Einträge zu ๆ, ฯ und ฿, Ausschnitt; geonames.de "Numbers in Thai" (IPA der Zahlwörter), Ausschnitt; fsymbols (IPA des Namens von ฯ), Ausschnitt; Issue #813. Die IPA-Angabe bei den Ziffern ist die des Zahlworts. Die Eingabe der Ziffern gilt, wo kein Ton gemeint ist (E75). Beispiele: aus den Regeln abgeleitet (Annahme); กรุงเทพฯ und เรื่อยๆ stammen aus den Fundstellen der Quellen.

| Nr. | Zeichen | IPA | Eingabe | Begründung | Beispiel (Eingabe → Thai) | Status |
|---|---|---|---|---|---|---|
| 1 | ๆ | – (wiederholt das Wort davor) | `+` | Wiederholungszeichen ไม้ยมก (E12, E77) | `dek+` → เด็กๆ, `reuai3+` → เรื่อยๆ (Annahme) | Entwurf (2026-12-25) |
| 2 | ฯ | [pāj.jāːn.nɔ́ːj] (Name ไปยาลน้อย) | `*` | Abkürzungszeichen (E12) | `grung-teep##3*` → กรุงเทพฯ (Annahme) | Entwurf (2026-12-25) |
| 3 | ฿ | /baːt̚˨˩/ (gelesen บาท) | `$` | Währungszeichen Baht (E12) | `$` → ฿ (Annahme) | Entwurf (2026-12-25) |
| 4 | ๐ | /sǔːn/ (ศูนย์) | `0` | Ziffer (E12) | `2026` → ๒๐๒๖ (Annahme) | Entwurf (2026-12-25) |
| 5 | ๑ | /nɯ̀ŋ/ (หนึ่ง) | `1` | Ziffer (E12) | `1` → ๑ (Annahme) | Entwurf (2026-12-25) |
| 6 | ๒ | /sɔ̌ːŋ/ (สอง) | `2` | Ziffer (E12) | `2` → ๒ (Annahme) | Entwurf (2026-12-25) |
| 7 | ๓ | /sǎːm/ (สาม) | `3` | Ziffer (E12) | `3` → ๓ (Annahme) | Entwurf (2026-12-25) |
| 8 | ๔ | /sìː/ (สี่) | `4` | Ziffer (E12) | `4` → ๔ (Annahme) | Entwurf (2026-12-25) |
| 9 | ๕ | /hâː/ (ห้า) | `5` | Ziffer (E12) | `5` → ๕ (Annahme) | Entwurf (2026-12-25) |
| 10 | ๖ | /hòk/ (หก) | `6` | Ziffer (E12) | `6` → ๖ (Annahme) | Entwurf (2026-12-25) |
| 11 | ๗ | /tɕèt/ (เจ็ด) | `7` | Ziffer (E12) | `7` → ๗ (Annahme) | Entwurf (2026-12-25) |
| 12 | ๘ | /pɛ̀ːt/ (แปด) | `8` | Ziffer (E12) | `8` → ๘ (Annahme) | Entwurf (2026-12-25) |
| 13 | ๙ | /kâːw/ (เก้า) | `9` | Ziffer (E12) | `2569` → ๒๕๖๙ (Annahme) | Entwurf (2026-12-25) |
| 14 | 0 bis 9 (westlich) | – | `#` vor der Ziffer, am Wortanfang oder hinter einem Nicht-Buchstaben | E75 | `#2026` → 2026 (Annahme) | Entwurf (2026-12-25) |

## Sonderzeichen (Z8, thai.md E72)
Quellen (Lesestand 2026-12-25): Wiktionary-Einträge zu ์ ํ ฺ ๎ ๏ ๚ ๛, Ausschnitt; Wikipedia "Thai script" und th.wikipedia "ยามักการ", Ausschnitt; Wikipedia "List of loanwords in Thai", Ausschnitt. Die Zeichen haben keinen eigenen Laut; die IPA-Spalte nennt die Funktion, wo die Quelle keinen Laut nennt. Eingabe mit Umschalt-Tasten des deutschen Layouts, ohne AltGr (E72). Beispiele: aus den Regeln abgeleitet (Annahme); die genannten Wörter stammen aus den Fundstellen der Quellen. Zu ๚, ๏ und ๛ ist kein Beispielwort gefunden.

| Nr. | Zeichen | IPA | Eingabe | Begründung | Beispiel (Eingabe → Thai) | Status |
|---|---|---|---|---|---|---|
| 1 | ์ (thanthakhat) | – (macht einen Konsonanten stumm) | `%` | E72, E82 | `mon-dt-r%` → มนตร์ ("mantra", gesprochen mon); `jan-t-r%` → จันทร์ (Annahme) | Entwurf (2026-12-25) |
| 2 | ํ (nikhahit) | – (Anusvara; Pali-Beispiel [arahaṃ]) | `&` | E72, E82; อรหํ: `q-r-h&` (E83) | `h&` → หํ (Annahme, kein Wort) | Entwurf (2026-12-25) |
| 3 | ฺ (phinthu) | – (Virama in Pali und Sanskrit) | `&#` | E72, E82, Durchzählen nach E23 | `m-n&#-dt&#-r` → มนฺตฺร (Sanskrit "mantra"; Annahme) | Entwurf (2026-12-25) |
| 4 | ๎ (yamakkan) | – (veraltet, markiert den Beginn eines Clusters) | `&##` | E72, E82, Durchzählen nach E23; Cluster mit ๎ nur mit Trenner: `p&##-raam` (E82) | – | Entwurf (2026-12-25) |
| 5 | ๚ (angkhankhu) | – (archaisch, Ende eines Kapitels) | `*#` | E72, Durchzählen nach E23 | – | Entwurf (2026-12-25) |
| 6 | ๏ (fongman) | – (Paiboon: fɔɔng-man; Beginn eines Absatzes) | `*##` | E72, Durchzählen nach E23 | – | Entwurf (2026-12-25) |
| 7 | ๛ (khomut) | – (Ende eines Dokuments, nur in ๚ะ๛) | `*###` | E72, Durchzählen nach E23 | – | Entwurf (2026-12-25) |

## Kandidaten bei Tonwechsel (Z8, thai.md E28, E31)
Quellen (Lesestand 2026-12-11): ThaiStat-Rangliste (Universität Chulalongkorn) in der Wiedergabe von gorgai.net "Thai Consonants Chart", Ausschnitt; der Rang von ถ ist nicht gelesen, die Reihenfolge ถ vor ฐ folgt der dortigen Gruppenliste ท ธ ถ ฐ ฒ ฑ (häufigste zuerst). Die Reihenfolge ist eine Annahme (E31). Beispiele: aus den Regeln abgeleitet (Annahme).

| Nr. | Thai | IPA | Eingabe | Begründung | Beispiel (Eingabe → Thai) | Status |
|---|---|---|---|---|---|---|
| 1 | ข, ฃ | kʰ | Wechsel von `k` (ค) bei nicht schreibbarem Ton | ข vor ฃ (Rang 20 vor 43), ฃ veraltet | `kaa5` → ขา (Annahme) | Entwurf (2026-12-11) |
| 2 | ถ, ฐ | tʰ | Wechsel von `t` (ท) bei nicht schreibbarem Ton | ถ vor ฐ (Gruppenreihenfolge nach Häufigkeit) | `taa5` → ถา (Annahme) | Entwurf (2026-12-11) |

Bei `ch` (ฉ), `p` (ผ), `f` (ฝ) und `s` (ซ) gibt es nur einen Kandidaten; bei den tiefen Sonoranten steht ห davor (E28).

## Cluster (Z8, thai.md E32, E80)
Quellen (Lesestand 2026-12-11): Wikipedia "Thai language", Ausschnitt; thai-language.com, Ausschnitt; phayan.com, Ausschnitt; thaidee.app, Ausschnitt; Wiktionary (ขลุ่ย, ขลัง), Ausschnitt; Omniglot, Ausschnitt (keine Clusterliste). Eingabe: Anlaut und `r`, `l` oder `w` direkt hintereinander; ein Großbuchstabe wählt die hohe Klasse. Hinter dem ersten Buchstaben wählt `#` die hohe Variante, wenn es den Cluster mit ihr gibt: `k#r`, `k#l`, `k#w`, `p#l` (E80); bei `s` vor `r` zählt `#` nach E64; weitere `#` sind nicht lesbar (Annahme, E80). Beispiele: aus den Regeln abgeleitet (Annahme); ขรึม, ขลุ่ย und ขลัง stammen aus den Fundstellen der Quellen. Falsche Cluster (จร, ทร) und ทร in ทราบ und โทร kommen aus dem Wörterbuch.

| Nr. | Thai | IPA | Eingabe | Begründung | Beispiel (Eingabe → Thai) | Status |
|---|---|---|---|---|---|---|
| 1 | กร | kr | `gr` | mittel; Paiboon gr | `grung` → กรุง (Annahme) | Entwurf (2026-12-11) |
| 2 | กล | kl | `gl` | mittel; Paiboon gl | `glaang` → กลาง, `glai#3` → ใกล้ (Annahme) | Entwurf (2026-12-11) |
| 3 | กว | kw | `gw` | mittel; Paiboon gw | `gwaang3` → กว้าง (Annahme) | Entwurf (2026-12-11) |
| 4 | คร | kʰr | `kr` | tief; Paiboon kr | `kruu` → ครู (Annahme) | Entwurf (2026-12-11) |
| 5 | ขร | kʰr | `Kr` | hoch, selten; Paiboon kr | `Kreum5` → ขรึม (Annahme) | Entwurf (2026-12-11) |
| 6 | คล | kʰl | `kl` | tief; Paiboon kl | `kloorng` → คลอง (Annahme) | Entwurf (2026-12-11) |
| 7 | ขล | kʰl | `Kl` | hoch, selten; Paiboon kl | `Klui2` → ขลุ่ย, `Klang5` → ขลัง (Annahme) | Entwurf (2026-12-11) |
| 8 | คว | kʰw | `kw` | tief; Paiboon kw | `kwaam` → ความ (Annahme) | Entwurf (2026-12-11) |
| 9 | ขว | kʰw | `Kw` | hoch; Paiboon kw | `Kwaa5` → ขวา (Annahme) | Entwurf (2026-12-11) |
| 10 | ปร | pr | `bpr` | mittel; Paiboon bpr | `bprap` → ปรับ (Annahme) | Entwurf (2026-12-11) |
| 11 | ปล | pl | `bpl` | mittel; Paiboon bpl | `bplaa` → ปลา (Annahme) | Entwurf (2026-12-11) |
| 12 | ตร | tr | `dtr` | mittel; Paiboon dtr | `dtrong` → ตรง (Annahme) | Entwurf (2026-12-11) |
| 13 | พร | pʰr | `pr` | tief; Paiboon pr | `prik` → พริก (Annahme) | Entwurf (2026-12-11) |
| 14 | พล | pʰl | `pl` | tief; Paiboon pl | `plaat` → พลาด (Annahme) | Entwurf (2026-12-11) |
| 15 | ผล | pʰl | `Pl` | hoch; Paiboon pl | `Plak` → ผลัก (Annahme) | Entwurf (2026-12-11) |
| 16 | ฟร | fr | `fr` | tief; Fremdwort | `frii` → ฟรี (Annahme) | Entwurf (2026-12-11) |
| 17 | ฟล | fl | `fl` | tief; Fremdwort | – | Entwurf (2026-12-11) |
| 18 | บร | br | `br` | mittel; Fremdwort | – | Entwurf (2026-12-11) |
| 19 | บล | bl | `bl` | mittel; Fremdwort | – | Entwurf (2026-12-11) |
| 20 | ดร | dr | `dr` | mittel; Fremdwort | – | Entwurf (2026-12-11) |
| 21 | ทร | tʰr | `tr` | tief; Fremdwort; Eingabe Annahme (bestätigt 2026-12-11) | – | Annahme (2026-12-11) |
| 22 | สร | s | `sr` | hoch; Paiboon sr; r stumm (E64) | `sraang3` → สร้าง (Annahme) | Entwurf (2026-12-12) |
| 23 | ศร | s | `s#r` | hoch; Paiboon sr; Zählzeichen im Cluster nur bei `s` (E64) | `s#rii` → ศรี, `s#rii-lang-gaa` → ศรีลังกา (Annahme) | Entwurf (2026-12-12) |
| 24 | ษร | s | `s##r` | hoch, selten; Paiboon sr (E64) | – | Entwurf (2026-12-12) |
| 25 | ขร | kʰr | `k#r` | hoch, selten; gleich `Kr` (E80) | `k#reum5` → ขรึม (Annahme) | Entwurf (2026-12-25) |
| 26 | ขล | kʰl | `k#l` | hoch, selten; gleich `Kl` (E80) | `k#lui2` → ขลุ่ย (Annahme) | Entwurf (2026-12-25) |
| 27 | ขว | kʰw | `k#w` | hoch; gleich `Kw` (E80) | `k#waa5` → ขวา (Annahme) | Entwurf (2026-12-25) |
| 28 | ผล | pʰl | `p#l` | hoch; gleich `Pl` (E80) | `p#lak` → ผลัก (Annahme) | Entwurf (2026-12-25) |

## Tonzeichen (Z8, thai.md E10, E22, E28)
Quellen (Lesestand 2026-12-10): Wikipedia "Thai script", Ausschnitt (der Abschnitt "Tone" ist vollständig); Wiktionary "Thai romanization", vollständig; Wiktionary "Appendix:Thai script", vollständig (ohne Tonregeln); Omniglot, Text vollständig (die Regelübersicht ist ein Bild); [Fandom (en)](https://laskon.fandom.com/wiki/Thai_language), kein Tonabschnitt; [EURPhon (en)](https://eurphon.info/languages/html?lang_id=382), vollständig (Konturen ohne Namen). Die Zuordnung der Konturen 55, 33, 11, 15, 51 zu den Namen ist eine Annahme. Beispiele: aus den Regeln abgeleitet (Annahme).

| Nr. | Thai | IPA (Kontur) | Eingabe | Begründung | Beispiel (Eingabe → Thai) | Status |
|---|---|---|---|---|---|---|
| 1 | (kein Zeichen) | 33, 11, 55, 51 oder 15 | `1` bis `5` oder Akzent | Ton aus Klasse, Länge und Silbentyp; nur, wenn die Tontabelle für die Kombination kein Zeichen braucht | `maa` → มา, `Kaao5` → ขาว, `luuk3` → ลูก (Annahme) | Entwurf (2026-12-10) |
| 2 | ◌่ (mai ek) | 11 (hoch, mittel) / 51 (tief) | `2` oder `` ` `` bei hoher und mittlerer Klasse; `3` oder `^` bei tiefer Klasse | alle Klassen und Silbentypen | `bpaa2` → ป่า, `Kai2` → ไข่, `ngaai3` → ง่าย (Annahme) | Entwurf (2026-12-10) |
| 3 | ◌้ (mai tho) | 51 (hoch, mittel) / 55 (tief) | `3` oder `^` bei hoher und mittlerer Klasse; `4` oder `'` bei tiefer Klasse | alle Klassen und Silbentypen | `baan3` → บ้าน, `maa4` → ม้า, `nam4` → น้ำ (Annahme) | Entwurf (2026-12-10) |
| 4 | ◌๊ (mai tri) | 55 | `4` oder `'` | nur mittlere Klasse | `dto4` → โต๊ะ, `bpaa4` → ป๊า (Annahme) | Entwurf (2026-12-10) |
| 5 | ◌๋ (mai chattawa) | 15 | `5` oder `~` | nur mittlere Klasse | `jaa5` → จ๋า, `bpaa5` → ป๋า (Annahme) | Entwurf (2026-12-10) |

Bei ห davor (ห นำ) steht das Tonzeichen auf dem tiefen Buchstaben (Wikipedia). Wechsel nach E28 (Beispiele, Annahme): `kaa5` → ขา (ค ist nicht steigend schreibbar, ข ohne Zeichen schon), `naa2` → หน่า.

## Töne (Tonzeichen aus Klasse und Silbentyp)
| Klasse | ohne Zeichen, lebend | ohne Zeichen, kurz tot | ohne Zeichen, lang tot | ◌่ | ◌้ | ◌๊ | ◌๋ |
|---|---|---|---|---|---|---|---|
| hoch | steigend | tief | tief | tief | fallend | – | – |
| mittel | mittel | tief | tief | tief | fallend | hoch | steigend |
| tief | mittel | hoch | fallend | fallend | hoch | – | – |

Lebend und tot (E36): lebend sind Silben auf n, m, ng, auf lange offene Vokale und auf Vokale mit Gleitlaut (ไ◌, ใ◌, เ◌า, ◌ำ, ◌ัย, Diphthonge auf y oder w); tot sind Silben auf k, t, p, f, ch, s, j und kurze offene Vokale. Ohne Tonziffer und ohne Akzent steht kein Tonzeichen (E37). Bei gesetztem Tonzeichen entfällt ็ auch bei เ◌็ und แ◌็ (E38).

## Offene Punkte
- Abgleich von ็ mit den Silbenregeln: Test in #373 (thai.md E16).