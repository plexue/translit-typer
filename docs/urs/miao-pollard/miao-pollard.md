# Miao (Pollard-Schrift)

Datum: 2026-12-18. Issue: #616. Meilenstein: keiner. Schema-ID: offen. Status: siehe Tabelle.

Auftrag des Nutzers (2026-12-18): "Miao (Pollard) – damit fangen wir an". Hervorgegangen aus #615.

## Ist-Stand

- Miao (Pollard) fehlt im Bestand. Titelsuche und Codesuche nach "Pollard" am 2026-12-18 ohne Treffer; `src/` ist nicht vollständig gelesen. Auf `main` gibt es keinen Ordner `docs/urs/miao-pollard/` (Stand 2026-12-18).
- Die Pollard-Schrift ist eine Abugida, Schreibrichtung links nach rechts. Sie wurde für A-Hmao entworfen (en.wikipedia.org: Pollard script; de.wikipedia.org: Pollard-Schrift).
- Unicode-Block "Miao" (U+16F00 bis U+16F9F), seit Unicode 6.1 (Januar 2012). ISO 15924: Plrd.
- Die Vokale stehen als Zeichen am Konsonanten; die Stellung des Zeichens drückt den Ton aus (en.wikipedia.org).
- Alle Zeichen liegen außerhalb der BMP (siehe Hinweise).

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Ordnername | `miao-pollard` (Sprache A-Hmao, Schrift Pollard; AU-O2 nennt die Sprache, `ahom` den Namen der Schrift) | Annahme | 2026-12-18 |
| E2 | Aufbau | Drei Dateien: `miao-pollard.md`, `miao-pollard-zeichenliste.md`, `miao-pollard-fragen.md`. Die Zeichenliste der Fassung 1936 liegt als Entwurf vor (E24); die Fassung 1988 folgt. | Annahme (AU-G1) | 2026-12-18 |
| E3 | Spalten der Zeichenliste | Neun Spalten nach ZL-Z10 (`docs/urs-allgemein/zeichenlisten.md`) | Annahme | 2026-12-18 |
| E4 | Zuordnung Zeichen zu Latein und IPA | Entwurf; vorgesehene Quellen: Omniglot-Chart (`omniglot.com/charts/ahmao.pdf`), Anhang 1 von L2/97-104 (IPA, Pinyin, Fassungen 1936 und 1988) und r12a (A-Hmao orthography notes). Alle drei sind noch nicht vollständig gelesen. | Entwurf | 2026-12-18 |
| E5 | Aufnahme der Schrift | Miao (Pollard) wird als neue Schrift aufgenommen | bestätigt (Nutzer: "Miao (Pollard) – damit fangen wir an") | 2026-12-18 |
| E6 | Sprache | Nur A-Hmao (`hmd`). Weitere Sprachen (zum Beispiel `hmz`, `lpo`, `sfm`) sind nicht Teil dieser URS. | bestätigt (Nutzer, "Bestätigt" zum Vorschlag "nur A-Hmao") | 2026-12-18 |
| E7 | Fassungen der Schrift | Zwei Varianten: die Fassung von 1936 und die Chuxiong-Fassung von 1988 (ZL-B9, je ein Abschnitt der Zeichenliste). Standard und archaische Zeichen: siehe E14 und E15. | bestätigt (Nutzer: "Beide Versionen als Varianten") | 2026-12-18 |
| E8 | Eingabeprinzip | Pinyin-Latein. Einzelheiten siehe E9 bis E12. | bestätigt (Nutzer: "Pinyin-Latein soll es werden") | 2026-12-18 |
| E9 | Eingabe der Töne (F4) | Der Ton steht als Pinyin-Tonbuchstabe am Silbenende: 1 `b`, 2 `x`, 3 `d`, 4 `l`, 5 `t`, 6 `s`, 7 `k`, 8 `f` (Omniglot-Chart, en.wikipedia.org: A-Hmao language). Die Nummern folgen Omniglot und hunterwb; EKI zählt anders (`d` 1, `b` 2, `t` 3, `x` 4, `k` 5, `s` 6, `l` 7, `f` 8). Für die Eingabe zählen die Buchstaben. In der Fassung 1988 ergibt der Buchstabe das Tonzeichen; Ton 3 (`d`) hat kein Tonzeichen. In der Fassung 1936 gibt der Buchstabe die Position des Reims vor. Die Zuordnung steht in E17. | bestätigt (Nutzer: Option A); Ausgabe je Fassung siehe E17 | 2026-12-18 |
| E10 | Pinyin-Schreibweise (F9 b) | Lateinische Orthografie "Ad Hmaob", Spalte 2 im Omniglot-Chart. Sie entspricht dem Pinyin von 1990 laut Enwall; das ist nicht vollständig belegt. Dazu gehört `ng` für den vorgenasalierten Laut (ᵑk) und `ngg` für ŋ; `ang` und `iang` für den Reim ɑɯ̯. Die Umschrift in Spalte 1 des Charts ist eine ältere Schreibweise und gilt nicht als Eingabe. | bestätigt (Nutzer: "Ja, der Vorschlag für b gilt"); Pinyin-Stand 1990: nicht vollständig belegt | 2026-12-18 |
| E11 | j, q, x gegen zh, ch, sh (F9 a) | Beide Schreibweisen werden akzeptiert: `zh` und `j`, `ch` und `q`, `sh` und `x`, `nzh` und `nj`, `nch` und `nq` ergeben denselben Buchstaben. | bestätigt (Nutzer: Option A) | 2026-12-18 |
| E12 | Silbengrenzen (F9 c) | Die Reihenfolge Anlaut, Reim, Tonbuchstabe entscheidet: Der erste Buchstabe nach einem Reim ist der Tonbuchstabe, danach beginnt eine neue Silbe. Zusätzlich trennen Leerzeichen, `+` und `\` die Silben (ER-T2). | bestätigt (Nutzer: Option A) | 2026-12-18 |
| E13 | Ziffern (F7) | Keine eigenen Ziffern. Ziffern bleiben ASCII, `#` vor einer Ziffer hat keine Wirkung (ER-Z4). | bestätigt (Nutzer: "F7 direkt mit Vorschlag annehmen") | 2026-12-18 |
| E14 | Standard der Fassungen (F3) | Standard (erster Abschnitt der Zeichenliste) ist die Fassung 1936. Belege: r12a (Nutzer bevorzugen 1936), Dokumentation der Schriftart Miao Unicode (Position ist die häufigste Tonmarkierung), fsymbols, L2/97-104 (1936 stabil und in Gebrauch). Wikipedia und Find a Bible nennen 1988 als aktuelle Fassung, ohne Häufigkeit. Zahlen zur Verbreitung fehlen. | bestätigt (Nutzer: "Diese wird der Standard", nach Recherche) | 2026-12-18 |
| E15 | Archaische und Reformzeichen (F3) | Archaische Zeichen und Reformzeichen der 1950er Jahre kommen in einen eigenen Abschnitt der Zeichenliste. Ihre Eingabe ist offen. | bestätigt (Nutzer: "B") | 2026-12-18 |
| E16 | Silbe ohne Tonbuchstaben (F10) | Eine Silbe ohne Tonbuchstaben gilt als `d` (Ton 3). | bestätigt (Nutzer: "Nimm Vorschlag A") | 2026-12-18 |
| E17 | Positionszeichen und Tonzeichen (F11) | Fassung 1936, Zeichen direkt hinter dem Vokal: `d` U+16F91 (ABOVE); `b` und `t` U+16F90 (TOP RIGHT); `x` U+16F8F (RIGHT); `l`, `k`, `s`, `f` kein Zeichen (Grundlinie). U+16F92 (BELOW) gehört zur Fassung 1917 und wird in 1936 nicht verwendet. Fassung 1988, Tonzeichen hinter dem Reim: `b` 𖾔, `x` 𖾓, `l` 𖾕, `t` 𖾖, `s` 𖾗, `k` 𖾘, `f` 𖾙; `d` kein Zeichen. Maßgeblich ist Enwall (Nutzer, 2026-12-18): Band 2, Tabelle der Reform 1949/50 mit den Positionen 1 Kopf, 2 Schulter, 3 Taille, 4 Fuß (Kategorien I bis VIII gleich `b`, `x`, `d`, `l`, `t`, `s`, `k`, `f`; VII gleich IV, VIII gleich VIa). Enwalls Tabelle zur Fassung 1936 ist nicht gelesen. Weitere Quellen: hunterwb, EKI (kblhmd2), UTN #56, L2/07-299. Southampton ordnet `x` anders ein. `ad` in "Ad Hmaob" ist eine Ausnahme (F1g). | bestätigt (Nutzer: Option A); Enwall maßgeblich und Ausnahme `Ad`: Nutzer, 2026-12-18 | 2026-12-18 |
| E18 | Schriftart (F6) | Noto Sans Miao (Google; 365 Glyphen, 154 Zeichen des Blocks, nur Regular). Ein Layouttest der Positionszeichen im Browser steht aus. Lizenz und Einbindung (lokal oder Webfont) sind nicht geprüft. | bestätigt (Nutzer: Option A) | 2026-12-18 |
| E19 | Schreibweise im Code (F8) | In `.js` steht jedes Nicht-ASCII-Zeichen als `\uXXXX` bis U+FFFF und als `\u{X...}` darüber (zum Beispiel `\u{16F00}`); `\uXXXXX` mit fünf Ziffern ist in JavaScript ungültig. In `.css` gilt `\XXXXXX`, in HTML außerhalb von `<script>` `&#xXXXXX;`. `tests/ascii.test.js` prüft nur ASCII, nicht die Schreibweise. Eine neue Datei in `src/` ohne Eintrag in ALTLASTEN muss vollständig ASCII sein. Die Projektanweisung (Zeichenregel) ist noch anzupassen; ob `docs/urs-allgemein/` dieselbe Regel enthält, ist nicht gelesen. | bestätigt (Nutzer: "Lass uns E19 so eintragen") | 2026-12-18 |
| E20 | Aufbau der Zeichenliste | Eine Zeile je Eingabeelement (Variante A): die Zeile zeigt die fertige Ausgabe zu einer lateinischen Eingabe, auch wenn sie aus mehreren Unicode-Zeichen besteht (zum Beispiel `p` ergibt U+16F00 U+16F51; `nb` ergibt U+16F50 U+16F00). Die Ausgabe der Töne je Fassung steht in E17; in der Fassung 1936 haben `l`, `k`, `s`, `f` keine Ausgabe. Beispielwörter sind Annahme, solange kein belegtes Wort gefunden ist (ZL-B11). | bestätigt (Nutzer: "Nimm Variante A und trag sie ein") | 2026-12-18 |
| E21 | `hx` (F13) | `h` und `hx` ergeben dasselbe Zeichen 𖼦 (U+16F26). r12a ordnet für 1936 `x` dem Zeichen 𖼦 zu; hunterwb und ru.wikipedia führen 𖼨 (U+16F28) für ɣ (F16). | bestätigt (Nutzer: "1. A") | 2026-12-18 |
| E22 | `nr` (F14) | `n` und `nr` ergeben dasselbe Zeichen 𖼐 (U+16F10), wie in der Fassung 1936 (r12a). In der Fassung 1988 hat ɳ ein eigenes Zeichen. | bestätigt (Nutzer: "2. A") | 2026-12-18 |
| E23 | `r` und `rr` (F15) | `r` ergibt 𖼻 (U+16F3B, [z]); `rr` ergibt 𖼵 (U+16F35, [ʐ]), das Zeichen für Lehnwörter. Die Eingabe `rr` ist ein Vorschlag ohne Beleg. | bestätigt (Nutzer: "Die Variante für Lehnwörter soll auch erreichbar sein"; "Nimm Option A für das dritte Zeichen") | 2026-12-18 |
| E24 | Zeichenliste Fassung 1936 | Entwurf in `miao-pollard-zeichenliste.md` (86 Zeilen: Anlaute, Reime, Tonpositionen). Zehn Reime (Nr. 73 bis 82) sind aus der EKI-Reimliste oder den Hanyu-Pinyin-Regeln abgeleitet (Annahme; Nutzer: "Leite die Reime aus den Pinyin-Regeln ab", "Übernehme die zehn Reime in die Zeichenliste"). Zuordnungen, IPA und Beispiele sind Entwurf oder Annahme. Die Fassung 1988 und die archaischen Zeichen folgen. | Entwurf | 2026-12-18 |

## Hinweise

- Offen sind: Layouttest der Positionszeichen (E18), Anpassung der Projektanweisung (E19), Lesen von `engine.js` und `src/44-abugida-engine.js` bei der Umsetzung. Siehe `miao-pollard-fragen.md`.
- Pollard-Zeichen haben Codepoints ab U+16F00. Für Code gilt E19. `docs/` ist von der Zeichenregel ausgenommen.
- Der Typer wandelt nur in die Schrift um; es gibt keine Rückrichtung (Nutzer, 2026-12-18).
- Die Hilfeseite entsteht aus dieser URS (HS-W1, HS-W9); sie wird nicht von Hand geschrieben.
- Im Namen "Ad Hmaob" steht `Ad` in en.wikipedia.org und im Titel von Tao Shaohu mit U+16F90 (Schulter), "Ndeud" dagegen mit U+16F91. Der Typer erzeugt für `ad` nach E17 U+16F91. Die Ursache der Abweichung ist nicht belegt (F1g).

## Quellen und Lesestand

| Quelle | Lesestand (2026-12-18) |
|---|---|
| https://www.omniglot.com/writing/pollardmiao.htm | Text gelesen; das Chart ist ein Bild und nicht lesbar |
| https://www.omniglot.com/charts/ahmao.pdf | Ausschnitt gelesen (Initialen, Finale, Tonzeichen, lateinische Spalte), gekürzt |
| https://en.wikipedia.org/wiki/Pollard_script | Ausschnitt (Zeichentabellen und Geschichte gelesen, mit Auslassungen) |
| https://en.wikipedia.org/wiki/A-Hmao_language | Ausschnitt gelesen (Phonologie, Töne, Schrift) |
| https://www.unicode.org/notes/tn56/ | Seiten 1 bis 12 von 24 gelesen (PDF `utn56_Plrd-2.pdf`), dort abgeschnitten; Ausschnitt zu den Positionszeichen gelesen |
| https://www.unicode.org/L2/L1997/97104-Pollard.pdf | Text gelesen, mit Auslassungen; die Tabellen in Anhang 1 und 2 sind nicht lesbar |
| https://www.unicode.org/L2/L2007/07299-n3335.pdf | Ausschnitt gelesen (Tonkategorien, Speicherreihenfolge, Tonwerte) |
| https://de.wikipedia.org/wiki/Pollard-Schrift | Ausschnitt, mit Auslassungen |
| https://r12a.github.io/scripts/plrd/hmd.html | Hauptteil gelesen, gekürzt; die Tabelle "Consonant sounds to characters" nicht gelesen |
| https://hunterwb.com/miao | Tabelle "A-Hmao tones" vollständig gelesen; Rest Ausschnitt |
| https://arhiiv.eki.ee/knab/lat/kblhmd2.pdf | Ausschnitt gelesen (Töne, Pinyin, Reform 1988, Reimliste der lateinischen Schreibung) |
| https://web-archive.southampton.ac.uk/miao/pronunciation/soundssymbols.pdf | Text gelesen, mit Auslassungen; die Zeichen der Altschrift sind nicht lesbar |
| https://web-archive.southampton.ac.uk/miao/WritingMiao/m001eqv.pdf | Text gelesen; die Zeichen sind durch Codes ersetzt und nicht zuordenbar |
| https://ecura.ie/letters-pronunciation-and-tones-of-the-pollard-script/ | Ausschnitt gelesen (Tonpositionen) |
| https://find.bible/scripts/Plrd/ | Ausschnitt gelesen |
| https://fsymbols.com/emoji/collections/miao-pollard/ | Ausschnitt gelesen |
| https://notofonts.github.io/noto-docs/specimen/NotoSansMiao/ | Ausschnitt gelesen (Suchausschnitt) |
| https://fontsource.org/fonts/noto-sans-miao/about | Ausschnitt gelesen (Suchausschnitt) |
| https://github.com/silnrsi/script-miao/blob/master/fonts/miaounicode/README.md | Ausschnitt gelesen (Suchausschnitt) |
| `tests/ascii.test.js` (main) | vollständig gelesen |
| `src/13-osmanya.js` (main) | vollständig gelesen |
| `src/` (Verzeichnisliste, main) | Namen gelesen; Inhalt außer `13-osmanya.js` nicht gelesen |
| `docs/urs-allgemein/zeichenlisten.md` (main) | vollständig gelesen |
| https://phjamr.github.io/miao.html | nur Suchausschnitt gelesen |
| https://www.diva-portal.org/smash/get/diva2:796312/FULLTEXT02.pdf (Enwall, A Myth Become Reality, Band 2) | Ausschnitt gelesen (Tonkategorien, Positionstabelle der Reform 1949/50, Reform 1988); Enwalls Tabelle zur Fassung 1936 nicht gelesen; der Rest nicht gelesen |
| https://su.diva-portal.org/smash/get/diva2:796302/FULLTEXT02.pdf (Enwall, Band 1) | nicht gelesen (Volltext nicht ladbar) |
| https://www.omniglot.com/writing/ahmao.htm | Ausschnitt gelesen (Suchausschnitt; Pollard-Beispieltext und Chart nicht lesbar) |
| https://r12a.github.io/scripts/plrd/block.html | nicht gelesen (nur Titel) |
| https://ru.wikipedia.org/wiki/Письмо_Полларда und https://ru.wikipedia.org/wiki/Письменность_ахмао | Ausschnitt gelesen (Beispiel 𖼞𖽪𖾑 gleich [ku55], Tonzeichen 1988, Initialen und Finalen 1936); keine Zuordnung der Positionen zu Tonbuchstaben |
| Bild der Tonzuweisung (Omniglot, vom Nutzer gesendet) | gesehen; acht Höhen, Nummerierung wie EKI; ergibt keine Unicode-Positionen |
| https://en.wikipedia.org/wiki/Pinyin_table | Ausschnitt gelesen (Hanyu-Pinyin-Finalen als Grundlage der abgeleiteten Reime) |

## Offene Punkte

Siehe `miao-pollard-fragen.md`.
