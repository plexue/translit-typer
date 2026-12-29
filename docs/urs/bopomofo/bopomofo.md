# Bopomofo (Zhuyin), Entscheidungen

Stand: 2026-12-28. Status: Entwurf. Issue: #628.
Alle Einträge sind Entwurf oder Annahme, außer E1 bis E11 (bestätigt).

## Kopf

- Schema-Id: `bopo` (Bestand, ein Schema mit Variantenschalter nach E5)
- Bezeichnung: Bopomofo (Zhuyin, aus Pinyin)
- Region: Ostasien
- Schriftgruppe: Bopomofo, Yi und Lisu
- Richtung: links-nach-rechts (Annahme)
- Variantentitel: Sprache (Annahme, E5)
- Variante: `mandarin` (Mandarin, Standard) (Annahme, E5)
- Variante: `taiwanisch` (Taiwanesisch) (Annahme, E5)
- Variante: `hakka` (Hakka) (Annahme, E5)
- Variante: `kantonesisch` (Kantonesisch) (Annahme, E5)
- Zweiter Schalter bei Hakka (Annahme, E10): Titel "Dialekt"; `sixian` (Standard), `suedsixian`, `hailu`, `dabu`, `raoping`, `zhaoan`
- Code: Schema in `src/31-bopomofo-lisu.js` (Blob `e79d74a5`); Region und Schriftgruppe nach `docs/urs/schemaliste/schemaliste.md` (Zeile 132).
- Ordner: `docs/urs/bopomofo/`. Zeichenliste: `bopomofo-zeichenliste.md`. Fragen: `bopomofo-fragen.md`.

## Ist-Stand (nur gelesen, nicht mit der Engine berechnet)

- `bopo` wandelt Mandarin-Pinyin in Bopomofo um (`convertBopomofo`, `bpSyllable`). `BP_INIT` hat 21 Anlaute (gezählt), `BP_FIN` die Endungen.
- Töne: Tonziffern 0 bis 5 und Tonzeichen (Makron, Akut, Hatschek, Gravis); Ton 2, 3 und 4 ergeben ˊ ˇ ˋ hinter der Silbe, Ton 5 ergibt ˙ vor der Silbe, Ton 1 bleibt ohne Zeichen.
- `'` und `\` trennen Silben und erscheinen nicht in der Ausgabe.
- Satzzeichen am Wort- oder Zeilenende: `,` `.` `?` `!` `;` werden zu ， 。 ？ ！ ；.
- Hilfetext in `index.html` (Ausschnitt): Eingabe in Pinyin mit Tonziffern (`ni3 hao3`) oder Tonzeichen; `'` trennt Silben.
- Es gibt keine Eingabe für Taiwanesisch, Hakka oder Kantonesisch und keine Zeichen aus dem Block Bopomofo Extended (nur der Code `src/31-bopomofo-lisu.js` gelesen, andere Dateien nicht).

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Zuschnitt | Ein Ordner `bopomofo`, eine Zeichenliste, ein Abschnitt je Sprache (Mandarin, Taiwanesisch, Hakka, Kantonesisch) | bestätigt (Nutzer, Option A) | 2026-12-28 |
| E2 | Latein-Eingabe für Taiwanesisch (F1) | Tâi-lô mit ASCII-Zeichen (`nn` statt ⁿ, `oo` statt o͘, `ts`, `tsh`); Beispiele: `sann` ergibt ㄙㆩ, `tsiam` ergibt ㄐㄧㆰ, `oo` ergibt ㆦ (en.wikipedia.org, Taiwanese Phonetic Symbols, Ausschnitt); Tonschreibung siehe E7 | bestätigt (Nutzer, Option A; Empfehlung Annahme aus den Quellen) | 2026-12-28 |
| E3 | Latein-Eingabe für Hakka (F1) | Hakka Pinyin System mit ASCII-Zeichen (`ii` für ㄭ, `v` für ㄪ, `ng` für ㄫ, `-b` für ㄅ am Silbenende); Quelle: en.wikipedia.org, Hakka Pinyin System (Ausschnitt); Tonschreibung siehe E8 | bestätigt (Nutzer, Option A) | 2026-12-28 |
| E4 | Latein-Eingabe für Kantonesisch (F1) | Jyutping mit Tonziffern; Beispiele: `jyut6 jyu5` ergibt ㄩㄊˆ ㄩ˘, `gwong2 zau1 waa2` ergibt ㆼㄛㄫˇ ㄐㄡˉ ㄨㄚˇ (en.wikipedia.org, Cantonese bopomofo und Jyutping, Ausschnitte) | bestätigt (Nutzer, Option A) | 2026-12-28 |
| E5 | Schema-Ids (F3) | Ein Schema `bopo` mit Variantenschalter für Mandarin (Standard), Taiwanesisch, Hakka und Kantonesisch, Mechanismus wie Batak E15; Schlüssel `mandarin`, `taiwanisch`, `hakka`, `kantonesisch` und Titel "Sprache" | bestätigt (Nutzer, Option A); Schlüssel und Titel: Annahme | 2026-12-28 |
| E6 | Umfang (F2) | Taiwanesisch, Hakka, Kantonesisch wie in #628; die Zeichen für Hmu und Ge (U+31B8 bis U+31BA) erzeugt das Schema nicht, Eingabe `-` in der Zeichenliste (ZL-Z9) | bestätigt (Nutzer, Option A) | 2026-12-28 |
| E7 | Tonschreibung Taiwanesisch | Tonziffern wie bei Mandarin und Jyutping; Beispiele: `kong2` ergibt ㄍㆲˋ, `tiam7` ergibt ㄉㄧㆰ˫, `sian1` ergibt ㄒㄧㄢ (en.wikipedia.org, Taiwanese Phonetic Symbols, Ausschnitt); `tong3` ergibt ㄉㆲ˪ (Eingabe Annahme) | bestätigt (Nutzer, Option A) | 2026-12-28 |
| E8 | Tonschreibung Hakka (F4) | Tonziffern 1 bis n hinter der Silbe; die Zuordnung der Ziffern zu den Tonklassen wird durch E10 ersetzt; die Zeichen des Hakka Pinyin Systems (ˊ ˋ ˇ ˆ ˖) sind nicht die Eingabe (en.wikipedia.org, Hakka Pinyin System, Ausschnitt); Ausgabezeichen siehe E11 | bestätigt (Nutzer, Option B mit Ziffer 7); Zuordnung: Annahme | 2026-12-28 |
| E9 | Hakka: Zeichen für `v` und `ng` (F5) | `v` ergibt ㄪ und `ng` ergibt ㄫ (Bopomofo-Block); die amtlichen Zeichen 万 und 兀 des Ministeriums werden nicht erzeugt (language.moe.gov.tw, Hakka-Handbuch, Ausschnitt; zh.wikipedia.org, Taiwanische Phonetische Symbole, Ausschnitt) | bestätigt (Nutzer, Option A) | 2026-12-28 |
| E10 | Hakka-Dialekte und Tonziffern (F6) | Zweiter Schalter "Dialekt" mit sixian (Standard), suedsixian, hailu, dabu, raoping, zhaoan; die Ziffern 1 bis n folgen der Spaltenfolge der Tonsymboltabelle des Ministeriums je Dialekt (Sixian 6, Südliches Sixian 7, Hailu 7, Dabu 7, Raoping 6, Zhaoan 6); Quelle: language.moe.gov.tw, Tonsymboltabellen (Ausschnitt) | bestätigt (Nutzer, Option A); Schlüssel und Standard: Annahme | 2026-12-28 |
| E11 | Hakka: Ausgabezeichen der Töne (F7) | Die Ausgabe setzt die Tonmarke der Tabelle des gewählten Dialekts hinter die Silbe (– = unmarkiert), Ziffer 1 bis n nach E10; ˖ steht für das Zeichen + der Quelle, ˆ für ^ (Annahme, Zeichenwahl); die Marken sind für die Lateinschreibung belegt, ihre Verwendung im Bopomofo nicht belegt (language.moe.gov.tw, Tonsymboltabellen, Ausschnitt): sixian: 1 ˊ, 2 ˇ, 3 ˋ, 4 –, 5 ˋ, 6 –; suedsixian: 1 ˊ, 2 ˖, 3 ˇ, 4 ˋ, 5 –, 6 ˋ, 7 –; hailu: 1 ˋ, 2 –, 3 ˊ, 4 ˇ, 5 ˖, 6 –, 7 ˋ; dabu: 1 ˖, 2 ˊ, 3 ˇ, 4 ˆ, 5 ˋ, 6 ˆ, 7 ˋ; raoping: 1 ˇ, 2 –, 3 ˋ, 4 ˊ, 5 ˋ, 6 –; zhaoan: 1 ˇ, 2 ˋ, 3 ˆ, 4 –, 5 ˊ, 6 ˋ | bestätigt (Nutzer, Option A); Zeichenwahl und Verwendung im Bopomofo: Annahme | 2026-12-28 |

## Hinweise

- Der Unicode-Block Bopomofo Extended (U+31A0 bis U+31BF, 32 Zeichen) enthält zusätzliche Bopomofo-Zeichen für Min Nan, Hakka, Kantonesisch sowie Hmu und Ge (en.wikipedia.org, Bopomofo Extended, Ausschnitt). #628 nennt Hmu und Ge nicht.

## Regeln

Noch keine (Entwurf folgt nach F1 bis F3).

## Beispiele

Noch keine.

## Quellen (Lesestand 2026-12-28)

| Quelle | Stand |
|---|---|
| `src/31-bopomofo-lisu.js` (Blob `e79d74a5`) | vollständig |
| `docs/urs-allgemein/zeichenlisten.md` (Blob `9f2387ec`) | vollständig |
| `docs/urs/lisu/lisu.md` (Formatvorlage) | vollständig |
| Issue #628 | vollständig |
| https://en.wikipedia.org/wiki/Bopomofo_Extended | Ausschnitt |
| https://en.wikipedia.org/wiki/Taiwanese_Phonetic_Symbols | Ausschnitt |
| https://en.wikipedia.org/wiki/Cantonese_bopomofo | Ausschnitt |
| https://en.wikipedia.org/wiki/Pha%CC%8Dk-fa-s%E1%B9%B3 | Ausschnitt |
| https://en.wikipedia.org/wiki/Hakka_Pinyin_System | Ausschnitt |
| https://en.wikipedia.org/wiki/Jyutping | Ausschnitt |
| `index.html` (Hilfetext), `src/schemes/manifest.json`, `docs/urs/schemaliste/schemaliste.md` | Ausschnitt (Codesuche) |
| Unicode-Block Bopomofo (U+3100 bis U+312F) | nicht gelesen |
| Quellen zu Hmu und Ge | nicht gelesen |

## Offene Punkte

Siehe `bopomofo-fragen.md`.
