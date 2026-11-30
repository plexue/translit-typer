# Entscheidungen Version 1.8.6: N'Ko vollständig

Stand: 30.11.2026.

| Nr. | Entscheidung | Datum | Status |
|---|---|---|---|
| E1 | N'Ko (`nko`) wird in den Zeichen vervollständigt (Buchstaben, Töne, Nasalierung, Satzzeichen und Symbole des Unicode-Blocks U+07C0 bis U+07FF). Auftrag des Nutzers. | 30.11.2026 | bestätigt |
| E2 | Die Vervollständigung steht in einer Patch-Version, nicht in 1.8.2. | 30.11.2026 | bestätigt |
| E3 | Die Patch-Version trägt die Nummer 1.8.6 (nächste freie Nummer nach 1.8.5). | 30.11.2026 | bestätigt |
| E4 | Arbeitsbranch: `fix/nko-vollstaendig`. | 30.11.2026 | bestätigt |
| E5 | Seltene Buchstaben mit Präfix `+`: `+dg` ߑ, `+nw` ߠ, `+nyw` ߧ, `+jj` ߨ, `+jc` ߩ, `+jr` ߪ. Die Präfixwahl ist bestätigt; die einzelnen Kürzel stammen aus dem Vorschlag, den der Nutzer mit „Mit Präfix“ übernommen hat. | 30.11.2026 | bestätigt |
| E6 | Lange Töne: ߰ (U+07F0) auf dem doppelten Gravis U+030F, ߱ (U+07F1) auf der Tilde U+0303. | 30.11.2026 | bestätigt |
| E7 | Nasalierung: `~` nach dem Vokal ergibt ߲ (U+07F2); das Trema U+0308 ergibt ߳ (U+07F3). | 30.11.2026 | bestätigt |
| E8 | Tonapostrophe: `+h` ergibt ߴ (U+07F4), `+l` ergibt ߵ (U+07F5). Der Apostroph `'` bleibt für `n'` (ߒ) frei. Der Nutzer schrieb „Apostrophe machen wir so“ und bestätigte am 30.11.2026 ausdrücklich mit „E8 und E9 bestätigen und pushen“. | 30.11.2026 | bestätigt |
| E9 | Symbole sind eingebbar, mit Präfix `+`: `+dennen` ߶, `+gbak` ߷, `+laja` ߺ, `+danta` ߽, `+dorome` ߾, `+taman` ߿. Der Nutzer schrieb „+_Präfix ist super“; gelesen als Präfix `+` (kein Unterstrich) mit den vorgeschlagenen Kürzeln. Bestätigt am 30.11.2026 mit „E8 und E9 bestätigen und pushen“, nachdem diese Lesart gezeigt wurde. | 30.11.2026 | bestätigt |
| E10 | Neue Kürzel dürfen die Ausgabe bestehender N'Ko-Eingaben nicht ändern; in `tests/golden.json` kommen nur neue Zeilen für `nko` dazu. | 30.11.2026 | bestätigt |
| E11 | Quellen lesen (Unicode-Tabelle, Wikipedia, r12a) und die Kürzel dagegen prüfen. Der Nutzer hat das Lesen erlaubt; gelesen sind die Quellen noch nicht. | 30.11.2026 | bestätigt |
| E12 | `z` ergibt weiterhin ߖ wie `j` (Näherung, unverändert). | 30.11.2026 | bestätigt |
| E13 | Zusatzzeichen außerhalb des Unicode-Blocks, die der Standard für N'Ko nennt, kommen dazu: ⸜ (U+2E1C LEFT LOW PARAPHRASE BRACKET), ⸝ (U+2E1D RIGHT LOW PARAPHRASE BRACKET), ﴾ (U+FD3E ORNATE LEFT PARENTHESIS), ﴿ (U+FD3F ORNATE RIGHT PARENTHESIS) und ، (U+060C ARABIC COMMA). Namen mit Python `unicodedata` geprüft. Der Nutzer antwortete „Ja“ auf die Zusatzfrage; die Kürzel sind nicht festgelegt. | 30.11.2026 | bestätigt (Aufnahme); Kürzel offen |
| E14 | Die Nasalierung ߲ (U+07F2) lässt sich auch auf Ziffern setzen (Ordinalzahlen, wie es der Standard vorsieht). Der Nutzer antwortete „Ja“ auf die Zusatzfrage; die Eingabe ist nicht festgelegt. | 30.11.2026 | bestätigt (Aufnahme); Eingabe offen |

Befund (Ist-Stand): Gelesen ist nur `src/09-nko.js` (Blob-SHA `47c655b735eb407575a96ac68f90faf408e33a2d`, Stand `main`). Hinweis, Beispiel, Tests, `tests/golden.json`, Schriftart und Schemaübersicht von `nko` sind nicht gelesen.
