# Varianten-Schalter für Bestandsschriften, Entscheidungen Version 1.8.5

Stand: 2026-11-29. Status: teilweise bestätigt. D1 (als Variante), D4, D7, D8 und D9 sind vom Nutzer am 2026-11-29 beantwortet; D2, D3, D5, D6 und D10 sind offen.
Auftrag des Nutzers (2026-11-29): Fälle wie Tsakonisch sollen als Varianten mit Variantenumschalter angelegt werden, Version 1.8.5.
Quellen: Quelltext auf dem Branch `feature/aramaeisch-zypern-1-8-1` (gelesen am 2026-11-29): `src/35d-tsakonian.js`, `src/47c-tsakonian-register.js`, `src/35c-ottoman.js`, `src/35e-jawi-pegon.js`, `src/29b-arebica.js`, `src/29c-kitab.js`, `src/35m-xiaoerjing.js`, `src/00-cyrillic-basis.js`, `src/33a-cyrillic-v65.js`, `src/25-near-east.js`, `src/30-historic-europe.js`, `src/35-scriptgroups.js`, `src/34-regions.js`, `src/47l-variants.js`, `script.js` (am Ende abgeschnitten). Nicht gelesen: der Rest von `script.js`, `tests/golden.json`, der Erzeuger der Golden-Datei, `src/43-keysof.js`, `src/47m-register-v180.js`, `convertPerso`, die Gruppenansicht der Sprachauswahl.

## Mechanismus (vorhanden seit 1.8.0)

`src/47l-variants.js`: Ein Schema nennt `variantTitle` und `variants [{ key, label }, ...]`. Der erste Eintrag ist der Standard. `convOptions(id, vowels, variantKey)` gibt `opts.variant` nur weiter, wenn die Auswahl nicht der Standard ist. Der Konverter erhält `opts` als vierten Parameter.

Muster `xej` (`src/35m-xiaoerjing.js`): `variantTitle: "Schreibung von q und j"`, `variants` mit „Moschee-System (Standard)“ und „Linxia“; `convertXej(text, opts)` wählt die Tabelle nach `opts.variant`. Alle Varianten haben dieselbe Schrift.

Befund aus `script.js` (gelesen am 2026-11-29): `rtl`, Sprach-Attribut (`LANG_TAG`), Karte (Regeltabelle und Eingabetasten), Beispiele und Hinweise kommen je Kennung, nicht je Variante. Die Auswahl der Variante ruft nur `update()` auf. Gespeichert werden `translit.lang` und `translit.variant.<id>` im `localStorage`.

## Entscheidungen

| Nr. | Frage | Antwort oder Vorschlag | Status | Datum |
|-----|-------|------------------------|--------|-------|
| D1 | Tsakonisch | Variante: ein Eintrag „Tsakonisch“ mit den Varianten „Digraphen“ (Standard, Annahme) und „Costakis“. Folge aus D7: `tsa` und `tsc` bleiben als Schemata bestehen, `tsc` erscheint nicht mehr einzeln in der Liste | bestätigt (Variante); Umsetzung nach D7 und Standard zur Bestätigung | 2026-11-29 |
| D2 | Gespeicherte oder verlinkte alte Kennungen | Nur `sr` und `bs` entfallen als Kennungen (siehe D8); `tsc`, `otm`, `pegs`, `bsar`, `bear` bleiben bestehen. Zu prüfen: `sr`, `bs` in `script.js`, `index.html`, `sw.js`, `README.md`, Tests; gespeicherte Auswahl auf `bsc` abbilden | Entwurf, Frage D2 | 2026-11-29 |
| D3 | Tests und `tests/golden.json` | Die Zeilen von `sr` und `bs` werden durch `bsc` ersetzt (absichtliche Änderung, `git diff --numstat` prüfen, in `CHANGES.md` vermerken); die übrigen Zeilen bleiben, weil die Schemata bestehen bleiben | Entwurf, Frage D3 | 2026-11-29 |
| D4 | Weitere Fälle | Varianten: `ota` und `otm`; `pegj` und `pegs`; `bsar` als Variante von `bsc`; `bear` als Variante von `be`. Getrennt bleiben `run`, `run2`, `fuh`, `ar`, `arn`, `jawi` | bestätigt (Nutzer); `ar`/`arn`, `run`-Gruppe Annahme | 2026-11-29 |
| D5 | Hinweistexte | ein Hinweis je Eintrag der Liste (höchstens 450 Zeichen), Varianten darin benannt | Entwurf, Frage D5 | 2026-11-29 |
| D6 | Verhältnis zu Version 1.8.2 | Tabelle 1 gilt für 1.8.5; neue Kandidaten aus den Prüfrunden kommen in `TODO.md` und werden zu Beginn von 1.8.5 entschieden | Entwurf, Frage D6 | 2026-11-29 |
| D7 | Varianten mit Wechsel der Schrift | Option (d): Die Oberfläche zeigt einen Eintrag mit Variantenumschalter; jede Variante verweist auf ein vorhandenes Schema, das intern bestehen bleibt. Gilt für alle Fälle aus D4 | bestätigt | 2026-11-29 |
| D8 | Serbisch, Bosnisch, Arebica | `sr` und `bs` werden durch ein Schema `bsc` ersetzt (Beschriftung „Bosnisch, Serbisch, Kroatisch“, Kürzel BSC), Karte von `sr` (mit `bs` identisch), Sprach-Attribut `sr-Cyrl`; `bsar` ist Variante von `bsc`. Hinweis nennt, dass kyrillisches Kroatisch nicht amtlich ist (Entwurf). `cnr` bleibt getrennt (Annahme) | bestätigt (Nutzer: Ersatz beider, `sr-Cyrl`, Beschriftung) | 2026-11-29 |
| D9 | Pegon und Jawi | getrennt: ein Eintrag „Pegon“ mit den Varianten Javanisch (Standard, Annahme; `pegj`) und Sundanesisch (`pegs`); `jawi` bleibt ein eigener Eintrag | bestätigt (getrennt); Standard Annahme | 2026-11-29 |
| D10 | Umsetzung von D7 (Entwurf) | Schema mit `variantTitle` und `variants [{ key, label, scheme }]`, versteckte Kindschemata (Merkmal zum Beispiel `variantOf`); Änderungen in Liste, Beispiel-Chips, Gruppenansicht, Umschalter, Vollständigkeitstest; siehe unten | Entwurf, Frage D10 | 2026-11-29 |

## Regel für die Einordnung (Vorschlag)

Eine Variante liegt vor, wenn dieselbe Sprache oder dieselbe Schriftfamilie mit abweichender Zeichenwahl, abweichenden Teilregeln oder abweichender Schrift ausgegeben wird (Arebica, Kitab). Ein eigenes Schema bleibt, wenn Sprache, Schrift und Eingabesystematik zugleich verschieden sind. Der Nutzer hat die Regel durch seine Antworten in D4, D8 und D9 weiter gefasst als der erste Entwurf.

## Tabelle 1: Kandidaten (am Quelltext geprüft, soweit angegeben)

| Eintrag der Liste | Varianten (Schema) | Unterschied im Code | Entscheidung |
|-------------------|--------------------|---------------------|--------------|
| Tsakonisch | Digraphen (`tsa`), Costakis (`tsc`) | gleicher Typ `tsakonian`, gleiche Basis `SCHEMES.el.map`; `TSA_DIGRAPH` gegen `TSA_COSTAKIS` | Variante (bestätigt) |
| Ottomanisch | Umschrift (`ota`), modernes Türkisch (`otm`) | gleicher Typ `ottoman`, gleiche Zeichenkarte; `otm` setzt `modern` (Auslautvokale als ه oder ي) | Variante (bestätigt) |
| Pegon | Javanisch (`pegj`), Sundanesisch (`pegs`) | gleicher Typ `jawipegon`, gleiche Wortfunktion `pegonWord(w, id)`, eigene Konsonantenkarten in `JP_DEF` | Variante (bestätigt) |
| Jawi | – (`jawi`) | gleicher Typ, eigene Wortfunktion `jawiWord` und Ausnahmen (`JW_EXC`), Malaiisch | getrennt (bestätigt) |
| Bosnisch, Serbisch, Kroatisch (BSC) | Kyrillisch (`bsc`), Arebica (`bsar`) | `sr` und `bs` haben dieselbe Karte (nur die Beschriftung unterscheidet sich); `bsar` (`src/29b-arebica.js`): Typ `perso`, `PERSO.bsar`, Eingabe lateinisch (č, š, đ), `rtl:true`, Sprach-Attribut `bs-Arab` | Variante (bestätigt), `bsc` ersetzt `sr` und `bs` |
| Belarussisch | Kyrillisch (`be`), Kitab (`bear`) | `bear` (`src/29c-kitab.js`): Typ `kitab`, Eingabe in der Łacinka, `rtl:true`, Sprach-Attribut `be-Arab`; `be` hat eine eigene Eingabekarte (`src/00-cyrillic-basis.js`) | Variante (bestätigt) |
| Runen | `run`, `run2`, `fuh` | drei Zeichenkarten, kein gemeinsamer Konverter | getrennt (Annahme) |
| Arabisch | `ar`, `arn` | `ar` Typ `cmap` (Buckwalter), `arn` laut `TODO.md` eigene Eingabesystematik (nicht gelesen) | getrennt (Annahme) |

## Fragen mit Empfehlung

- **D1 Tsakonisch:** Variante bestätigt. Mit D7 (d) bleiben `tsa` und `tsc` als Schemata bestehen. Offen: ob „Digraphen“ der Standard ist (Annahme, erster Eintrag).
- **D2 Alte Kennungen:** Nur `sr` und `bs` entfallen. Lokal prüfen, ob die Kennungen in `script.js`, `index.html`, `sw.js`, `README.md` oder Tests vorkommen. Gespeicherte Auswahl (`translit.lang`) wird auf `bsc` abgebildet. Offen: Ob `script.js` eine unbekannte Kennung selbst abfängt (die Zeile `lang.value = SCHEMES[savedLang] ? ...` ist abgeschnitten).
- **D3 Tests:** Golden-Zeilen von `sr` und `bs` werden durch `bsc` ersetzt. Nicht gelesen: der Golden-Erzeuger. Die Eingabe-Ausgabe-Fälle von `bsc` bleiben als feste Tests erhalten.
- **D4 Weitere Fälle:** bestätigt (Tabelle 1). Standardvarianten: bei Ottomanisch „Umschrift“ (Annahme), bei Pegon Javanisch (Annahme), bei `bsc` und `be` die kyrillische Schrift (Annahme).
- **D5 Hinweistexte:** ein Hinweis je Eintrag mit den Varianten. Die Hinweise von `ota`, `otm`, `pegj` und `bear` stehen laut `TODO.md` unter den 20 Hinweisen über 450 Zeichen; zusammengeführt könnten sie unter die Grenze kommen. Kennzeichnung „Nicht von Muttersprachlern geprüft.“ als letzter Satz, wo zutreffend. Jede Variante braucht weiter ihr eigenes Beispiel (`EXAMPLE_TEXTS` je Kennung).
- **D6 Verhältnis zu 1.8.2:** Tabelle 1 gilt für 1.8.5. Weitere Kandidaten aus den Prüfrunden kommen in `TODO.md`.
- **D7 (d) verlinkte Schemata:** bestätigt. Vorteile: Karte, Regeltabelle, Tasten, `rtl`, Sprach-Attribut, Beispiele, Hinweise, Konverter, Golden-Zeilen und gespeicherte Auswahl bleiben je Kennung erhalten. Nachteil: Intern bleiben die Schemata bestehen; die Schriftenzahl in `README.md`, `index.html` und `manifest.webmanifest` zählt dann Einträge der Liste (Annahme).
- **D8 bsc:** bestätigt (siehe Tabelle). Offen: Hinweistext zu kyrillischem Kroatisch (Entwurf), Zuordnung von `cnr` (Annahme: getrennt).
- **D9 Pegon:** bestätigt (siehe Tabelle). Offen: Kennung des Eintrags in der Liste (Vorschlag: `pegj` als Elternschema mit Beschriftung „Pegon“).
- **D10 Umsetzung von D7:** Vorschlag: Ein Elternschema trägt `variantTitle` und `variants [{ key, label, scheme }]`; die Kindschemata (`tsc`, `otm`, `pegs`, `bsar`, `bear`) tragen ein Merkmal (zum Beispiel `variantOf`) und fehlen in Liste (`buildSelect`), Beispiel-Chips (`renderExamples`) und Gruppenansicht. Die Wahl einer Variante setzt `lang.value` auf das verlinkte Schema; die Auswahl wird weiter je Kennung gespeichert. Offen: wie die Gruppenansicht (`SCRIPTGROUPS`) die Varianten zeigt (zum Beispiel `bsar` unter „Arabische Schrift“ und „Kyrillisch“), wie der Vollständigkeitstest `variantOf` behandelt, wie sich das Beispiel-Chip auf Varianten verhält und welche Teile von `script.js`, `47l-variants.js` und `worker.js` betroffen sind (nicht gelesen).

## Folgen (Annahme)

- Es entfallen als eigene Einträge der Liste: `tsc`, `otm`, `pegs`, `bsar`, `bear` und eines von `sr`/`bs` (beide werden durch `bsc` ersetzt). Die Schriftenzahl in `README.md`, `index.html` und `manifest.webmanifest` sinkt dann um sechs (Annahme: Die Zahl zählt Einträge der Liste; 208 nach 1.8.0, 210 nach 1.8.1, also 204).
- Die Vollständigkeitsprüfung von `npm test` (Region, Schriftgruppe, Beispiele, Hinweise je Schema) muss für `variantOf` und für `bsc` angepasst werden. `LANG_TAG` bekommt `bsc` = `sr-Cyrl` und verliert `sr` und `bs`.

## Offene Punkte

- Fragen D2, D3, D5, D6 und D10 beantworten; Standardvarianten bestätigen.
- Lokal prüfen (D2): Vorkommen von `sr` und `bs` in `script.js`, `index.html`, `sw.js`, `README.md` und `tests/`.
- Lesen: der Rest von `script.js`, `src/43-keysof.js`, `src/47m-register-v180.js`, die Gruppenansicht der Sprachauswahl, `worker.js`, Golden-Erzeuger unter `tests/`, `convertPerso`.
- Zuordnungen nicht von Muttersprachlern geprüft.
