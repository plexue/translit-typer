# Varianten-Schalter für Bestandsschriften, Entscheidungen Version 1.8.5

Stand: 2026-11-29. Status: teilweise bestätigt. D1 und D4 sind vom Nutzer am 2026-11-29 beantwortet; D2, D3 und D5 bis D9 sind offen.
Auftrag des Nutzers (2026-11-29): Fälle wie Tsakonisch sollen als Varianten mit Variantenumschalter angelegt werden, Version 1.8.5.
Quellen: Quelltext auf dem Branch `feature/aramaeisch-zypern-1-8-1` (gelesen am 2026-11-29): `src/35d-tsakonian.js`, `src/47c-tsakonian-register.js`, `src/35c-ottoman.js`, `src/35e-jawi-pegon.js`, `src/29b-arebica.js`, `src/29c-kitab.js`, `src/35m-xiaoerjing.js`, `src/25-near-east.js`, `src/30-historic-europe.js`, `src/35-scriptgroups.js`, `src/34-regions.js`, `src/47l-variants.js`. Nicht gelesen: `script.js`, `tests/golden.json`, der Erzeuger der Golden-Datei, `src/43-keysof.js`, `src/47m-register-v180.js`, die Dateien von `bs` und `be`, der Konverter `convertPerso`.

## Mechanismus (vorhanden seit 1.8.0)

`src/47l-variants.js`: Ein Schema nennt `variantTitle` und `variants [{ key, label }, ...]`. Der erste Eintrag ist der Standard. `convOptions(id, vowels, variantKey)` gibt `opts.variant` nur weiter, wenn die Auswahl nicht der Standard ist. Der Konverter erhält `opts` als vierten Parameter.

Muster `xej` (`src/35m-xiaoerjing.js`): `variantTitle: "Schreibung von q und j"`, `variants` mit „Moschee-System (Standard)“ und „Linxia“; `convertXej(text, opts)` wählt die Tabelle nach `opts.variant`. Alle Varianten haben dieselbe Schrift: `rtl`, `group`, `label`, `type` und `noCase` stehen am Schema, nicht an der Variante.

## Entscheidungen

| Nr. | Frage | Vorschlag oder Antwort | Status | Datum |
|-----|-------|------------------------|--------|-------|
| D1 | Tsakonisch | Variante: ein Schema `tsa` mit den Varianten „Digraphen“ und „Costakis“, `tsc` entfällt. Standard „Digraphen“ (Annahme, erster Eintrag) | bestätigt (Variante); Standard Annahme | 2026-11-29 |
| D2 | Gespeicherte oder verlinkte alte Kennungen (`tsc`, `otm`, `pegs` oder `pegj`, `bsar`, `bear`) | zuerst prüfen; falls vorhanden, beim Laden auf das neue Schema mit Variante abbilden | Entwurf, Frage D2 | 2026-11-29 |
| D3 | Tests und `tests/golden.json` | Zeilen der entfallenden Kennungen ersetzen durch feste Tests für die Varianten; absichtliche Löschung nur dieser Zeilen, in `CHANGES.md` vermerken | Entwurf, Frage D3 | 2026-11-29 |
| D4 | Weitere Fälle | Varianten: `ota` und `otm`; `pegj` und `pegs`; `bsar` als Variante von `bs` (Bosnisch, Nutzer schrieb „BS/Serbisch“); `bear` als Variante von `be` (Belarussisch). Getrennt bleiben `run`, `run2`, `fuh`, `ar`, `arn`, `jawi` (siehe Tabelle 1) | bestätigt (Nutzer); `jawi` und `ar`/`arn` Annahme | 2026-11-29 |
| D5 | Hinweistexte | ein Hinweis je Schema (höchstens 450 Zeichen), Varianten darin benannt | Entwurf, Frage D5 | 2026-11-29 |
| D6 | Verhältnis zu Version 1.8.2 | Tabelle 1 gilt für 1.8.5; neue Kandidaten aus den Prüfrunden kommen in `TODO.md` und werden zu Beginn von 1.8.5 entschieden | Entwurf, Frage D6 | 2026-11-29 |
| D7 | Varianten mit Wechsel der Schrift (`bs` und `bsar`, `be` und `bear`) | Variante trägt eigene Eigenschaften (`rtl`, Schriftgruppe, Schriftart); Alternativen siehe unten | Entwurf, Frage D7 | 2026-11-29 |
| D8 | Zuordnung von `bsar` | nur zu `bs`; Serbisch (`sr`) bekommt keine Arabica-Variante | Entwurf, Frage D8 | 2026-11-29 |
| D9 | Pegon | ein Schema mit den Varianten Javanisch (Standard) und Sundanesisch; `jawi` bleibt getrennt | Entwurf, Frage D9 | 2026-11-29 |

## Regel für die Einordnung (Vorschlag)

Eine Variante liegt vor, wenn dasselbe Eingabesystem oder dieselbe Sprache oder dieselbe Schriftfamilie mit abweichender Zeichenwahl oder abweichenden Teilregeln ausgegeben wird. Ein eigenes Schema bleibt, wenn Sprache, Schrift und Eingabesystematik zugleich verschieden sind. Der Nutzer hat die Regel am 2026-11-29 durch seine Antworten in D4 weiter gefasst als der erste Entwurf (Javanisch und Sundanesisch, Bosnisch und Belarussisch in Arabica als Varianten).

## Tabelle 1: Kandidaten (am Quelltext geprüft, soweit angegeben)

| Schemata | Unterschied im Code | Entscheidung |
|----------|---------------------|--------------|
| `tsa`, `tsc` | gleicher Typ `tsakonian`, gleiche Basis `SCHEMES.el.map`; Digraphen (`TSA_DIGRAPH`) gegen Kombinationszeichen nach Costakis (`TSA_COSTAKIS`) | Variante (bestätigt) |
| `ota`, `otm` | gleicher Typ `ottoman`, gleiche Zeichenkarte; `otm` setzt `modern`, dann stehen Auslautvokale als ه oder ي (`otWord`) | Variante (bestätigt) |
| `pegj`, `pegs` | gleicher Typ `jawipegon`, gleiche Wortfunktion `pegonWord(w, id)`, eigene Konsonantenkarten in `JP_DEF` (zum Beispiel `pegj` p = ڤ und th, dh; `pegs` p = ف) | Variante (bestätigt) |
| `jawi` | gleicher Typ `jawipegon`, aber eigene Wortfunktion `jawiWord` und eigene Regeln (`JW_EXC`), Malaiisch | getrennt (Annahme, siehe D9) |
| `bs`, `bsar` | `bs` steht in `src/35-scriptgroups.js` unter „Kyrillisch“ (Datei nicht gelesen); `bsar` (`src/29b-arebica.js`) hat Typ `perso`, Tabelle `PERSO.bsar`, Eingabe in lateinischer Schreibung (č, š, đ), `rtl:true`, Gruppe „Arabische Schrift“ | Variante von `bs` (bestätigt, Details D7, D8) |
| `be`, `bear` | `be` steht unter „Kyrillisch“ (Datei nicht gelesen); `bear` (`src/29c-kitab.js`) hat Typ `kitab`, eigenen Konverter `convertKitab`, Eingabe in der Łacinka, `rtl:true`, Gruppe „Arabische Schrift“ | Variante von `be` (bestätigt, Details D7) |
| `run`, `run2`, `fuh` | drei Runenreihen mit eigenen Zeichenkarten, kein gemeinsamer Konverter | getrennt (Annahme) |
| `ar`, `arn` | `ar` Typ `cmap` (Buckwalter), `arn` laut `TODO.md` eigener Konverter und eigene Eingabesystematik (nicht gelesen) | getrennt (Annahme) |

## Fragen mit Empfehlung

- **D1 Tsakonisch (bestätigt als Variante):** ein Schema `tsa` mit `variantTitle` (zum Beispiel „Schreibweise“) und `variants` „Digraphen“ (Standard) und „Costakis“. Offen: Ob `convertGeneric` die Schlüssel je Variante neu bildet (`keysOf[id]` aus `src/43-keysof.js`, nicht gelesen).
- **D2 Alte Kennungen:** Lokal prüfen, ob `tsc`, `otm`, `pegs`, `pegj`, `bsar`, `bear` in `script.js`, `index.html`, `sw.js`, `README.md` oder Tests vorkommen. Empfehlung: gespeicherte Auswahl beim Laden auf das neue Schema mit passender Variante abbilden. Alternative: nicht abbilden, die Auswahl fällt auf den Standard zurück.
- **D3 Tests:** Die Eingabe-Ausgabe-Fälle der entfallenden Schemata bleiben als feste Tests der Varianten erhalten. Löschen die Golden-Zeilen, ist das eine absichtliche Änderung; danach `git diff --numstat` prüfen und in `CHANGES.md` vermerken. Nicht gelesen: ob der Golden-Erzeuger Varianten abdeckt.
- **D4 Weitere Fälle (bestätigt):** siehe Tabelle 1. Standardvarianten sind noch festzulegen: bei Ottomanisch „Umschrift“ (Annahme), bei Pegon siehe D9, bei `bs` und `be` die kyrillische Schrift (Annahme).
- **D5 Hinweistexte:** ein Hinweis je Schema mit den Varianten. Die Hinweise von `ota`, `otm`, `pegj` und `bear` stehen laut `TODO.md` unter den 20 Hinweisen über 450 Zeichen; zusammengeführt könnten sie unter die Grenze kommen. Kennzeichnung „Nicht von Muttersprachlern geprüft.“ als letzter Satz, wo zutreffend.
- **D6 Verhältnis zu 1.8.2:** Tabelle 1 gilt für 1.8.5. Weitere Kandidaten aus den Prüfrunden kommen in `TODO.md`.
- **D7 Wechsel der Schrift in der Variante:** Bei `bs` und `bsar` sowie `be` und `bear` ändert die Variante nicht nur die Zeichenwahl, sondern die Schrift (Kyrillisch gegen Arabisch). Der vorhandene Mechanismus kennt das nicht: `rtl`, `group`, `type`, `noCase`, die Schriftgruppe (`SCRIPT_OF`) und die Schriftart hängen am Schema. Empfehlung: Eine Variante darf eigene Werte für `rtl` und `type` (Konverter) tragen, und das Schema steht in beiden Schriftgruppen. Alternativen: (b) Das Schema bleibt in der Schriftgruppe der Standardvariante, nur `rtl` wechselt mit der Variante. (c) `bsar` und `bear` bleiben eigene Schemata und werden in der Oberfläche nur als verknüpfte Einträge gezeigt. Offen: wie `script.js` `rtl` und die Schriftgruppen verwendet (nicht gelesen).
- **D8 `bsar` zu `bs` oder auch Serbisch:** Der Nutzer schrieb „BS/Serbisch“. Empfehlung: `bsar` wird Variante von `bs` (Bosnisch). Serbisch (`sr`) bekommt keine Arabica-Variante, weil `PERSO.bsar` nach „Bosnisch in Arebica (Cauševićs Matufovica)“ benannt ist.
- **D9 Pegon:** Empfehlung: ein Schema (Kennung offen, zum Beispiel `peg`) mit den Varianten Javanisch (Standard, wie bisher zuerst) und Sundanesisch. `jawi` bleibt getrennt, weil es eine eigene Wortfunktion hat. Alternative: auch Jawi als dritte Variante.

## Folgen (Annahme)

- Es entfallen fünf Schemata als eigene Einträge: `tsc`, `otm`, `pegs` (oder `pegj`), `bsar`, `bear`. Die Schriftenzahl in `README.md`, `index.html` und `manifest.webmanifest` sinkt um fünf (Annahme: Die Zahl zählt Schemata; 208 nach 1.8.0, 210 nach 1.8.1).
- Die Vollständigkeitsprüfung von `npm test` (Region, Schriftgruppe, Beispiele, Hinweise je Schema) muss für die entfallenen Kennungen angepasst werden.

## Offene Punkte

- Fragen D2, D3 und D5 bis D9 beantworten.
- Lokal prüfen (D2): Vorkommen der alten Kennungen in `script.js`, `index.html`, `sw.js`, `README.md` und `tests/`.
- Lesen: `script.js` (Verwendung von `rtl`, Schriftgruppe und Varianten), `src/43-keysof.js`, `src/47m-register-v180.js`, die Dateien von `bs` und `be`, `convertPerso`, Golden-Erzeuger unter `tests/`.
- Zuordnungen nicht von Muttersprachlern geprüft.
