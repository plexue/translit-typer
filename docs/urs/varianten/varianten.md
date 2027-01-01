# Varianten-Schalter für Bestandsschriften, Entscheidungen Version 1.8.5

Stand: 2026-11-29. Status: bestätigt. Alle Fragen D1 bis D11 sind vom Nutzer am 2026-11-29 beantwortet (die Empfehlungen des Assistenten wurden angenommen). Offen sind nur Lesearbeiten und Prüfungen vor dem Bauen (siehe Offene Punkte).
Auftrag des Nutzers (2026-11-29): Fälle wie Tsakonisch sollen als Varianten mit Variantenumschalter angelegt werden, Version 1.8.5.
Quellen: Quelltext auf dem Branch `feature/aramaeisch-zypern-1-8-1` (gelesen am 2026-11-29): `src/35d-tsakonian.js`, `src/47c-tsakonian-register.js`, `src/35c-ottoman.js`, `src/35e-jawi-pegon.js`, `src/29b-arebica.js`, `src/29c-kitab.js`, `src/35m-xiaoerjing.js`, `src/00-cyrillic-basis.js`, `src/32-cyrillic-kartvelian.js`, `src/33a-cyrillic-v65.js`, `src/25-near-east.js`, `src/30-historic-europe.js`, `src/35-scriptgroups.js`, `src/34-regions.js`, `src/47l-variants.js`, `index.html`, `tests/notes.test.js`, `script.js` (am Ende abgeschnitten). Ausgabe des Nutzers vom 2026-11-29 (`Get-Content script.js`, `Select-String` in `src\` und `tests\golden.json`). Nicht gelesen: der Rest von `script.js`, der Inhalt der Zeilen in `src/36-examples-a.js`, `src/37-notes-a.js`, `src/40a-examples-v65.js`, `tests/golden.json`, der Erzeuger der Golden-Datei, `src/43-keysof.js`, `src/47m-register-v180.js`, `convertPerso`, die Gruppenansicht der Sprachauswahl, `worker.js`.

## Mechanismus (vorhanden seit 1.8.0)

`src/47l-variants.js`: Ein Schema nennt `variantTitle` und `variants [{ key, label }, ...]`. Der erste Eintrag ist der Standard. `convOptions(id, vowels, variantKey)` gibt `opts.variant` nur weiter, wenn die Auswahl nicht der Standard ist. Der Konverter erhält `opts` als vierten Parameter.

Muster `xej` (`src/35m-xiaoerjing.js`): `variantTitle: "Schreibung von q und j"`, `variants` mit „Moschee-System (Standard)“ und „Linxia“; `convertXej(text, opts)` wählt die Tabelle nach `opts.variant`. Alle Varianten haben dieselbe Schrift.

Befund aus `script.js`: `rtl`, Sprach-Attribut (`LANG_TAG`), Karte (Regeltabelle und Eingabetasten), Beispiele und Hinweise kommen je Kennung, nicht je Variante. Die Auswahl der Variante ruft nur `update()` auf. Gespeichert werden `translit.lang` und `translit.variant.<id>` im `localStorage`.

## Entscheidungen

| Nr. | Frage | Antwort | Status | Datum |
|-----|-------|---------|--------|-------|
| D1 | Tsakonisch | Variante: ein Eintrag „Tsakonisch“ mit den Varianten „Digraphen“ (Standard) und „Costakis“; `tsa` und `tsc` bleiben als Schemata bestehen, `tsc` erscheint nicht mehr einzeln in der Liste | bestätigt | 2026-11-29 |
| D2 | Alte Kennungen | Nur `sr` und `bs` entfallen als Kennungen (siehe D8); `tsc`, `otm`, `pegs`, `bsar`, `bear` bleiben bestehen. Gespeicherte Auswahl (`translit.lang`) wird auf `bsc` abgebildet. Fundstellen siehe unten | bestätigt | 2026-11-29 |
| D3 | Tests und `tests/golden.json` | Die Zeilen von `sr` und `bs` (Zeilen 42 und 1822) werden durch `bsc` ersetzt (absichtliche Änderung, `git diff --numstat` prüfen, in `CHANGES.md` vermerken); die übrigen Zeilen bleiben. Die Eingabe-Ausgabe-Fälle von `bsc` bleiben als feste Tests erhalten | bestätigt | 2026-11-29 |
| D4 | Weitere Fälle | Varianten: `ota` und `otm`; `pegj` und `pegs`; `bsar` als Variante von `bsc`; `bear` als Variante von `be`. Getrennt bleiben `run`, `run2`, `fuh`, `ar`, `jawi`, `cnr` | bestätigt (`cnr` getrennt vom Nutzer bestätigt; `run`-Gruppe und `ar`/`arn` Annahme) | 2026-11-29 |
| D5 | Hinweistexte | ein Hinweis je Eintrag der Liste (höchstens 450 Zeichen), Varianten darin benannt; der Hinweis hängt am Elternschema, das Kindschema zeigt denselben Text; jede Variante behält ihr eigenes Beispiel | bestätigt | 2026-11-29 |
| D6 | Verhältnis zu Version 1.8.2 | Tabelle 1 gilt für 1.8.5; neue Kandidaten aus den Prüfrunden kommen in `TODO.md` und werden zu Beginn von 1.8.5 entschieden | bestätigt | 2026-11-29 |
| D7 | Varianten mit Wechsel der Schrift | Option (d): Die Oberfläche zeigt einen Eintrag mit Variantenumschalter; jede Variante verweist auf ein vorhandenes Schema, das intern bestehen bleibt. Gilt für alle Fälle aus D4 | bestätigt | 2026-11-29 |
| D8 | Serbisch, Bosnisch, Arebica | `sr` und `bs` werden durch ein Schema `bsc` ersetzt (Beschriftung „Bosnisch, Serbisch, Kroatisch“, Kürzel BSC), Karte von `sr` (mit `bs` identisch), Sprach-Attribut `sr-Cyrl`; `bsar` ist Variante von `bsc`. `cnr` bleibt getrennt und baut auf der Karte von `bsc` auf. Der Hinweis macht keine Aussage zur Amtlichkeit der Schrift; eine Quelle wird vor dem Schreiben geprüft | bestätigt | 2026-11-29 |
| D9 | Pegon und Jawi | getrennt: ein Eintrag „Pegon“ mit den Varianten Javanisch (Standard; `pegj`, Elternschema) und Sundanesisch (`pegs`); `jawi` bleibt ein eigener Eintrag. Beschriftungen der Einträge ohne Klammerzusatz: „Tsakonisch“, „Ottomanisch“, „Pegon“ | bestätigt | 2026-11-29 |
| D10 | Umsetzung von D7 | Elternschema mit `variantTitle` und `variants [{ key, label, scheme }]`; Kindschemata mit Merkmal (zum Beispiel `variantOf`) fehlen in Liste und Beispiel-Chips. Ein gespeichertes Kindschema (zum Beispiel `bsar`) wird beim Laden als Elterneintrag mit gewählter Variante gezeigt. In der Gruppenansicht steht der Eintrag in der Gruppe der Standardvariante, die Varianten anderer Schrift sind zusätzlich unter ihrer Schrift auffindbar (Vorbehalt: Gruppenansicht nicht gelesen). Der Vollständigkeitstest prüft: jede `variants[].scheme` existiert, jedes Kindschema trägt `variantOf` auf sein Elternschema, steht nicht in `REGIONS` und hat ein eigenes Beispiel | bestätigt | 2026-11-29 |
| D11 | Zählung der Schriften | gezählt werden Einträge der Liste (204 nach 1.8.1 und 1.8.5, Annahme); die Meta-Beschreibung „über 200 Schriften“ bleibt wahr | bestätigt (Zählweise); Zahl Annahme | 2026-11-29 |
| D12 | Umfang des Umbaus auf `variantOf` in Version 1.8.6 | Nur der Mechanismus nach D10 mit Tests. Die Bestandseinträge aus D1, D4 und D9 und der Ersatz von `sr` und `bs` durch `bsc` (D8) gehören nicht zu diesem Umbau; ihr Zeitpunkt bleibt offen (TODO-1.8.5.md). Erster Nutzer des Mechanismus ist Tai Viet (docs/urs/tai-viet/tai-viet-tabelle.md, T5 und T12) | bestätigt (Nutzer) | 2026-12-05 |
| D13 | Verhalten des Mechanismus in 1.8.6 (Issue #246) | (1) Gruppenansicht: die Auffindbarkeit nach D10 ist nicht Teil des Mechanismus, sie kommt mit dem ersten Kind (Tai Viet). (2) Suchbegriffe: Kinder haben keine eigenen; die Suche findet den Eltern-Eintrag, Variantenbezeichnungen sind nicht durchsuchbar. (3) Variantenwechsel: der Text im Eingabefeld bleibt unverändert, nur der Platzhalter wechselt; Beispiel-Button und Chips setzen das Beispiel der gewählten Variante. (4) Hinweis und Sprach-Attribut: die des Kindes, sonst die des Elternschemas (D5) | bestätigt (Nutzer: alle Vorschläge) | 2026-12-05 |

## Regel für die Einordnung

Eine Variante liegt vor, wenn dieselbe Sprache oder dieselbe Schriftfamilie mit abweichender Zeichenwahl, abweichenden Teilregeln oder abweichender Schrift ausgegeben wird (Arebica, Kitab). Ein eigenes Schema bleibt, wenn Sprache, Schrift und Eingabesystematik zugleich verschieden sind. Der Nutzer hat die Regel durch seine Antworten in D4, D8 und D9 weiter gefasst als der erste Entwurf.

## Tabelle 1: Einträge der Liste und ihre Varianten

| Eintrag der Liste | Varianten (Schema) | Unterschied im Code | Entscheidung |
|-------------------|--------------------|---------------------|--------------|
| Tsakonisch | Digraphen (`tsa`, Standard), Costakis (`tsc`) | gleicher Typ `tsakonian`, gleiche Basis `SCHEMES.el.map`; `TSA_DIGRAPH` gegen `TSA_COSTAKIS` | Variante (bestätigt) |
| Ottomanisch | Umschrift (`ota`, Standard), modernes Türkisch (`otm`) | gleicher Typ `ottoman`, gleiche Zeichenkarte; `otm` setzt `modern` (Auslautvokale als ه oder ي) | Variante (bestätigt) |
| Pegon | Javanisch (`pegj`, Standard), Sundanesisch (`pegs`) | gleicher Typ `jawipegon`, gleiche Wortfunktion `pegonWord(w, id)`, eigene Konsonantenkarten in `JP_DEF` | Variante (bestätigt) |
| Jawi | – (`jawi`) | gleicher Typ, eigene Wortfunktion `jawiWord` und Ausnahmen (`JW_EXC`), Malaiisch | getrennt (bestätigt) |
| Bosnisch, Serbisch, Kroatisch (BSC) | Kyrillisch (`bsc`, Standard), Arebica (`bsar`) | `sr` und `bs` haben dieselbe Karte (nur die Beschriftung unterscheidet sich); `bsar` (`src/29b-arebica.js`): Typ `perso`, `PERSO.bsar`, Eingabe lateinisch (č, š, đ), `rtl:true`, Sprach-Attribut `bs-Arab` | Variante (bestätigt), `bsc` ersetzt `sr` und `bs` |
| Belarussisch | Kyrillisch (`be`, Standard), Kitab (`bear`) | `bear` (`src/29c-kitab.js`): Typ `kitab`, Eingabe in der Łacinka, `rtl:true`, Sprach-Attribut `be-Arab`; `be` hat eine eigene Eingabekarte (`src/00-cyrillic-basis.js`) | Variante (bestätigt) |
| Montenegrinisch | – (`cnr`) | baut auf `SCHEMES.sr.map` (`src/32-cyrillic-kartvelian.js`, Zeile 4) und ergänzt ś und ź als с́ und з́ | getrennt (bestätigt) |
| Runen | `run`, `run2`, `fuh` | drei Zeichenkarten, kein gemeinsamer Konverter | getrennt (Annahme) |
| Arabisch | `ar` (DIN 31635; Buckwalter entfällt, siehe A9) | `ar` Typ `cmap` (Buckwalter), `arn` laut `TODO.md` eigene Eingabesystematik (nicht gelesen) | getrennt (Annahme) |

## Fundstellen von `sr` und `bs` (D2, D8)

Am 2026-11-29 mit `Select-String` ermittelt (Zeilen als Nummern, Inhalt nur soweit gelesen):

- `script.js` Zeile 228: `LANG_TAG` mit `sr` = `sr-Cyrl` und `bs` = `bs`. Neu: `bsc` = `sr-Cyrl`, beide alten Einträge entfallen; `bsar` = `bs-Arab` und `bear` = `be-Arab` bleiben.
- `script.js` Zeile 237: Kommentar mit „(bg, sr, mk)“ wird zu „(bg, bsc, mk)“.
- `script.js` Zeile 498: `addAlias` mit der Liste „ru be uk bg sr mk ... wbl bs“ und den Suchbegriffen „kyrillisch kyrillische cyrillic“: `sr` durch `bsc` ersetzen, `bs` streichen.
- `script.js` Zeile 520: `addAlias` für `bs` mit den Suchbegriffen „bosnisch bosnian bosanski bosnien serbokroatisch“ wird zu `bsc`; Suchbegriffe für Serbisch und Kroatisch ergänzen (Annahme: „serbisch serbian srpski kroatisch croatian hrvatski“).
- `index.html` Zeile 189: `data-for` mit „ru be uk bg sr mk“ wird zu `bsc`. Der Test `tests/notes.test.js` prüft, dass jede Kennung in `data-for` ein Schema ist; ohne Änderung scheitert `npm test`. Die Zeilen 15 und 16 in `tests/notes.test.js` enthalten `sr` nur als Textstring und bleiben.
- `src/00-cyrillic-basis.js` Zeile 37: Schema `sr` wird zu `bsc` mit der Beschriftung „Bosnisch, Serbisch, Kroatisch“.
- `src/32-cyrillic-kartvelian.js` Zeile 4: `cnr` verwendet `SCHEMES.sr.map` und muss auf `SCHEMES.bsc.map` umgestellt werden.
- `src/33a-cyrillic-v65.js` Zeile 28: Schema `bs` entfällt.
- `src/34-regions.js` Zeile 5: Region „Balkan und Südeuropa“ enthält `sr` und `bs`; neu `bsc`.
- `src/35-scriptgroups.js` Zeile 3: Gruppe „Kyrillisch“ enthält `sr` und `bs`; neu `bsc`.
- `src/36-examples-a.js` Zeile 119 und `src/40a-examples-v65.js` Zeile 28: Beispiele von `sr` und `bs` (Inhalt nicht gelesen); Annahme: die Beispiele von `sr` werden die von `bsc`.
- `src/37-notes-a.js` Zeilen 7 und 99: Hinweise (Inhalt nicht gelesen); ein Hinweis für `bsc`.
- `tests/golden.json` Zeilen 42 und 1822: Zeilen von `sr` und `bs`; neu eine Zeile `bsc`, erzeugt mit `npm run golden`.
- Nicht betroffen: `sw.js` und `README.md` (ohne Treffer) sowie `tests/*.js` außer `tests/notes.test.js` (nur Textstring).

## Hinweise zu den Entscheidungen

- **D1, D4, D9 Standardvarianten:** bestätigt: „Digraphen“, „Umschrift“, Javanisch, kyrillische Schrift bei BSC und Belarussisch. Damit bleiben die Elternkennungen `tsa`, `ota`, `pegj`, `bsc`, `be` die Standardwahl, und gespeicherte Auswahl und Golden-Zeilen der Eltern bleiben gültig.
- **D3:** Nicht gelesen: der Golden-Erzeuger und ob er Varianten abdeckt.
- **D5:** Die Hinweise von `ota`, `otm`, `pegj` und `bear` stehen laut `TODO.md` unter den 20 Hinweisen über 450 Zeichen; zusammengeführt könnten sie unter die Grenze kommen. Kennzeichnung „Nicht von Muttersprachlern geprüft.“ als letzter Satz, wo zutreffend.
- **D7:** Vorteile: Karte, Regeltabelle, Tasten, `rtl`, Sprach-Attribut, Beispiele, Hinweise, Konverter, Golden-Zeilen und gespeicherte Auswahl bleiben je Kennung erhalten.
- **D8 Hinweis:** Die Entwurfsaussage „kyrillisches Kroatisch ist nicht amtlich“ ist nicht belegt (für Bosnien ist Kyrillisch neben Lateinisch in Gebrauch, für Serbisch amtlich). Der Hinweis macht deshalb keine Aussage zur Amtlichkeit; vor dem Schreiben wird eine Quelle geprüft.

## Folgen (Annahme)

- Es entfallen als eigene Einträge der Liste: `tsc`, `otm`, `pegs`, `bsar`, `bear` und eines von `sr`/`bs` (beide werden durch `bsc` ersetzt). Die Zahl in `README.md`, `index.html` und `manifest.webmanifest` sinkt dann um sechs (Annahme: 208 nach 1.8.0, 210 nach 1.8.1, also 204).
- Die Vollständigkeitsprüfung von `npm test` muss für `variantOf` und für `bsc` angepasst werden.

## Offene Punkte

- Lesen vor dem Bauen: der Rest von `script.js`, `src/43-keysof.js`, `src/47m-register-v180.js`, die Gruppenansicht der Sprachauswahl, `worker.js`, Golden-Erzeuger unter `tests/`, `convertPerso`, die Zeilen in `src/36-examples-a.js`, `src/37-notes-a.js`, `src/40a-examples-v65.js`.
- Quelle zur Schriftverwendung von Bosnisch, Serbisch und Kroatisch für den BSC-Hinweis prüfen.
- Zuordnungen nicht von Muttersprachlern geprüft.
