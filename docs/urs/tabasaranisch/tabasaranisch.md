# Tabasaranisch (tab)

Datum: 2026-12-11. Status: Entwurf. Issue: #401 (Teil von #386). Vorbild: `docs/urs/awarisch/awarisch.md` (Branch docs-urs-dagestan-1, Issue #396).

Zeichenliste: tabasaranisch-zeichenliste.md. Fragen: tabasaranisch-fragen.md.

Grundlage: Wikipedia (en), Tabasaran language (Writing system, Cyrillic 1938 bis heute mit IPA-Tabelle). Omniglot war nicht abrufbar. Die Eingabe folgt dem Bestand der Dagestan-Schemata im Code. Das ist ein Vorschlag, der Nutzer hat ihn noch nicht ausdrücklich bestätigt (siehe TAB1 und F1).

Gelesen am 2026-12-11: `tab` in `src/32-cyrillic-kartvelian.js` (Blob-SHA 293a83917b192a7e7a69c96680494bc3cb4fc4e7) hat die Zusatztasten `c`, `|`, `gh`, `h`, `q`, `xq`, `xj`, `x`, `ä`/`ae` (аь), `y`, `j`. Es fehlen Tasten für Кь (`kj`) und Уь. Die Basis steht in `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9). Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-11: Entwurf. Alle Einträge sind Annahme oder Entwurf, nichts ist ausdrücklich bestätigt. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| TAB1 | Welche Eingabe gilt? | Bestand der Dagestan-Schemata: `gh` für Гъ, `h` für Гь, `q` für Къ, `kj` für Кь, `xq` für Хъ, `xj` für Хь, `ae` und `ä` für Аь, `ue` und `ü` für Уь, Palochka `\|`. Neu gegenüber dem Code: `kj` und `ue`/`ü`. Offen: F1 | Annahme (2026-12-11) |
| TAB2 | Welche Zeichen stehen in der Zeichenliste? | Die 55 Buchstaben der Wikipedia-Tabelle (von Hand gezählt) | Annahme (2026-12-11) |
| TAB3 | Doppelbuchstaben und Digraphen mit в | Eigene Zeilen: Гг, Жв, Чв, Шв und die Doppelbuchstaben Кк, Пп, Тт, Цц, Чч. Eingabe als Folge der Einzelbuchstaben (`gg`, `zhv`, `chv`, `shv`, `kk`, `pp`, `tt`, `cc`, `chch`). Die Quelle schreibt ПП und пп; hier gilt Пп nach dem Muster der anderen Doppelbuchstaben. Offen: F2 | Annahme (2026-12-11) |
| TAB4 | Palochka und Ausgabe | Eingabe `\|`. Ausgabe nach `docs/urs-1.8.8/palochka.md` B3: Standard Groß- und Kleinschreibung (Ӏ U+04C0, ӏ U+04CF), Dropdown mit "Nur groß" und "Nur klein" als Alternativen. Heute gibt der Code immer ӏ aus | Annahme (2026-12-11) |
| TAB5 | Trenner | `\` trennt, wo ein Kürzel mit zwei Einzelbuchstaben kollidiert, zum Beispiel `s\h` für с+гь, `k\j` für к+й, `g\g` für г+г statt Гг (Muster Tschetschenisch T7 und T8) | Annahme (2026-12-11) |
| TAB6 | Welche Schriften? | Nur Kyrillisch (seit 1938). Die Lateinschrift (1931 bis 1938) und das Alphabet von Peter von Uslar (19. Jahrhundert) sind nicht Teil dieser URS | Annahme (2026-12-11) |

## Hinweise

- Wikipedia nennt bei Г die Werte /ɡ/ und /ɢ/, bei Ж /ʒ/ und /dʒ/, bei З /z/ und /dz/. Die Zeichenliste übernimmt die Angaben der Quelle.
- Die Spalte "Latein" der Zeichenliste entfällt (Abweichung von Z1): Es wurde keine Latein-Quelle für die Eingabe festgelegt.

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Palochka: Codepoint nach `palochka.md` B2 (Entwurf).
- Beispiele: 48 Zeilen ohne Beispiel, die übrigen mit einem Beispiel (B10).
- Fragen F1 bis F3 in `tabasaranisch-fragen.md`.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "tabasaranisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #401: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Tabasaran language: https://en.wikipedia.org/wiki/Tabasaran_language | Ausschnitt (Writing system, Cyrillic 1938 bis heute) |
| Omniglot: https://omniglot.com/writing/tabasaran.htm | nicht abrufbar |
| Fandom: https://languages.fandom.com/wiki/Tabasaran | nicht abgerufen |
| KNAB/ISO 9, EURPhon | nicht gelesen |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
