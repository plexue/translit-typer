# Makedonisch: Zeichenliste und Schema

Stand: 06.12.2026. Issue #279, Meilenstein 1.8.4. Anzeigename „Makedonisch“, „Mazedonisch“ gilt als Alias (Suche). Status je Zeile: Entwurf, bestätigt oder Annahme. „Bestätigt“ gilt nur nach ausdrücklicher Bestätigung durch den Nutzer.

Zeichentabellen: `makedonisch-zeichenliste.md`. Fragen und Widersprüche: `makedonisch-fragen.md`. Zusammenhänge: `montenegrinisch.md` (M8, M9, M11 bis M13), `serbisch.md` und `docs/urs-allgemein/urs-beispiele.md`.

## Quellen und Lesestand

| Quelle | Lesestand |
|---|---|
| [Wikipedia en: Macedonian alphabet](https://en.wikipedia.org/wiki/Macedonian_alphabet) | vollständig (Tastaturabschnitt ohne Inhalt) |
| [mylanguages.org: Macedonian Alphabet](https://mylanguages.org/macedonian_alphabet.php) | vollständig (31 Buchstaben mit Latein-Entsprechung, ohne IPA) |
| [Omniglot: Macedonian](https://www.omniglot.com/writing/macedonian.htm) | Ausschnitt (Seitentext mit Beispieltext in Kyrillisch und Umschrift gelesen; Alphabettabellen und Excel nicht lesbar) |
| `src/00-cyrillic-basis.js` (Karte `mk`, Stand `main`) | vollständig |
| `src/32b-montenegrin.js`, `src/48a-montenegrin.js` (Vorlage für `q w x y` und Großschreibung) | vollständig |
| Hinweise, App-Beispiele, `tests/golden.json` zu `mk`, `script.js` (Sucheinträge), `src/47-interface.js`, `src/43-keysof.js` | nicht gelesen |
| [eurphon.info](https://eurphon.info/) | Ausschnitt (Startseite gelesen; Eintrag „Macedonian (Standard)“ vorhanden, keine Link-Adresse, deshalb kein Link) |

## Ist-Stand

- Die Karte `mk` ist `CORE` (a b v d e z k l m n o p r s t u f) plus `g h i j c č š ž` und die Eingaben `ch sh zh gj kj dz dž dzh lj nj` (`src/00-cyrillic-basis.js`). `q`, `w`, `x`, `y`, `ǵ` und `ḱ` sind nicht abgebildet. Die Anzeigebeschriftung im Code lautet „Mazedonisch“.
- Das Alphabet hat 31 Buchstaben; ѓ und ќ stehen in der Reihenfolge nach д und т, ѕ ist ein eigener Buchstabe und nicht gleich ДЗ (Wikipedia). ѐ und ѝ sind keine eigenen Buchstaben (Wikipedia).
- Die Umschrift von Omniglot und mylanguages.org nutzt `gj`, `kj`, `dz`, `lj`, `nj`, `ch`, `sh`, `zh`, `dzh`.
- Nicht gelesen: Hinweise, App-Beispiele, Schriftart, Tests zu `mk`.

## Entscheidungen

| Nr. | Entscheidung | Status | Datum |
|---|---|---|---|
| K1 | Name „Makedonisch“, „Mazedonisch“ gilt als Alias (Suche). Ablage `docs/urs-1.8.4/`, Issue #279, Meilenstein 1.8.4. Dateien: `makedonisch.md`, `makedonisch-zeichenliste.md`, `makedonisch-fragen.md`. | bestätigt | 06.12.2026 |
| K2 | IPA: Wikipedia en, Macedonian alphabet. | bestätigt | 06.12.2026 |
| K3 | Ein Branch `serbisch-makedonisch` für Doku und Code, ein PR direkt nach `main`. Erst `docs/`, dann Code. | bestätigt | 06.12.2026 |
| K4 | Zeichenliste, Abschnitte A bis E: Eingaben aus der Karte, Beispiele aus Omniglot, Wikipedia oder als Annahme. Zeilen 1 bis 31 und Abschnitte B bis E am 06.12.2026 durchgegangen und mit „passt“ beziehungsweise „Passen alle“ bestätigt; die Beispiele ohne Quellenangabe bleiben Annahmen. | bestätigt | 06.12.2026 |
| K5 | `q w x y` und die Großschreibung wie M11 bis M13 von Montenegrinisch; die Digraph-Großschreibung von `lj`, `nj`, `dž` wie M9. | bestätigt | 06.12.2026 |
| K6 | Zusätzliche Eingaben `ǵ` für ѓ und `ḱ` für ќ (vorkomponierte Zeichen U+01F5 und U+1E31). | bestätigt | 06.12.2026 |
| K7 | Der Trenner `\` verhindert auch `gj`, `kj`, `dz`, `dž`, `lj`, `nj` (wie M8). | bestätigt | 06.12.2026 |
| K8 | Digraph in jeder Großschreibung: `Gj`, `GJ`, `gJ` ergeben Ѓ, `Kj`, `KJ`, `kJ` ergeben Ќ, `Dz`, `DZ`, `dZ` ergeben Ѕ (wie M9). | bestätigt | 06.12.2026 |
| K9 | Gravis ѐ und ѝ: keine eigene Eingabe in 1.8.4; Verweis auf `akzent-slawisch.md` (für Makedonisch nicht gelesen). | bestätigt | 06.12.2026 |
| K10 | Der Alias „Mazedonisch“ (Suche) und die Beschriftung „Makedonisch“ werden im Code-Schritt umgesetzt, nach dem Lesen von `script.js` und `src/00-cyrillic-basis.js`. | bestätigt | 06.12.2026 |
| K11 | IPA bei л: beide Werte /ɫ/ und /l/ bleiben in der Tabelle. | bestätigt | 06.12.2026 |

## Offene Punkte

- Vorschlag, das Layout der Tabelle im Browser zu testen (nach Abschluss der Tabelle, einmal).
- Fragen: `makedonisch-fragen.md` (offen: F9).
- Vor dem Code lesen: `script.js`, `src/47-interface.js`, `src/43-keysof.js`, `tests/golden.json`, `tests/montenegrinisch.test.js` (Umsetzungsdetails). Die Eingaben `ǵ` und `ḱ` als `g` oder `k` plus U+0301 sind nicht geprüft.
- Hinweistext und App-Beispiele zu `mk`: nicht entschieden und nicht gelesen.
- Code und Tests: eigene Bestätigung.
