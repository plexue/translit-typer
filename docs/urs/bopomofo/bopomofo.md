# Bopomofo (Zhuyin), Entscheidungen

Stand: 2026-12-28. Status: Entwurf. Issue: #628.
Alle Einträge sind Entwurf oder Annahme, außer E1 und E2 (bestätigt).

## Kopf

- Schema-Id: `bopo` (Bestand, Mandarin aus Pinyin)
- Bezeichnung: Bopomofo (Zhuyin, aus Pinyin)
- Region: Ostasien
- Schriftgruppe: Bopomofo, Yi und Lisu
- Richtung: links-nach-rechts (Annahme)
- Code: Schema in `src/31-bopomofo-lisu.js` (Blob `e79d74a5`); Region und Schriftgruppe nach `docs/urs/schemaliste/schemaliste.md` (Zeile 132).
- Ordner: `docs/urs/bopomofo/`. Zeichenliste: `bopomofo-zeichenliste.md`. Fragen: `bopomofo-fragen.md`.
- Schema-Ids für Taiwanesisch, Hakka und Kantonesisch: offen (F3 in `bopomofo-fragen.md`).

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
| E2 | Latein-Eingabe für Taiwanesisch (F1) | Tâi-lô mit ASCII-Zeichen (`nn` statt ⁿ, `oo` statt o͘, `ts`, `tsh`); Beispiele: `sann` ergibt ㄙㆩ, `tsiam` ergibt ㄐㄧㆰ, `oo` ergibt ㆦ (en.wikipedia.org, Taiwanese Phonetic Symbols, Ausschnitt); Tonschreibung offen | bestätigt (Nutzer, Option A; Empfehlung Annahme aus den Quellen) | 2026-12-28 |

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
| `index.html` (Hilfetext), `src/schemes/manifest.json`, `docs/urs/schemaliste/schemaliste.md` | Ausschnitt (Codesuche) |
| Unicode-Block Bopomofo (U+3100 bis U+312F) | nicht gelesen |
| Quellen zu Hmu und Ge | nicht gelesen |

## Offene Punkte

Siehe `bopomofo-fragen.md`.
