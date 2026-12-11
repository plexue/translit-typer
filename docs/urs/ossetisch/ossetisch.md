# Ossetisch (os)

Datum: 2026-12-11. Status: Entwurf. Issue: #406 (Teil von #386). Vorbild: `docs/urs/awarisch/awarisch.md` (Branch docs-urs-dagestan-1, Issue #396).

Zeichenliste: ossetisch-zeichenliste.md. Fragen: ossetisch-fragen.md.

Grundlage: Wikipedia (en), Ossetian language (Cyrillic-Tabelle für den Iron-Dialekt) und Omniglot (Beispieltext). Die Eingabe behält das bestehende Muster des Codes. Das ist ein Vorschlag, der Nutzer hat ihn noch nicht ausdrücklich bestätigt (siehe OS1 und F1).

Gelesen am 2026-12-11: `os` in `src/04-cyrillic-more.js` (Blob-SHA 7a61148b715cbd9b6c502715c5ed101adc4d0d23, nur ein Ausschnitt) ist `cyrj(...)` mit `ae`/`æ`/`ä` (ӕ), `c`, `q` (къ), `x`, `y`, `j` und `'` (ъ). Die Basis steht in `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9, in dieser URS nicht erneut gelesen). Nicht gelesen: der Rest von `src/04`, `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-11: Entwurf. Alle Einträge sind Annahme oder Entwurf, nichts ist ausdrücklich bestätigt. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| OS1 | Welche Eingabe gilt? | Bestehendes Muster: `ae`, `æ` und `ä` für Ӕ, `c` für Ц, `q` für Къ, `y` für Ы, `j` für Й, `'` für ъ. Die Buchstaben Гъ, Пъ, Тъ, Хъ, Цъ und Чъ entstehen als Folge Konsonant plus `'`. Offen: F1 | Annahme (2026-12-11) |
| OS2 | Welche Zeichen stehen in der Zeichenliste? | Die 34 Buchstaben der Iron-Tabelle (von Hand gezählt) und neun Buchstaben für russische Lehnwörter (Ё, Ж, Ш, Щ, Ъ, Ь, Э, Ю, Я). Offen: F2 | Annahme (2026-12-11) |
| OS3 | Digraphen гу, гъу, ку, къу, ху, хъу | Kein eigener Buchstabe nach der Quelle; keine Zeilen | Annahme (2026-12-11) |
| OS4 | Trenner | `\` trennt, wo ein Kürzel mit zwei Einzelbuchstaben kollidiert, zum Beispiel `a\e` für а+е statt Ӕ, `d\z` für д+з statt Дз, `c\h`, `s\h` (Muster Tschetschenisch T7 und T8) | Annahme (2026-12-11) |
| OS5 | Welche Schriften? | Nur Kyrillisch (Iron). Digor, die lateinische Schrift (1923 bis 1938), die georgische Schrift (um 1938 bis 1954) und die griechische Schrift sind nicht Teil dieser URS | Annahme (2026-12-11) |

## Hinweise

- Die Wikipedia-Tabelle gibt IPA-Werte für den Iron-Dialekt (zum Beispiel Хъ [q], Къ [kʼ], Ы [ɘ], С [ʃ~s]). Die Zeichenliste übernimmt die Angaben der Quelle.
- Der Code ordnet `'` dem Buchstaben ъ zu und überschreibt damit den Wert der Basis. Eine Taste für Ь ist im gelesenen Ausschnitt nicht zu sehen; die Zeile steht mit "offen".
- Die Tasten für Дж und Дз stehen im gelesenen Ausschnitt nicht; die Eingaben `dzh` und `dz` sind Annahme und nicht geprüft.
- Die Spalte "Latein" der Zeichenliste entfällt (Abweichung von Z1): Es wurde keine Latein-Quelle für die Eingabe festgelegt.

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` und die Basis prüfen (nicht gelesen).
- Tasten für Дж, Дз und Ь gegen die Basis prüfen.
- Beispiele: 31 Zeilen ohne Beispiel, die übrigen mit ein bis zwei (B10).
- Fragen F1 bis F3 in `ossetisch-fragen.md`.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "ossetisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #406: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Ossetian language: https://en.wikipedia.org/wiki/Ossetian_language | Ausschnitt (Cyrillic-Tabelle mit IPA, Latein-Tabelle) |
| Omniglot: https://omniglot.com/writing/ossetian.htm | Ausschnitt (Beispieltext; Alphabettabelle nur als Excel) |
| Fandom: https://languages.fandom.com/wiki/Ossetian | nicht abgerufen |
| KNAB/ISO 9, EURPhon | nicht gelesen |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
