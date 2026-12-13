# WX-Notation (Eingabe für indische Schriften)

Issue: #97. Stand: 13.12.2026. Alle Einträge sind Entwurf oder Annahme, nichts ist bestätigt.

## Quellenstand

| Quelle | Stand |
|---|---|
| Issue #97 | vollständig |
| `src/01-indic.js`, `src/44-abugida-engine.js`, `src/43-keysof.js` | vollständig |
| Wikipedia "WX notation" | vollständig |
| Bharati, Chaitanya, Sangal 1996, Anhang B | nicht gelesen |
| ISCII-Tabelle (iscii91.pdf) | nicht gelesen |
| Omniglot, languages.fandom.com, eurphon.info | nicht gelesen |
| Registrierung und Beispiele für gu, pa, te (`34-regions`, `35-scriptgroups`, `47n`, `36`, `37`) | nicht gelesen |
| Registrierung und Beispiele für bn, kn, ml (`34-regions`, `35-scriptgroups`, `47n`, `36`, `37`) | nicht gelesen |
| irshadbhat/indic-wx-converter (README, Sprachliste) | Ausschnitt |

## Ist-Stand

- Die Engine `buildIndic` verschiebt Devanagari-Tabellen per Offset in die Zielschrift (gu 0x180, pa 0x100, te 0x300).
- Die vorhandene Eingabe nutzt Großbuchstaben für Retroflexe (`T D N`). In WX ist `T` das ṭh.

## Entscheidungen

| Nr. | Entscheidung | Datum | Status |
|---|---|---|---|
| W1 | WX bekommt eigene Schemata je Schrift (zum Beispiel `guwx`, `pawx`, `tewx`) statt eines Schalters in den vorhandenen Schemata. Damit entfällt der Widerspruch bei `T D N`. | 13.12.2026 | Entwurf |
| W2 | Das Layout von Devanagari gilt als Kern. Jede Schrift mit demselben ISCII-Platz nutzt dieselben Tasten. | 13.12.2026 | Entwurf |
| W3 | Operatoren: `Y` = nächstes ISCII-Zeichen, `V` = vorheriges, `Z` = Nukta (laut Wikipedia). Es kommen keine neuen Buchstaben dazu. | 13.12.2026 | Annahme |
| W4 | `Z` allein ist der Avagraha, `Z` nach einem Konsonanten ist das Nukta. | 13.12.2026 | Annahme |
| W5 | Reihenfolge der Schriften: Gujarati, Gurmukhi, Telugu. Weitere Schriften folgen, sobald deren Zeichenlisten entworfen sind. | 13.12.2026 | Entwurf |
| W6 | Telugu ignoriert das Nukta (`Z` ergibt den Grundbuchstaben), wie die vorhandene Eingabe. | 13.12.2026 | Annahme |
| W7 | Zweite Gruppe: Bengali, Kannada, Malayalam (Schemata `bnwx`, `knwx`, `mlwx`, Offsets 0x80, 0x380, 0x400 laut `01-indic.js`). Tamil und Odia sind zurückgestellt. | 13.12.2026 | Entwurf |
| W8 | Dritte Gruppe: Devanagari-Sprachen Hindi, Marathi, Nepali, Sanskrit, Maithili, Dogri, Chhattisgarhi, Angika (Schemata `hiwx`, `mrwx`, `newx`, `sawx`, `maiwx`, `doiwx`, `hnewx`, `anpwx`, Offset 0). Der Kern gilt unverändert. Sprachspezifisches steht in der Zeichenliste. | 13.12.2026 | Entwurf |

## Hinweise

- Zeichentabelle: `wx-notation-zeichenliste.md`. Offene Fragen: `wx-notation-fragen.md`.
- Beispiel: `hExarAbAx` ergibt in Telugu, Gujarati und Gurmukhi dasselbe Wort (Hyderabad). Der Wert ist noch nicht berechnet.

## Offene Punkte

Siehe `wx-notation-fragen.md`.
