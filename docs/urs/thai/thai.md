# Thai, Eingabe Paiboon (Stand 2026-12-09, Entwurf)

Issue #366, Meilenstein 1.8.7. Die Rota-Belegung (`th`, "Thai (Rota, QWERTY Farang)") bleibt unverändert, außer E29 und E30. Die Paiboon-Eingabe ist zusätzlich. Zeichen: thai-zeichenliste.md. Offene Fragen: thai-fragen.md.

## Ist-Stand
Prototyp außerhalb des Repositorys (Node, nicht im Browser getestet): Silbenregeln, optionale Töne; die Messskripte sind nicht mehr vorhanden. Nichts davon ist im Repository.

## Entscheidungen
| Nr. | Entscheidung | Datum | Status |
|---|---|---|---|
| E1 | Silbentrenner ist `-` (nicht `\`). | 2026-12-09 | bestätigt |
| E2 | Kurzes `ɔ` in geschlossener Silbe ergibt ◌อ, mit `#` ◌็อ. Bei gesetztem Tonzeichen entfällt ็. | 2026-12-09 | bestätigt |
| E3 | Standardnamen `ʉai`, `iao`, `uai`; `ʉʉai`, `iiao`, `uuai` gleichwertig; `əi` und `əəi` ergeben beide เ◌ย. | 2026-12-09 | bestätigt |
| E4 | `ɛo` und `ɛɛo` ergeben beide แ◌ว. แ◌็ว entfällt, bis ein Wort sie belegt. | 2026-12-09 | bestätigt |
| E5 | Auslaute `l` (ล, `#` ฬ), `f` (ฟ), `ch` (ช, `#` ฉ, ฌ), `s` (ส, `#` ซ ศ ษ). `l` klingend, `f`, `ch`, `s` hart. Vor `l`, `f`, `ch` entfällt ็. | 2026-12-09 | bestätigt |
| E6 | Groß- und Kleinschreibung am Silbenanfang ist optional. Kleinschreibung trifft keine Aussage (erster Buchstabe der Tabelle oder `#`). Ein Großbuchstabe wählt die hohe Klasse, bei tiefen Sonoranten mit ห davor. Er wirkt nur, wo es zum Anlaut eine hohe Variante gibt (k, ch, p, s, t, f, h und die tiefen Sonoranten); bei g, j, b, bp, d, dt bleibt er wirkungslos. | 2026-12-09 | bestätigt |
| E7 | Der Großbuchstabe wirkt je Silbe; ein Treffer muss in allen Silben passen. Ein Großbuchstabe mitten in einer Silbe zählt wie ein Kleinbuchstabe. Bleibt nach dem Filter kein Treffer, laufen die Silbenregeln für das ganze Wort; die Großbuchstaben wirken dort weiter. | 2026-12-09 | bestätigt |
| E8 | `ɔi` und `ɔɔi` ergeben ◌อย, mit `#` ◌็อย. | 2026-12-10 | bestätigt |
| E9 | ASCII-Eingabe: `ʉ` = `eu`, `ɛ` = `ae`, `ɔ` = `or` oder `O`, `ə` = `er` oder `oe`. Länge durch Verdopplung des ersten Buchstabens. `O` in Vokalposition bedeutet immer `ɔ`. | 2026-12-10 | bestätigt |
| E10 | Akzentformen und Ziffern sind gleichwertig: 1 mittel, 2 tief, 3 fallend, 4 hoch, 5 steigend. Akzentzeichen `` ` `` tief, `^` fallend, `'` hoch, `~` steigend. | 2026-12-10 | bestätigt |
| E11 | Ein vokalischer Silbenanlaut erhält automatisch อ. `reu#` ergibt ฤ, `reeu#` ฤๅ, `leu#` ฦ, `leeu#` ฦๅ. Ohne `#` ergeben sich รึ, รือ, ลึ, ลือ. | 2026-12-10 | bestätigt |
| E12 | Ziffern außerhalb der direkten Tonposition werden Thai-Ziffern. `+` ergibt ๆ, `*` ergibt ฯ, `$` ergibt ฿. | 2026-12-10 | bestätigt |
| E13 | Das Zählzeichen ist `#`. | 2026-12-10 | bestätigt |
| E14 | Quelle der Rangfolge bei Homophonen ist Phupha (Thai Word Frequency Dataset, Common Crawl, Lizenz CC0). Hinweis in NOTICE.md, sobald die Wörterbuchdatei gebaut wird. | 2026-12-10 | bestätigt |
| E15 | Die Regelausgabe ist keine Stichwahl bei mehrdeutigen Schlüsseln. Sie dient nur als Rückfall (W5). | 2026-12-10 | ersetzt durch E46 (2026-12-11) |
| E16 | Auslaute `k` (ก ค ข ฆ), `t` (ด ต ท ฐ ธ ถ ฏ ฒ ฎ ฑ), `p` (บ ป พ ภ), `n` (น ร ญ ณ), `m` (ม), `ng` (ง) und `j` (จ) sind zusätzlich zu E5 eingebbar. `k`, `t`, `p`, `j` hart; `n`, `m`, `ng` klingend. Die Reihenfolge des Durchzählens folgt der Häufigkeit (Messung 2026-12-10 an 2.282 einsilbigen Wörtern der Rohdaten, E17); ร und ญ stehen bei `n` vor ณ. ็ entfällt nur vor `l`, `f`, `ch`; die Messung zeigt ็ nur vor k, t, p, n, m, ng. Der Abgleich mit den Silbenregeln erfolgt als Test in #373 (Regelausgabe gegen die Thai-Schreibung des Wörterbuchs, Abweichungen getrennt nach E2, E4, E5 und E16 und Vokaltabelle); Abweichungen werden gemeldet, bevor sich etwas ändert. | 2026-12-10 | bestätigt |
| E17 | Quelle des Wörterbuchs ist die Rohdatei `raw-wiktextract-data.jsonl.gz` von kaikki.org (Dump vom 2026-10-01 laut Rohdaten-Seite). Ein Skript unter `tools/` filtert `lang_code` = `th` und liest Paiboon aus `sounds[].roman` mit `raw_tags` = `Paiboon`. Das Datum des Dumps steht im Kopf der erzeugten Datei. Der nachbearbeitete Thai-Download (als veraltet markiert) entfällt als Quelle. Geprüft am 2026-12-10: 21.085 Thai-Zeilen, 17.684 Wörter, 20.926 Zeilen und 17.534 Wörter mit Paiboon. | 2026-12-10 | bestätigt |
| E18 | Die Wörterbuchdatei steht unter CC BY-SA 4.0 (eigene Datei, eigene Lizenzdatei, W6). Die Lizenzdatei nennt die Wiktionary-Mitarbeitenden als Urheber mit Link zur Lizenz und zu Wiktionary, die Änderungen (auf Thai gefiltert, in Schlüssel umgewandelt), kaikki.org und wiktextract mit dem Zitat Ylonen (LREC 2022) und das Datum des Dumps. NOTICE.md erhält Einträge für Wiktionary und kaikki.org (CC BY-SA 4.0, GFDL) und für Phupha (CC0). Die Hilfeseite nennt "Paiboon" als Namen des Systems und weist darauf hin, dass das Projekt nicht mit Paiboon Publishing verbunden ist. Paiboon-Werte stammen nur aus Wiktionary, nicht aus Büchern von Paiboon Publishing. Ob das Programm, das die Datei lädt, selbst unter ShareAlike fällt, ist eine Rechtsfrage und bleibt ungeklärt. | 2026-12-10 | bestätigt |
| E19 | Zusätzlich zu E9 sind die Umlaute Eingabe für Vokalnamen: `ä` = `ɛ` (wie `ae`), `ö` = `ə` (wie `er` und `oe`), `ü` = `ʉ` (wie `eu`). Länge durch Verdopplung: `ää` = `ɛɛ`, `öö` = `əə`, `üü` = `ʉʉ`. Großbuchstaben `Ä`, `Ö`, `Ü` zählen wie Kleinbuchstaben, außer am Silbenanfang nach E6 (dort steht ohnehin ein Konsonant). Umlaute und ASCII-Formen sind gleichwertig und mischbar. Im Code stehen die Umlaute als Codepoints (\u00E4, \u00F6, \u00FC), nicht als Zeichen. | 2026-12-10 | bestätigt |
| E20 | Die Wörterbuchdaten des Wiktionary-Feldes Paiboon sind eine Mischform (Messung 2026-12-10 an 20.926 Zeilen mit Paiboon und 22.398 Fundstellen, gezählt als Silbenkerne): Lange `ia`, `ua`, `ʉa` stehen als `iia` (929), `uua` (1.073), `ʉʉa` (783), kurze als `ia` (6), `ua` (3), `ʉa` (1). `iao` (170), `uai` (151) und `ʉai` (34) stehen einfach; `iiao`, `uuai` und `ʉʉai` kommen nicht vor. Das Zeichen `~` kommt nicht vor. Die Eingabe bleibt wie in E3 und E9; ein langes `ia`, `ua`, `ʉa` wird mit Doppelung eingegeben. Die Hilfeseite nennt das System "Paiboon (Wiktionary-Fassung)" und weist darauf hin, dass es in den Vokalen teils Paiboon+ folgt. | 2026-12-10 | bestätigt |
| E21 | Die Projektlizenz bleibt MIT (`LICENSE`, unverändert). Die Wörterbuchdatei ist eine eigene Datei außerhalb von `src/`; sie wird nicht in eine Code-Datei eingebettet oder mit ihr zusammengeführt. Der Code lädt sie erst beim Gebrauch der Thai-Paiboon-Eingabe. Die Lizenzdatei liegt neben ihr (W6). NOTICE.md nimmt die Datei vom MIT-Satz aus. Ob das ladende Programm unter ShareAlike fällt, bleibt eine Rechtsfrage (E18). | 2026-12-10 | bestätigt |
| E22 | Die Zeichenliste folgt dem Spaltenformat Z8 aus `docs/urs-allgemein/urs-zeichentabellen.md`: Nr. · Thai · IPA · Eingabevorschlag · Begründung · Beispiel · Status. Die Spalte "Latein" entfällt, weil die Eingabe (Paiboon) schon lateinisch ist. Status und Datum stehen in einer Zelle ("Entwurf (2026-12-10)"). Z8 nennt bisher nur die vier IPA-Listen unter `docs/urs-1.8.4/`; für Thai gilt es durch diese Entscheidung. Beispiele nach B3, B4, B6 und B10 (`docs/urs-allgemein/urs-beispiele.md`): zwei bis drei je Zeile, Eingabe → Thai, belegt aus der Quelle, sonst als Annahme markiert. | 2026-12-10 | bestätigt |
| E23 | Das Zählzeichen `#` hinter einem Konsonanten schaltet dessen Varianten im Kreis durch, am Silbenanfang und am Silbenende. Ein Kleinbuchstabe dreht durch alle Varianten der Gruppe in der Reihenfolge der Zeichenliste. Ein Großbuchstabe am Silbenanfang dreht nur durch die Varianten der hohen Klasse (E6). Nach der letzten Variante folgt wieder die erste, zum Beispiel `h##` = ห, `K##` = ข und bei `t` im Auslaut die elfte Eingabe wieder ด. Die Bedeutung von `#` hinter Vokalen (E2, E8, E11) bleibt unverändert. | 2026-12-10 | bestätigt |
| E24 | Das Zeichen ใ wird mit `ai#` eingegeben, ไ mit `ai`. Das `#` hinter dem Vokal ist ein Umschalter wie bei ◌็อ (E2). Die Drehung nach E23 gilt nur für Konsonanten. | 2026-12-10 | bestätigt |
| E25 | `ia`, `ʉa` und `ua` ohne Doppelung wählen die lange Form (เ◌ีย, เ◌ือ, ◌ัว), wenn das Wörterbuch kein Wort mit der kurzen Form (เ◌ียะ, เ◌ือะ, ◌ัวะ) kennt. Die kurze Form gilt nur, wenn ein Wort sie belegt. Die doppelte Schreibung `iia`, `ʉʉa`, `uua` (E20) wählt immer die lange Form. | 2026-12-10 | ersetzt durch E44 (2026-12-11) |
| E26 | Nach `oor` ergibt `n#` die Form ◌ร ohne อ (`joorn#` = จร, `goorn#` = กร). `oorn` ohne `#` bleibt ◌อน. Die Regel gilt nur für ɔɔ. | 2026-12-10 | bestätigt |
| E27 | Ro han (ร หัน) wird mit `a#` direkt hinter dem Vokal eingegeben, nur in geschlossener Silbe: `ga#m` = กรรม, `t##a#m` = ธรรม, `pa#k#` = พรรค. Bei Auslaut `n` ist das น mitgemeint: `sa#n` ergibt สรร, nicht สรรน. Ohne Endkonsonant gilt ◌ั. Die Drehung nach E23 gilt nur für Konsonanten (wie E24). | 2026-12-10 | bestätigt |
| E28 | Ist der gewählte Ton für die Klasse des Anlauts nicht schreibbar (Tontabelle in `thai-zeichenliste.md`), wechselt die Silbenregel zu einem Buchstaben mit derselben Aussprache aus einer anderen Klasse, mit dem der Ton schreibbar ist; bei den tiefen Sonoranten (ng, y, n, m, r, l, w, ญ) ist das ห davor (ห นำ). Der Wechsel gilt nur für einen Kleinbuchstaben ohne `#`; ein Großbuchstabe (E6) oder ein Zählschritt mit `#` (E23) ist eine ausdrückliche Wahl und bleibt. Die Kandidaten kommen in der Reihenfolge nach E31, der erste schreibbare gilt. Findet das Wörterbuch das Wort (W3, W4), gilt dessen Schreibung; E28 wirkt nur im Rückfall (W5, E15). Gibt es keinen solchen Buchstaben, bleiben der Buchstabe und das Wort ohne Tonzeichen; das gilt auch für den mittleren Ton in toter Silbe, der in keiner Klasse schreibbar ist. | 2026-12-10 | bestätigt |
| E29 | In der Thai-Eingabe (Paiboon und Rota) ergibt das erste Leerzeichen je Folge aufeinanderfolgender Leerzeichen ein ZWSP (U+200B), jedes weitere Leerzeichen der Folge ein Leerzeichen. Im Wörterbuch bleiben die Leerzeichen. Im Code steht das ZWSP als \u200B. ZWSP und Leerzeichen begrenzen beide ein Wort für die Suche im Wörterbuch. Beim Abgleich mit mehrteiligen Wörterbucheinträgen zählt ein ZWSP wie ein Leerzeichen (Annahme). | 2026-12-11 | bestätigt, Abgleich Annahme |
| E30 | Die Satzzeichen `. , ! ? : ; " ( ) [ ]` bleiben unverändert und werden nicht in Thai-Zeichen umgewandelt. Sie begrenzen ein Wort für die Wörterbuchsuche, erzeugen aber kein ZWSP. Ein Leerzeichen vor oder nach einem Satzzeichen folgt E29. `-` bleibt Silbentrenner (E1), mit Leerzeichen auf beiden Seiten steht es unverändert. `'` ist nur hinter einem Silbenende das Tonzeichen für hoch (E10) und steht sonst unverändert; als Anführungszeichen gilt `"`. | 2026-12-11 | bestätigt |
| E31 | Bei nicht schreibbarem Ton (E28) kommen die Kandidaten in der Reihenfolge der Häufigkeit des Buchstabens, nicht in der Reihenfolge der Zeichenliste. Grundlage ist die ThaiStat-Rangliste der Universität Chulalongkorn (wiedergegeben von gorgai.net): ข vor ฃ, ถ vor ฐ. Eine Messung an den Wörterbuchdaten ersetzt die Reihenfolge, sobald es sie gibt. Beispiele: `taa5` ergibt ถา, `kaa5` ergibt ขา. | 2026-12-11 | bestätigt, Reihenfolge Annahme |
| E32 | Cluster: Ein Anlaut und `r`, `l` oder `w` direkt hintereinander ergeben einen Cluster. Kernwörter: `gr` กร, `gl` กล, `gw` กว, `kr` คร, `Kr` ขร, `kl` คล, `Kl` ขล, `kw` คว, `Kw` ขว, `bpr` ปร, `bpl` ปล, `dtr` ตร, `pr` พร, `pl` พล, `Pl` ผล. Fremdwörter: `fr` ฟร, `fl` ฟล, `br` บร, `bl` บล, `dr` ดร, `tr` ทร (Annahme). Der Ton richtet sich nach der Klasse des ersten Buchstabens. `-` trennt (`g-r` ist kein Cluster). `#` wirkt im Cluster nicht. Der Tonwechsel nach E28 gilt nur, wenn der Cluster mit dem anderen Buchstaben existiert (คร zu ขร, คล zu ขล, คว zu ขว, พล zu ผล); sonst bleibt der Buchstabe und das Wort ohne Tonzeichen. Das Wörterbuch hat Vorrang. Falsche Cluster (จร, ทร, สร, ศร) und ทร in ทราบ und โทร kommen aus dem Wörterbuch. | 2026-12-11 | bestätigt, `tr` Annahme |
| E33 | Die Paiboon-Eingabe ist ein eigenes Schema mit der ID `thp` und dem Label "Thai (Paiboon)". `th` bleibt die Rota-Belegung. | 2026-12-11 | bestätigt |
| E34 | `y` dreht durch ย, ญ, อย und wieder ย (`y` ย, `y#` ญ, `y##` อย). Damit ist A4 bestätigt. อย hat die Klasse mittel (Annahme). Im Wörterbuch kommt อ bei den vier Wörtern อย่า, อยู่, อย่าง und อยาก automatisch (Schlüssel `yaa2`, `yuu2`, `yaang2`, `yaak`, Rangfolge nach W4); in den Silbenregeln gibt es das อ nur mit `y##`. | 2026-12-11 | bestätigt, Klasse Annahme |
| E35 | Ein Großbuchstabe bei den tiefen Sonoranten dreht nur durch Varianten, für die es ห davor gibt: `Y` หย, `Y#` หญ, `Y##` wieder หย; `N` หน, `M` หม, `Ng` หง, `R` หร, `L` หล, `W` หว. Für ณ und ฬ gibt es kein ห davor, daher bleiben `N#` bei หน und `L#` bei หล. | 2026-12-11 | bestätigt |
| E36 | Lebend sind Silben auf klingenden Auslaut (`n`, `m`, `ng`), auf lange offene Vokale und auf Vokale mit Gleitlaut: ไ◌, ใ◌, เ◌า, ◌ำ, ◌ัย sowie alle Diphthonge auf `y` oder `w`. Tot sind Silben auf harten Auslaut (`k`, `t`, `p`, `f`, `ch`, `s`, `j`) und kurze offene Vokale. | 2026-12-11 | bestätigt |
| E37 | Ohne Tonziffer und ohne Akzent entsteht kein Tonzeichen, und E28 greift nicht. | 2026-12-11 | bestätigt |
| E38 | Bei gesetztem Tonzeichen entfällt ็ auch bei เ◌็ und แ◌็ (erweitert E2). | 2026-12-11 | bestätigt |
| E39 | ◌ัย wird mit `ay` eingegeben; ไ bleibt `ai`, ใ bleibt `ai#` (E24). | 2026-12-11 | bestätigt |
| E40 | Die Diphthonge haben eigene Eingaben, aufgeführt in der Zeichenliste (Vokale 31 bis 45) und abgeleitet aus E3, E4, E8, E9, E19 und E39. Wo E3, E4 und E8 beide Längen gleichwertig nennen, gilt das auch für die Eingabe. | 2026-12-11 | bestätigt |
| E41 | In `thp` wirkt `\` wie `-` (Silbentrenner, nicht in der Ausgabe). `\+` ergibt `+`. `+` bleibt ๆ nach E12. | 2026-12-11 | bestätigt |
| E42 | Eine nicht lesbare Silbe bleibt unverändert lateinisch stehen; die übrigen Silben desselben Worts werden umgewandelt (A6). | 2026-12-11 | bestätigt |
| E43 | `am` ergibt ◌ำ (Vokalzeile 25). `am#` ergibt ◌ัม, also kurzes `a` mit Auslaut `m`: `gam` → กำ, `gam#` → กัม. Das `#` hinter dem Vokal ist ein Umschalter wie bei E24; die Drehung nach E23 gilt nur für Konsonanten. Von `a#m` (Ro han, E27: `ga#m` → กรรม) unterscheidet sich `am#` durch die Stellung des `#`. | 2026-12-11 | bestätigt |
| E44 | In den Silbenregeln sind die kurze und die lange Form von `ia`, `ʉa`, `ua` getrennt eingebbar. `ia`, `eua`, `ua` ergeben die kurze Form (offen เ◌ียะ, เ◌ือะ, ◌ัวะ), `iia`, `eeua`, `uua` die lange (offen เ◌ีย, เ◌ือ, ◌ัว). Geschlossen schreiben beide Längen gleich (เ◌ีย, เ◌ือ, ◌ว mit Auslaut); die Länge bestimmt den Silbentyp (E36): kurz mit hartem Auslaut ist kurz tot, lang ist lang tot. E25 ist ersetzt; die Wörterbuchschlüssel folgen E20. | 2026-12-11 | bestätigt |
| E45 | `or#` und `O#` ohne Endkonsonant sind nicht lesbar: die Silbe bleibt lateinisch (E42), weil ◌็อ nur in geschlossener Silbe vorkommt (E2). ก็ (`goor3`) ist ein Wörterbuchwort (Stufe 2); die Silbenregeln liefern dafür ก้อ. | 2026-12-11 | bestätigt |
| E46 | Rangfolge bei mehreren Wörterbuchtreffern: Hauptwort vor Variante (W8), danach absteigende Häufigkeit (E14), danach der Treffer, dessen Thai-Schreibung der Regelausgabe der Silbenregeln entspricht, danach alphabetisch nach der Thai-Schreibung. Die Regelausgabe überstimmt weder den Hauptwort-Vorrang noch die Häufigkeit. Ohne Treffer bleibt sie der Rückfall (W5). Ersetzt E15. Grundlage: Messung 2026-12-11 (Abschnitt Messwerte Rangfolge). | 2026-12-11 | bestätigt |
| E47 | Einträge aus nur einem Thai-Zeichen (Buchstabennamen wie ก, น, ด) kommen nicht ins Wörterbuch. Ihre Häufigkeit ist die des Zeichens im Text und stellt sie vor das Wort (น vor นอ bei `noor`). Das Erzeugungsskript (W7) lässt sie aus. Ein Wort aus einem Buchstaben mit Vokal- oder Tonzeichen (zum Beispiel ก็) zählt zwei Zeichen und bleibt. | 2026-12-11 | bestätigt |
| E48 | Hat bei mehreren Wörterbuchtreffern das Hauptwort keine Häufigkeit und eine Variante eine, steht die Variante vor dem Hauptwort (Ausnahme zu W8; sonst gilt E46). Hat das Hauptwort eine Häufigkeit, bleibt es vor der Variante, auch wenn diese häufiger ist, weil sonst Kurzformen und Wortteile wie ธุร und ชีว vorn stünden. Grundlage: Messung 2026-12-11 (Abschnitt Messwerte W8), betroffen sind 13 Gruppen je Modus. | 2026-12-11 | bestätigt |
| E49 | Ro han (`a#` mit Endkonsonant, E27) schreibt kein Tonzeichen. Ein gesetzter Ton wird wie bei nicht schreibbarem Ton (E28) ignoriert: `ga#m1` ergibt กรรม. Ohne Endkonsonant gilt ◌ั (E27) und der Ton wie bei jeder Silbe. Grundlage: Messung 2026-12-11 (Abschnitt Messwerte Ro han). | 2026-12-11 | bestätigt |
| E50 | Wörterbuchschlüssel und Ton: Der Schlüssel eines Wortes trägt je Silbe die Tonziffer 1 bis 5 (1 mittel, E10). Eine Silbe ohne Tonangabe in der Eingabe passt zu jedem Ton dieser Silbe, eine Silbe mit Tonangabe nur zu demselben Ton. Ein zweiter Schlüssel ohne Ton entfällt. | 2026-12-11 | bestätigt |
| E51 | Trenner beim Abgleich: Beim Abgleich mit dem Wörterbuch bleiben Bindestriche in der Eingabe und im Schlüssel unberücksichtigt; `saawatdii` und `saa-wat-dii` finden dasselbe Wort. Die Silbenregeln brauchen den Trenner weiter (E1). | 2026-12-11 | bestätigt |
| E52 | Laden: Die Wörterbuchdatei wird erst beim ersten Gebrauch von `thp` geladen (E21). Die Umwandlung wartet nicht auf die Datei: Bis sie geladen ist, gelten die Silbenregeln (W5), danach wird der Text neu umgewandelt. Schlägt das Laden fehl, gelten die Silbenregeln. | 2026-12-11 | bestätigt |
| E53 | Ein Zähler 0 in der Häufigkeitsdatei zählt wie ein fehlendes Wort: keine Häufigkeit. Das gilt für W4, E46 und E48; die Wörterbuchdatei trägt dann keine Häufigkeit. Die Messwerte oben (Stand 2026-12-11) zählen den Zähler 0 noch als Häufigkeit. | 2026-12-12 | bestätigt |
| E54 | Die Klasse je Silbe (W9) bestimmt das Erzeugungsskript aus der Thai-Schreibung, soweit sich die Silben eindeutig den Thai-Buchstaben zuordnen lassen. Es misst vorher, bei wie vielen Wörtern das der Fall ist, und meldet die Zahl. Ein Eintrag ohne eindeutige Klasse trifft bei einem Großbuchstaben in der Eingabe nicht; nach E7 gelten dann die Silbenregeln für das ganze Wort. | 2026-12-12 | bestätigt |
| E55 | Variante im Sinne von W8, E46 und E48 ist ein Wort, dessen Einträge in allen Bedeutungen `alt_of` oder eines der Tags `obsolete`, `archaic`, `dated`, `rare`, `misspelling`, `nonstandard`, `proscribed` oder `alt-of` tragen. Das Tag `alternative` zählt nicht dazu. Grundlage: Messung 2026-12-12 (Abschnitt Messwerte A7). | 2026-12-12 | bestätigt |
| E56 | Beim Erzeugen der Schlüssel (W2) gelten die Gedankenstriche U+2013 und U+2014 wie `-`. Grundlage: Lauf 2026-12-12 (Abschnitt Messwerte Klassen), 4 Schlüssel mehr lesbar (3 statt 7 nicht lesbar). | 2026-12-12 | Entwurf |
| E57 | Zu E54: Ein Anlaut passt nur, wenn alle Buchstaben seines Eintrags in der Eingabetabelle an der Stelle stehen (zum Beispiel หน für `N`); ห als Vorlaut gilt also nur mit dem zweiten Buchstaben. Ein Konsonant hinter einem Vorvokal (เ แ โ ไ ใ) beginnt immer eine Silbe. Grundlage: Lauf 2026-12-12 (Abschnitt Messwerte Klassen). | 2026-12-12 | Entwurf |
| E58 | Zu E54: Ein ห vor ง ญ น ม ย ร ล ว beginnt immer eine Silbe (Vorlaut-ห). Ausnahme sind Wörter, die พรหม oder พราหมณ์ enthalten; dort gilt die Zuordnung ohne diese Regel, weil in พรหม (`prom1-ma4`) die zweite Silbe vermutlich mit ม beginnt (Ton 4 passt zur tiefen Klasse; Ableitung aus den Tonregeln, nicht aus einer Quelle belegt). Grundlage: Lauf 2026-12-12 mit der Option `--h-rule` (Abschnitt Messwerte Klassen). | 2026-12-12 | bestätigt |

## Annahmen (nicht bestätigt)
- A1: Durchzählen mit `#` (E13), Reihenfolge der Zeichenliste.
- A2: entfällt, siehe E6.
- A3: entfällt, siehe E10.
- A4: entfällt, siehe E34.
- A5: entfällt, siehe E8.
- A6: Unbekannte Zeichen bleiben unverändert; für Satzzeichen gilt E30.
- A7: entfällt, siehe E55.

## Wörterbuch, Stufe 2 (Entwurf)
| Nr. | Entwurf |
|---|---|
| W1 | Quelle: englisches Wiktionary über die kaikki.org-Rohdaten, Paiboon aus `sounds[].roman` mit `raw_tags` = `Paiboon` (E17). |
| W2 | Schlüssel: Paiboon in Kleinbuchstaben, je Silbe mit Tonziffer (E50), Silben mit `-`, ohne Bindestrich am Rand; beim Abgleich zählen Bindestriche nicht (E51). |
| W3 | Wörter mit `#` werden nicht nachgeschlagen. Großbuchstaben filtern die Treffer nach Klasse (E6, E7). |
| W4 | Mehrere Treffer: Rangfolge nach E46 (Hauptwort vor Variante (W8), danach absteigende Häufigkeit (E14), danach der Treffer gleich der Regelausgabe, danach alphabetisch nach Thai-Schreibung); Wörter ohne Häufigkeit am Ende. |
| W5 | Ohne Treffer gelten die Silbenregeln. |
| W6 | Eigene Datei außerhalb von `src/`, eigene Lizenzdatei, Eintrag in NOTICE.md. Wiktionary-Text steht unter CC BY-SA 4.0 und GFDL. |
| W7 | Erzeugung durch ein Skript unter `tools/`, das die komprimierte Rohdatei zeilenweise liest und nur Thai-Einträge verarbeitet (E17). Einträge aus nur einem Zeichen lässt das Skript aus (E47). |
| W8 | Schreibvarianten und veraltete Formen bleiben im Wörterbuch, stehen aber hinter dem Hauptwort. Ausnahme E48. |
| W9 | Die Datei enthält je Silbe die Klasse des Anlauts, abgeleitet aus der Thai-Schreibung beim Erzeugen. |

## Messwerte (Stand 2026-12-09, 21.085 JSONL-Zeilen, 18.589 geprüfte Paiboon-Wortpaare)
- Silbenregeln allein: 8.026 exakt (43,2 %); 17 Paare mit fehlenden Vokalen.
- Schlüssel mit Ton: 91,8 % der Wort-Schlüssel-Paare eindeutig (16.895/18.412); ohne Ton: 82,6 % (15.072/18.253). Wörter mit mehreren Aussprachen: 1.064/17.267.
- Varianten: 17.352 Wörter mit Paiboon; 720 Schreibvarianten, 263 veraltet oder selten, 43 Einzelbuchstaben. Ohne Varianten sind 95,3 % (mit Ton) bzw. 85,7 % (ohne Ton) eindeutig.

## Messwerte Häufigkeit (Stand 2026-12-10, Phupha wordfreq.csv, 62.262 Zeilen gelesen)
- Wörterbuchwörter mit Paiboon: 17.534; davon mit Häufigkeit 13.475 (76,9 %), ohne 4.059 (davon 54 mit Leerzeichen). Ohne Häufigkeit stehen vor allem Sonderzeichen, Zahlen und Zusammensetzungen.
- Homophon-Gruppen (gleicher Paiboon-Schlüssel mit Ton, mindestens zwei Wörter): 673. Alle Wörter mit Häufigkeit: 365 (54,2 %); teils: 247 (36,7 %); keines: 61 (9,1 %).
- Folge: Die Rangfolge nach E14 wirkt in 612 von 673 Gruppen (90,9 %); in 61 Gruppen entscheidet nur der Rückfall nach W4 (Hauptwort vor Variante, dann alphabetisch).
- Quelle: Messskript außerhalb des Repositorys; Zahlen aus der Ausgabe des Nutzers.

## Messwerte Rangfolge (Stand 2026-12-11, 17.534 Wörter mit Paiboon, 62.264 Häufigkeiten)
- Gruppen mit mindestens zwei Wörtern: 708 mit Ton, 1.293 ohne Ton. Die 673 aus dem Abschnitt davor sind eine frühere Messung, der Unterschied ist nicht geklärt.
- Regelausgabe entspricht keinem Treffer: 341 (48,2 %) und 575 (44,5 %). Sie entspricht Rang 1: 217 (30,6 %) und 458 (35,4 %). Sie entspricht einem anderen Treffer: 150 (21,2 %) und 260 (20,1 %).
- Stufe A (Regelausgabe zuerst): Von 128 (mit Ton) und 230 (ohne Ton) Gruppen, in denen beide Treffer eine Häufigkeit haben, hat Rang 1 eine 10- bis 100-fache Häufigkeit in 42 und 70 Gruppen, eine über 100-fache in 20 und 21 (zum Beispiel ใจ gegen ไจ, ได้ gegen ด้าย, ให้ gegen ไห้, อย่า gegen หย่า).
- Stufe B (Regelausgabe nur bei Gleichstand): 3 Gruppen mit Ton und 3 ohne Ton (Näherung ohne Variantenstatus, das Skript zählt 0 und 1).
- Einzelzeichen als Rang 1: 29 Gruppen mit Ton, 27 ohne Ton (zum Beispiel น vor นอ).
- Treffer häufiger als Rang 1: 3 Gruppen mit Ton, 11 ohne Ton; W8 ist im Abschnitt Messwerte W8 gemessen (E48).
- Quelle: Messskript außerhalb des Repositorys (thai-messung-stufe-a.js); Zahlen aus der Ausgabe des Nutzers.

## Messwerte W8 (Stand 2026-12-11, 17.534 Wörter mit Paiboon, 62.262 Häufigkeiten)
- Gruppen mit mindestens zwei Wörtern (Einzelzeichen ausgenommen, E47): 693 mit Ton, 1.288 ohne Ton. Der Schlüssel stammt aus den Rohdaten, daher weichen die Zahlen leicht von den vorigen ab. Mit Hauptwort und Variante: 345 und 392.
- Variante häufiger als das beste Hauptwort: 58 und 67 Gruppen, davon Hauptwort ohne Häufigkeit 13 und 13; Faktor ab 10: 27 und 29; ab 100: 14 und 15.
- Beispiele, in denen die Variante üblich ist: เชอร์รี่ gegen เชอร์รี, เนคไท gegen เน็กไท, ตุ๊กตุ๊ก gegen ตุ๊ก ๆ, น้ำมนต์ gegen น้ำมนตร์. Beispiele für Kurzform oder Wortteil: ธุร gegen ธุระ, ชีว gegen ชีวะ, อัศว gegen อัศวะ (Einschätzung, nicht gemessen).
- Die übrigen Gruppen mit Umkehrung sind nicht einzeln durchgesehen (Liste thai-w8.tsv, außerhalb des Repositorys).
- Quelle: Messskript außerhalb des Repositorys; Zahlen aus der Ausgabe des Nutzers.

## Messwerte Ro han (Stand 2026-12-11, Rohdaten kaikki.org, 21.085 Thai-Zeilen)
- Wörter mit รร: 391, davon 390 mit Paiboon; mit Tonzeichen 68 (alle mit Paiboon).
- Stellung des Tonzeichens: zwischen erstem Konsonanten und รร 0, direkt nach รร 10, sonstige 58.
- Die 10 Wörter „nach รร“ sind zwei getrennte Silben (ร am Ende der einen, ร am Anfang der nächsten), zum Beispiel การร้อน (`gaan-rɔ́ɔn`), keine Ro han. In den 25 durchgesehenen Wörtern der Gruppe „sonstige“ steht das Tonzeichen auf einer anderen Silbe als der Ro-han-Silbe (zum Beispiel ไม้บรรทัด, ผู้รับพินัยกรรม); die übrigen 33 sind nicht einzeln durchgesehen.
- Quelle: Messskript außerhalb des Repositorys; Liste thai-rorhan.tsv; Zahlen aus der Ausgabe des Nutzers.

## Messwerte A7 (Stand 2026-12-12, Rohdaten kaikki.org, 17.487 Wörter mit Paiboon und mindestens zwei Zeichen)
- Variante nach A7 (strikt): 1.066 Wörter. Mit dem Tag `alternative` als zusätzlichem Kriterium: ebenfalls 1.066.
- Wörter mit mindestens einer Bedeutung mit dem Tag `alternative`: 390. Keines davon wird dadurch zur Variante, weil jedes noch eine Bedeutung hat, die keine Variante ist.
- Folge: Das Tag ändert weder den Variantenstatus noch die Rangfolge. Quelle: Messskript außerhalb des Repositorys (thai-messung-a7.js); Zahlen aus der Ausgabe des Nutzers.

## Messwerte Klassen (Stand 2026-12-12, Rohdaten kaikki.org, 17.487 Wörter mit Paiboon und mindestens zwei Zeichen)
- Erster Lauf des Skripts `tools/build-thai-dict.js` (ohne E56 bis E58): 18.630 Einträge; Klasse eindeutig 17.375 (93,3 %), mehrdeutig 996 (5,3 %), keine 259 (1,4 %); 7 Schlüssel nicht lesbar.
- Mit E56 und E57: 18.634 Einträge; eindeutig 17.706 (95,0 %), mehrdeutig 668 (3,6 %), keine 260 (1,4 %); 3 Schlüssel nicht lesbar (Auslassungspunkte, das Zeichen ʔ).
- Mit der ห-Regel ohne Ausnahme (Option `--h-rule`): eindeutig 18.271 (98,1 %), mehrdeutig 97 (0,5 %), keine 266 (1,4 %). Gegenüber dem Stand ohne die Regel: 570 Einträge von mehrdeutig zu eindeutig, 5 von eindeutig zu keine (พรหม, พรหมลิขิต, พราหมณ์, พรหมแดน, พรหมวิหาร), 1 von mehrdeutig zu keine (หน้าอินทร์หน้าพรหม). Liste thai-h-regel.tsv (576 Zeilen, außerhalb des Repositorys).
- Von 26 Einträgen mit ร direkt vor ห gehören 11 zur Familie พรหม; 15 sind richtig (unter anderem การหมั้น, การหย่า, ทวารหนัก, นครหลวง, สารหนู). Darum gilt die Ausnahme (E58) für Wörter und nicht für die Buchstabenfolge ร vor ห.
- Durchsicht von 30 zufälligen geänderten Einträgen durch Perplexity (Klasse der Silbenanlaute gegen die Thai-Schreibung, keine unabhängige Quelle): 29 stimmig, พรหม (`prom1-ma4`, `th`) nicht.
- Verbleibende mehrdeutige Einträge (97) sind nicht einzeln durchgesehen; Beispiele: ถึงอย่างนั้น, ตัวอย่าง, ที่อยู่, ยุคหินใหม่.
- Quelle: Skript `tools/build-thai-dict.js` (Stand Commit 715464d); Zahlen aus der Ausgabe des Nutzers.
