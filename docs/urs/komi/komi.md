# Komi (kv)

Datum: 2026-12-11. Status: Entwurf. Issue: #411 (Teil von #386). Vorbild: `docs/urs/awarisch/awarisch.md` (Branch docs-urs-dagestan-1, Issue #396).

Zeichenliste: komi-zeichenliste.md. Fragen: komi-fragen.md.

Grundlage: Wikipedia (en), Komi language (Writing system, Komi alphabet). Omniglot wurde nicht gelesen. Die Eingabe folgt dem bestehenden Muster des Codes. Das ist ein Vorschlag, der Nutzer hat ihn noch nicht ausdrücklich bestätigt (siehe KV1 und F1).

Gelesen am 2026-12-11: `kv` in `src/04-cyrillic-more.js` (Blob-SHA 7a61148b715cbd9b6c502715c5ed101adc4d0d23) ist `cyrj(...)` mit `ö`/`oe` (ӧ), `ï`/`i:` (і), `y` und `j`. Die Basis (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9) liefert `a`, `b`, `v`, `g`, `d`, `e`, `z`, `k`, `l`, `m`, `n`, `o`, `p`, `r`, `s`, `t`, `u`, `f`, `h` und `x` (beide х), `i`, `zh`, `kh`, `ts`, `ch`, `sh`, `shch`, `sch`, `yo`, `yu`, `ya`, `eh`, `'` (ь), `"` (ъ), `ye`; `c` ist nicht belegt. Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-11: Entwurf. Alle Einträge sind Annahme oder Entwurf, nichts ist ausdrücklich bestätigt. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| KV1 | Welche Eingabe gilt? | Bestehendes Muster: `ö` und `oe` für Ӧ, `ï` und `i:` für І, sonst die Eingabe des russischen Alphabets (Basis). Offen: F1 | Annahme (2026-12-11) |
| KV2 | Welche Zeichen stehen in der Zeichenliste? | Die 35 Buchstaben (russisches Alphabet plus І und Ӧ) und die drei Digraphen Дж, Дз, Тш der Wikipedia-Tabelle (38 Zeilen, von Hand gezählt). Offen: F2 | Annahme (2026-12-11) |
| KV3 | Trenner | `\` trennt, wo ein Kürzel mit zwei Einzelbuchstaben kollidiert, zum Beispiel `t\sh` für т+ш statt ц+х, `s\h` für с+х (Muster Tschetschenisch T7 und T8) | Annahme (2026-12-11) |
| KV4 | Welche Schriften? | Nur das heutige kyrillische Alphabet. Das altpermische Alphabet (Anbur) und das Molodtsov-Alphabet sind nicht Teil dieser URS | Annahme (2026-12-11) |

## Hinweise

- Das heutige Alphabet gilt laut Wikipedia seit den 1940er Jahren. Ф, Х, Ц und Щ kommen nur in Lehnwörtern vor.
- Die Spalte "Latein" der Zeichenliste entfällt (Abweichung von Z1): Es wurde keine Latein-Quelle für die Eingabe festgelegt.

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Beispiele: 32 Zeilen ohne Beispiel, die übrigen mit einem Beispiel (B10).
- Fragen F1 bis F3 in `komi-fragen.md`.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "komi" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #411: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Komi language: https://en.wikipedia.org/wiki/Komi_language | Ausschnitt (Phonology, Writing system) |
| Omniglot | nicht gelesen |
| Fandom: https://languages.fandom.com/wiki/Komi | nicht abgerufen |
| KNAB/ISO 9, EURPhon | nicht gelesen |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
