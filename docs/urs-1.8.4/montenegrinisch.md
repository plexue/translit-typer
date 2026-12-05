# Montenegrinisch: Zeichenliste und Schema (Entwurf)

Stand: 05.12.2026. Issue #271, Meilenstein 1.8.4. Status je Zeile: Entwurf, bestätigt oder Annahme. „Bestätigt“ gilt nur nach ausdrücklicher Bestätigung durch den Nutzer.

Zeichentabellen: `montenegrinisch-zeichenliste.md`. Fragen und Widersprüche: `montenegrinisch-fragen.md`. Zusammenhänge: `akzent-slawisch.md` (Akut bei `cnr`) und `docs/urs-allgemein/urs-beispiele.md` (Spalte „Beispiel“).

## Quellen und Lesestand

| Quelle | Lesestand |
|---|---|
| [Wikipedia en: Montenegrin alphabet](https://en.wikipedia.org/wiki/Montenegrin_alphabet) | vollständig |
| [Wikipedia en: Gaj's Latin alphabet](https://en.wikipedia.org/wiki/Gaj%27s_Latin_alphabet) | vollständig |
| [Omniglot: Montenegrin](https://www.omniglot.com/writing/montenegrin.htm) | Ausschnitt (Beispieltext lateinisch und kyrillisch gelesen; Alphabettabellen und Excel nicht im Text) |
| `src/00-cyrillic-basis.js` (`CORE`, `mk`, Karte `sr`) | vollständig |
| `src/32-cyrillic-kartvelian.js` (Karte `cnr`) | Ausschnitt (nur Suchausschnitt) |
| `docs/urs-1.8.5/varianten.md` | Ausschnitt (nur Suchausschnitt) |
| `docs/urs-1.8.4/akzent-slawisch.md` | vollständig |
| languages.fandom.com, eurphon.info | nicht gelesen |

## Ist-Stand

- Eine URS zu Montenegrinisch gab es bisher nicht (Suche in `docs/` nach „Montenegrin“: nur `varianten.md`; Dateinamen nicht geprüft).
- Das Schema `cnr` ist `SCHEMES.sr.map` plus `ś` → с und U+0301, `ź` → з und U+0301 (`src/32-cyrillic-kartvelian.js`). `sr` besteht aus `CORE` (a b v d e z k l m n o p r s t u f) und den Ergänzungen in `src/00-cyrillic-basis.js`.
- `varianten.md`: Montenegrinisch ist getrennt von Serbisch (bestätigt).
- `akzent-slawisch.md` nennt `cnr` in E2 (Akut), E5 (Kollision mit ś und ź wird nicht behandelt) und E10 (Taste ´). Ob der Akut gebaut ist, ist nicht gelesen.
- Eine Nachbildung des Schemas gibt den kyrillischen Beispieltext von Omniglot Zeichen für Zeichen wieder. Die Eingabe-Engine ist nicht gelesen, die Nachbildung ist kein Test des Programms.
- Nicht gelesen: Eingabe-Engine, Hinweise, App-Beispiele (`src/36-examples-a.js` nur als Suchausschnitt), Schriftart, Tests.

## Entscheidungen

| Nr. | Entscheidung | Status | Datum |
|---|---|---|---|
| M1 | Die Doku führt. Das Schema wird aus der Zeichenliste neu aufgebaut. Erst `docs/`, dann Code. | bestätigt | 05.12.2026 |
| M2 | Ablage: `docs/urs-1.8.4/`, Issue #271, Meilenstein 1.8.4. | bestätigt | 05.12.2026 |
| M3 | Zwei Branches: `docs-urs-beispiele-montenegrinisch` (Doku) und `code-schema-montenegrinisch` (Schema). | bestätigt | 05.12.2026 |
| M4 | Die Zeichenliste hat die Abschnitte A (Buchstaben), B (Aliase), C (ohne Zuordnung) und D (Akut). Beispiele nach B2 bis B6. Das Eingabeschema darin ist Entwurf. | Entwurf | 05.12.2026 |

## Offene Punkte

- Zeichentabelle zuerst durchgehen, danach Link zum Bearbeiten auf GitHub und Vorschlag eines Layout-Tests im Browser.
- Widersprüche und Fragen: `montenegrinisch-fragen.md`.
- Ids, Schemadateien in `src/`, App-Beispiele (genau drei), Hinweise, Tests: erst nach bestätigter Tabelle. Code und Tests brauchen eine eigene Bestätigung.
- Links (de/en, Omniglot) zu languages.fandom.com und eurphon.info: einfügen, wenn vorhanden.
