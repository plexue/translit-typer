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
| E2 | Aufbau | Drei Dateien: `miao-pollard.md`, `miao-pollard-zeichenliste.md`, `miao-pollard-fragen.md`. Die Zeichenliste folgt, sobald das Omniglot-Chart gelesen ist. | Annahme (AU-G1) | 2026-12-18 |
| E3 | Spalten der Zeichenliste | Neun Spalten nach ZL-Z10 (`docs/urs-allgemein/zeichenlisten.md`) | Annahme | 2026-12-18 |
| E4 | Zuordnung Zeichen zu Latein und IPA | Entwurf; vorgesehene Quellen: Omniglot-Chart (`omniglot.com/charts/ahmao.pdf`), Anhang 1 von L2/97-104 (IPA, Pinyin, Fassungen 1936 und 1988) und r12a (A-Hmao orthography notes). Alle drei sind noch nicht vollständig gelesen. | Entwurf | 2026-12-18 |
| E5 | Aufnahme der Schrift | Miao (Pollard) wird als neue Schrift aufgenommen | bestätigt (Nutzer: "Miao (Pollard) – damit fangen wir an") | 2026-12-18 |
| E6 | Sprache | Nur A-Hmao (`hmd`). Weitere Sprachen (zum Beispiel `hmz`, `lpo`, `sfm`) sind nicht Teil dieser URS. | bestätigt (Nutzer, "Bestätigt" zum Vorschlag "nur A-Hmao") | 2026-12-18 |
| E7 | Fassungen der Schrift | Zwei Varianten: die Fassung von 1936 und die Chuxiong-Fassung von 1988 (ZL-B9, je ein Abschnitt der Zeichenliste). Die Reihenfolge der Abschnitte und damit der Standard sind nicht entschieden. Archaische Zeichen sind nicht entschieden. | bestätigt (Nutzer: "Beide Versionen als Varianten") | 2026-12-18 |
| E8 | Eingabeprinzip | Pinyin-Latein. Einzelheiten siehe E9 bis E12. | bestätigt (Nutzer: "Pinyin-Latein soll es werden") | 2026-12-18 |
| E9 | Eingabe der Töne (F4) | Der Ton steht als Pinyin-Tonbuchstabe am Silbenende: 1 `b`, 2 `x`, 3 `d`, 4 `l`, 5 `t`, 6 `s`, 7 `k`, 8 `f` (Omniglot-Chart, en.wikipedia.org: A-Hmao language). In der Fassung 1988 ergibt der Buchstabe das Tonzeichen (B, X, L, T, S, K, F); Ton 3 (`d`) hat kein Tonzeichen. In der Fassung 1936 gibt der Buchstabe die Position des Reims vor; die Zuordnung der Positionszeichen steht in F11. | bestätigt (Nutzer: Option A) für die Tonbuchstaben; Entwurf für die Ausgabe je Fassung | 2026-12-18 |
| E10 | Pinyin-Schreibweise (F9 b) | Lateinische Orthografie "Ad Hmaob", Spalte 2 im Omniglot-Chart. Sie entspricht dem Pinyin von 1990 laut Enwall; das ist nicht vollständig belegt. Dazu gehört `ng` für den vorgenasalierten Laut (ᵑk) und `ngg` für ŋ; `ang` und `iang` für den Reim ɑɯ̯. Die Umschrift in Spalte 1 des Charts ist eine ältere Schreibweise und gilt nicht als Eingabe. | bestätigt (Nutzer: "Ja, der Vorschlag für b gilt"); Pinyin-Stand 1990: nicht vollständig belegt | 2026-12-18 |
| E11 | j, q, x gegen zh, ch, sh (F9 a) | Beide Schreibweisen werden akzeptiert: `zh` und `j`, `ch` und `q`, `sh` und `x`, `nzh` und `nj`, `nch` und `nq` ergeben denselben Buchstaben. In der Rückrichtung wählt eine Kontextregel nach dem Reim (`j`, `q`, `x`, `nj`, `nq` vor Reimen, die mit [i] beginnen). | bestätigt (Nutzer: Option A); Kontextregel: Entwurf | 2026-12-18 |
| E12 | Silbengrenzen (F9 c) | Die Reihenfolge Anlaut, Reim, Tonbuchstabe entscheidet: Der erste Buchstabe nach einem Reim ist der Tonbuchstabe, danach beginnt eine neue Silbe. Zusätzlich trennen Leerzeichen, `+` und `\` die Silben (ER-T2). | bestätigt (Nutzer: Option A) | 2026-12-18 |

## Hinweise

- Offen sind: archaische Zeichen und Standard der Fassungen (F3), Ziffern (F7), fehlender Tonbuchstabe (F10), Positionszeichen der Fassung 1936 (F11), Schriftart und Code (F6, F8). Siehe `miao-pollard-fragen.md`.
- Pollard-Zeichen haben Codepoints ab U+16F00. Für Code gilt die Zeichenregel der Projektanweisung (Surrogatpaare bzw. Codepoint-Schreibweise); die Prüfung gegen `tests/ascii.test.js` steht aus. `docs/` ist von der Regel ausgenommen.
- Die Hilfeseite entsteht aus dieser URS (HS-W1, HS-W9); sie wird nicht von Hand geschrieben.

## Quellen und Lesestand

| Quelle | Lesestand (2026-12-18) |
|---|---|
| https://www.omniglot.com/writing/pollardmiao.htm | Text gelesen; das Chart ist ein Bild und nicht lesbar |
| https://www.omniglot.com/charts/ahmao.pdf | Ausschnitt gelesen (Initialen, Finale, Tonzeichen, lateinische Spalte), gekürzt |
| https://en.wikipedia.org/wiki/Pollard_script | Ausschnitt (Zeichentabellen und Geschichte gelesen, mit Auslassungen) |
| https://en.wikipedia.org/wiki/A-Hmao_language | Ausschnitt gelesen (Phonologie, Töne, Schrift) |
| https://www.unicode.org/notes/tn56/ | Seiten 1 bis 12 von 24 gelesen (PDF `utn56_Plrd-2.pdf`), dort abgeschnitten |
| https://www.unicode.org/L2/L1997/97104-Pollard.pdf | Text gelesen, mit Auslassungen; die Tabellen in Anhang 1 und 2 sind nicht lesbar |
| https://de.wikipedia.org/wiki/Pollard-Schrift | Ausschnitt, mit Auslassungen |
| https://r12a.github.io/scripts/plrd/hmd.html | Hauptteil gelesen, gekürzt; die Tabelle "Consonant sounds to characters" nicht gelesen |
| https://web-archive.southampton.ac.uk/miao/pronunciation/soundssymbols.pdf | Text gelesen, mit Auslassungen; die Zeichen der Altschrift sind nicht lesbar |
| https://web-archive.southampton.ac.uk/miao/WritingMiao/m001eqv.pdf | Text gelesen; die Zeichen sind durch Codes ersetzt und nicht zuordenbar |
| https://www.diva-portal.org/smash/get/diva2:796312/FULLTEXT02.pdf (Enwall, A Myth Become Reality) | nicht gelesen (nur Suchausschnitt) |
| https://www.omniglot.com/writing/ahmao.htm | nicht gelesen (nur Suchausschnitt) |
| https://r12a.github.io/scripts/plrd/block.html | nicht gelesen (nur Titel) |
| https://phjamr.github.io/miao.html | nicht gelesen (nur Suchausschnitt) |

## Offene Punkte

Siehe `miao-pollard-fragen.md`.
