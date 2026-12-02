# N'Ko: fehlende Zeichen (Version 1.8.6)

Stand: 30.11.2026. Status: Entwurf. Codepoints und Namen mit Python `unicodedata` geprüft; verglichen mit `src/09-nko.js` (Stand `main`, Blob-SHA `47c655b735eb407575a96ac68f90faf408e33a2d`). Die Eingabekürzel stehen in `nko.md` (E5 bis E9, E13); Status je Zeile in der letzten Spalte.

| Zeichen | Codepoint | Name | Eingabe | Status |
|---|---|---|---|---|
| ߑ | U+07D1 | NKO LETTER DAGBASINNA | `+dg` | bestätigt (E5) |
| ߠ | U+07E0 | NKO LETTER NA WOLOSO | `+nw` | bestätigt (E5) |
| ߧ | U+07E7 | NKO LETTER NYA WOLOSO | `+nyw` | bestätigt (E5) |
| ߨ | U+07E8 | NKO LETTER JONA JA | `+jj` | bestätigt (E5) |
| ߩ | U+07E9 | NKO LETTER JONA CHA | `+jc` | bestätigt (E5) |
| ߪ | U+07EA | NKO LETTER JONA RA | `+jr` | bestätigt (E5) |
| ߰ | U+07F0 | NKO COMBINING LONG LOW TONE | U+030F (doppelter Gravis) | bestätigt (E6) |
| ߱ | U+07F1 | NKO COMBINING LONG RISING TONE | U+0303 (Tilde) | bestätigt (E6) |
| ߲ | U+07F2 | NKO COMBINING NASALIZATION MARK | `~` nach dem Vokal oder der Ziffer | bestätigt (E7, E14) |
| ߳ | U+07F3 | NKO COMBINING DOUBLE DOT ABOVE | U+0308 (Trema) | bestätigt (E7) |
| ߴ | U+07F4 | NKO HIGH TONE APOSTROPHE | `+h` | bestätigt (E8) |
| ߵ | U+07F5 | NKO LOW TONE APOSTROPHE | `+l` | bestätigt (E8) |
| ߶ | U+07F6 | NKO SYMBOL OO DENNEN | `+dennen` | bestätigt (E9) |
| ߷ | U+07F7 | NKO SYMBOL GBAKURUNEN | `+gbak` | bestätigt (E9) |
| ߺ | U+07FA | NKO LAJANYALAN | `+laja` | bestätigt (E9) |
| ߽ | U+07FD | NKO DANTAYALAN | `+danta` | bestätigt (E9) |
| ߾ | U+07FE | NKO DOROME SIGN | `+dorome` | bestätigt (E9) |
| ߿ | U+07FF | NKO TAMAN SIGN | `+taman` | bestätigt (E9) |

## Zusatzzeichen außerhalb des Blocks (E13)

| Zeichen | Codepoint | Name | Eingabe | Status |
|---|---|---|---|---|
| ، | U+060C | ARABIC COMMA | `+,` | bestätigt (E13); Quelle Annahme |
| ﴾ | U+FD3E | ORNATE LEFT PARENTHESIS | `+(` | bestätigt (E13); Quelle Annahme |
| ﴿ | U+FD3F | ORNATE RIGHT PARENTHESIS | `+)` | bestätigt (E13); Quelle Annahme |
| ⸜ | U+2E1C | LEFT LOW PARAPHRASE BRACKET | `+[` | bestätigt (E13) |
| ⸝ | U+2E1D | RIGHT LOW PARAPHRASE BRACKET | `+]` | bestätigt (E13) |

Bereits vorhanden (laut `src/09-nko.js`): sieben Vokale, die übrigen Konsonanten, die Töne U+07EB bis U+07EF auf den kombinierenden Akzenten Akut, Gravis, Hatschek, Zirkumflex und Makron, Ziffern U+07C0 bis U+07C9, Satzzeichen ߸ (U+07F8) und ߹ (U+07F9) sowie ؟ und ؛.

Entschieden (E12, bestätigt): `z` ergibt weiterhin ߖ wie `j`. Offen: Die Quellenlage steht in `nko.md` (E11); der Unicode-Code-Chart, Kapitel 19 und r12a sind nicht gelesen. Mögliche Kollisionen der Kürzel mit der bestehenden Eingabe sind nicht geprüft.
