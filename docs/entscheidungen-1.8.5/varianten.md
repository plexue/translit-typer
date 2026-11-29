# Varianten-Schalter für Bestandsschriften, Entscheidungen Version 1.8.5

Stand: 2026-11-29. Status: Entwurf, Fragen D1 bis D6 offen.
Auftrag des Nutzers (2026-11-29): Fälle wie Tsakonisch sollen als Varianten mit Variantenumschalter angelegt werden, Version 1.8.5.
Quellen: Quelltext auf dem Branch `feature/aramaeisch-zypern-1-8-1` (gelesen am 2026-11-29): `src/35d-tsakonian.js`, `src/47c-tsakonian-register.js`, `src/35c-ottoman.js`, `src/35e-jawi-pegon.js`, `src/25-near-east.js`, `src/30-historic-europe.js`, `src/35-scriptgroups.js`, `src/34-regions.js`, `src/47l-variants.js`. Nicht gelesen: `script.js`, `tests/golden.json`, der Erzeuger der Golden-Datei, `src/43-keysof.js`, `src/35m-xiaoerjing.js` (Muster der vorhandenen Varianten), `src/47m-register-v180.js`.

## Mechanismus (vorhanden seit 1.8.0)

`src/47l-variants.js`: Ein Schema nennt `variantTitle` und `variants [{ key, label }, ...]`. Der erste Eintrag ist der Standard. `convOptions(id, vowels, variantKey)` gibt `opts.variant` nur weiter, wenn die Auswahl nicht der Standard ist. Der Konverter erhält `opts` als vierten Parameter (`CONVERTERS.<typ> = (t, id, sc, opts) => ...`).

## Entscheidungen

| Nr. | Frage | Empfehlung | Status | Datum |
|-----|-------|-----------|--------|-------|
| D1 | Zielstruktur Tsakonisch | ein Schema `tsa` (Beschriftung „Tsakonisch“) mit den Varianten „Digraphen“ (Standard) und „Costakis“; `tsc` entfällt | Entwurf, Frage D1 | 2026-11-29 |
| D2 | Gespeicherte oder verlinkte Kennung `tsc` | zuerst prüfen; falls vorhanden, `tsc` beim Laden auf `tsa` mit Variante „Costakis“ abbilden | Entwurf, Frage D2 | 2026-11-29 |
| D3 | Tests und `tests/golden.json` | Zeilen von `tsc` ersetzen durch feste Tests für die Variante; absichtliche Löschung nur dieser Zeilen, in `CHANGES.md` vermerken | Entwurf, Frage D3 | 2026-11-29 |
| D4 | Weitere Fälle | nur `ota` und `otm` zusätzlich als Variante (siehe Tabelle 1) | Entwurf, Frage D4 | 2026-11-29 |
| D5 | Hinweistexte | ein Hinweis je Schema (höchstens 450 Zeichen), Varianten darin benannt | Entwurf, Frage D5 | 2026-11-29 |
| D6 | Verhältnis zu Version 1.8.2 | Tabelle 1 gilt für 1.8.5; neue Kandidaten aus den Prüfrunden kommen in `TODO.md` und werden zu Beginn von 1.8.5 entschieden | Entwurf, Frage D6 | 2026-11-29 |

## Regel für die Einordnung (Vorschlag)

Eine Variante liegt vor, wenn Sprache und Schrift gleich sind und die Eingabe gleich bleibt oder nur in Teilregeln abweicht (gleicher Konverter, abweichende Zeichenwahl oder abweichender Schalter). Ein eigenes Schema bleibt, wenn die Sprache, die Schrift oder die Eingabesystematik verschieden ist.

## Tabelle 1: Kandidaten (am Quelltext geprüft, soweit angegeben)

| Schemata | Gleiche Sprache und Schrift? | Unterschied im Code | Vorschlag |
|----------|------------------------------|---------------------|-----------|
| `tsa`, `tsc` | ja (Tsakonisch, griechische Schrift) | gleicher Typ `tsakonian`, gleiche Basis `SCHEMES.el.map`; `tsa` mit Digraphen (`TSA_DIGRAPH`), `tsc` mit Kombinationszeichen nach Costakis (`TSA_COSTAKIS`) | Variante |
| `ota`, `otm` | ja (Osmanisch-Türkisch, arabische Schrift) | gleicher Typ `ottoman`, gleiche Zeichenkarte; `otm` setzt `modern`, dann stehen Auslautvokale als ه oder ي (`otWord`) | Variante |
| `pegj`, `pegs` | nein (Javanisch und Sundanesisch) | gleicher Typ `jawipegon`, aber eigene Konsonantenkarten (zum Beispiel `p` = ڤ bei `pegj`, ف bei `pegs`) | getrennt lassen |
| `jawi`, `pegj`, `pegs` | nein (Malaiisch, Javanisch, Sundanesisch) | gleicher Typ, eigene Wörterregeln (`jawiWord`, `pegonWord`) | getrennt lassen |
| `run`, `run2`, `fuh` | nein (drei verschiedene Runenreihen) | eigene Zeichenkarten, kein gemeinsamer Konverter | getrennt lassen |
| `ar`, `arn` | gleiche Sprache (Arabisch), aber andere Eingabesystematik (Buckwalter gegen DIN 31635 und Arabizi) | `ar` Typ `cmap`, `arn` laut `TODO.md` eigener Konverter (nicht gelesen) | getrennt lassen (Annahme) |
| `bsar`, `bear` | nein (Bosnisch und Belarussisch) laut `TODO.md` | nicht gelesen | getrennt lassen (Annahme) |

## Fragen mit Empfehlung

- **D1 Zielstruktur:** Empfehlung: ein Schema `tsa` mit `variantTitle` (zum Beispiel „Schreibweise“) und `variants [{ key:'digraph', label:'Digraphen' }, { key:'costakis', label:'Costakis' }]`. Der Konverter wählt bei `opts.variant === 'costakis'` die Karte `TSA_COSTAKIS`. Alternative: `tsc` bleibt als eigenes Schema stehen (dann keine Variante). Offen: Ob `convertGeneric` die Schlüssel je Variante neu bildet (`keysOf[id]` stammt aus `src/43-keysof.js`, nicht gelesen).
- **D2 Kennung `tsc`:** Empfehlung: lokal prüfen, ob `tsc` in `script.js`, `index.html`, `sw.js`, `README.md` oder Tests vorkommt. Wenn eine gespeicherte Auswahl besteht, wird `tsc` beim Laden auf `tsa` mit Variante „Costakis“ abgebildet. Alternative: nicht abbilden, die Auswahl fällt auf den Standard zurück.
- **D3 Tests:** Empfehlung: Die Eingabe-Ausgabe-Fälle von `tsc` bleiben als feste Tests für die Variante erhalten. Ob die Golden-Datei Varianten abdeckt, ist nicht gelesen. Löschen die Zeilen von `tsc` in `tests/golden.json`, ist das eine absichtliche Änderung; danach `git diff --numstat` prüfen und in `CHANGES.md` vermerken.
- **D4 Weitere Fälle:** Empfehlung: neben Tsakonisch nur `ota` und `otm`. Die übrigen Kandidaten bleiben getrennt (Tabelle 1). Für Ottomanisch wäre der Standard „Umschrift“ (`ota`), die Variante „modernes Türkisch“ (`otm`).
- **D5 Hinweistexte:** Empfehlung: ein Hinweis je Schema mit den Varianten. Die Hinweise von `ota` und `otm` stehen laut `TODO.md` unter den 20 Hinweisen über 450 Zeichen; zusammengeführt könnte das Schema unter die Grenze kommen. Kennzeichnung „Nicht von Muttersprachlern geprüft.“ als letzter Satz, wo zutreffend.
- **D6 Verhältnis zu 1.8.2:** Empfehlung: Tabelle 1 gilt für 1.8.5. Weitere Kandidaten, die in den Prüfrunden auffallen, werden in `TODO.md` eingetragen und zu Beginn von 1.8.5 entschieden.

## Offene Punkte

- Fragen D1 bis D6 beantworten.
- Lokal prüfen (D2): Vorkommen von `tsc`, `ota`, `otm` in `script.js`, `index.html`, `sw.js`, `README.md` und `tests/`.
- Lesen: `src/35m-xiaoerjing.js` (Muster der Variante), `src/43-keysof.js`, `src/47m-register-v180.js`, Golden-Erzeuger unter `tests/`.
- Zuordnungen der neuen Schemata nicht von Muttersprachlern geprüft.
