# Uigurisch, Entscheidungen

Stand: 2026-12-13. Status: Entwurf. Issues: #349 (Arabisch), #431 (Kyrillisch; Teil von #386), #556 (Arabisch überarbeiten), #589 (E11), #590 (E12). Branch: `doku-urs-uigurisch-zeichen`. Zeichenliste: `uigurisch-zeichenliste.md`. Fragen: `uigurisch-fragen.md`.

Schema-Ids: `ugar` (Arabisch, Standard, `src/35n-uyghur-arabic.js`) und `ug` (Kyrillisch, `src/04-cyrillic-more.js` auf der Basis `cyr` in `src/00-cyrillic-basis.js`). Hilfeseite: nicht gelesen.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- `ug`: gebaut mit `cyrx("ж", ...)` auf der Russisch-Basis. Zusatztasten: `j` ergibt ж, `ae` und `ä` ergeben ә, `gh` ergibt ғ, `q` ergibt қ, `ng` und `ñ` ergeben ң, `oe` und `ö` ergeben ө, `ue` und `ü` ergeben ү, `h` ergibt һ, `x` ergibt х, `y` ergibt й, `ı` ergibt ы. Die Basis liefert zusätzlich `eh` (э), `shch` und `sch` (щ), `"` (ъ), `'` (ь), `ts` (ц), `yo`, `yu`, `ya`. `je`, `ja`, `ju`, `jo` ergeben ж plus Vokal. Für Җ gibt es keine Taste.
- `ugar`: Stand der Karte laut Zeichenliste (Blob `ac68bd0b`). `'` wird ignoriert; `,`, `;`, `?` bleiben unverändert.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Ordner und Varianten | Ordner `uigurisch`; Arabisch und Kyrillisch als Abschnitte der einen Zeichenliste (AU-O2, ZL-B9). | bestätigt (Nutzer, Option A) | 2026-12-13 |
| E2 | Standardvariante | Arabisch steht zuerst und ist der Standard. | bestätigt (Nutzer) | 2026-12-13 |
| E3 | Umfang Arabisch | 36 Zeilen: 32 Buchstaben nach Wikipedia, dazu ئ (Nr. 33) und die Satzzeichen ، ؛ ؟ (Nr. 34 bis 36). Ziffern, ASCII-Satzzeichen und « » stehen nicht als Zeilen, nur in den Hinweisen. | bestätigt (Nutzer) | 2026-12-13 |
| E4 | Hamza (Arabisch) | Auslöser: Wortanfang, nach Vokal und `'`. `\` unterdrückt. Nach `'` kein zweites Hamza. `'` erzeugt ئ (Schemaänderung). | bestätigt (Nutzer) | 2026-12-13 |
| E5 | Satzzeichen (Arabisch) | `,` `;` `?` erzeugen ، ؛ ؟; `\,` `\;` `\?` ergeben die lateinischen Zeichen (Schemaänderung). | bestätigt (Nutzer) | 2026-12-13 |
| E6 | Umfang Kyrillisch | 36 Buchstaben nach Wikipedia (en), dazu die Lehnwortbuchstaben Ы, Э, Щ, Ъ, Ь (Nr. 37 bis 41), weil das Schema sie erzeugt. IPA "-" (ZL-Z4 offen). | bestätigt (Nutzer, 2b); IPA "-": Annahme | 2026-12-13 |
| E7 | `j` und `zh` (Kyrillisch) | `j` ergibt җ, `zh` ergibt ж; `je`, `ja`, `ju`, `jo` ergeben җ plus Vokal (Schemaänderung). | bestätigt (Nutzer, 1a) | 2026-12-13 |
| E8 | IPA | In eckigen Klammern (ZL-Z11), g als ɡ, Affrikaten mit Bogen. Quelle für Arabisch: Wikipedia; für Kyrillisch: Wikipedia (en). | bestätigt (Nutzer; Bogen: Annahme) | 2026-12-13 |
| E9 | Beispiele | Zwei bis drei je Zeile (ZL-B10). Arabisch: auf mehr belegte Wörter erweitern, soweit möglich. Keine zusätzliche IPA-Bedingung für i, u, ü. Kyrillisch: Beispiele ergänzt (Entwurf, 2026-12-13). | bestätigt (Nutzer); Umsetzung im Entwurf der Zeichenliste | 2026-12-13 |
| E10 | Eingabe Kyrillisch | Stand des Schemas, außer E7, E11 und E12. | Entwurf | 2026-12-13 |
| E11 | E-Eingabe (Kyrillisch) | `e`, `ae` und `ä` ergeben ә; `é`, `ë` und `ee` ergeben е; `ye` entfällt; `yë` ergibt йе. Angeglichen an Arabisch (Schemaänderung). | bestätigt (Nutzer); `ye` entfällt, `yë` ergibt йе: Annahme | 2026-12-13 |
| E12 | Ъ und Ь (Kyrillisch) | Zwei Backticks ergeben ъ, ein Backtick ergibt ь; `"` und `'` entfallen als Eingabe im Schema `ug` (Ausnahme im Schema, nicht in der Basis `cyr`; Schemaänderung). | bestätigt (Nutzer) | 2026-12-13 |
| E13 | Ziffern (Arabisch) | ER-Z19 gilt: In `ugar` ergibt eine ASCII-Ziffer die erweiterte arabisch-indische Ziffer (U+06F0 bis U+06F9), `#` davor die westliche. Die Zeile 34 der Zeichenliste `docs/urs/ipa-uigurisch-arabisch/ipa-uigurisch-arabisch-zeichenliste.md` folgt (Schemaänderung, nicht umgesetzt). | bestätigt (Nutzer) | 2027-01-01 |

## Schemaänderungen (nicht umgesetzt)

Aus E4, E5, E7, E11 und E12. Umsetzung nach der URS, je als Issue (Label `bestandssystem`), mit Test. `ugar.json` und die Hilfeseiten bleiben bis dahin unverändert.

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia, Uyghur Arabic alphabet | Ausschnitt |
| Wikipedia (en), Uyghur Cyrillic alphabet | Ausschnitt |
| r12a, Arabic (Uighur) orthography notes | Ausschnitt |
| Omniglot, Uyghur | Ausschnitt |
| Kontovas, Reading Uyghur | nur Suchausschnitt |
| Learning Uyghur, Teil 9; nk2028, Uyghur Alphabet | nicht redaktionell geprüft |
| Uyghurman (Wörterbuch); everyalphabet.com; Teklimakandin Salam, A Handbook of Modern Uyghur | Ausschnitt; Uyghurman und everyalphabet nicht redaktionell geprüft |
| Wikipedia (ug), uygur.com, Wiktionary (Kategorie), Tilachar-Wörterbuch, Katalog der Nationalbibliothek Kasachstans (Beispielwörter Kyrillisch) | Ausschnitt; nicht redaktionell geprüft |
| fsymbols (Nr. 36), Baidu Baike, Wikipedia (ru) | Ausschnitt; nicht redaktionell geprüft |
| Wikipedia (de) | nicht gelesen |
| Fandom (languages.fandom.com), Eurphon (eurphon.info) | nicht gelesen |
| `src/00-cyrillic-basis.js` | vollständig |
| `src/04-cyrillic-more.js`, `src/35n-uyghur-arabic.js` | gelesen (Stand der Zeichenliste) |
| Hilfeseite | nicht gelesen |

## Hinweise

- Ziffern, ASCII-Satzzeichen und « » stehen nicht als Zeilen; in `ugar` ergibt eine ASCII-Ziffer die Schriftziffer (E13); ASCII-Satzzeichen und « » bleiben unverändert, außer `,` `;` `?` (Zeilen 34 bis 36, E5; in `ugar` gilt A10 aus `docs/urs/arabisch/arabisch-schema.md`).
- Wortfinal werden б, д, г stimmlos gesprochen (r12a); die Zeichenliste führt nur den Grundwert.
- Wikipedia schreibt `seriq` für سېرىق; die Eingabe für ې ist `é`, `ë` oder `ee`, daher steht `sëriq`.
- Seit E11 gilt in beiden Varianten: `e` ergibt ە (Arabisch) bzw. ә (Kyrillisch). `'` ergibt in Arabisch ئ (E4) und in Kyrillisch nichts (E12).

## Offene Punkte

Siehe `uigurisch-fragen.md`.
