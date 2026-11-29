# Arbeitsstand Version 1.8.5 (Entwurf)

Diese Datei ist die Detailfassung des Plans für Version 1.8.5. `TODO.md` verweist nur auf sie. Die Tabellen und Begründungen stehen in `docs/entscheidungen-1.8.5/varianten.md`.

Stand: 29.11.2026. Status: Entscheidungen D1 bis D11 bestätigt, Umsetzung offen. Wunsch des Nutzers vom 29.11.2026: Fälle wie Tsakonisch sollen als Varianten mit Variantenumschalter angelegt werden.

## Umfang (bestätigt)

- Fünf sichtbare Einträge mit Umschalter, jede Variante verweist auf ein intern fortbestehendes Schema (D7): Tsakonisch (`tsa`, `tsc`), Ottomanisch (`ota`, `otm`), Pegon (`pegj`, `pegs`), Bosnisch, Serbisch, Kroatisch (`bsc`, `bsar`) und Belarussisch (`be`, `bear`).
- Standardvarianten: Digraphen, Umschrift, Javanisch, Kyrillisch (BSC), Kyrillisch (Belarussisch).
- `bsc` ersetzt `sr` und `bs` (Sprach-Attribut `sr-Cyrl`, Label „Bosnisch, Serbisch, Kroatisch“); `cnr` bleibt getrennt und baut auf `bsc` auf.
- Getrennt bleiben `jawi` und `cnr` (bestätigt) sowie `run`, `run2`, `fuh`, `ar` und `arn` (Annahme, nicht einzeln bestätigt).
- Zählung: Es zählen die Einträge der Liste, nach 1.8.5 sind es 204 (Annahme: 210 nach 1.8.1 minus sechs Einträge).

## Aufgaben (Umsetzung)

- [ ] Mechanismus (D10): Elternschema mit `variantTitle` und `variants [{ key, label, scheme }]`, Kindschema mit `variantOf`, keine Einträge der Kinder in Liste und Beispiel-Chips, gespeichertes Kindschema wird beim Laden als Elterneintrag mit Variante gezeigt.
- [ ] Verhalten der Gruppenansicht, des Vollständigkeitstests und der Beispiel-Chips am Code prüfen, bevor gebaut wird (nicht gelesen).
- [ ] `sr` und `bs` durch `bsc` ersetzen; Fundstellen und Reihenfolge der Änderungen stehen in der Entscheidungsdatei (Abschnitt „Fundstellen von `sr` und `bs`“); danach `cnr` auf `SCHEMES.bsc.map` umstellen.
- [ ] Hinweise je Eintrag (D5), höchstens 450 Zeichen, Varianten darin benannt; der BSC-Hinweis macht keine Aussage zur Amtlichkeit der Schrift; vor dem Schreiben eine Quelle prüfen.
- [ ] Tests: Zeilen von `sr` und `bs` in `tests/golden.json` durch `bsc` ersetzen (absichtliche Änderung, `git diff --numstat` prüfen, in `CHANGES.md` vermerken); Vollständigkeitsprüfung um `variantOf` und `bsc` erweitern; Eingabe-Ausgabe-Fälle von `bsc` als feste Tests erhalten.
- [ ] Gespeicherte Auswahl (`translit.lang`) von `sr` und `bs` auf `bsc` abbilden.
- [ ] Zahl der Schriften in `README.md`, `index.html`, `manifest.webmanifest` prüfen (Meta-Beschreibung „über 200“ bleibt wahr).

## Vor dem Bauen zu lesen (noch nicht gelesen)

Der Rest von `script.js`, `src/43-keysof.js`, `src/47m-register-v180.js`, die Gruppenansicht der Sprachauswahl, `worker.js`, der Golden-Erzeuger unter `tools/` oder `tests/`, `convertPerso`, die Zeilen von `sr` und `bs` in `src/36-examples-a.js`, `src/37-notes-a.js` und `src/40a-examples-v65.js`. Dazu eine Quelle zur Schriftverwendung von Bosnisch, Serbisch und Kroatisch für den BSC-Hinweis.

## Offene Punkte

- Die Abschnitte „Offen aus Version 1.1.1 bis 1.8.0“ folgen in Teil 2 dieser Datei (Entscheidung T3 in `docs/entscheidungen-allgemein/todo-struktur.md`).
- `CHANGES.md` Zeile 17 nennt für 1.8.0 die Datei `TODO-1.9.0.md`, die im Repo nicht gesehen wurde (alter Fehler im Changelog, kein Teil der Umsetzung).
- Nicht von Muttersprachlern geprüft: Kennzeichnung in den Hinweisen, wo zutreffend.
