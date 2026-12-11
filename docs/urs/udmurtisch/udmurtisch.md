# Udmurtisch (udm)

Datum: 2026-12-11. Status: Entwurf. Issue: #410 (Teil von #386). Vorbild: `docs/urs/awarisch/awarisch.md` (Branch docs-urs-dagestan-1, Issue #396).

Zeichenliste: udmurtisch-zeichenliste.md. Fragen: udmurtisch-fragen.md.

Grundlage: Wikipedia (en), Udmurt language (Orthography). Omniglot wurde nicht gelesen. Die Eingabe folgt dem bestehenden Muster des Codes. Das ist ein Vorschlag, der Nutzer hat ihn noch nicht ausdrücklich bestätigt (siehe UDM1 und F1).

Gelesen am 2026-12-11: `udm` in `src/04-cyrillic-more.js` (Blob-SHA 7a61148b715cbd9b6c502715c5ed101adc4d0d23) ist `cyrj(...)` mit `ö`/`oe` (ӧ), `ï`/`i:` (ӥ), `dzh` (ӝ), `dz` (ӟ), `dch` (ӵ), `y` und `j`. Die Basis (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9) liefert die übrigen russischen Buchstaben; `c` ist nicht belegt. Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-11: Entwurf. Alle Einträge sind Annahme oder Entwurf, nichts ist ausdrücklich bestätigt. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| UDM1 | Welche Eingabe gilt? | Bestehendes Muster: `ö` und `oe` für Ӧ, `ï` und `i:` für Ӥ, `dzh` für Ӝ, `dz` für Ӟ, `dch` für Ӵ, sonst die Eingabe des russischen Alphabets. Offen: F1 | Annahme (2026-12-11) |
| UDM2 | Welche Zeichen stehen in der Zeichenliste? | Die 38 Buchstaben der Wikipedia-Tabelle (von Hand gezählt) | Annahme (2026-12-11) |
| UDM3 | Trenner | `\` trennt, wo ein Kürzel mit zwei Einzelbuchstaben kollidiert, zum Beispiel `d\z` für д+з statt Ӟ, `d\zh` für д+ж statt Ӝ, `d\ch` für д+ч statt Ӵ (Muster Tschetschenisch T7 und T8) | Annahme (2026-12-11) |
| UDM4 | Welche Schriften? | Nur Kyrillisch | Annahme (2026-12-11) |

## Hinweise

- Die Wikipedia-Tabelle nennt bei Ӝ "Д + Ж", bei Ӟ "Дь + Зь", bei Ӵ "Т + Ш", bei Ч "Ть + Сь" und bei Ӥ "nicht palatalisierende Form von И" (wie Komi І).
- Ф, Х, Ц und Щ kommen laut Wikipedia nur in Lehnwörtern vor.
- Die Spalte "Latein" der Zeichenliste entfällt (Abweichung von Z1): Es wurde keine Latein-Quelle für die Eingabe festgelegt.

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Beispiele: 31 Zeilen ohne Beispiel, die übrigen mit einem Beispiel (B10).
- Fragen F1 und F2 in `udmurtisch-fragen.md`.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "udmurtisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #410: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Udmurt language: https://en.wikipedia.org/wiki/Udmurt_language | Ausschnitt (Phonology, Orthography) |
| Omniglot | nicht gelesen |
| Fandom: https://languages.fandom.com/wiki/Udmurt | nicht abgerufen |
| KNAB/ISO 9, EURPhon | nicht gelesen |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
