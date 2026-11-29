# Newa (Prachalit), Entscheidungen Version 1.8.0

Stand: 2026-11-29. Teil 3 von 4 (Brahmi-Schriften).
Schema-ID (Vorschlag, Annahme): `new`. Gruppe: Südasien.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|-----|-------|--------------|--------|-------|
| 1 | Eingabekonvention | Hindi-Konvention der vorhandenen indischen Schriften (`buildIndic`, native Tabelle) | bestätigt (TODO-1.8.0.md) | 2026-11-29 |
| 2 | Nukta-Konsonanten `q K G z f .D .Dh` | übernehmen, mit NEWA SIGN NUKTA (U+11446); für Newar nicht belegt, im Hinweis erwähnen | bestätigt | 2026-11-29 |
| 3 | Konjunkte `x` und `GY` | übernehmen als Konsonant + Virama + Konsonant | bestätigt | 2026-11-29 |
| 4 | Vokalisches R und L | `Ri`, `RRi`, `Li`, `LLi` anbieten, je ein eigenes Zeichen (anders als Hindi, wo `Ri` und `RRi` beide ऋ ergeben) | bestätigt | 2026-11-29 |
| 5 | Murmelkonsonanten | `~Nh`, `~nh`, `nh`, `mh`, `rh`, `lh` als eigene Buchstaben (TODO-1.8.0.md) | bestätigt | 2026-11-29 |
| 6 | Umfang | nur Newa-Block U+11400 bis U+1147F; Ziffern bleiben unverändert wie bei den anderen indischen Schriften | Entwurf | 2026-11-29 |

## Tabelle 1: Konsonanten (Entwurf)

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

## Tabelle 2: Nukta-Formen und Konjunkte (bestätigt)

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

## Tabelle 3: Vokale (Entwurf)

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

## Tabelle 4: Zeichen und Satzzeichen (Entwurf)

| Eingabe | Zeichen | Unicode-Name |
|---------|---------|--------------|
| ^ | 𑑂 | VIRAMA |
| .N | 𑑃 | CANDRABINDU |
| .n, M | 𑑄 | ANUSVARA |
| H | 𑑅 | VISARGA |
| \| | 𑑋 | DANDA |
| \|\| | 𑑌 | DOUBLE DANDA |

Nicht enthalten (später möglich): AVAGRAHA U+11447, FINAL ANUSVARA U+11448, OM U+11449, SIDDHI, Ziffern U+11450 bis U+11459, Zeichen für Vedisch.

## Technik (Annahme, bis zum Build zu prüfen)

- `buildIndic` mit `native: true`, eigene Tabellen für Konsonanten und Vokale, `virama` U+11442, `lo` U+11400.
- `startAlt: {}`: Das Hindi-Verhalten für `M` und `H` am Wortanfang (म, ह) entfällt. `M` und `H` bleiben Zeichen.
- Die Engine nutzt `charCodeAt` nur bei Gurmukhi-Verdopplung (`addak`) und `startAlt`. Newa setzt beides nicht. `npm test` bestätigt das.
- Murmellaute und Hindi-Digraphe: Die Engine nimmt den längsten Treffer. `nh` ist NHA. Für N + H getrennt: `n^h` (mit Virama) oder `n\h` (ohne).

## Beispiele (eigene Wörter, Ortsnamen; Ausgabe nach dem Build prüfen)

| Eingabe | Erwartete Ausgabe |
|---------|-------------------|
| nepaal | 𑐣𑐾𑐥𑐵𑐮 |
| lalitapur | 𑐮𑐮𑐶𑐟𑐥𑐸𑐬 |
| bhak^tapur | 𑐨𑐎𑑂𑐟𑐥𑐸𑐬 |

## Hinweistext (Entwurf, unter 450 Zeichen)

Newa (Prachalit) für Nepal Bhasa. Eingabe nach Hindi-Konvention (kh, Th, N usw.). Murmellaute: ~Nh, ~nh, nh, mh, rh, lh. ^ setzt das Virama. q K G z f .D .Dh bilden Nukta-Formen (für Newar nicht belegt). Nicht von Muttersprachlern geprüft.

## Quellen

- Unicode-Block Newa, U+11400 bis U+1147F (Namen und Codepunkte).
- r12a: Newa, Newar, orthography notes (r12a.github.io/scripts/newa/new.html).
- Wiktionary: Appendix:Unicode/Newa.

## Offene Punkte (auch in TODO.md eintragen)

- Noto Sans Newa: Verfügbarkeit bei Google Fonts und Link in `index.html` prüfen (Annahme, nicht bestätigt).
- Nukta-Formen für Newar nicht belegt.
- Verhalten von `M` und `H` am Wortanfang, siehe Technik.
- Ziffern, OM, Avagraha, Final Anusvara nicht umgesetzt.
