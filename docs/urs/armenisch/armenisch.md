# Armenisch

Stand: 2026-12-19. Status: Entwurf. Issue: #633. Meilenstein: 1.8.8.

Schema-Id: `hy` (Datei `src/00b-kartvelian-armenian.js`, Blob `461a9480`). Die Variante `hyw` hat ein eigenes Thema: `docs/urs/westarmenisch/westarmenisch.md`.

## Ist-Stand

Gelesen am 2026-12-18: `src/00b-kartvelian-armenian.js`, `src/35b-western-armenian.js`.

- `hy` heißt "Armenisch (phonetisch)". Beispiele: `j` → ջ, `tch` → ճ, `ch` → չ, `ts` → ծ, `dz` → ձ, `c` → ց, `u` → ու, `w` → ւ, `ew` → և.
- `hy` steht in `src/35-scriptgroups.js` in der Schriftgruppe "Georgisch und Armenisch" (Ausschnitt einer Codesuche am 2026-12-19; die Region und die übrige Registrierung von `hy` sind nicht gelesen).

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| A1 | Aufbau? | Ein Thema `armenisch` mit `hy` und `hyw` als Varianten nach ZL-B9, also zwei Abschnitte einer Zeichenliste. | ersetzt durch A2 | 2026-12-19 |
| A2 | Ein Thema oder zwei? | Zwei Themen mit je eigener Themendatei, Zeichenliste und Hilfeseite: `armenisch` für `hy` und `westarmenisch` für `hyw`. ZL-B9 gilt für Ost und West nicht. | bestätigt (Nutzer: "Option B") | 2026-12-19 |
| A3 | Ordnernamen? | `docs/urs/armenisch/` bleibt für `hy`; neu ist `docs/urs/westarmenisch/` für `hyw`. | bestätigt (Nutzer: "A", Option a) | 2026-12-19 |
| A4 | Welche Rechtschreibung gilt für `hy`? | Reformierte Rechtschreibung (Armenien). `w` → ւ bleibt als Bestandseingabe. | bestätigt (Nutzer: "Option A") | 2026-12-19 |
| A5 | Wie werden Kollisionen bei Digraphen aufgelöst? | Nach ER-T1 und ER-T2 mit `+` oder `\`; keine eigene Kollisionstabelle. Beispiel: `er+rord` → երրորդ. | bestätigt (Nutzer: "Option A") | 2026-12-19 |
| A6 | Welche Ebene hat die Spalte IPA? | Phonetisch nach Wikipedia (Help:IPA/Armenian), mit Behauchung; Schreibung nach ZL-Z11. | bestätigt (Nutzer: "Punkt 3: a") | 2026-12-19 |
| A7 | Welche Satzzeichen erzeugt `hy`? | Bestand: `?` → ՞ und `!` → ՜ (je auf dem letzten Vokal des Wortes), `.` → ։, `...` → …, `"…"` → « ». Neu: `^` → ՛ (auf dem letzten Vokal wie `?`), `;` → ՝ (direkt hinter dem Wort). ֊, ՟, ՚ und ․ haben keine Eingabe (offen). | bestätigt (Nutzer: "Option B"; ՝ mit `;`; "Option a") | 2026-12-19 |
| A8 | Was liefert `ew` in Großbuchstaben? | `ew` → և; `Ew` → Եվ; `EW` in Großschrift → ԵՎ (reformiert). Der Code folgt nach Einzelbestätigung. | bestätigt (Nutzer: "A für hy") | 2026-12-19 |

## Hinweise

- `hy` und `hyw` ordnen ճ und ջ gegensätzlich zu, weil sie unterschiedliche Aussprachen abbilden (Ost- und Westarmenisch; Omniglot, zuletzt geändert 14.04.2024, nur als Ausschnitt gelesen). Zu `hyw` siehe `docs/urs/westarmenisch/westarmenisch.md`.
- Dass `hy` die ostarmenische Aussprache abbildet, folgt aus dem Vergleich der Eingaben mit den Lautwerten (Wikipedia, Armenian alphabet, Ausschnitt). Der Code nennt `hy` nicht ausdrücklich ostarmenisch (Annahme).
- Rechtschreibung (A4): Die reformierte Rechtschreibung gilt in Armenien (Wikipedia, Armenian orthography reform; Ausschnitt gelesen). ւ steht dort nur noch in ու.
- Kollisionen (A5): `errord` ergibt wegen `rr` → ռ եռորդ (Annahme aus dem Code), `er+rord` ergibt երրորդ. Das Wort stammt aus Wiktionary (2026-01-04).
- IPA (A6): Quelle ist Wikipedia, Help:IPA/Armenian (Ausschnitt, abgerufen 2026-12-19).
- Satzzeichen (A7): Der Bestand steht in `src/48-punctuation.js` (Blob `42e74fe7`, vollständig gelesen). ՝ steht nach dem Wort (Merkblatt hayoclezugrakanutyun.wordpress.com, 2021-03-03; armenische Wikipedia, Հայերենի կետադրություն).
- Großschreibung (A8): Եվ und ԵՎ nach Wikipedia, Yew (letter) und Library of Congress (Romanization Table, Revisionen 2021). Die Unicode-Großform von և ist ԵՒ (Berechnung); der Bestand liefert vermutlich ԵՒ (Annahme aus dem Code, im Browser nicht getestet).

## Offene Punkte

- ֊, ՟, ՚ und ․: Eingaben festlegen.
- Wörtliches `;`: Schutz vor ՝ ungeprüft (der Backslash wird in `convertGeneric` vorher entfernt).
- Code für ՛, ՝ und A8 nach Einzelbestätigung; Aufnahme in Issue #633.
- Code von `hyw` für Satzzeichen ungelesen.
- Zeichenliste mit neun Spalten (ZL-Z10).
- Quellen nach ZL-B12 (Erstquellen, eurphon.info, languages.fandom.com) nicht gelesen.
- Beispiele nach ZL-B11 (echte Wörter) fehlen.
