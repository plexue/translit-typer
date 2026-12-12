# Andisch (ani)

Datum: 2026-12-11. Status: Entwurf. Issue: #403 (Teil von #386). Vorbild: `docs/urs/awarisch/awarisch.md` (Branch docs-urs-dagestan-1, Issue #396).

Zeichenliste: andisch-zeichenliste.md. Fragen: andisch-fragen.md.

Grundlage: Wikipedia (en), Andi language (Phonology, Orthography). Omniglot wurde nicht gelesen. Die Eingabe folgt dem Bestand der Dagestan-Schemata im Code. Das ist ein Vorschlag, der Nutzer hat ihn noch nicht ausdrücklich bestätigt (siehe ANI1 und F1).

Gelesen am 2026-12-11: `ani` in `src/33a-cyrillic-v65.js` (Blob-SHA 63ee41d056505217b0e46e081dfe369af1455508) hat die Zusatztasten `gh`, `h`, `q`, `kj`, `xq`, `xj`, `lq`, `lj` (ль), `zq` (жъ), `|`; `kh` ergibt х. Die Basis steht in `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9). Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-11: Entwurf. Alle Einträge sind Annahme oder Entwurf, nichts ist ausdrücklich bestätigt. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| ANI1 | Welche Eingabe gilt? | Bestand der Dagestan-Schemata: `gh` für Гъ, `h` für Гь, `q` für Къ, `kj` für Кь, `xq` für Хъ, `xj` für Хь, `lq` für Лъ, `lj` für Ль, `zq` für Жъ, Palochka `\|`. Buchstaben mit ъ oder Ӏ nach dem Muster Buchstabe plus Folge. Offen: F1 | Annahme (2026-12-11) |
| ANI2 | Welches Alphabet? | Die Zeichenliste führt beide Alphabete der Wikipedia: 43 gemeinsame Buchstaben, 13 nur im Alphabet von 2018 und 12 nur im Alphabet von 2015 (68 Zeilen, von Hand gezählt). Offen: F2 | Annahme (2026-12-11) |
| ANI3 | Doppelbuchstaben | Eigene Zeilen (Alphabet von 2015), Eingabe als Folge der Einzelbuchstaben (`ghgh`, `kk`, `k\|k\|`, `lqlq`, `ss`, `xx`, `cc`, `c\|c\|`, `chch`, `ch\|ch\|`) | Annahme (2026-12-11) |
| ANI4 | Palochka und Ausgabe | Eingabe `\|`. Ausgabe nach `docs/urs-1.8.8/palochka.md` B3: Standard Groß- und Kleinschreibung (Ӏ U+04C0, ӏ U+04CF), Dropdown mit "Nur groß" und "Nur klein" als Alternativen. Heute gibt der Code immer ӏ aus | Annahme (2026-12-11) |
| ANI5 | Trenner | `\` trennt, wo ein Kürzel mit zwei Einzelbuchstaben kollidiert, zum Beispiel `s\h` für с+гь, `k\j` für к+й (Muster Tschetschenisch T7 und T8) | Annahme (2026-12-11) |
| ANI6 | Welche Schriften? | Nur Kyrillisch. Andisch ist meist unverschriftlicht; Avarisch und Russisch dienen als Schriftsprache | Annahme (2026-12-11) |

## Hinweise

- Die Wikipedia-Seite gibt keine Zuordnung Buchstabe zu IPA. Die IPA-Spalte entfällt.
- Die Wikipedia-Seite schreibt ъ, ы und ь im Alphabet von 2015 nur als Kleinbuchstaben; die Zeichenliste führt sie als Zeilen mit Großbuchstaben nach dem Muster der anderen Schemata (Annahme).
- Die Spalte "Latein" der Zeichenliste entfällt (Abweichung von Z1): Es wurde keine Latein-Quelle für die Eingabe festgelegt.

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Palochka: Codepoint nach `palochka.md` B2 (Entwurf).
- Beispiele: aus einem gelesenen Text nachtragen (68 Zeilen ohne Beispiel).
- Fragen F1 bis F3 in `andisch-fragen.md`.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "andisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #403: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Andi language: https://en.wikipedia.org/wiki/Andi_language | Ausschnitt (Phonology, Orthography) |
| Omniglot | nicht gelesen |
| Fandom: https://languages.fandom.com/wiki/Andi | nicht abgerufen |
| KNAB/ISO 9, EURPhon | nicht gelesen |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
