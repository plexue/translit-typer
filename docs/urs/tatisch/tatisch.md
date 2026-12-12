# Tatisch (ttt)

Datum: 2026-12-11. Status: Entwurf. Issue: #405 (Teil von #386). Vorbild: `docs/urs/awarisch/awarisch.md` (Branch docs-urs-dagestan-1, Issue #396).

Zeichenliste: tatisch-zeichenliste.md. Fragen: tatisch-fragen.md.

Grundlage: Wikipedia (en), Tat language (Caucasus) und Tat alphabet (Cyrillic alphabets, Alphabets correspondence table). Omniglot wurde nicht gelesen. Die Eingabe folgt dem Bestand der Dagestan-Schemata im Code. Das ist ein Vorschlag, der Nutzer hat ihn noch nicht ausdrücklich bestätigt (siehe TTT1 und F1).

Gelesen am 2026-12-11: `ttt` in `src/33a-cyrillic-v65.js` (Blob-SHA 63ee41d056505217b0e46e081dfe369af1455508), Bezeichnung "Tatisch und Juhuri (Dagestan-Kyrillisch)", hat die Zusatztasten `gh`, `h`, `xj`, `ue`/`ü`, `|`; `kh` ergibt х. Die Basis steht in `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9). Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-11: Entwurf. Alle Einträge sind Annahme oder Entwurf, nichts ist ausdrücklich bestätigt. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| TTT1 | Welche Eingabe gilt? | Bestand der Dagestan-Schemata, soweit das Alphabet sie braucht: `gh` für Гъ, `h` für Гь, `xj` für Хь, `ue` und `ü` für Уь, Palochka `\|` für ГӀ. Offen: F1 | Annahme (2026-12-11) |
| TTT2 | Welche Zeichen stehen in der Zeichenliste? | Die 38 Buchstaben des Dagestan-Alphabets (Wikipedia, Tat alphabet, von Hand gezählt). Дж, УӀ und ХӀ wurden später gestrichen oder ersetzt | Annahme (2026-12-11) |
| TTT3 | Palochka und Ausgabe | Eingabe `\|`. Ausgabe nach `docs/urs-1.8.8/palochka.md` B3: Standard Groß- und Kleinschreibung (Ӏ U+04C0, ӏ U+04CF), Dropdown mit "Nur groß" und "Nur klein" als Alternativen. Heute gibt der Code immer ӏ aus. Die Quelle schreibt ГӀ mit lateinischem I | Annahme (2026-12-11) |
| TTT4 | Trenner | `\` trennt, wo ein Kürzel mit zwei Einzelbuchstaben kollidiert, zum Beispiel `s\h` für с+гь (Muster Tschetschenisch T7 und T8) | Annahme (2026-12-11) |
| TTT5 | Welche Schriften? | Nur das Kyrillische Alphabet in Dagestan. Das kyrillische Alphabet Aserbaidschans, das lateinische Alphabet der Muslim-Tats und die hebräische Schrift sind nicht Teil dieser URS | Annahme (2026-12-11) |

## Hinweise

- Die Wikipedia-Seiten geben keine Zuordnung Buchstabe zu IPA für das kyrillische Alphabet. Die IPA-Spalte entfällt.
- Die Tabelle "Alphabets correspondence" nennt Е und Э für /ə/ ("Е е, Э э").
- Die Spalte "Latein" der Zeichenliste entfällt (Abweichung von Z1): Es wurde keine Latein-Quelle für die Eingabe festgelegt.

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Palochka: Codepoint nach `palochka.md` B2 (Entwurf).
- Beispiele: 31 Zeilen ohne Beispiel, die übrigen mit einem Beispiel (B10).
- Fragen F1 bis F3 in `tatisch-fragen.md`.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "tatisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #405: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Tat language (Caucasus): https://en.wikipedia.org/wiki/Tat_language_(Caucasus) | Ausschnitt (Phonology, Writing system) |
| Wikipedia (en), Tat alphabet: https://en.wikipedia.org/wiki/Tat_alphabet | Ausschnitt (Cyrillic alphabets, Alphabets correspondence) |
| Omniglot | nicht gelesen |
| Fandom: https://languages.fandom.com/wiki/Tat | nicht abgerufen |
| KNAB/ISO 9, EURPhon | nicht gelesen |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
