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
| `src/47-interface.js`, `src/43-keysof.js`, `tools/build-engine.js`, `tests/montenegrinisch.test.js` | vollständig |
| `tests/golden.json` (Eintrag `mk`) | Ausschnitt (Abruf abgeschnitten) plus `git diff -U0` des Nutzers |
| `script.js` (Blob `9fa3d65a`, Stand vor K10) | Ausschnitt (Abruf abgeschnitten; Sprachauswahl mit `addAlias` gelesen) plus `git grep` des Nutzers zu „mazedon\|makedon“ und zu `addAlias` mit `mk` |
| `src/36-examples-a.js` (Blob `249316d1`), `src/37-notes-a.js` (Blob `6676c480`), `src/38-examples-b.js`, `src/39-notes-b.js`, `src/39p-notes-short.js`, `src/40-examples-extra.js`, `src/40a-examples-v65.js`, `src/50a-examples-merged.js` (Hinweise und App-Beispiele zu `mk`, `sr`, `bs`) | vollständig (06.12.2026) |
| weitere Dateien mit Hinweisen oder Beispielen: `src/39a` bis `39o`, `39q` bis `39v`, `40b` bis `40k` | nicht gelesen |
| [eurphon.info](https://eurphon.info/) | Ausschnitt (Startseite gelesen; Eintrag „Macedonian (Standard)“ vorhanden, keine Link-Adresse, deshalb kein Link) |

## Ist-Stand

- Vor #282: Die Karte `mk` ist `CORE` (a b v d e z k l m n o p r s t u f) plus `g h i j c č š ž` und die Eingaben `ch sh zh gj kj dz dž dzh lj nj` (`src/00-cyrillic-basis.js`). `q`, `w`, `x`, `y`, `ǵ` und `ḱ` sind nicht abgebildet. Die Anzeigebeschriftung im Code lautet „Mazedonisch“.
- Das Alphabet hat 31 Buchstaben; ѓ und ќ stehen in der Reihenfolge nach д und т, ѕ ist ein eigener Buchstabe und nicht gleich ДЗ (Wikipedia). ѐ und ѝ sind keine eigenen Buchstaben (Wikipedia).
- Die Umschrift von Omniglot und mylanguages.org nutzt `gj`, `kj`, `dz`, `lj`, `nj`, `ch`, `sh`, `zh`, `dzh`.
- Hinweis zu `mk` vor K12 (`src/37-notes-a.js`): nennt `c → ц`, `gj`, `kj`, `dz`, `lj`, `nj`, `dzh`; nicht genannt sind `ǵ`, `ḱ`, `q w x y` und der Trenner `\`. App-Beispiele: drei in `src/36-examples-a.js`, ohne `q w x y`, `ǵ` und `ḱ` (beim Lesen geprüft, nicht berechnet). Nicht gelesen: Schriftart zu `mk`.
- Seit Commit `ebd49c4` bildet `mk` `q w x y`, `ǵ` und `ḱ` ab (K5, K6); Tests: `tests/serbisch-makedonisch.test.js`. Seit Commit `5ca269a` heißt das Label „Makedonisch“ (`src/00-cyrillic-basis.js`, Zeile 41), und `addAlias("mk", "mazedonisch")` in `script.js` hält die Suche nach „Mazedonisch“ offen (K10). Angepasst wurden außerdem der Tooltip der K-Taste in `script.js` und ein Hilfetext in `index.html` (Zeile 218).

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
| K12 | Hinweistext von `mk` (F9, Option B): Er nennt zusätzlich `ǵ` und `ḱ`, `q w x y` und den Trenner `\`. Wortlaut: `c → ц · gj/ǵ → ѓ · kj/ḱ → ќ · dz → ѕ · lj, nj, dzh · q → кв (qu → кв) · w → в · x → кс · y → ј vor a e i o u, sonst и · \ trennt (l\j)`. Die App-Beispiele von `sr`, `bs` und `mk` bleiben unverändert (je genau drei, ohne neue Eingaben). | bestätigt (06.12.2026; Wortlaut, Anzeige und Beispiele im Browser geprüft) | 06.12.2026 |

## Regeln

### Regeltyp 15 (Kontextfunktion)

Stand: 2026-12-24. Status: Entwurf (aus `src/42-slawisch-akzent.js`, `src/49-generic.js` und `src/48c-slawisch-akzent-vor.js` gelesen, nicht ausgeführt). Aufbau nach HS-W19 (`docs/urs-allgemein/hilfe-und-schema.md`). Regeln: E15, E18, E23 und E25 in `docs/urs/akzent-slawisch/akzent-slawisch.md`.

Mengen (`sets`): `vokale` = а е и о у р л (р und л tragen den Gravis immer, E18).

Tabelle (`table`): Die Fälle gelten in der Reihenfolge der Zeilen, der erste zutreffende gewinnt. Trifft kein Fall zu, gilt die kürzere Eingabe.

| Eingabe | Nr. | Bedingung (ODER) | Ausgabe |
|---|---|---|---|
| `´` (U+00B4) | 1 | `vowelBefore` = `vokale` | U+0300 |
| `` ` `` (U+0060) | 1 | `vowelBefore` = `vokale` | U+0300 |

Hinweise: Steht kein Vokal der Menge davor, ist `´` oder der Backtick ein loses Zeichen. Nicht Teil von Regeltyp 15: die direkten Zuordnungen `à`, `è`, `ì`, `ò`, `ù`, `á`, `é`, `í`, `ó`, `ú`, `ŕ`, `ĺ` der Tabelle und die Nachbearbeitung `KC`/`KV` (`src/48b-slavic-q.js`). Der Akzent vor dem Vokal (E32) entfällt (E34 in `docs/urs/akzent-vor-vokal/akzent-vor-vokal.md`, Entwurf, 2026-12-27): `´` und der Backtick vor einem Vokal bleiben lose Zeichen.

## Beispiele

Stand: 2026-12-26 (Entwurf). Die Einzelfälle stammen aus `docs/urs/akzent-slawisch/akzent-slawisch-zeichenliste.md` (Stand 2026-12-06); die Platzhalter-Regel steht dort und in HP-L10 (`docs/urs/hilfeseite/hilfeseite.md`).

| Eingabe | Ausgabe | Quelle | Status |
|---|---|---|---|
| `ì` U+00EC, `Ì` U+00CC | `и`/`И` + U+0300 (getrennt, E6) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `ŕ` U+0155, `Ŕ` U+0154 | `р`/`Р` + U+0300 | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `ĺ` U+013A, `Ĺ` U+0139 | `л`/`Л` + U+0300 | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| Nichtvokal (auch `ј`, `љ`, `њ`, `ѓ`, `ќ`, `ѕ`, `џ`) + `` ` `` oder `´` | Zeichen bleibt loses Zeichen | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |

## Offene Punkte

- Layout von Zeichenliste und App im Browser am 06.12.2026 geprüft und bestätigt.
- Fragen: `makedonisch-fragen.md` (keine offen, Stand 06.12.2026).
- Die Eingaben `ǵ` und `ḱ` als `g` oder `k` plus U+0301 sind nicht geprüft.
- Hinweistext zu `mk`: K12; umgesetzt in `src/39w-notes-mk.js` (#282), im Browser bestätigt.
- Code und Tests: umgesetzt auf dem Branch (Commits `ebd49c4`, `6120144`, `5ca269a`).
