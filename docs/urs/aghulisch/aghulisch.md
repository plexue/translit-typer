# Aghulisch (agx)

Datum: 2026-12-11. Status: Entwurf. Issue: #399 (Teil von #386). Vorbild: `docs/urs/awarisch/awarisch.md` (Branch docs-urs-dagestan-1, Issue #396).

Zeichenliste: aghulisch-zeichenliste.md. Fragen: aghulisch-fragen.md.

Grundlage: Wikipedia (en), Aghul language (Phonology, Alphabet) und Omniglot (Vaterunser als Beispieltext). Die Eingabe folgt dem Bestand der Dagestan-Schemata im Code. Das ist ein Vorschlag, der Nutzer hat ihn noch nicht ausdrücklich bestätigt (siehe AGX1 und F1).

Gelesen am 2026-12-11: `agx` in `src/32-cyrillic-kartvelian.js` (Blob-SHA 293a83917b192a7e7a69c96680494bc3cb4fc4e7) hat die Zusatztasten `c`, `|`, `gh`, `h`, `q`, `kj`, `xq`, `xj`, `x`, `dj`, `ü`/`ue`, `y`, `j`. Die Basis steht in `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9). Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-11: Entwurf. Alle Einträge sind Annahme oder Entwurf, nichts ist ausdrücklich bestätigt. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| AGX1 | Welche Eingabe gilt? | Bestand der Dagestan-Schemata: `gh` für Гъ, `h` für Гь, `q` für Къ, `kj` für Кь, `xq` für Хъ, `xj` für Хь, `dj` für Дж, `ue` und `ü` für Уь, Palochka `\|`. Offen: F1 | Annahme (2026-12-11) |
| AGX2 | Welche Zeichen stehen in der Zeichenliste? | Die 53 Einträge der Wikipedia-Tabelle (von Hand gezählt), darunter Кк, Пп, Тт, Чч, Щ und ein eigenständiges Ӏ | Annahme (2026-12-11) |
| AGX3 | Doppelbuchstaben | Eigene Zeilen (Кк, Пп, Тт, Чч), Eingabe als Folge der Einzelbuchstaben (`kk`, `pp`, `tt`, `chch`). Offen: F2 | Annahme (2026-12-11) |
| AGX4 | Palochka und Ausgabe | Eingabe `\|`. Das eigenständige Ӏ entsteht, wenn `\|` nicht auf einen Konsonanten folgt. Ausgabe nach `docs/urs-1.8.8/palochka.md` B3: Standard Groß- und Kleinschreibung (Ӏ U+04C0, ӏ U+04CF), Dropdown mit "Nur groß" und "Nur klein" als Alternativen | Annahme (2026-12-11) |
| AGX5 | Trenner | `\` trennt, wo ein Kürzel mit zwei Einzelbuchstaben kollidiert, zum Beispiel `s\h` für с+гь, `k\j` für к+й (Muster Tschetschenisch T7 und T8) | Annahme (2026-12-11) |
| AGX6 | Welche Schriften? | Nur Kyrillisch (Wikipedia nennt nur Kyrillisch). Das Alphabet wurde in den 1990er Jahren geschaffen | Annahme (2026-12-11) |

## Hinweise

- Die Wikipedia-Seite listet ъ, ы und ь nur als Kleinbuchstaben; die Zeichenliste führt sie als Zeilen mit Großbuchstaben nach dem Muster der anderen Schemata (Annahme).
- Die Wikipedia-Seite gibt keine Zuordnung Buchstabe zu IPA. Die IPA-Spalte steht überall auf "-".
- Die Spalte "Latein" der Zeichenliste entfällt (Abweichung von Z1): Es wurde keine Latein-Quelle für die Eingabe festgelegt.

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- IPA je Buchstabe aus einer zweiten Quelle nachtragen.
- Palochka: Codepoint nach `palochka.md` B2 (Entwurf).
- Beispiele: 31 Zeilen ohne Beispiel, die übrigen mit einem Beispiel (B10).
- Fragen F1 bis F3 in `aghulisch-fragen.md`.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "aghulisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #399: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Aghul language: https://en.wikipedia.org/wiki/Aghul_language | Ausschnitt (Phonology, Alphabet) |
| Omniglot: https://omniglot.com/writing/aghul.htm | Ausschnitt (Vaterunser; Alphabettabelle nur als Excel) |
| Fandom: https://languages.fandom.com/wiki/Aghul | nicht abgerufen |
| KNAB/ISO 9, EURPhon | nicht gelesen |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
