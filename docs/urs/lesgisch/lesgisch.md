# Lesgisch (lez)

Datum: 2026-12-11. Status: Entwurf. Issue: #398 (Teil von #386). Vorbild: `docs/urs/awarisch/awarisch.md` (Branch docs-urs-dagestan-1, Issue #396).

Zeichenliste: lesgisch-zeichenliste.md. Fragen: lesgisch-fragen.md.

Grundlage: Wikipedia (en), Lezgian language (Phonology, Alphabets) und Omniglot (Beispieltext). Die Eingabe folgt dem Bestand der Dagestan-Schemata im Code. Das ist ein Vorschlag, der Nutzer hat ihn noch nicht ausdrücklich bestätigt (siehe LEZ1 und F1).

Gelesen am 2026-12-11: `lez` in `src/32-cyrillic-kartvelian.js` (Blob-SHA 293a83917b192a7e7a69c96680494bc3cb4fc4e7) hat die Zusatztasten `c`, `|`, `gh`, `h`, `q`, `kj`, `xq`, `xj`, `x`, `ü`/`ue` (уь), `y`, `j`. Die Basis steht in `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9). Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-11: Entwurf. Alle Einträge sind Annahme oder Entwurf, nichts ist ausdrücklich bestätigt. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| LEZ1 | Welche Eingabe gilt? | Bestand der Dagestan-Schemata: `gh` für Гъ, `h` für Гь, `q` für Къ, `kj` für Кь, `xq` für Хъ, `xj` für Хь, `ue` und `ü` für Уь, Palochka `\|`. Offen: F1 | Annahme (2026-12-11) |
| LEZ2 | Welche Zeichen stehen in der Zeichenliste? | Die 44 Buchstaben der Wikipedia-Tabelle (von Hand gezählt). Щ steht nicht in der Tabelle | Annahme (2026-12-11) |
| LEZ3 | Digraphen mit в | Die Konsonantentabelle der Wikipedia führt Folgen wie гв, тв, кв, къв, кьв, хъв, хв, цв als labialisierte Laute. Sie sind Folgen von Buchstaben und keine eigenen Zeilen | Annahme (2026-12-11) |
| LEZ4 | Palochka und Ausgabe | Eingabe `\|`. Ausgabe nach `docs/urs-1.8.8/palochka.md` B3: Standard Groß- und Kleinschreibung (Ӏ U+04C0, ӏ U+04CF), Dropdown mit "Nur groß" und "Nur klein" als Alternativen. Heute gibt der Code immer ӏ aus | Annahme (2026-12-11) |
| LEZ5 | Trenner | `\` trennt, wo ein Kürzel mit zwei Einzelbuchstaben kollidiert, zum Beispiel `s\h` für с+гь, `k\j` für к+й (Muster Tschetschenisch T7 und T8) | Annahme (2026-12-11) |
| LEZ6 | Welche Schriften? | Nur Kyrillisch. Arabisch (vor 1928) und Latein (1928 bis 1938) sind nicht Teil dieser URS | Annahme (2026-12-11) |

## Hinweise

- Die Spalte "Latein" der Zeichenliste entfällt (Abweichung von Z1): Es wurde keine Latein-Quelle für die Eingabe festgelegt.
- Wikipedia: Das Lesgische hat 54 Konsonanten; das Kyrillische Гь ist [h], Хь ist [x], Х ist [χ].
- Kleinbuchstaben der Palochka-Buchstaben schreibt die Quelle mit ӏ (U+04CF).

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Palochka: Codepoint nach `palochka.md` B2 (Entwurf).
- Beispiele: 14 Zeilen ohne Beispiel, die übrigen mit einem Beispiel (B10).
- Fragen F1 bis F3 in `lesgisch-fragen.md`.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "lesgisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #398: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Lezgian language: https://en.wikipedia.org/wiki/Lezgian_language | Ausschnitt (Phonology, Alphabets) |
| Omniglot: https://omniglot.com/writing/lezgi.htm | Ausschnitt (Beispieltext; Alphabettabelle nur als Excel) |
| Fandom: https://languages.fandom.com/wiki/Lezgian | nicht abgerufen |
| KNAB/ISO 9, EURPhon | nicht gelesen |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
