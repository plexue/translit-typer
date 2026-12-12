# Udisch (udi)

Datum: 2026-12-11. Status: Entwurf. Issue: #402 (Teil von #386). Vorbild: `docs/urs/awarisch/awarisch.md` (Branch docs-urs-dagestan-1, Issue #396).

Zeichenliste: udisch-zeichenliste.md. Fragen: udisch-fragen.md.

Grundlage: Wikipedia (en), Udi language (Phonology, Alphabets). Omniglot wurde nicht gelesen. Die Eingabe folgt dem Bestand der Dagestan-Schemata im Code. Das ist ein Vorschlag, der Nutzer hat ihn noch nicht ausdrücklich bestätigt (siehe UDI1 und F1).

Gelesen am 2026-12-11: `udi` in `src/33a-cyrillic-v65.js` (Blob-SHA 63ee41d056505217b0e46e081dfe369af1455508) hat die Zusatztasten `gh`, `h`, `q`, `xq`, `dj`, `kg` (ҝ), `ae`/`ä`, `oe`/`ö`, `ue`/`ü`, `|`, `"` (ъ) und `` ` `` (Apostroph); `kh` ergibt х, `kj` fehlt. Die Basis steht in `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9). Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-11: Entwurf. Alle Einträge sind Annahme oder Entwurf, nichts ist ausdrücklich bestätigt. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| UDI1 | Welche Eingabe gilt? | Bestand der Dagestan-Schemata: `gh` für Гъ, `h` für Гь, `q` für Къ, `xq` für Хъ, `dj` für Дж, `kg` für Ҝ, `ae` und `ä` für Аь, `oe` und `ö` für Оь, `ue` und `ü` für Уь, `"` für ъ, `` ` `` für den Apostroph, Palochka `\|`. Offen: F1 | Annahme (2026-12-11) |
| UDI2 | Welches Alphabet? | Die Zeichenliste führt beide Alphabete der Wikipedia: 39 gemeinsame Buchstaben, 9 nur 1974 und 14 nur 2013 (62 Zeilen, von Hand gezählt). Offen: F2 | Annahme (2026-12-11) |
| UDI3 | Buchstaben mit ъ, Apostroph und Ӏ | Eingabe als Folge: Buchstabe plus `"` für ъ (`a"`, `i"`), Buchstabe plus `` ` `` für den Apostroph, Buchstabe plus `\|` für Ӏ | Annahme (2026-12-11) |
| UDI4 | Palochka und Ausgabe | Eingabe `\|`. Ausgabe nach `docs/urs-1.8.8/palochka.md` B3: Standard Groß- und Kleinschreibung (Ӏ U+04C0, ӏ U+04CF), Dropdown mit "Nur groß" und "Nur klein" als Alternativen. Heute gibt der Code immer ӏ aus | Annahme (2026-12-11) |
| UDI5 | Trenner | `\` trennt, wo ein Kürzel mit zwei Einzelbuchstaben kollidiert, zum Beispiel `s\h` für с+гь, `k\g` für к+г statt Ҝ (Muster Tschetschenisch T7 und T8) | Annahme (2026-12-11) |
| UDI6 | Welche Schriften? | Nur Kyrillisch. Die lateinischen Alphabete (1930er Jahre, 1990er Jahre, 2007) und die kaukasisch-albanische Schrift sind nicht Teil dieser URS | Annahme (2026-12-11) |

## Hinweise

- Die Quelle schreibt Ч’ъ im Alphabet von 2013 mit dem typografischen Apostroph (U+2019). Die Eingabe über `` ` `` gibt den einfachen Apostroph (U+0027) aus; der Unterschied ist offen (F2).
- Die Wikipedia-Seite gibt keine Zuordnung Buchstabe zu IPA für die kyrillischen Alphabete. Die IPA-Spalte entfällt.
- Die Spalte "Latein" der Zeichenliste entfällt (Abweichung von Z1): Es wurde keine Latein-Quelle für die Eingabe festgelegt.

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Palochka: Codepoint nach `palochka.md` B2 (Entwurf).
- Beispiele: bis auf eines aus einem gelesenen Text nachtragen (61 Zeilen ohne Beispiel).
- Fragen F1 bis F3 in `udisch-fragen.md`.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "udisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #402: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Udi language: https://en.wikipedia.org/wiki/Udi_language | Ausschnitt (Phonology, Alphabets) |
| Omniglot | nicht gelesen |
| Fandom: https://languages.fandom.com/wiki/Udi | nicht abgerufen |
| KNAB/ISO 9, EURPhon | nicht gelesen |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
