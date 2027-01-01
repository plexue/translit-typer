# Bosnisch, Serbisch, Kroatisch: Fragen und Widersprüche

Stand: 2027-01-01, übernommen aus `serbisch-fragen.md` (Stand 06.12.2026). Zu `bsc.md` und `bsc-zeichenliste.md`.

## Beantwortet

| Nr. | Frage | Antwort | Status | Datum |
|---|---|---|---|---|
| F1 | IPA: Die Wikipedia-Seite (Serbian Cyrillic alphabet) nennt /ʐ/, /t͡ʂ/, /d͡ʐ/, /ʂ/ und /v/, mylanguages.org /ʒ/, /tʃ/, /dʒ/, /ʃ/ und /ʋ/. Welche Werte? | Die Werte von Gaj's Latin alphabet wie bei Montenegrinisch (S4). | bestätigt | 06.12.2026 |
| F2 | Zeitpunkt: M16 und B3 sagen, `sr` und `bs` bleiben in 1.8.4 unverändert. | Variante A: jetzt für `sr` und `bs` (S3). | bestätigt | 06.12.2026 |
| F3 | Die Karte von `bs` (`src/33a-cyrillic-v65.js`): identisch mit `sr`? | Ja: dieselben Schlüssel und Werte, Label „Bosnisch (Kyrillisch)“ (Blob `63ee41d0` gelesen; `sr` aus `src/00-cyrillic-basis.js`, Stand früherer Lesung). | Befund | 06.12.2026 |
| F4 | Aliase `ch`, `sh`, `zh`, `dzh`: in keiner gelesenen Quelle für Serbisch belegt, stehen aber in der Karte. Bleiben sie? | Ja, sie bleiben (S8); `dj` ebenfalls bestätigt. | bestätigt | 06.12.2026 |
| F5 | Hinweistext von `sr` und `bs`: Soll er `q w x y` und den Trenner `\` nennen? | Nein in 1.8.4, ein Hinweis kommt mit `bsc` in 1.8.5 (S10). Gelesen am 06.12.2026: `sr` hat einen Hinweis in `src/37-notes-a.js` (ohne `q w x y`, `tj`, `cj` und Trenner), zu `bs` steht in den gelesenen Dateien keiner. | bestätigt | 06.12.2026 |
| F6 | `tests/golden.json`: Welche Zeilen von `sr` und `bs` ändern sich? Dazu `tests/montenegrinisch.test.js` als Vorlage. | Befund: In `sr`, `mk` und `bs` ändern sich je die 4. und 6. Beispielzeile: `Хелло Wорлд 123` wird `Хелло Ворлд 123`, `нy` wird `ни` (sechs Zeilen, Zeilen 46, 48, 56, 58, 1826, 1828 laut `git diff -U0`). Die Datei entsteht mit `npm run golden`. Die Vorlage ist gelesen; die neuen Tests stehen in `tests/serbisch-makedonisch.test.js`. | Befund | 06.12.2026 |
| F7 | Erwarten Nutzer von Bosnisch und Kroatisch andere Zuordnungen von `q w x y`? (aus #274) | Keine abweichende Erwartung bekannt, es gelten B1 und B2 (S11). | bestätigt | 06.12.2026 |
| F8 | Omniglot-Tabellen und Excel zum serbischen Alphabet, languages.fandom.com und der Link zu eurphon.info: nicht lesbar oder nicht ermittelt. | Die nicht lesbaren Links entfallen. Die Quellenliste in `serbisch.md` führt languages.fandom.com nicht mehr; bei eurphon.info steht kein Link. | bestätigt | 06.12.2026 |
| F9 | `cnr` steht laut Suchtreffer in `src/32-cyrillic-kartvelian.js` als `SCHEMES.sr.map` plus `ś` und `ź`, M16 nennt `src/32b-montenegrin.js`. Wo liegt die gültige Definition, und erbt `cnr` Änderungen an `sr`? | Befund: `32-cyrillic-kartvelian.js` legt `cnr` als Kopie von `sr.map` an, `32b-montenegrin.js` ergänzt die Karte danach per `Object.assign` und setzt `type = "cnr"`, `48a-montenegrin.js` setzt `CONVERTERS.cnr` und `POSTPROCESS.cnr`. Eine Änderung von `sr.map` nach dem Laden von `32` erreicht `cnr` nicht. Vorgehen (bestätigt): vor dem Code `src/47-interface.js` und `src/43-keysof.js` lesen, um zu klären, ob `CONVERTERS` und `POSTPROCESS` nach Schema-Id oder nach `type` gesucht werden. Eine Ergänzungsdatei für `sr` und `bs` muss nach `src/33a-cyrillic-v65.js` laden, weil dort `bs` entsteht (Vorschlag: `33b`). Umsetzungsdetail, gehört in Issue oder PR. Gelesen am 06.12.2026: `CONVERTERS` wird über `sc.type` gesucht (`src/49-generic.js`), `POSTPROCESS` über die Schema-Id; `tools/build-engine.js` verbindet `src/` nach Dateiname. Deshalb laden `33b` und `48b` hinter `33a` und `47`. | bestätigt (Vorgehen), Befund | 06.12.2026 |

## Offene Fragen

Keine.
