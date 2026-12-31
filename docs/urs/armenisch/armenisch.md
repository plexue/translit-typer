# Armenisch

Stand: 2026-12-31 (A20 ergänzt, Offene Punkte angepasst, 2026-12-31; zuvor 2026-12-29: A19 ergänzt; zuvor 2026-12-24: A18 ergänzt; 2026-12-20: A10, A11 und A17 ergänzt; davor 2026-12-19). Status: Entwurf. Issue: #633. Meilenstein: 1.8.8.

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
| A9 | Welche Eingaben haben die behauchten Laute? | Zusätzlich zu `th`, `ph`, `q` und `ch`: `t'` → թ, `p'` → փ, `k'` → ք, `ts'` → ց und `ch'` → չ (wie `hyw`; BGN/PCGN). Die bisherigen Eingaben bleiben. | bestätigt (Nutzer: "Option A"; "ja, hinzufügen") | 2026-12-19 |
| A10 | Wie werden ե und է eingegeben? | ե: `ye` am Wortanfang, `e` innen. է: `e` am Wortanfang, `eh` innen (`eh` gilt auch am Wortanfang). `ye` innen fällt auf `y` plus `e` zurück (յե). Kontextregel; der Code folgt nach Einzelbestätigung. | bestätigt (Nutzer: "Option a"; `eh` am Wortanfang: Option A, 2026-12-20) | 2026-12-19 |
| A11 | Wie werden ո und օ eingegeben? | Wie A10: ո: `vo` am Wortanfang, `o` innen. օ: `o` am Wortanfang, `oh` innen; `oh` gilt auch am Wortanfang. Fremdwörter mit վո am Anfang brauchen `v+o`. Der Code folgt nach Einzelbestätigung. | bestätigt (Nutzer: "Option A"; `oh` am Wortanfang: Option A, 2026-12-20) | 2026-12-19 |
| A12 | Welche Eingabe haben ծ und ց? | ծ: `ts` oder `c`. ց: `ts'` oder `c'`. `c` für ց entfällt; das bricht bestehende Eingaben (`baci` ergibt dann բածի, բացի heißt `bac'i`). Der Code folgt nach Einzelbestätigung. | bestätigt (Nutzer: "Ja. Ich will das so") | 2026-12-19 |
| A13 | Wie wird և eingegeben? | `ew` überall. Zusätzlich `yev` und `ev` als ganzes Wort, `ev` außerdem am Wortende und nach einem Konsonanten im Wort (`mijev`, `naev`). Innerhalb von Wörtern wie Եվրոպա bleibt `ev` gleich եվ; Fremdwörter wie Նեվադա brauchen `Ne+vada`. Der Code folgt nach Einzelbestätigung. | bestätigt (Nutzer: "Option b") | 2026-12-19 |
| A14 | Wo stehen die Intonationszeichen bei ու? | Auf ո, wie in den Quellen (`du?` → դո՞ւ). Gilt für ՞, ՜ und ՛. Der Code setzt sie heute hinter ւ; die Änderung folgt nach Einzelbestätigung. | bestätigt (Nutzer: "Option a") | 2026-12-19 |
| A15 | Welche Eingaben haben ֊, ՟, ՚ und ․? | Keine. `-` bleibt der ASCII-Bindestrich, die vier Zeichen werden nur eingefügt. Die Zeichenliste vermerkt sie als nicht erzeugt. | bestätigt (Nutzer: "A") | 2026-12-19 |
| A16 | Wie gibt man ein wörtliches `;` ein? | `\;` ergibt ein ASCII-`;` (nach dem Muster von ER-T14). Der Code entfernt den Backslash heute vor der Nachbearbeitung, die Wirkung ist Annahme; die Codeänderung folgt nach Einzelbestätigung. | bestätigt (Nutzer: "mit \") | 2026-12-19 |
| A17 | Welche Vokale tragen die Intonationszeichen? | Zielvokal ist der letzte Vokal des Wortes aus ա ե է ի ո օ (Regeltyp 13). ը ist ausgenommen; im Code zählt ը heute als Vokal. Enthält das Wort keinen dieser Vokale, steht das Zeichen am Wortende. Der Code folgt nach Einzelbestätigung. | bestätigt (Nutzer: "B") | 2026-12-20 |
| A18 | Wie werden ö und ü eingegeben? | `ö` ergibt յո, `ü` ergibt յու (Schreibung wie bei Ermənbası/Aserbaidschanisch); nur diese Zeichen, keine ASCII-Ersatzeingabe. Für Namen und Dialektwörter. Großform kontextabhängig wie A8: Am Wortanfang ist nur der erste Buchstabe groß (`Ö` → Յո, `Ü` → Յու); in Großschrift sind alle Buchstaben groß (`Ö` → ՅՈ, `Ü` → ՅՈՒ); in der Wortmitte bleibt es klein. Der Code folgt nach Einzelbestätigung. | bestätigt (Nutzer: "Option A"; Ostarmenisch mit յո und յու; Großform kontextabhängig, 2026-12-24) | 2026-12-24 |
| A19 | Woran erkennt der Code Großschrift bei ö und ü? | Großschrift liegt vor, wenn das Wort aus mindestens zwei Buchstaben besteht und alle Buchstaben des Wortes groß sind (Beispiel `GÖZ`). Dann sind alle Buchstaben der Ausgabe groß (`Ö` → ՅՈ, `Ü` → ՅՈՒ). In allen anderen Fällen, auch bei gemischter Schreibung wie `GÖz`, gilt nur der erste Buchstabe der Ausgabe als groß (A18). Wortgrenze ist das erste Zeichen, das kein Buchstabe ist (Annahme). Konkretisiert A18. Der Code folgt nach Einzelbestätigung (#944). | bestätigt (Nutzer: "Option A", 2026-12-29); Wortgrenze: Annahme | 2026-12-29 |
| A20 | Welcher Regeltyp gilt für die Großform von ö und ü bei `hy`? | Regeltyp 15 (Kontextfunktion) wie bei `hyw` (W11, W12), mit `wordUpper` und `keepCase` nach HS-W19. `hy` nutzt damit die Regeltypen 10, 13 und 15; der Lader muss die Kombination `[10, 13, 15]` annehmen (#999). Konkretisiert A18 und A19. Die Parameter stehen im Abschnitt Regeln (noch anzulegen). | bestätigt (Nutzer: "Option A", 2026-12-31) | 2026-12-31 |

## Hinweise

- `hy` und `hyw` ordnen ճ und ջ gegensätzlich zu, weil sie unterschiedliche Aussprachen abbilden (Ost- und Westarmenisch; Omniglot, zuletzt geändert 14.04.2024, nur als Ausschnitt gelesen). Zu `hyw` siehe `docs/urs/westarmenisch/westarmenisch.md`.
- Dass `hy` die ostarmenische Aussprache abbildet, folgt aus dem Vergleich der Eingaben mit den Lautwerten (Wikipedia, Armenian alphabet, Ausschnitt). Der Code nennt `hy` nicht ausdrücklich ostarmenisch (Annahme).
- Rechtschreibung (A4): Die reformierte Rechtschreibung gilt in Armenien (Wikipedia, Armenian orthography reform; Ausschnitt gelesen). ւ steht dort nur noch in ու.
- Kollisionen (A5): `errord` ergibt wegen `rr` → ռ եռորդ (Annahme aus dem Code), `er+rord` ergibt երրորդ. Das Wort stammt aus Wiktionary (2026-01-04).
- IPA (A6): Quelle ist Wikipedia, Help:IPA/Armenian (Ausschnitt, abgerufen 2026-12-19).
- Satzzeichen (A7): Der Bestand steht in `src/48-punctuation.js` (Blob `42e74fe7`, vollständig gelesen). ՝ steht nach dem Wort (Merkblatt hayoclezugrakanutyun.wordpress.com, 2021-03-03; armenische Wikipedia, Հայերենի կետադրություն).
- Großschreibung (A8): Եվ und ԵՎ nach Wikipedia, Yew (letter) und Library of Congress (Romanization Table, Revisionen 2021). Die Unicode-Großform von և ist ԵՒ (Berechnung); der Bestand liefert vermutlich ԵՒ (Annahme aus dem Code, im Browser nicht getestet).

## Offene Punkte

- Wörtliches `;` (A16): Die Wirkung von `\;` vor der Nachbearbeitung ist ungeprüft (der Backslash wird in `convertGeneric` vorher entfernt). Code in Issue #643.
- Regeltypen: Regeltyp 10 für A10, A11 und A13 (HS-W15), Regeltyp 13 für A14 und A17 (HS-W16), Regeltyp 15 für die Großform von ö und ü (A20). Die Parameter fehlen noch (Abschnitt Regeln). Issue #643, #999.
- A18 und A19 (`ö` → յո, `ü` → յու, Großform): Issue #944 ist geschlossen; ob der Code Regeltyp 15 nutzt, ist nicht gelesen. Der Regeltyp gilt nach A20.
- `hyw` hat eine Schemadatei (`src/schemes/hyw.json`, W16); Satzzeichen von `hyw` stehen in `docs/urs/westarmenisch/westarmenisch.md`.
- Quellen nach ZL-B12 (Erstquellen, eurphon.info, languages.fandom.com) nicht gelesen.
- Beispiele der Zeichenliste (ZL-B11): nur als Suchausschnitte gelesen (Azatutyun, Armenpress).
- Die Abschnitte Kopf, Regeln und Beispiele nach HS-W14 fehlen; die Kopfzeile "Anführungszeichen" ist `«` `»` (AZ12, wie `hyw`, Annahme).
