# Makedonisch: Zeichenliste und Schema

Stand: 06.12.2026. Issue #279, Meilenstein 1.8.4. Anzeigename „Makedonisch“, „Mazedonisch“ gilt als Alias (Suche). Status je Zeile: Entwurf, bestätigt oder Annahme. „Bestätigt“ gilt nur nach ausdrücklicher Bestätigung durch den Nutzer.

Zeichentabellen: `makedonisch-zeichenliste.md`. Fragen und Widersprüche: `makedonisch-fragen.md`. Zusammenhänge: `montenegrinisch.md` (M9, M11 bis M13), `serbisch.md` und `docs/urs-allgemein/urs-beispiele.md`.

## Quellen und Lesestand

| Quelle | Lesestand |
|---|---|
| [Wikipedia en: Macedonian alphabet](https://en.wikipedia.org/wiki/Macedonian_alphabet) | vollständig (Tastaturabschnitt ohne Inhalt) |
| [mylanguages.org: Macedonian Alphabet](https://mylanguages.org/macedonian_alphabet.php) | vollständig (31 Buchstaben mit Latein-Entsprechung, ohne IPA) |
| [Omniglot: Macedonian](https://www.omniglot.com/writing/macedonian.htm) | Ausschnitt (Seitentext mit Beispieltext in Kyrillisch und Umschrift gelesen; Alphabettabellen und Excel nicht lesbar) |
| `src/00-cyrillic-basis.js` (Karte `mk`, Stand `main`) | vollständig |
| Hinweise, App-Beispiele, `tests/golden.json` zu `mk`, `script.js` (Sucheinträge) | nicht gelesen |
| [eurphon.info](https://eurphon.info/) | Ausschnitt (Startseite gelesen; Eintrag „Macedonian (Standard)“ vorhanden, Link-Adresse nicht ermittelt) |
| languages.fandom.com | nicht gelesen |

## Ist-Stand

- Die Karte `mk` ist `CORE` (a b v d e z k l m n o p r s t u f) plus `g h i j c č š ž` und die Eingaben `ch sh zh gj kj dz dž dzh lj nj` (`src/00-cyrillic-basis.js`). `q`, `w`, `x`, `y` und `ḱ` sind nicht abgebildet. Die Anzeigebeschriftung im Code lautet „Mazedonisch“.
- Das Alphabet hat 31 Buchstaben; ѓ und ќ stehen in der Reihenfolge nach д und т, ѕ ist ein eigener Buchstabe und nicht gleich ДЗ (Wikipedia). ѐ und ѝ sind keine eigenen Buchstaben (Wikipedia).
- Die Umschrift von Omniglot und mylanguages.org nutzt `gj`, `kj`, `dz`, `lj`, `nj`, `ch`, `sh`, `zh`, `dzh`.
- Nicht gelesen: Hinweise, App-Beispiele, Schriftart, Tests zu `mk`.

## Entscheidungen

| Nr. | Entscheidung | Status | Datum |
|---|---|---|---|
| K1 | Name „Makedonisch“, „Mazedonisch“ gilt als Alias (Suche). Ablage `docs/urs-1.8.4/`, Issue #279, Meilenstein 1.8.4. Dateien: `makedonisch.md`, `makedonisch-zeichenliste.md`, `makedonisch-fragen.md`. | bestätigt | 06.12.2026 |
| K2 | IPA: Wikipedia en, Macedonian alphabet. | bestätigt | 06.12.2026 |
| K3 | Ein Branch `serbisch-makedonisch` für Doku und Code, ein PR direkt nach `main`. Erst `docs/`, dann Code. | bestätigt | 06.12.2026 |
| K4 | Zeichenliste, Abschnitte A bis E: Eingaben aus der Karte, Beispiele aus Omniglot, Wikipedia oder als Annahme. | Entwurf | 06.12.2026 |
| K5 | `q w x y` und die Großschreibung wie M11 bis M13 von Montenegrinisch. | Annahme | 06.12.2026 |

## Offene Punkte

- Tabelle durchgehen (Link zum Bearbeiten auf GitHub folgt nach dem Entwurf), danach Vorschlag eines Layout-Tests im Browser.
- Fragen: `makedonisch-fragen.md`.
- Umsetzung des Alias „Mazedonisch“ in `script.js` und der Beschriftung in `src/00-cyrillic-basis.js`: nicht gelesen.
- Code und Tests: eigene Bestätigung.
