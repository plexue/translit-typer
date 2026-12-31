# Armenisch

Stand: 2026-12-31 (A5-Beispiele berichtigt, yer+rord statt er+rord, 2026-12-31; A24 ergänzt, wörtliches `;` über `escaped`, 2026-12-31; A23 ergänzt, Punkt und Auslassungspunkte als Nachbearbeitung, 2026-12-31; Regeltyp 10 im Format von Regeltyp 15, 2026-12-31; A22 ergänzt, Großform von և, 2026-12-31; A21 ergänzt, Konsonantenmenge bestätigt, 2026-12-31; Kopf, Regeln und Beispiele nach HS-W14 ergänzt, 2026-12-31; A20 ergänzt, Offene Punkte angepasst, 2026-12-31; zuvor 2026-12-29: A19 ergänzt; zuvor 2026-12-24: A18 ergänzt; 2026-12-20: A10, A11 und A17 ergänzt; davor 2026-12-19). Status: Entwurf. Issue: #633. Meilenstein: 1.8.8.

Schema-Id: `hy` (Datei `src/00b-kartvelian-armenian.js`, Blob `461a9480`). Die Variante `hyw` hat ein eigenes Thema: `docs/urs/westarmenisch/westarmenisch.md`.

## Kopf

- Schema-Id: `hy`
- Bezeichnung: Armenisch (phonetisch)
- Region: Kaukasus
- Schriftgruppe: Georgisch und Armenisch
- Richtung: links-nach-rechts
- Anführungszeichen: `«` `»`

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
| A5 | Wie werden Kollisionen bei Digraphen aufgelöst? | Nach ER-T1 und ER-T2 mit `+` oder `\`; keine eigene Kollisionstabelle. Beispiel: `yer+rord` → երրորդ. | bestätigt (Nutzer: "Option A") | 2026-12-19 |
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
| A21 | Welche Konsonantenmenge gilt für den Auslöser "Konsonant davor" in Regeltyp 10? | Die 30 armenischen Konsonantenbuchstaben բ գ դ զ թ ժ լ խ ծ կ հ ձ ղ ճ մ յ ն շ չ պ ջ ռ ս վ տ ր ց փ ք ֆ, ohne ւ. Konkretisiert A13 und HS-W15. | bestätigt (Nutzer: "Option A", 2026-12-31) | 2026-12-31 |
| A22 | Welcher Regeltyp erzeugt die Großform von և bei `hy`? | Regeltyp 10 bekommt den Parameter "Großform von և": Hat die Eingabe einen großen Anfangsbuchstaben (`Ew`, `Ev`, `Yev`), ergibt sie Եվ; steht das Wort in Großschrift (mindestens zwei Buchstaben, alle groß, wie `wordUpper`), ergibt sie ԵՎ; sonst gilt և. Der Parameter gilt für alle Eingaben von և (`ew`, `ev`, `yev`). Regeltyp 15 bleibt auf ö und ü beschränkt (A20). Konkretisiert A8. | bestätigt (Nutzer: "Option A", 2026-12-31) | 2026-12-31 |
| A23 | Wie erzeugt `hy.json` `.` und `...`? | Beide bleiben Nachbearbeitung (`armPunct`, `src/48-punctuation.js`) und stehen nicht in `map`: Die Zeilen 43 (`.`) und 49 (`...`) der Zeichenliste haben die Eingabe "-". Damit bleibt die Ziffernausnahme (`3.14`) erhalten. Konkretisiert A7. | bestätigt (Nutzer: "Option A", 2026-12-31) | 2026-12-31 |
| A24 | Wie erzeugt `hy.json` ein wörtliches `;`? | Regeltyp 10 bekommt die Bedingung `escaped` (Backslash direkt vor der Eingabe, HS-W19). `;` steht mit zwei Fällen in der Tabelle von Regeltyp 10: Fall 1 `escaped` ergibt ein ASCII-`;`, Fall 2 ergibt ՝. Der Backslash entfällt wie bei A16. Konkretisiert A7 und A16. | bestätigt (Nutzer: "Option A", 2026-12-31) | 2026-12-31 |

## Regeln

### Regeltyp 10 (Kontextbuchstabe)

Regeln: A10, A11, A13 und `docs/urs-allgemein/hilfe-und-schema.md` (HS-W15). Status: Entwurf.

| Parameter | Wert | Quelle | Status |
|---|---|---|---|
| Auslöser Wortanfang | Zeilenanfang oder vorher kein Buchstabe; wie `wordStart` in HS-W19 | HS-W19 | Annahme |
| Auslöser Wortende | Eingabeende oder nächstes Zeichen kein Buchstabe; wie `wordEnd` in HS-W19 | HS-W15, HS-W19 | Entwurf |
| Auslöser ganzes Wort | Wortanfang und Wortende zugleich | HS-W15, A13 | Entwurf |
| Auslöser Konsonant davor | das Ausgabezeichen direkt davor steht in der Konsonantenmenge; Groß- und Kleinschreibung gelten als gleich | HS-W15, A13 | Entwurf |
| Konsonantenmenge | die Menge `consonants` (Zeile Mengen unter den Parametern) | HS-W15, A21 | bestätigt (Nutzer, A21) |
| Großform von և | Eingabe mit großem Anfangsbuchstaben (`Ew`, `Ev`, `Yev`) ergibt Եվ; Wort in Großschrift (mindestens zwei Buchstaben, alle groß) ergibt ԵՎ; sonst և. Gilt für `ew`, `ev` und `yev` | A8, A22 | Entwurf (Wortgrenze wie bei `wordUpper`: Annahme) |
| Kein Fall trifft zu | Die Ausgabe `nicht anwenden`: es gilt die nächstkürzere Eingabe (`ye` fällt auf `y` plus `e`, `vo` auf `v` plus `o`, `ev` auf `e` plus `v`); die Tabelle enthält alle Eingaben der Zeilen mit Regeltyp 10 | A10, A11, A13, SS-F45 | Entwurf |
| Trenner | `+` und `\` zerlegen die Eingabefolge (ER-T2); es gilt dann die Zuordnung der Zeichenliste (`v+o` ergibt վո, `Ne+vada` ergibt Նեվադա) | A11, A13, HS-W6 (10) | Annahme |
| Auslöser Backslash davor | direkt vor der Eingabe steht `\` im Eingabetext; ein `+`, das als Trenner wirkt, zählt wie `\`; wie `escaped` in HS-W19 | A16, A24 | Entwurf |

Mengen (`sets`), in Kleinschreibung: `consonants` = բ գ դ զ թ ժ լ խ ծ կ հ ձ ղ ճ մ յ ն շ չ պ ջ ռ ս վ տ ր ց փ ք ֆ (A21, bestätigt, ohne ւ)

| Eingabe | Nr. | Bedingung (ODER) | Ausgabe |
|---|---|---|---|
| `ye` | 1 | `wordStart` | ե |
| `ye` | 2 | (immer) | nicht anwenden |
| `e` | 1 | `wordStart` | է |
| `e` | 2 | (immer) | ե |
| `eh` | 1 | (immer) | է |
| `vo` | 1 | `wordStart` | ո |
| `vo` | 2 | (immer) | nicht anwenden |
| `o` | 1 | `wordStart` | օ |
| `o` | 2 | (immer) | ո |
| `oh` | 1 | (immer) | օ |
| `ew` | 1 | (immer) | և |
| `yev` | 1 | `wholeWord` | և |
| `yev` | 2 | (immer) | nicht anwenden |
| `ev` | 1 | `wholeWord` oder `wordEnd` oder `charBefore` = `consonants` | և |
| `ev` | 2 | (immer) | nicht anwenden |
| `;` | 1 | `escaped` | ; |
| `;` | 2 | (immer) | ՝ |

### Regeltyp 13 (Intonationszeichen)

| Parameter | Wert | Quelle | Status |
|---|---|---|---|
| Zeichen | `?` ergibt ՞ (U+055E); `!` ergibt ՜ (U+055C); `^` ergibt ՛ (U+055B) | A7 | bestätigt |
| Zielvokal | letzter Vokal des Wortes aus ա ե է ի ո օ; ը ist ausgenommen | A17 | bestätigt |
| Sonderfall ու | steht ու am Ziel, sitzt das Zeichen auf ո (vor ւ) | A14 | bestätigt |
| Kein Vokal im Wort | das Zeichen steht am Wortende | A17 | bestätigt |
| Wort | die Buchstaben der Schrift `Armenian` direkt vor dem Zeichen (Ausgabe nach der Umwandlung) | `src/48-punctuation.js` | Annahme |
| Unterdrückung | `\` direkt vor dem Zeichen: das Zeichen bleibt ASCII, das `\` entfällt | HS-W16, A16 | Annahme (für `hyw` bestätigt, W14) |

### Regeltyp 15 (Kontextfunktion)

Regeln: A18, A19, A20 und `docs/urs-allgemein/hilfe-und-schema.md` (HS-W19). Status: Entwurf.

Feste Schreibung (`keepCase`): `ö` Nr. 3; `ü` Nr. 3

| Eingabe | Nr. | Bedingung (ODER) | Ausgabe |
|---|---|---|---|
| `ö` | 1 | `wordUpper` | ՅՈ |
| `ö` | 2 | `wordStart` | յո |
| `ö` | 3 | (immer) | յո |
| `ü` | 1 | `wordUpper` | ՅՈՒ |
| `ü` | 2 | `wordStart` | յու |
| `ü` | 3 | (immer) | յու |

## Hinweise

- `hy` und `hyw` ordnen ճ und ջ gegensätzlich zu, weil sie unterschiedliche Aussprachen abbilden (Ost- und Westarmenisch; Omniglot, zuletzt geändert 14.04.2024, nur als Ausschnitt gelesen). Zu `hyw` siehe `docs/urs/westarmenisch/westarmenisch.md`.
- Dass `hy` die ostarmenische Aussprache abbildet, folgt aus dem Vergleich der Eingaben mit den Lautwerten (Wikipedia, Armenian alphabet, Ausschnitt). Der Code nennt `hy` nicht ausdrücklich ostarmenisch (Annahme).
- Rechtschreibung (A4): Die reformierte Rechtschreibung gilt in Armenien (Wikipedia, Armenian orthography reform; Ausschnitt gelesen). ւ steht dort nur noch in ու.
- Kollisionen (A5): `yerrord` ergibt wegen `rr` → ռ եռորդ (Annahme aus dem Code), `yer+rord` ergibt երրորդ. Das Wort stammt aus Wiktionary (2026-01-04).
- IPA (A6): Quelle ist Wikipedia, Help:IPA/Armenian (Ausschnitt, abgerufen 2026-12-19).
- Satzzeichen (A7): Der Bestand steht in `src/48-punctuation.js` (Blob `42e74fe7`, vollständig gelesen). ՝ steht nach dem Wort (Merkblatt hayoclezugrakanutyun.wordpress.com, 2021-03-03; armenische Wikipedia, Հայերենի կետադրություն).
- Großschreibung (A8): Եվ und ԵՎ nach Wikipedia, Yew (letter) und Library of Congress (Romanization Table, Revisionen 2021). Die Unicode-Großform von և ist ԵՒ (Berechnung); der Bestand liefert vermutlich ԵՒ (Annahme aus dem Code, im Browser nicht getestet).

## Beispiele

| Eingabe | Ausgabe | Quelle | Status |
|---|---|---|---|
| `yerb` | երբ | Zeichenliste Zeile 5 (A10) | Entwurf |
| `hayeren` | հայերեն | Zeichenliste Zeile 5 (A10) | Entwurf |
| `heto` | հետո | Zeichenliste Zeilen 5, 24 (A10, A11) | Entwurf |
| `e` | է | Zeichenliste Zeile 7 (A10) | Entwurf |
| `vor` | որ | Zeichenliste Zeile 24 (A11) | Entwurf |
| `ore'` | օրը | Zeichenliste Zeile 38 (A11) | Entwurf |
| `mijev` | միջև | Zeichenliste Zeile 37 (A13) | Entwurf |
| `naev` | նաև | Zeichenliste Zeile 37 (A13) | Entwurf |
| `yev` | և | Zeichenliste Zeile 37 (A13) | Entwurf |
| `bac'i` | բացի | Zeichenliste Zeile 33 (A12) | Entwurf |
| `vov?` | ո՞վ | Zeichenliste Zeile 44 (A14) | Entwurf |
| `ari^` | արի՛ | Zeichenliste Zeile 46 (A7) | Entwurf |
| `hima.` | հիմա։ | Zeichenliste Zeile 43 | Entwurf |
| `göz` | գյոզ | Zeichenliste Zeile 41 (A18) | Annahme |
| `Göz` | Գյոզ | Zeichenliste Zeile 41 (A18) | Annahme |
| `GÖZ` | ԳՅՈԶ | Zeichenliste Zeile 41 (A19) | Annahme |
| `a\;b` | ա;բ | Zeichenliste Zeile 47 (A16, A24) | Entwurf |
| `ayspisov;` | այսպիսով՝ | Zeichenliste Zeile 47 (A7) | Entwurf |

## Offene Punkte

- Wörtliches `;` (A16, A24): Regeltyp 10 mit der Bedingung `escaped`; Code in Issue #643 und #999.
- Regeltypen: Regeltyp 10 für A10, A11 und A13 (HS-W15), Regeltyp 13 für A14 und A17 (HS-W16), Regeltyp 15 für die Großform von ö und ü (A20). Die Parameter stehen im Abschnitt Regeln (Entwurf). Issue #643, #999.
- A18 und A19 (`ö` → յո, `ü` → յու, Großform): Issue #944 ist geschlossen; ob der Code Regeltyp 15 nutzt, ist nicht gelesen. Der Regeltyp gilt nach A20.
- `hyw` hat eine Schemadatei (`src/schemes/hyw.json`, W16); Satzzeichen von `hyw` stehen in `docs/urs/westarmenisch/westarmenisch.md`.
- Quellen nach ZL-B12 (Erstquellen, eurphon.info, languages.fandom.com) nicht gelesen.
- Beispiele der Zeichenliste (ZL-B11): nur als Suchausschnitte gelesen (Azatutyun, Armenpress).
- Die Region "Kaukasus" im Kopf ist Annahme (wie `hyw`); die Registrierung von `hy` in `src/34-regions.js` ist nicht gelesen.
