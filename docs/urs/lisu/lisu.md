# Lisu (Fraser), Entscheidungen

Stand: 2026-12-18. Status: Entwurf. Issue: #618. Branch: `docs-urs-lisu`.
Alle Einträge sind Entwurf oder Annahme, außer E3 und E9 (bestätigt).

## Kopf

- Schema-Id: `lisu`, Bezeichnung "Lisu (Fraser)", in `src/31-bopomofo-lisu.js` (Blob `e79d74a5`), Region Ostasien (`src/34-regions.js`).
- Ordner: `docs/urs/lisu/` (AU-O2). Hilfeseite: keine in `docs/help/de/ostasien` (dort liegt nur `xiaoerjing.md`; nur die Dateiliste gelesen).
- Zeichenliste: `lisu-zeichenliste.md`. Fragen: `lisu-fragen.md`.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- 48 Einträge: 30 Konsonanten, 10 Vokale, die Töne `^1` bis `^6`, `,` und `.`. Sie decken den Unicode-Block Lisu (U+A4D0 bis U+A4FF) ab.
- `noCase:true`: keine Groß- und Kleinschreibung.
- Heute gilt `^5` = ꓼ (U+A4FC) und `^6` = ꓽ (U+A4FD), also die Reihenfolge im Block. E3 ändert das; der Code folgt in einem eigenen PR.
- `tests/golden.json` (Blob `2f3d5d0b`) enthält in der Lisu-Zeile 2 die Ausgabe `ꓻ ꓼ ꓽ` für `^4 ^5 ^6`; sie wird mit dem Code zu `ꓻ ꓽ ꓼ`. Weitere Tests: nicht gelesen.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 40 Buchstaben (30 Konsonanten, 10 Vokale), 6 Tonzeichen sowie Komma ꓾ und Punkt ꓿: der Block Lisu mit 48 Zeichen. Quellen: r12a, Wikipedia (en). Zeichenliste siehe `lisu-zeichenliste.md` | Annahme | 2026-12-18 |
| E2 | Ordnername und Schema-Id | Ordner `lisu`, Schema-Id `lisu` | Annahme | 2026-12-18 |
| E3 | Zählung der Tonzeichen | `^1` bis `^6` entsprechen Frasers Tönen 1 bis 6: ꓸ ꓹ ꓺ ꓻ ꓽ ꓼ. Also `^5` = ꓽ (tief, gleichmäßig; Doppelpunkt) und `^6` = ꓼ (tief, abrupt; Semikolon). Beleg: Fraser (1922), Abschnitt "Tones" (OCR, Scribd); Bradley (2005, S. xxvii), zitiert in WG2 N3326. Die Reihenfolge im Unicode-Block (ꓼ vor ꓽ) ist nicht die Fraser-Zählung. | bestätigt (Nutzer, Option B, 2026-12-18) | 2026-12-18 |
| E4 | Ziffern | ASCII-Ziffern bleiben unverändert (ER-Z4); r12a: Lisu nutzt ASCII-Ziffern | Annahme | 2026-12-18 |
| E5 | Groß- und Kleinschreibung | Keine Unterscheidung (r12a: no case distinction) | Annahme | 2026-12-18 |
| E6 | IPA | Nach r12a (Stand 18. Mai 2026). Abweichungen der Quellen: `lisu-fragen.md` F2. Tonzeichen ohne IPA, weil die Tonhöhen dialektabhängig sind | Entwurf | 2026-12-18 |
| E7 | Zeichen ohne Eingabe | 𑾰 (U+11FB0): Aufnahme offen, siehe F3 | Entwurf | 2026-12-18 |
| E8 | Kombinierte Töne | Aneinanderreihung der Eingaben, zum Beispiel `^2^6` für ꓹꓼ (nach Unicode die einzige noch gebräuchliche Kombination) | Annahme | 2026-12-18 |
| E9 | Eingabe für ʼ und ˍ | `'` ergibt ʼ (U+02BC, Nasalierung), `_` ergibt ˍ (U+02CD, zweiter Vokal). Beleg: r12a (beide Zeichen gehören zur Orthografie). Offen: Prüfung im Markdown-Modus | bestätigt (Nutzer, Option A, 2026-12-18) | 2026-12-18 |

## Quellen (Lesestand 2026-12-18)

| Quelle | Stand |
|---|---|
| r12a, Lisu orthography notes (https://r12a.github.io/scripts/lisu/lis.html) | vollständig |
| Wikipedia (en), Fraser script | Ausschnitt |
| Wikipedia (de), Fraser-Alphabet | Ausschnitt |
| Omniglot, Lisu und Fraser alphabet | Ausschnitt |
| Unicode 18, Kapitel 18 (Tabelle 18-13); Diagramm A4D0 | Ausschnitt |
| WG2 N3317, WG2 N3326 | Ausschnitt |
| Fraser (1922), Handbook of the Lisu (Yawyin) Language, Abschnitt "Tones" (OCR auf Scribd) | Ausschnitt |
| Fraser (1922), Seitenbilder (archive.org, Rosetta Project) | nicht gelesen (nicht abrufbar) |
| Bradley (2005), Southern Lisu Dictionary | Ausschnitt (Tonzeichen-Tabelle schlecht lesbar; Tabelle aus WG2 N3326) |
| languages.fandom.com, eurphon.info | nicht gefunden |
| Erstquellen in Lisu (ZL-B12 Punkt 2) | nur der Beispieltext von Bible.is, wie ihn r12a zeigt |
| `src/31-bopomofo-lisu.js`, `src/34-regions.js`, `src/49-generic.js` | vollständig |
| Hilfeseite, weitere Tests, `script.js` (Markdown-Modus) | nicht gelesen |

## Hinweise

- Lisu hat drei Hauptdialekte (Nördlich, Zentral, Südlich). Die Tonhöhen von Ton 3 und Ton 4 und die Glottalisierung unterscheiden sich zwischen Nord und Süd; die Zeichen und ihre Eingaben bleiben gleich.
- Die Quellen widersprechen sich bei den Tonhöhen: Unicode 18 nennt 55, 35, 44, 33, 42 und 31, r12a und Fraser (1922) beschreiben die Töne anders. Darum steht in der Zeichenliste kein IPA bei den Tonzeichen.
- Die Unicode-Namen der Tonzeichen (Mya Ti, Na Po, Mya Cya, Mya Bo, Mya Na, Mya Jeu) folgen der Blockreihenfolge, nicht Frasers Nummern (E3).
- Silben stehen mit Leerzeichen getrennt, Eigennamen mit Bindestrich. Das Lisu-Komma ist ꓾, der Lisu-Punkt ꓿. ASCII-Zeichen wie `?`, `!` und Klammern werden unverändert verwendet (r12a).
- ꓮ ist Konsonant (Glottalverschluss) und Vokal [ɑ]; ꓭ ist im Naxi ein Vokal und im Lisu ein Konsonant.
- E9 und die Apostroph-Normalisierung: `convertGeneric` (`src/49-generic.js`, Blob `8ee40a97`) ersetzt ʻ, ʼ, ’ und ‘ vor der Umwandlung durch `'`. Mit E9 ergeben deshalb auch diese typografischen Apostrophe ʼ, und ein Apostroph als Anführungszeichen im Lisu-Text ebenso (aus dem Code gelesen, nicht ausgeführt). Heute bleibt `'` unverändert.
- E9 und der Markdown-Modus: Ob `_` am Wortende (`yi_`) dort als Kursivbeginn gedeutet wird, ist nicht geprüft (`script.js` nicht gelesen).

## Offene Punkte

Siehe `lisu-fragen.md`.
