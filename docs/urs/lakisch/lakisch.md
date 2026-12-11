# Lakisch (lbe)

Datum: 2026-12-11. Status: Entwurf. Issue: #394 (Teil von #386). Vorbild: `docs/urs/awarisch/awarisch.md` (Issue #396) und `docs/urs/inguschisch/inguschisch.md` (Issue #390).

Zeichenliste: lakisch-zeichenliste.md. Fragen: lakisch-fragen.md.

Grundlage: Wikipedia (en), Lak language (Writing systems, Writing Comparison Table) und Omniglot (Beispieltext). Die Eingabe folgt dem Bestand der Dagestan-Schemata im Code. Das ist ein Vorschlag, der Nutzer hat ihn noch nicht ausdrücklich bestätigt (siehe LBE1 und F1).

Gelesen am 2026-12-11: `lbe` in `src/32-cyrillic-kartvelian.js` (Blob-SHA 293a83917b192a7e7a69c96680494bc3cb4fc4e7) ist `cyrj(...)` mit den Zusatztasten `c`, `|`, `gh`, `h`, `q`, `kj`, `xq`, `xj`, `x`, `y`, `j` und zeichengleich mit `dar`. Tasten für Аь und Оь fehlen. Die Basis steht in `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9). Aus einem Suchtreffer bekannt: `tests/property.test.js` nennt `lbe`, `src/36-examples-a.js` enthält Beispieltext. Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-11: Entwurf. Alle Einträge sind Annahme oder Entwurf, nichts ist ausdrücklich bestätigt. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. Die Spalte "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| LBE1 | Welche Eingabe gilt? | Bestand der Dagestan-Schemata: `gh` für Гъ, `h` für Гь, `q` für Къ, `kj` für Кь, `xq` für Хъ, `xj` für Хь, Palochka `\|`. Neu: `ae` und `ä` für Аь, `oe` und `ö` für Оь nach Tschetschenisch T4. Offen: F1 | Annahme (2026-12-11) |
| LBE2 | Welche Zeichen stehen in der Zeichenliste? | Die 48 Buchstaben der Wikipedia-Tabelle und die sechs Doppelbuchstaben Кк, Сс, Тт, Хьхь, Цц und Чч aus der Vergleichstabelle (48 + 6 = 54, von Hand gezählt; Пп steht schon in den 48). Wikipedia nennt "48 Buchstaben, später 54" | Annahme (2026-12-11) |
| LBE3 | Doppelbuchstaben? | Eigene Zeilen, Eingabe als Folge der Einzelbuchstaben (`kk`, `pp`, `ss`, `tt`, `xjxj`, `cc`, `chch`). Offen: F2 | Annahme (2026-12-11) |
| LBE4 | Palochka und Ausgabe | Eingabe `\|`. Ausgabe nach `docs/urs-1.8.8/palochka.md` B3: Standard Groß- und Kleinschreibung (Ӏ U+04C0, ӏ U+04CF), Dropdown mit "Nur groß" und "Nur klein" als Alternativen. Heute gibt der Code immer ӏ aus | Annahme (2026-12-11) |
| LBE5 | Trenner | `\` trennt, wo ein Kürzel mit zwei Einzelbuchstaben kollidiert, zum Beispiel `s\h` für с+гь, `k\j` für к+й (Muster Tschetschenisch T7 und T8) | Annahme (2026-12-11) |
| LBE6 | Welche Schriften? | Nur Kyrillisch. Die Lateinschrift der 1930er Jahre und die arabische Schrift sind nicht Teil dieser URS | Annahme (2026-12-11) |
| LBE7 | Verhältnis zu Darginisch | `lbe` bekommt eine eigene Tabelle und ist nicht mehr zeichengleich mit `dar`. Offen: F3 | Annahme (2026-12-11) |

## Hinweise

- Wikipedia nennt bei А mehrere Lautwerte ([a], [ə], [ɛ]) und bei И und У jeweils auch [y]. Die Zeichenliste übernimmt die Angaben der Quelle.
- Die IPA-Werte für Ф, Х und Хъ sind im gelesenen Auszug der Vergleichstabelle nicht enthalten und stehen mit "-".
- Die Spalte "Latein" der Zeichenliste entfällt (Abweichung von Z1): Es wurde keine Latein-Quelle für die Eingabe festgelegt.

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Palochka: Codepoint nach `palochka.md` B2 (Entwurf).
- Beispiele: 25 Zeilen ohne Beispiel, die übrigen mit ein bis zwei (B10).
- IPA für Ф, Х und Хъ nachtragen.
- Fragen F1 bis F4 in `lakisch-fragen.md`.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "lakisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #394: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Lak language: https://en.wikipedia.org/wiki/Lak_language | Ausschnitt (Writing systems, Vergleichstabelle teilweise abgeschnitten) |
| Omniglot: https://omniglot.com/writing/lak.htm | Ausschnitt (Alphabettabelle nur als Bild; Beispieltext gelesen) |
| Fandom: https://languages.fandom.com/wiki/Lak | nicht abgerufen |
| KNAB/ISO 9, EURPhon | nicht gelesen |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
