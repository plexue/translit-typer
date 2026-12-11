# Darginisch (dar)

Datum: 2026-12-11. Status: Entwurf. Issue: #395 (Teil von #386). Vorbild: `docs/urs/awarisch/awarisch.md` (Issue #396) und `docs/urs/inguschisch/inguschisch.md` (Issue #390).

Zeichenliste: darginisch-zeichenliste.md. Fragen: darginisch-fragen.md.

Grundlage: Wikipedia (en), Dargwa language (Orthography, Writing system comparison chart) und Omniglot (Beispieltext). Die Eingabe folgt dem Bestand der Dagestan-Schemata im Code. Das ist ein Vorschlag, der Nutzer hat ihn noch nicht ausdrücklich bestätigt (siehe DAR1 und F1).

Gelesen am 2026-12-11: `dar` in `src/32-cyrillic-kartvelian.js` (Blob-SHA 293a83917b192a7e7a69c96680494bc3cb4fc4e7) ist `cyrj(...)` mit den Zusatztasten `c`, `|`, `gh`, `h`, `q`, `kj`, `xq`, `xj`, `x`, `y`, `j` und zeichengleich mit `lbe`. Die Basis steht in `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9). Aus einem Suchtreffer bekannt: `tests/property.test.js` nennt `dar`, `tests/golden.json` hat einen Eintrag. Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-11: Entwurf. Alle Einträge sind Annahme oder Entwurf, nichts ist ausdrücklich bestätigt. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. Die Spalte "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| DAR1 | Welche Eingabe gilt? | Bestand der Dagestan-Schemata: `gh` für Гъ, `h` für Гь, `q` für Къ, `kj` für Кь, `xq` für Хъ, `xj` für Хь, Palochka `\|`. Offen: F1 | Annahme (2026-12-11) |
| DAR2 | Welche Zeichen stehen in der Zeichenliste? | Die 46 Buchstaben der Wikipedia-Tabelle (von Hand gezählt) | Annahme (2026-12-11) |
| DAR3 | Palochka und Ausgabe | Eingabe `\|`. Ausgabe nach `docs/urs-1.8.8/palochka.md` B3: Standard Groß- und Kleinschreibung (Ӏ U+04C0, ӏ U+04CF), Dropdown mit "Nur groß" und "Nur klein" als Alternativen. Heute gibt der Code immer ӏ aus | Annahme (2026-12-11) |
| DAR4 | Trenner | `\` trennt, wo ein Kürzel mit zwei Einzelbuchstaben kollidiert, zum Beispiel `s\h` für с+гь, `k\j` für к+й (Muster Tschetschenisch T7 und T8) | Annahme (2026-12-11) |
| DAR5 | Welche Schriften? | Nur Kyrillisch. Die Lateinschrift um 1930 und die arabische Schrift sind nicht Teil dieser URS | Annahme (2026-12-11) |
| DAR6 | Verhältnis zu Lakisch | `dar` bekommt eine eigene Tabelle und ist nicht mehr zeichengleich mit `lbe`. Offen: F3 | Annahme (2026-12-11) |

## Hinweise

- Die IPA-Schreibweise der Wikipedia-Tabelle ist uneinheitlich (zum Beispiel Къ [q:], Кь [qʼ], Ё [ɵ]); sie ist in der Zeichenliste unverändert übernommen.
- Die Spalte "Latein" der Zeichenliste entfällt (Abweichung von Z1): Es wurde keine Latein-Quelle für die Eingabe festgelegt.
- Darginisch kennt weitere Dialekte und Varianten (Wikipedia: Dargin languages). Die URS gilt für das Alphabet der Schriftsprache.

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Palochka: Codepoint nach `palochka.md` B2 (Entwurf).
- Beispiele: 18 Zeilen ohne Beispiel, die übrigen mit ein bis zwei (B10).
- Fragen F1 bis F4 in `darginisch-fragen.md`.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "darginisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #395: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Dargwa language: https://en.wikipedia.org/wiki/Dargwa_language | Ausschnitt (Phonology, Orthography, Vergleichstabelle) |
| Omniglot: https://omniglot.com/writing/dargwa.htm | Ausschnitt (Alphabettabelle nur als Bild; Beispieltext gelesen) |
| Fandom: https://languages.fandom.com/wiki/Dargwa | nicht abgerufen |
| KNAB/ISO 9, EURPhon | nicht gelesen |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
