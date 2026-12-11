# Awarisch (av)

Datum: 2026-12-11. Status: Entwurf. Issue: #396 (Teil von #386). Vorbild: `docs/urs/inguschisch/inguschisch.md` (Issue #390) und `docs/urs-1.8.8/kabardinisch.md` (Issue #172).

Zeichenliste: awarisch-zeichenliste.md. Fragen: awarisch-fragen.md.

Grundlage: Wikipedia (en), Avar language (Abschnitt Cyrillic alphabet) und Omniglot (Beispieltext). Die Eingabe folgt dem Bestand der Dagestan-Schemata im Code. Das ist ein Vorschlag, der Nutzer hat ihn noch nicht ausdrücklich bestätigt (siehe AV1 und F1).

Gelesen am 2026-12-11: `av` in `src/04-cyrillic-more.js` (Blob-SHA 7a61148b715cbd9b6c502715c5ed101adc4d0d23) ist `cyrj(...)` mit den Zusatztasten `c`, `|`, `q`, `x`, `y`, `j` und zeichengleich mit `kbd`. Die Dagestan-Kürzel `gh`, `h`, `kj`, `xq`, `xj` stehen in `src/32-cyrillic-kartvelian.js` (Blob-SHA 293a83917b192a7e7a69c96680494bc3cb4fc4e7), `lq` in `src/33a-cyrillic-v65.js` (Blob-SHA 63ee41d056505217b0e46e081dfe369af1455508), die Basis in `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9). Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-11: Entwurf. Alle Einträge sind Annahme oder Entwurf, nichts ist ausdrücklich bestätigt. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. Die Spalte "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| AV1 | Welche Eingabe gilt? | Bestand der Dagestan-Schemata: `gh` für Гъ, `h` für Гь, `q` für Къ, `kj` für Кь, `xq` für Хъ, `xj` für Хь, `lq` für Лъ, Palochka `\|`. Heute ergibt `h` bei `av` х, künftig гь. Offen: F1 | Annahme (2026-12-11) |
| AV2 | Welche Zeichen stehen in der Zeichenliste? | Die 57 Einträge der Wikipedia-Tabelle (von Hand gezählt) | Annahme (2026-12-11) |
| AV3 | Doppelbuchstaben? | Eigene Zeilen (Кк, КӀкӀ, Лълъ, Сс, Хх, Хьхь, Цц, ЦӀцӀ, Чч, ЧӀчӀ), Eingabe als Folge der Einzelbuchstaben, zum Beispiel `kk`, `k\|k\|`, `lqlq`. Offen: F2 | Annahme (2026-12-11) |
| AV4 | Palochka und Ausgabe | Eingabe `\|`. Ausgabe nach `docs/urs-1.8.8/palochka.md` B3: Standard Groß- und Kleinschreibung (Ӏ U+04C0, ӏ U+04CF), Dropdown mit "Nur groß" und "Nur klein" als Alternativen. Heute gibt der Code immer ӏ aus | Annahme (2026-12-11) |
| AV5 | Trenner | `\` trennt, wo ein Kürzel mit zwei Einzelbuchstaben kollidiert, zum Beispiel `s\h` für с+гь, `k\j` für к+й, `x\q` für х+къ (Muster Tschetschenisch T7 und T8) | Annahme (2026-12-11) |
| AV6 | Welche Schriften? | Nur Kyrillisch. Die Lateinschrift (1928 bis 1938) und die arabische Ajam-Schrift sind nicht Teil dieser URS | Annahme (2026-12-11) |
| AV7 | Verhältnis zu Kabardinisch | `av` bekommt eine eigene Tabelle und ist nicht mehr zeichengleich mit `kbd`. Offen: F3 | Annahme (2026-12-11) |

## Hinweise

- Laut Wikipedia ist das Alphabet das russische plus die Palochka. Die Tabelle führt Гъ, Гь, Кь, Лъ, Хъ, Хь und weitere als eigene Buchstaben.
- Die Spalte "Latein" der Zeichenliste entfällt (Abweichung von Z1): Es wurde keine Latein-Quelle für die Eingabe festgelegt.
- Das Kyrillische Гь ist [h], das Kyrillische Хь ist [x]: Die Zeichen klingen anders als sie aussehen.

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Palochka: Codepoint nach `palochka.md` B2 (Entwurf).
- Beispiele: 20 Zeilen ohne Beispiel, die übrigen mit ein bis zwei (B10).
- Fragen F1 bis F4 in `awarisch-fragen.md`.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "awarisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #396: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Avar language: https://en.wikipedia.org/wiki/Avar_language | Ausschnitt (Cyrillic alphabet, Latein- und Arabisch-Tabelle) |
| Omniglot: https://omniglot.com/writing/avar.htm | Ausschnitt (Alphabettabelle nur als Bild; Beispieltext gelesen) |
| Fandom: https://languages.fandom.com/wiki/Avar | nicht abgerufen |
| KNAB/ISO 9, EURPhon | nicht gelesen |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
