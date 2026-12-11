# Rutulisch (rut)

Datum: 2026-12-11. Status: Entwurf. Issue: #397 (Teil von #386). Vorbild: `docs/urs/awarisch/awarisch.md` (Branch docs-urs-dagestan-1, Issue #396).

Zeichenliste: rutulisch-zeichenliste.md. Fragen: rutulisch-fragen.md.

Grundlage: Wikipedia (en), Rutul language (Writing, Comparison chart) und Omniglot (Liedtext). Die Eingabe folgt dem Bestand der Dagestan-Schemata im Code. Das ist ein Vorschlag, der Nutzer hat ihn noch nicht ausdrücklich bestätigt (siehe RUT1 und F1).

Gelesen am 2026-12-11: `rut` in `src/32-cyrillic-kartvelian.js` (Blob-SHA 293a83917b192a7e7a69c96680494bc3cb4fc4e7) hat die Zusatztasten `c`, `|`, `gh`, `h`, `q`, `kj`, `xq`, `xj`, `x`, `dj`, `dz`, `ü`/`ue`, `y`, `j`. Die Basis steht in `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9). Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-11: Entwurf. Alle Einträge sind Annahme oder Entwurf, nichts ist ausdrücklich bestätigt. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| RUT1 | Welche Eingabe gilt? | Bestand der Dagestan-Schemata: `gh` für Гъ, `h` für Гь, `q` für Къ, `kj` für Кь, `xq` für Хъ, `xj` für Хь, `dj` für Дж, `dz` für Дз, `ue` und `ü` für Уь, Palochka `\|`. Offen: F1 | Annahme (2026-12-11) |
| RUT2 | Welche Zeichen stehen in der Zeichenliste? | Die 51 Buchstaben der kyrillischen Alphabetliste der Wikipedia (von Hand gezählt) und als Zusatzzeile Аь (siehe RUT3) | Annahme (2026-12-11) |
| RUT3 | Аь | Die Alphabetliste der Wikipedia hat kein Аь, die Vergleichstabelle derselben Seite führt Аь [æ] mit lateinischem Ә. Die Zeichenliste führt Аь als Zusatzzeile mit der Eingabe `ae`, `ä` (Muster Tabasaranisch im Code). Offen: F2 | Annahme (2026-12-11) |
| RUT4 | Palochka und Ausgabe | Eingabe `\|`. Ausgabe nach `docs/urs-1.8.8/palochka.md` B3: Standard Groß- und Kleinschreibung (Ӏ U+04C0, ӏ U+04CF), Dropdown mit "Nur groß" und "Nur klein" als Alternativen. Heute gibt der Code immer ӏ aus | Annahme (2026-12-11) |
| RUT5 | Trenner | `\` trennt, wo ein Kürzel mit zwei Einzelbuchstaben kollidiert, zum Beispiel `s\h` für с+гь, `k\j` für к+й (Muster Tschetschenisch T7 und T8) | Annahme (2026-12-11) |
| RUT6 | Welche Schriften? | Nur Kyrillisch. Das lateinische Rutulisch in Aserbaidschan ist nicht Teil dieser URS | Annahme (2026-12-11) |

## Hinweise

- Laut Wikipedia gab es vor 1990 keine Schrift für Rutulisch; das kyrillische Alphabet entstand 1990 (Omniglot).
- Die Spalte "Latein" der Zeichenliste entfällt (Abweichung von Z1): Es wurde keine Latein-Quelle für die Eingabe festgelegt.
- Die Vergleichstabelle gibt für Щ, Ё, Дз, Э, Ю, Я und Ь keinen IPA-Wert.

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Palochka: Codepoint nach `palochka.md` B2 (Entwurf).
- Beispiele: 34 Zeilen ohne Beispiel, die übrigen mit einem Beispiel (B10).
- Fragen F1 bis F3 in `rutulisch-fragen.md`.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "rutulisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #397: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Rutul language: https://en.wikipedia.org/wiki/Rutul_language | Ausschnitt (Writing, Comparison chart) |
| Omniglot: https://omniglot.com/writing/rutul.htm | Ausschnitt (Liedtext; Alphabettabelle nur als Excel) |
| Fandom: https://languages.fandom.com/wiki/Rutul | nicht abgerufen |
| KNAB/ISO 9, EURPhon | nicht gelesen |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
