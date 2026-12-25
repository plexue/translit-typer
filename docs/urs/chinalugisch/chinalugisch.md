# Chinalugisch (kjj)

Datum: 2026-12-11. Status: Entwurf. Issue: #404 (Teil von #386). Vorbild: `docs/urs/awarisch/awarisch.md` (Branch docs-urs-dagestan-1, Issue #396).

Zeichenliste: chinalugisch-zeichenliste.md. Fragen: chinalugisch-fragen.md.

Grundlage: Wikipedia (en), Khinalug language (Phonology, Alphabet). Omniglot wurde nicht gelesen. Die Eingabe folgt dem Bestand der Dagestan-Schemata im Code. Das ist ein Vorschlag, der Nutzer hat ihn noch nicht ausdrücklich bestätigt (siehe KJJ1 und F1).

Gelesen am 2026-12-11: `kjj` in `src/33a-cyrillic-v65.js` (Blob-SHA 63ee41d056505217b0e46e081dfe369af1455508) hat die Zusatztasten `gh`, `q`, `kj`, `xq`, `xj`, `lq`, `dj`, `dz`, `ae`/`ä`, `oe`/`ö`, `ue`/`ü`, `ə`, `w`, `|`; `kh` ergibt кх, `h` ergibt х. Für die Nasalvokale mit Tilde fehlen Tasten. Die Basis steht in `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9). Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-11: Entwurf. Alle Einträge sind Annahme oder Entwurf, nichts ist ausdrücklich bestätigt. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| KJJ1 | Welche Eingabe gilt? | Bestand der Dagestan-Schemata: `gh` für Гъ, `q` für Къ, `kj` für Кь, `xq` für Хъ, `xj` für Хь, `lq` für Лъ, `dj` für Дж, `dz` für Дз, `ae` und `ä` für Аь, `oe` und `ö` für Оь, `ue` und `ü` für Уь, `ə` für Ә, Palochka `\|`. `kh` ergibt Кх, `h` ergibt Х, weil das Alphabet kein Гь hat. Offen: F1 | Annahme (2026-12-11) |
| KJJ2 | Welche Zeichen stehen in der Zeichenliste? | Die 74 Einträge der Wikipedia-Tabelle (von Hand gezählt) | Annahme (2026-12-11) |
| KJJ3 | Digraphen mit в und Doppelbuchstaben | Eigene Zeilen (zum Beispiel Кв, Кхв, Цв, Кк, Кхкх, Тт, ТӀтӀ, Цц, Чч), Eingabe als Folge der Einzelbuchstaben | Annahme (2026-12-11) |
| KJJ4 | Nasalvokale mit Tilde | А̃, Е̃, И̃, О̃, У̃ und Ә̃ stehen als Zeilen in der Zeichenliste, die Eingabe ist offen. Offen: F2 | Annahme (2026-12-11) |
| KJJ5 | Palochka und Ausgabe | Eingabe `\|`. Ausgabe nach `docs/urs-1.8.8/palochka.md` B3: Standard Groß- und Kleinschreibung (Ӏ U+04C0, ӏ U+04CF), Dropdown mit "Nur groß" und "Nur klein" als Alternativen. Heute gibt der Code immer ӏ aus | Annahme (2026-12-11) |
| KJJ6 | Trenner | `\` trennt, wo ein Kürzel mit zwei Einzelbuchstaben kollidiert, zum Beispiel `k\h` für к+х statt Кх, `t\s` für т+с statt ц (Muster Tschetschenisch T7 und T8) | Annahme (2026-12-11) |
| KJJ7 | Welche Schriften? | Nur Kyrillisch. Die lateinischen Alphabete (2007 und 2013) sind nicht Teil dieser URS | Annahme (2026-12-11) |
| KJJ8 | Gehört „Khinalug Language“ (#126) in den Umfang, und wann? | Ja. Quelle laut Issue: `https://www.omniglot.com/writing/khinalug.htm` (nicht gelesen). Meilenstein 1.8.8 (gelesen am 2026-12-25 in #126). Das Verhältnis zu #404 (diese URS) ist nicht gelesen. | bestätigt (Nutzer: „Alle drei meine ich“, 2026-12-02; Meilenstein 1.8.8: „Ich nehme alle so an“, 2026-12-05) |

## Hinweise

- Die Wikipedia-Seite gibt keine Zuordnung Buchstabe zu IPA für die kyrillische Schrift, nur für das lateinische Alphabet von 2007. Die IPA-Spalte entfällt deshalb.
- Das Wort "каьтш мицӀ" der Wikipedia-Einleitung enthält т+ш und ist deshalb nur mit `\` zu tippen (`t\sh`); es steht nicht als Beispiel in der Zeichenliste.
- Die Spalte "Latein" der Zeichenliste entfällt (Abweichung von Z1): Es wurde keine Latein-Quelle für die Eingabe festgelegt.

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Palochka: Codepoint nach `palochka.md` B2 (Entwurf).
- Beispiele: 71 Zeilen ohne Beispiel, die übrigen mit einem Beispiel (B10).
- Fragen F1 bis F3 in `chinalugisch-fragen.md`.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "chinalugisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #404: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Khinalug language: https://en.wikipedia.org/wiki/Khinalug_language | Ausschnitt (Phonology, Alphabet) |
| Omniglot | nicht gelesen |
| Fandom: https://languages.fandom.com/wiki/Khinalug | nicht abgerufen |
| KNAB/ISO 9, EURPhon | nicht gelesen |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
