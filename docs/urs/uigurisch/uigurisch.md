# Uigurisch, Entscheidungen

Stand: 2026-12-13. Status: Entwurf. Issues: #349 (Arabisch), #431 (Kyrillisch; Teil von #386); Issue für die Überarbeitung: wird angelegt. Branch: `doku-urs-uigurisch`. Zeichenliste: `uigurisch-zeichenliste.md`. Fragen: `uigurisch-fragen.md`.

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
| E9 | Beispiele | Zwei bis drei je Zeile (ZL-B10). Arabisch: auf mehr belegte Wörter erweitern, soweit möglich. Keine zusätzliche IPA-Bedingung für i, u, ü. Kyrillisch: Beispiele fehlen. | bestätigt (Nutzer); Umsetzung offen | 2026-12-13 |
| E10 | Eingabe Kyrillisch | Stand des Schemas, außer E7. | Entwurf | 2026-12-13 |

## Schemaänderungen (nicht umgesetzt)

Aus E4, E5 und E7. Umsetzung nach der URS, je als Issue (Label `bestandssystem`), mit Test. `ugar.json` und die Hilfeseiten bleiben bis dahin unverändert.

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia, Uyghur Arabic alphabet | Ausschnitt |
| Wikipedia (en), Uyghur Cyrillic alphabet | Ausschnitt |
| r12a, Arabic (Uighur) orthography notes | Ausschnitt |
| Omniglot, Uyghur | Ausschnitt |
| Kontovas, Reading Uyghur | nur Suchausschnitt |
| Learning Uyghur, Teil 9; nk2028, Uyghur Alphabet | nicht redaktionell geprüft |
| Wikipedia (de) | nicht gelesen |
| Fandom (languages.fandom.com), Eurphon (eurphon.info) | nicht gelesen |
| `src/00-cyrillic-basis.js` | vollständig |
| `src/04-cyrillic-more.js`, `src/35n-uyghur-arabic.js` | gelesen (Stand der Zeichenliste) |
| Hilfeseite | nicht gelesen |

## Hinweise

- Ziffern, ASCII-Satzzeichen und « » stehen nicht als Zeilen; das Schema lässt sie unverändert.
- Wortfinal werden б, д, г stimmlos gesprochen (r12a); die Zeichenliste führt nur den Grundwert.
- Wikipedia schreibt `seriq` für سېرىق; die Eingabe für ې ist `é`, `ë` oder `ee`, daher steht `sëriq`.
- Kyrillisch und Arabisch unterscheiden sich bei `e` und bei `'` (siehe F1 und F2).

## Offene Punkte

Siehe `uigurisch-fragen.md`.
