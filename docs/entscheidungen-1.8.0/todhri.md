# Todhri, Entscheidungen Version 1.8.0

Stand: 2026-11-29. Teil 4 von 4 (sonstige Schriften). Status: bestätigt (Frage T1 vom Nutzer am 2026-11-29 beantwortet). Umgesetzt in den Commits `0fddd94` (Konverter, Beispiele, Hinweis, Tests) und `4316711` (engine.js, golden.json, Schriftlinks). 240 von 240 Tests bestanden, Browsertest bestanden (Meldung des Nutzers).
Schema-ID: `todr` (nicht `tod`, das ist Todo-Mongolisch). Region: Historisches Europa. Schriftgruppe: Weitere Schriften.
Block: U+105C0 bis U+105F3 (52 Buchstaben, Unicode 16.0), also außerhalb der Basisebene. Links nach rechts, einfache Buchstabenschrift ohne Großschreibung.
Quellen: Unicode-Antrag L2/20-188R2 / N5139R2 (Michael Everson, 2020-12-31, vollständig gelesen: Namen, Codepunkte und Zeichenliste), Wikipedia (Todhri script und Todhri (Unicode block): nur Kopfdaten gelesen, Blockumfang 52 Zeichen), TODO-1.8.0.md. Die Namensliste der Endfassung von Unicode 16.0 ließ sich nicht abrufen; die Tabelle folgt R2. Die erste Fassung des Antrags (R0 vom 2020-07-10) hat eine andere Reihenfolge und ist überholt. Gegenprobe: Das Beispielwort auf der Noto-Todhri-Seite (notofonts.github.io/todhri) beginnt mit den Zeichen U+105CE, U+105D2, U+105E2, U+105D0, U+105CA und entspricht damit nach Tabelle 2 der Folge gj, i, t, h, ë („gjithë“); die Reihenfolge der Tabelle passt dazu.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|-----|-------|--------------|--------|-------|
| 1 | Eingabe | nach dem modernen albanischen Alphabet; Digraphen `dh gj ll nj rr sh th xh zh` | bestätigt (TODO-1.8.0.md) | 2026-11-29 |
| 2 | ç und ë | `c~` und `e~`, auch `ç` und `ë` | bestätigt (TODO-1.8.0.md) | 2026-11-29 |
| 3 | Vorgenasale | `mb nd ng ngj nx nxh` ergeben die eigenen Buchstaben, die längste Folge gewinnt, `\\` unterdrückt | bestätigt (TODO-1.8.0.md) | 2026-11-29 |
| 4 | Clusterbuchstaben | `sht st sk ps` ergeben die eigenen Buchstaben, die längste Folge gewinnt, `\\` unterdrückt | bestätigt (TODO-1.8.0.md) | 2026-11-29 |
| 5 | Griechische Buchstaben | `γ ϛ ξ χ ψ ω` werden als Eingabe angenommen (GHA, STA, SKAN, KHA, PSA, OO) | bestätigt (TODO-1.8.0.md) | 2026-11-29 |
| 6 | Ausgabe | nicht normalisiert (EI und U zerlegen sich bei NFD) | bestätigt (TODO-1.8.0.md) | 2026-11-29 |
| 7 | Ziffern, Satzzeichen | unverändert; der Antrag nennt europäische Ziffern und Satzzeichen (Komma und Punkt belegt) | Annahme aus dem Antrag | 2026-11-29 |
| 8 | AS, HJ, JY (Frage T1) | `hj` und `jy` automatisch; AS nur mit `as~` (sonst ergäbe `as` immer AS statt A und S) | bestätigt (Nutzer) | 2026-11-29 |
| 9 | Betonungszeichen | nicht umgesetzt; der Antrag empfiehlt U+0301 (senkrechtes Zeichen), U+0304 (waagerechtes), U+035E (Doppelmakron) und U+0311 über OO; Eingaben mit Akzent bleiben unverändert | Annahme, nicht beantwortet | 2026-11-29 |
| 10 | Großbuchstaben | gelten wie Kleinbuchstaben (die Schrift hat keine Großschreibung) | Annahme | 2026-11-29 |
| 11 | Tabellen 1 und 2, Beispiele, Hinweis | umgesetzt wie unten; Browsertest bestanden | umgesetzt (Nutzer meldet Browsertest ok) | 2026-11-29 |
| 12 | Schriftart | Noto Serif Todhri (bei Google Fonts vorhanden); Link in `index.html`, Eintrag in `style.css` und `NOTICE.md` | umgesetzt | 2026-11-29 |

## Quellenlage

- Antrag R2, Abschnitt 4: Die Namen folgen von Hahn (1854), Buchstabennamen enden auf -A. Gegenüber der modernen Schreibung steht ç für CHA, e für EI (offenes e) und ë für E (stummes e).
- Gruppen im Antrag: Gruppe 1 sind die Grundlaute, Gruppe 2 die Vorgenasale (MBA, NDA, NGA, NGJA, NXA, NXHA), Gruppe 3 die vier Zusatzbuchstaben AS, HJA, SHTA, JY, Gruppe 4 die griechischen Buchstaben (OO, PSA, STA, GHA, KHA, SKAN). Die Buchstabenfolge in Unicode folgt dem modernen albanischen Alphabet.
- SHTA ist im Ursprung eine Ligatur aus SHA und TA und kommt in den Handschriften oft vor (Beispiel krishtë). Die Ligatur të (von Hahn) ist in den Handschriften nicht belegt; Schriften dürfen sie optional enthalten. Sie wird nicht umgesetzt.
- Der Antrag stellt fest: Es gibt keine typografischen Ligaturen, und die Zeichen sind einzeln codiert (kein zusammengesetztes e oder u).
- Die Zeichen liegen außerhalb der Basisebene; der Konverter arbeitet mit Codepunkten (die Tests bestehen).

## Regeln

1. Eingabe in Kleinbuchstaben des modernen Alphabets; Großbuchstaben gelten gleich.
2. Von links nach rechts gilt die längste Übereinstimmung zuerst: `nxh`, `ngj` vor `nx`, `ng`; `sht` vor `sh`; `xh`, `zh`, `dh`, `gj`, `ll`, `nj`, `rr`, `sh`, `th` vor ihren Einzelbuchstaben.
3. `\\` verhindert die Übereinstimmung (`n\\d` ergibt N und D statt ND) und wird nicht ausgegeben.
4. `c~` und `e~` ergeben CHA und E; `ç` und `ë` ebenso.
5. `hj` und `jy` ergeben HJA und JY automatisch; AS steht nur bei `as~`.
6. Alles andere (Ziffern, Satzzeichen, nicht erkannte Buchstaben wie `w`) bleibt unverändert.

## Tabelle 1: Vokale (nach dem Antrag, Abschnitt 2.2 und 4)

| Eingabe | Zeichen | Unicode-Name | Laut |
|---------|---------|--------------|------|
| a | 𐗀 | U+105C0 TODHRI LETTER A | /a/ |
| e | 𐗉 | U+105C9 TODHRI LETTER EI | /ɛ/ (offenes e) |
| e~, ë | 𐗊 | U+105CA TODHRI LETTER E | /ə/ (stummes e) |
| i | 𐗒 | U+105D2 TODHRI LETTER I | /i/ |
| o | 𐗚 | U+105DA TODHRI LETTER O | /ɔ/ |
| u | 𐗤 | U+105E4 TODHRI LETTER U | /u/ |
| y | 𐗪 | U+105EA TODHRI LETTER Y | /y/ |
| ω | 𐗳 | U+105F3 TODHRI LETTER OO | Omega, nur als Griechisch eingebbar |

## Tabelle 2: Alle 52 Buchstaben

| Eingabe | Zeichen | Unicode-Name |
|---------|---------|--------------|
| a | 𐗀 | U+105C0 TODHRI LETTER A |
| as~ | 𐗁 | U+105C1 TODHRI LETTER AS |
| b | 𐗂 | U+105C2 TODHRI LETTER BA |
| mb | 𐗃 | U+105C3 TODHRI LETTER MBA |
| c | 𐗄 | U+105C4 TODHRI LETTER CA |
| c~, ç | 𐗅 | U+105C5 TODHRI LETTER CHA |
| d | 𐗆 | U+105C6 TODHRI LETTER DA |
| nd | 𐗇 | U+105C7 TODHRI LETTER NDA |
| dh | 𐗈 | U+105C8 TODHRI LETTER DHA |
| e | 𐗉 | U+105C9 TODHRI LETTER EI |
| e~, ë | 𐗊 | U+105CA TODHRI LETTER E |
| f | 𐗋 | U+105CB TODHRI LETTER FA |
| g | 𐗌 | U+105CC TODHRI LETTER GA |
| ng | 𐗍 | U+105CD TODHRI LETTER NGA |
| gj | 𐗎 | U+105CE TODHRI LETTER GJA |
| ngj | 𐗏 | U+105CF TODHRI LETTER NGJA |
| h | 𐗐 | U+105D0 TODHRI LETTER HA |
| hj | 𐗑 | U+105D1 TODHRI LETTER HJA |
| i | 𐗒 | U+105D2 TODHRI LETTER I |
| j | 𐗓 | U+105D3 TODHRI LETTER JA |
| k | 𐗔 | U+105D4 TODHRI LETTER KA |
| l | 𐗕 | U+105D5 TODHRI LETTER LA |
| ll | 𐗖 | U+105D6 TODHRI LETTER LLA |
| m | 𐗗 | U+105D7 TODHRI LETTER MA |
| n | 𐗘 | U+105D8 TODHRI LETTER NA |
| nj | 𐗙 | U+105D9 TODHRI LETTER NJAN |
| o | 𐗚 | U+105DA TODHRI LETTER O |
| p | 𐗛 | U+105DB TODHRI LETTER PA |
| q | 𐗜 | U+105DC TODHRI LETTER QA |
| r | 𐗝 | U+105DD TODHRI LETTER RA |
| rr | 𐗞 | U+105DE TODHRI LETTER RRA |
| s | 𐗟 | U+105DF TODHRI LETTER SA |
| sh | 𐗠 | U+105E0 TODHRI LETTER SHA |
| sht | 𐗡 | U+105E1 TODHRI LETTER SHTA |
| t | 𐗢 | U+105E2 TODHRI LETTER TA |
| th | 𐗣 | U+105E3 TODHRI LETTER THA |
| u | 𐗤 | U+105E4 TODHRI LETTER U |
| v | 𐗥 | U+105E5 TODHRI LETTER VA |
| x | 𐗦 | U+105E6 TODHRI LETTER XA |
| nx | 𐗧 | U+105E7 TODHRI LETTER NXA |
| xh | 𐗨 | U+105E8 TODHRI LETTER XHA |
| nxh | 𐗩 | U+105E9 TODHRI LETTER NXHA |
| y | 𐗪 | U+105EA TODHRI LETTER Y |
| jy | 𐗫 | U+105EB TODHRI LETTER JY |
| z | 𐗬 | U+105EC TODHRI LETTER ZA |
| zh | 𐗭 | U+105ED TODHRI LETTER ZHA |
| γ | 𐗮 | U+105EE TODHRI LETTER GHA |
| st, ϛ | 𐗯 | U+105EF TODHRI LETTER STA |
| sk, ξ | 𐗰 | U+105F0 TODHRI LETTER SKAN |
| χ | 𐗱 | U+105F1 TODHRI LETTER KHA |
| ps, ψ | 𐗲 | U+105F2 TODHRI LETTER PSA |
| ω | 𐗳 | U+105F3 TODHRI LETTER OO |

## Beispiele, Hinweis und Umsetzung

- Beispiele (eigene Wörter in modernem Albanisch): `src/40g-texts-sonstige.js`. Zeile 1: shqip, mirë, faleminderit, bukuri, shtëpi, ndihmë, mbrëmje (ergibt 𐗠𐗜𐗒𐗛 und so weiter). Zeile 2: Wörter mit gj, ngj, xh, nx, st, ç, zh, rr, ll, dh. Zeile 3: das Alphabet in der Eingabeschreibung.
- Konverter: `src/35u-todhri.js`; Registrierung: `src/47o-register-sonstige.js`; Tests: `tests/todhri.test.js`. Hinweis höchstens 450 Zeichen, letzter Satz „Nicht von Muttersprachlern geprüft.“ (die Länge prüft `tests/notes-short.test.js`).
- `tests/golden.json`: acht neue Zeilen für `todr`, keine Zeile gelöscht.

## Offene Punkte (auch in TODO.md eintragen)

- Betonungszeichen nicht umgesetzt (Entscheidung 9).
- Ligatur të (von Hahn) nicht umgesetzt.
- Automatische Vorgenasale und Cluster können von der Schreibung der Handschriften abweichen; `\\` trennt.
- Namensliste der Endfassung von Unicode 16.0 gegen R2 gegenlesen (die Gegenprobe mit dem Noto-Beispielwort „gjithë“ passt).
- `~` in den Konvertern der übrigen Schriften nicht belegt? Vor dem Release durchsuchen (offen aus TODO-1.8.0.md).
