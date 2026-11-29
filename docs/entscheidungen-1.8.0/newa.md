# Newa (Prachalit), Entscheidungen Version 1.8.0

Stand: 2026-11-29. Teil 3 von 4 (Brahmi-Schriften).
Schema-ID: `new` (ISO 639-3 für Newar). Gruppe: Südasien, Schriftsystem: Indische Schriften (Brahmi).
Umsetzung: `src/35s-newa.js`, `src/40d-texts-brahmi.js`, `tests/newa.test.js`.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|-----|-------|--------------|--------|-------|
| 1 | Eingabekonvention | Hindi-Konvention der vorhandenen indischen Schriften (`buildIndic`, native Tabelle) | bestätigt (TODO-1.8.0.md) | 2026-11-29 |
| 2 | Nukta-Konsonanten `q K G z f .D .Dh` | übernehmen, mit NEWA SIGN NUKTA (U+11446); für Newar nicht belegt, im Hinweis erwähnt | bestätigt | 2026-11-29 |
| 3 | Konjunkte `x` und `GY` | übernehmen als Konsonant + Virama + Konsonant | bestätigt | 2026-11-29 |
| 4 | Vokalisches R und L | `Ri`, `RRi`, `Li`, `LLi` anbieten, je ein eigenes Zeichen (anders als Hindi, wo `Ri` und `RRi` beide ऋ ergeben) | bestätigt | 2026-11-29 |
| 5 | Murmelkonsonanten | `~Nh`, `~nh`, `nh`, `mh`, `rh`, `lh` als eigene Buchstaben (TODO-1.8.0.md) | bestätigt | 2026-11-29 |
| 6 | Umfang | nur Newa-Block U+11400 bis U+1147F; Ziffern bleiben unverändert wie bei den anderen indischen Schriften; OM, Avagraha, Final Anusvara nicht umgesetzt | bestätigt (Freigabe zur Umsetzung) | 2026-11-29 |
| 7 | Tabellen 1 bis 4 | wie unten; Unicode-Namen gegen die Unicode-Zeichendatenbank (Python `unicodedata`, Unicode 15.0) geprüft | bestätigt (Freigabe zur Umsetzung) | 2026-11-29 |
| 8 | Beispiele und Hinweis | wie unten, eigene Wörter und Ortsnamen | bestätigt (211 von 211 Tests grün, Browsertest bestanden) | 2026-11-29 |

## Tabelle 1: Konsonanten

| Eingabe | Zeichen | Unicode-Name |
|---------|---------|--------------|
| k | 𑐎 | KA |
| kh | 𑐏 | KHA |
| g | 𑐐 | GA |
| gh | 𑐑 | GHA |
| ~N | 𑐒 | NGA |
| ~Nh | 𑐓 | NGHA |
| ch, c | 𑐔 | CA |
| chh, Ch | 𑐕 | CHA |
| j | 𑐖 | JA |
| jh | 𑐗 | JHA |
| ~n | 𑐘 | NYA |
| ~nh | 𑐙 | NYHA |
| T | 𑐚 | TTA |
| Th | 𑐛 | TTHA |
| D | 𑐜 | DDA |
| Dh | 𑐝 | DDHA |
| N | 𑐞 | NNA |
| t | 𑐟 | TA |
| th | 𑐠 | THA |
| d | 𑐡 | DA |
| dh | 𑐢 | DHA |
| n | 𑐣 | NA |
| nh | 𑐤 | NHA |
| p | 𑐥 | PA |
| ph | 𑐦 | PHA |
| b | 𑐧 | BA |
| bh | 𑐨 | BHA |
| m | 𑐩 | MA |
| mh | 𑐪 | MHA |
| y | 𑐫 | YA |
| r | 𑐬 | RA |
| rh | 𑐭 | RHA |
| l | 𑐮 | LA |
| lh | 𑐯 | LHA |
| v, w | 𑐰 | WA |
| sh | 𑐱 | SHA |
| Sh | 𑐲 | SSA |
| s | 𑐳 | SA |
| h | 𑐴 | HA |

Hindi hat zusätzlich `L` (ळ). Newa hat dafür kein Zeichen, `L` entfällt.

## Tabelle 2: Nukta-Formen und Konjunkte

| Eingabe | Ergebnis | Aufbau |
|---------|----------|--------|
| q | 𑐎𑑆 | KA + NUKTA |
| K | 𑐏𑑆 | KHA + NUKTA |
| G | 𑐐𑑆 | GA + NUKTA |
| z | 𑐖𑑆 | JA + NUKTA |
| f | 𑐦𑑆 | PHA + NUKTA |
| .D | 𑐜𑑆 | DDA + NUKTA |
| .Dh | 𑐝𑑆 | DDHA + NUKTA |
| x | 𑐎𑑂𑐲 | KA + VIRAMA + SSA |
| GY | 𑐖𑑂𑐘 | JA + VIRAMA + NYA |

## Tabelle 3: Vokale

| Eingabe | Selbständig | Zeichen nach Konsonant |
|---------|-------------|------------------------|
| a | 𑐀 | (inhärent) |
| aa, A | 𑐁 | 𑐵 |
| i | 𑐂 | 𑐶 |
| ii, I, ee | 𑐃 | 𑐷 |
| u | 𑐄 | 𑐸 |
| uu, U, oo | 𑐅 | 𑐹 |
| Ri | 𑐆 | 𑐺 |
| RRi | 𑐇 | 𑐻 |
| Li | 𑐈 | 𑐼 |
| LLi | 𑐉 | 𑐽 |
| e | 𑐊 | 𑐾 |
| ai | 𑐋 | 𑐿 |
| o | 𑐌 | 𑑀 |
| au | 𑐍 | 𑑁 |

## Tabelle 4: Zeichen und Satzzeichen

| Eingabe | Zeichen | Unicode-Name |
|---------|---------|--------------|
| ^ | 𑑂 | VIRAMA |
| .N | 𑑃 | CANDRABINDU |
| .n, M | 𑑄 | ANUSVARA |
| H | 𑑅 | VISARGA |
| \| | 𑑋 | DANDA |
| \|\| | 𑑌 | DOUBLE DANDA |

Nicht enthalten (später möglich): AVAGRAHA U+11447, FINAL ANUSVARA U+11448, OM U+11449, SIDDHI, Ziffern U+11450 bis U+11459, Zeichen für Vedisch.

## Technik

- `buildIndic` mit `native: true`, eigene Tabellen für Konsonanten und Vokale, `virama` U+11442, `lo` U+11400, 77 Einträge in der Eingabetabelle.
- `startAlt: {}`: Das Hindi-Verhalten für `M` und `H` am Wortanfang (म, ह) entfällt. `M` und `H` bleiben Zeichen.
- Die Engine nutzt `charCodeAt` nur bei Gurmukhi-Verdopplung (`addak`) und `startAlt`. Newa setzt beides nicht. Bestätigt durch `npm test` (211 von 211 grün) und den Browsertest; die Engine brauchte keine Änderung.
- Murmellaute: Die Engine nimmt den längsten Treffer. `nh` ist NHA. Für N + H getrennt: `n^h` (mit Virama) oder `n\h` (ohne).
- Schrift: Noto Sans Newa (Google Fonts, SIL OFL). Link in `index.html`, Eintrag in `style.css`; Vermerk in `NOTICE.md` kommt im letzten PR.
- `index.html`: `new` steht im Hinweis zu den Indischen Schriften (Groß- und Kleinschreibung).

## Beispiele (eigene Wörter, Ortsnamen)

| Nr. | Eingabe | Ausgabe |
|-----|---------|---------|
| 1 | nepaal, kaaThamaaNDau, lalitapur, bhak^tapur, kiir^tipur, thimi | 𑐣𑐾𑐥𑐵𑐮, 𑐎𑐵𑐛𑐩𑐵𑐞𑑂𑐜𑑁, 𑐮𑐮𑐶𑐟𑐥𑐸𑐬, 𑐨𑐎𑑂𑐟𑐥𑐸𑐬, 𑐎𑐷𑐬𑑂𑐟𑐶𑐥𑐸𑐬, 𑐠𑐶𑐩𑐶 |
| 2 | paTan, banepaa, dhulikhel, nagarkoT, panauti | 𑐥𑐚𑐣, 𑐧𑐣𑐾𑐥𑐵, 𑐢𑐸𑐮𑐶𑐏𑐾𑐮, 𑐣𑐐𑐬𑑂𑐎𑑀𑐚, 𑐥𑐣𑑁𑐟𑐶 |
| 3 | Sondertasten (siehe `src/40d-texts-brahmi.js`) | alle Tasten der Tabellen 1 bis 4 |

## Hinweistext (unter 450 Zeichen)

Newa (Prachalit) für Nepal Bhasa, Eingabe nach Hindi-Konvention (kh, Th, N, sh, Sh). Murmellaute: ~Nh ~nh nh mh rh lh; \ trennt (n\h), ^ setzt das Virama. Vokalisches R und L: Ri RRi Li LLi. x und GY sind Konjunkte, q K G z f .D .Dh bilden Nukta-Formen (für Newar nicht belegt). Ziffern bleiben unverändert. Nicht von Muttersprachlern geprüft.

## Quellen

- Unicode-Block Newa, U+11400 bis U+1147F (Namen und Codepunkte).
- r12a: Newa, Newar, orthography notes (r12a.github.io/scripts/newa/new.html).
- Wiktionary: Appendix:Unicode/Newa.
- Google Fonts: Noto Sans Newa.

## Offene Punkte (auch in TODO.md eintragen)

- Nukta-Formen für Newar nicht belegt.
- Ziffern, OM, Avagraha, Final Anusvara nicht umgesetzt.
- `M` und `H` am Wortanfang bleiben Zeichen (kein म/ह-Ersatz wie bei Hindi).
