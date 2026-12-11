# Bergmari (mrj)

Datum: 2026-12-11. Status: Entwurf. Issue: #414 (Teil von #386). Vorbild: `docs/urs/awarisch/awarisch.md` (Branch docs-urs-dagestan-1, Issue #396).

Zeichenliste: bergmari-zeichenliste.md. Fragen: bergmari-fragen.md.

Grundlage: Wikipedia (en), Hill Mari language (Writing system, Alphabet). Omniglot wurde nicht gelesen. Die Eingabe folgt dem bestehenden Muster des Codes. Das ist ein Vorschlag, der Nutzer hat ihn noch nicht ausdrücklich bestätigt (siehe MRJ1 und F1).

Gelesen am 2026-12-11: `mrj` in `src/32-cyrillic-kartvelian.js` (Blob-SHA 293a83917b192a7e7a69c96680494bc3cb4fc4e7, nur ein Ausschnitt) ist `cyrj(...)` mit `ae`/`ä` (ӓ), `oe`/`ö` (ӧ), `ue`/`ü` (ӱ), `ÿ`/`y:` (ӹ), `y` und `j`. Die Basis (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9) liefert die übrigen russischen Buchstaben; `c` ist nicht belegt. Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-11: Entwurf. Alle Einträge sind Annahme oder Entwurf, nichts ist ausdrücklich bestätigt. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| MRJ1 | Welche Eingabe gilt? | Bestehendes Muster: `ae` und `ä` für Ӓ, `oe` und `ö` für Ӧ, `ue` und `ü` für Ӱ, `ÿ` und `y:` für Ӹ, sonst die Eingabe des russischen Alphabets. Offen: F1 | Annahme (2026-12-11) |
| MRJ2 | Welche Zeichen stehen in der Zeichenliste? | Die 37 Buchstaben der Wikipedia-Tabelle (von Hand gezählt). Ҥ steht nicht im Alphabet | Annahme (2026-12-11) |
| MRJ3 | Trenner | `\` trennt, wo ein Kürzel mit zwei Einzelbuchstaben kollidiert, zum Beispiel `a\e` für а+е statt Ӓ, `s\h` für с+х (Muster Tschetschenisch T7 und T8) | Annahme (2026-12-11) |
| MRJ4 | Welche Schriften? | Nur Kyrillisch | Annahme (2026-12-11) |

## Hinweise

- Die Wikipedia-Seite beschreibt die Schrift als Russisch-Kyrillisch mit lautlichem Prinzip; sie nennt keine IPA-Zuordnung je Buchstabe. Die IPA-Spalte entfällt.
- Die Spalte "Latein" der Zeichenliste entfällt (Abweichung von Z1): Es wurde keine Latein-Quelle für die Eingabe festgelegt.

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Beispiele fehlen, weil kein Text gelesen wurde; aus einem gelesenen Text nachtragen.
- Fragen F1 und F2 in `bergmari-fragen.md`.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "bergmari" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #414: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Hill Mari language: https://en.wikipedia.org/wiki/Hill_Mari_language | Ausschnitt (Writing system, Alphabet) |
| Omniglot | nicht gelesen |
| Fandom: https://languages.fandom.com/wiki/Mari | nicht abgerufen |
| KNAB/ISO 9, EURPhon | nicht gelesen |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
