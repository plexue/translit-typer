# Karelisch (krl)

Datum: 2026-12-11. Status: Entwurf. Issue: #409 (Teil von #386). Vorbild: `docs/urs/awarisch/awarisch.md` (Branch docs-urs-dagestan-1, Issue #396).

Zeichenliste: karelisch-zeichenliste.md. Fragen: karelisch-fragen.md.

Grundlage: Wikipedia (en), Karelian alphabet (Unified Cyrillic Karelian alphabet 1937 bis 1940). Omniglot wurde nicht gelesen. Die Eingabe folgt dem bestehenden Muster des Codes. Das ist ein Vorschlag, der Nutzer hat ihn noch nicht ausdrücklich bestätigt (siehe KRL1 und F1).

Gelesen am 2026-12-11: `krl` in `src/33a-cyrillic-v65.js` (Blob-SHA 63ee41d056505217b0e46e081dfe369af1455508), Bezeichnung "Karelisch (Kyrillisch, 1938)", hat Tasten für Ӓ (`ä`/`ae`), Ӧ (`ö`/`oe`) und Ӱ (`ü`/`ue`) sowie die Buchstaben des russischen Alphabets. Die Basis steht in `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9). Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-11: Entwurf. Alle Einträge sind Annahme oder Entwurf, nichts ist ausdrücklich bestätigt. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| KRL1 | Welche Eingabe gilt? | Bestehendes Muster: `ä` und `ae` für Ӓ, `ö` und `oe` für Ӧ, `ü` und `ue` für Ӱ, sonst die Eingabe des russischen Alphabets. Offen: F1 | Annahme (2026-12-11) |
| KRL2 | Welche Zeichen stehen in der Zeichenliste? | Die 33 Buchstaben des russischen Alphabets und Ӓ, Ӧ, Ӱ (36 Zeilen, von Hand gezählt) nach dem 1937 angenommenen Vorschlag | Annahme (2026-12-11) |
| KRL3 | Trenner | `\` trennt, wo ein Kürzel mit zwei Einzelbuchstaben kollidiert, zum Beispiel `a\e` für а+е statt Ӓ (Muster Tschetschenisch T7 und T8) | Annahme (2026-12-11) |
| KRL4 | Welche Schriften? | Nur die kyrillische Zeit 1937 bis 1940. Die Lateinschrift (1930, 2007) ist nicht Teil dieser URS | Annahme (2026-12-11) |

## Hinweise

- Die Wikipedia-Seite nennt zwei nicht angenommene Vorschläge (mit Diäresen und mit Makron, dazu Ӡ und І). Sie sind nicht Teil der Zeichenliste.
- Die Seite nennt in den gelesenen Abschnitten keine IPA-Werte für die kyrillischen Buchstaben; die IPA-Spalte entfällt.
- Die Spalte "Latein" der Zeichenliste entfällt (Abweichung von Z1): Es wurde keine Latein-Quelle für die Eingabe festgelegt.

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Beispiele fehlen, weil kein kyrillischer Text gelesen wurde; aus einem gelesenen Text nachtragen.
- Fragen F1 und F2 in `karelisch-fragen.md`.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "karelisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #409: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Karelian alphabet: https://en.wikipedia.org/wiki/Karelian_alphabet | Ausschnitt (History, Unified Cyrillic 1937 bis 1940, aktuelles Alphabet) |
| Omniglot | nicht gelesen |
| Fandom: https://languages.fandom.com/wiki/Karelian | nicht abgerufen |
| KNAB/ISO 9, EURPhon | nicht gelesen |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
