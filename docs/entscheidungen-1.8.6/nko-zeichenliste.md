# N'Ko: fehlende Zeichen (Version 1.8.6)

Stand: 30.11.2026. Status: Entwurf. Codepoints und Namen mit Python `unicodedata` geprüft; verglichen mit `src/09-nko.js` (Stand `main`, Blob-SHA `47c655b735eb407575a96ac68f90faf408e33a2d`). Die Eingabekürzel sind offen (E5 in `nko.md`).

| Zeichen | Codepoint | Name | Eingabe |
|---|---|---|---|
| ߑ | U+07D1 | NKO LETTER DAGBASINNA | offen |
| ߠ | U+07E0 | NKO LETTER NA WOLOSO | offen |
| ߧ | U+07E7 | NKO LETTER NYA WOLOSO | offen |
| ߨ | U+07E8 | NKO LETTER JONA JA | offen |
| ߩ | U+07E9 | NKO LETTER JONA CHA | offen |
| ߪ | U+07EA | NKO LETTER JONA RA | offen |
| ߰ | U+07F0 | NKO COMBINING LONG LOW TONE | offen |
| ߱ | U+07F1 | NKO COMBINING LONG RISING TONE | offen |
| ߲ | U+07F2 | NKO COMBINING NASALIZATION MARK | offen |
| ߳ | U+07F3 | NKO COMBINING DOUBLE DOT ABOVE | offen |
| ߴ | U+07F4 | NKO HIGH TONE APOSTROPHE | offen |
| ߵ | U+07F5 | NKO LOW TONE APOSTROPHE | offen |
| ߶ | U+07F6 | NKO SYMBOL OO DENNEN | offen |
| ߷ | U+07F7 | NKO SYMBOL GBAKURUNEN | offen |
| ߺ | U+07FA | NKO LAJANYALAN | offen |
| ߽ | U+07FD | NKO DANTAYALAN | offen |
| ߾ | U+07FE | NKO DOROME SIGN | offen |
| ߿ | U+07FF | NKO TAMAN SIGN | offen |

Bereits vorhanden (laut `src/09-nko.js`): sieben Vokale, die übrigen Konsonanten, die Töne U+07EB bis U+07EF auf den kombinierenden Akzenten Akut, Gravis, Hatschek, Zirkumflex und Makron, Ziffern U+07C0 bis U+07C9, Satzzeichen ߸ (U+07F8) und ߹ (U+07F9) sowie ؟ und ؛.

Annahmen und Fragen (Status: Annahme, nicht bestätigt): `z` ergibt heute ߖ wie `j` (Näherung). Die Quellen (Unicode-Block N'Ko, Wikipedia, r12a) sind für diese Version noch nicht gelesen.
