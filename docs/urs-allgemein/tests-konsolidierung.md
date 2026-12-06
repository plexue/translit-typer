# Tests konsolidieren und aufräumen

Stand: 2026-12-06 | Status: Entwurf

## Kopf

Ziel: Die Tests in `tests/` zusammenfassen und vereinheitlichen, ohne Abdeckung zu verlieren. Geltungsbereich: `tests/` auf `main` ab Commit `b16a385`. Offene Fragen stehen in `tests-konsolidierung-fragen.md`.

## Ist-Stand (2026-12-06, Status: bestätigt durch Messung)

- 52 Testdateien (`*.test.js`), dazu `tests/_helpers.js` und `tests/golden.json`.
- Basislinie auf `main` `b16a385`: 332 Tests, 332 bestanden, 0 fehlgeschlagen, 0 übersprungen, 4725 ms. Gemessen lokal mit `npm test` (`node --test tests/`), Node v26.14.0.
- Nach PR #287 (Merge `54bf9afcfb2e`): 349 Tests, 349 bestanden, 0 fehlgeschlagen. Gemessen lokal mit `npm test` auf Branch `technik/tests-konsolidierung` (Commit `a8d13725cab3`), nicht auf `main`.
- Der UI-Smoketest braucht 2690 ms der 4725 ms.
- `core.test.js` gibt trotz Unterdrückungsversuch "Bus-Handler für x: Error: boom" mit Stacktrace aus (Ursache nicht untersucht).
- `tests/golden.json`: 212 Schemata, je 8 Zeilen (3 Beispiele und 5 `PROBES`), deckungsgleich mit den 212 Schemata der Engine (gemessen 2026-12-06 auf `b16a385`).

## Befunde (2026-12-06, Status: Annahme, gelesen aus den Testdateien)

- B1: 26 Schriftdateien prüfen Region, Schriftgruppe, `group`, `rtl` und die Beispielzahl einzeln. Global prüfen `schemes.test.js` und ein Test in `south_asia.test.js` Teile davon.
- B2: In 27 Dateien steht ein Test "jeder Eintrag der Eingabetabelle allein getippt", jeweils mit eigener Ausnahmeliste. Feste Größen (z. B. Batak 45, Newa 77, Xiao'erjing 400) sind fest eingetragen. Gelesen 2026-12-06 auf `main` `54bf9afcfb2e`: 27 Dateien bestätigt. Formen: A einfach (13 Schemata), B mit Überspringen, Filter, Sollwert oder NFC (11 Schemata plus 26 IDs in `property.test.js`), C mit Funktion (`kkar`, `ugar`, `xs`, `ota`, `otm`, `hung`, `osge`), D nach Reihenfolge (`armi`).
- B3: Die Hinweisgrenze liegt bei 450, 460 oder 700 Zeichen. Der Satz "Nicht von Muttersprachlern geprüft" wird in 12 Dateien einzeln geprüft.
- B4: Geteilte Themen: `hungarian` und `hungarian-extra`, `notes` und `notes-short`, `kca-font` und `svan-font`, Layoutprüfungen in `rules` und `ui-smoke`.
- B5: `cnr`, `sr`, `bs` und `mk` haben dasselbe Regelwerk in vier Kopien (`montenegrinisch.test.js`, `serbisch-makedonisch.test.js`). Die Blöcke von `sr` und `bs` sind zeichengleich.
- B6: `PROBES` steht doppelt (`tools/make-golden.js` und `tests/schemes.test.js`). `golden.json` wird ohne Optionen (`vowels`, `variant`) erzeugt.
- B7: Hilfsfunktionen (`check`, `cps`, Codepunkt-Helfer) sind je Datei neu definiert. `_helpers.js` enthält nur `dir` und `latest`.
- B8: `arebica` und `kitab` nutzen `node:assert` statt `node:assert/strict` und die Funktion `convert(text, id)`.
- B9: Dateinamen folgen weder durchgehend der Schema-ID noch einer Schreibweise (`rejang_lontara`, `south_asia` mit Unterstrich).
- B10: Zeichenschreibweise uneinheitlich (`\uXXXX` und Klartext gemischt).
- B11: `golden.json` enthält für alle 212 Schemata genau 8 Zeilen. Der Test vergleicht nach Position. Mit anderer Beispielzahl träfen die Zeilen nicht mehr zusammen (nicht ausprobiert). Die Beispielzahl 3 ist damit indirekt abgesichert, zusätzlich zu den Einzelprüfungen aus B1.
- B12: Bei `hung` (59 Schlüssel, 48 Buchstaben), `osge` (44 gegen 36) und `shaw` (51 gegen 48) unterscheiden sich Schlüsselzahl und Buchstabenzahl durch Digraphe und Aliasse. Die Tests von `osge` und `shaw` prüfen die Buchstaben gegen den ganzen Unicode-Block. `hung` prüft nur gegen Spannen von je 51 Codepunkten bei 48 Buchstaben (Schlüsselzahlen gemessen 2026-12-06 auf `b16a385`).
- B13: `todhri.test.js` prüft zusätzlich `new Set(Object.values(map)).size === 52` (Zahl verschiedener Zeichen). E4 hat nur die Schlüsselzahl 57 erfasst. Siehe Frage 11.
- B14: Doppelt geprüft sind `evn` (in `property.test.js` und `makron-evn-eve.test.js`) und `mol` (zweimal in `property.test.js`).

## Entwurf Phasen (Status: Entwurf)

1. Hilfen und Stil: gemeinsame Hilfen nach `_helpers.js`, einheitlich `assert/strict`. Kein Verhaltenswechsel.
2. Zentrale Standardprüfungen: Tabelle je Schema-ID (Region, Gruppe, `rtl`, Beispielzahl, Hinweisgrenze) und ein generischer Eingabetabellentest mit zentraler Ausnahmeliste. Einzelblöcke entfallen erst, wenn der zentrale Test dieselben Fälle fängt. Dazu ein gemeinsamer Fall-Katalog für `cnr`, `sr`, `bs` und `mk`.
3. Zusammenlegen: `hungarian` mit `hungarian-extra`, `notes` mit `notes-short`, `kca-font` mit `svan-font`, statische Layoutprüfungen in einer Datei.
4. Benennung vereinheitlichen. Vorher Verweissuche in README.md, NOTICE.md, CHANGES.md, Code und Tests.

Regel für alle Phasen: Die Zahl der Testfälle sinkt nur durch bewusst entfernte Duplikate und wird vor und nach jedem PR gemessen.

## Entscheidungen

| Nr. | Frage | Antwort | Status | Datum |
|-----|-------|---------|--------|-------|
| E1 | Gilt die ASCII-Regel in `tests/`? | Nein. `tests/` und `tools/` sind ausgenommen (`urs-ascii-test.md`). Klartext in Testdateien ist zulässig. | bestätigt (Nutzer, 2026-12-02, aus der Quelle übernommen) | 2026-12-06 |
| E2 | Gibt es eine Benennungsregel für Testdateien? | Keine gefunden. `urs-benennung.md` und `urs-dateien.md` betreffen `docs/`. | Annahme (nach Lesen beider Dateien) | 2026-12-06 |
| E3 | Wie wird konsolidiert? | Vier Phasen wie oben. | Entwurf | 2026-12-06 |
| E4 | Wie werden die festen Tabellengrößen geführt (z. B. Batak 45, Xiao'erjing 400)? | Zentrale Tabelle `tests/tabellengroessen.test.js` (Schema-ID zu Schlüsselzahl von `map`, bei `hung` und `osge` auch `upper`), ein Test je Schema, keine Zahl im Titel (Weg 1). Aufgenommen sind die 13 Schemata mit Tabellengröße im Test (`bbc` 45, `shi` 44, `ks` 57, `kkar` 43, `lep` 52, `new` 77, `otk` 60, `sw` 52, `todr` 57, `ugar` 36, `xej` 400, `armi` 22, `cprt` 55) und zusätzlich `hung` 59 (`upper` 59), `osge` 44 (`upper` 44), `shaw` 51 und `xs` 180 (exakt statt Untergrenze). Die Prüfungen gegen den Unicode-Block bleiben in den Dateien von `osge`, `shaw` und `hung`. | bestätigt (Nutzer, 2026-12-06: Option 2 und Auftrag "Schreibe den Code für Weg 1") | 2026-12-06 |
| E5 | Wie wird der Eingabetabellentest zentralisiert? | Neutrale Variante: `tests/eingabetabelle.test.js`, ein Test je Schema-ID, Konfiguration je ID mit `skip`, `filter`, `want`, `nfc` (Felder Entwurf). Aufgenommen: Gruppe A und B (24 Schemata) und die 26 IDs aus `property.test.js`; bei `evn` und `mol` gilt die strengere Fassung ohne Überspringen. In den Dateien bleiben Gruppe C (`kkar`, `ugar`, `xs`, `ota`, `otm`, `hung`, `osge`) und D (`armi`); aus `lepcha` bleibt die zweite Prüfung (`k + "a"`), aus `newa` die Prüfung der Werte gegen den Unicode-Block. Einzelblöcke entfallen erst, wenn der zentrale Test dieselben Fälle fängt (Wirksamkeitstest). | bestätigt (Nutzer, 2026-12-06: neutrale Variante, Gruppe C und D bleiben); Felder Entwurf | 2026-12-06 |

## Noch zu lesende Quellen

- `docs/urs-allgemein/projektanweisung-neu.md`
- `tools/build-engine.js`
- README.md, NOTICE.md und CHANGES.md
- `tests/golden.json`: Struktur gemessen, Zeilen ab `glag` nicht gelesen
- In der Sitzung vom 2026-12-06 nicht gelesen: `core`, `rules`, `schemes`, `ui-smoke`, `variants`, `vowels`, `trenner-plus`, `notes`, `notes-short`, `kca-font`, `svan-font`, `ascii` (je `.test.js`)

## Offene Punkte

Siehe `tests-konsolidierung-fragen.md`.
