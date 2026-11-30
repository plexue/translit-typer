# Schemata auftrennen, Entscheidungen

Stand: 2026-11-30. Status: Entwurf; S1 bis S3 sind bestätigt, S4 und S5 sind Feststellungen aus dem gelesenen Stand.
Auftrag des Nutzers (2026-11-30): Griechisch stehe in der JS-Datei unter Kyrillisch; auf die Frage, ob nur Griechisch oder auch Georgisch und Armenisch herausgelöst werden sollen: „Griechisch, armenisch und georgisch, ja. Alle raus“. Danach: „Erstelle den Branch und führe die Änderung aus“.
Gelesen am 2026-11-30: `src/00-cyrillic-basis.js` (Blob `a8d28e27`, Stand `main`), `src/35-scriptgroups.js` (Blob `74799ff2`), `tools/build-engine.js` (Blob `129278ee`), `package.json`, `TODO.md`. Nicht gelesen: `index.html`, `sw.js`, `README.md`, `NOTICE.md`, `tests/` (außer der Dateiliste), `src/34-regions.js`.

## Entscheidungen

| Nr. | Frage | Antwort | Status | Datum |
|-----|-------|---------|--------|-------|
| S1 | Welche Schemata verlassen `src/00-cyrillic-basis.js`? | `el` (Neugriechisch), `ka` (Georgisch, Mchedruli) und `hy` (Armenisch, phonetisch). Die Datei enthält danach nur noch kyrillische Schemata (`ru`, `be`, `uk`, `bg`, `sr`, `mk`, `uz`, `ky`, `tg`, `mn`, `tt`) | bestätigt | 2026-11-30 |
| S2 | Wohin kommen sie? | `src/00a-greek.js` (`el`) und `src/00b-kartvelian-armenian.js` (`ka`, `hy`), je mit `Object.assign(SCHEMES, {...})`. Der Inhalt der Einträge bleibt wörtlich; neu sind nur ein Kopfkommentar und der Umschlag. Die Namen passen zum Muster `^\d+[a-z]?-.*\.js$` in `tools/build-engine.js` und werden nach `00-cyrillic-basis.js` und vor `01-indic.js` eingebunden | bestätigt (Zustimmung zum gezeigten Push) | 2026-11-30 |
| S3 | Wird `engine.js` im selben Commit geändert? | Nein. `engine.js` entsteht durch `npm run build` und wird lokal vom Nutzer gebaut und eingecheckt; bis dahin schlägt `npm run check` fehl | bestätigt (so dargestellt, Zustimmung zum Push) | 2026-11-30 |
| S4 | Ändert sich die Anzeigegruppe? | Nein. In `src/35-scriptgroups.js` stehen Griechisch (`el`) und Georgisch und Armenisch (`ka`, `xmf`, `sva`, `hy`) schon in eigenen Gruppen. Betroffen ist nur die Dateiorganisation. Die Reihenfolge der Schlüssel in `SCHEMES` bleibt gleich, weil `el`, `ka`, `hy` schon die letzten drei Einträge waren | Feststellung aus dem gelesenen Stand | 2026-11-30 |
| S5 | Zu welcher Version gehört der Punkt? | Offen | offen | 2026-11-30 |

## Umsetzung

- Branch `code-schemata-auftrennen`, Commit `4a7ca4fca5451892dd56b14b785fce6416d501fa`.
- Blob nach dem Push: `00-cyrillic-basis.js` `6a823454`, `00a-greek.js` `0eca3eeb`, `00b-kartvelian-armenian.js` `461a9480`. Größen laut Werkzeug: 2886, 721 und 984 Byte (vorher 4365 Byte in einer Datei).
- Ein Zeichenvergleich der neuen Dateien gegen `main` ist nicht erfolgt; nicht belegt.

## Offene Punkte

- Version und Plan-Datei für diesen Punkt festlegen (S5); der Punkt gehört dann in die `TODO-x.x.x.md`, nicht in diese Datei.
- `npm run build`, `npm run check` und `npm test` lokal ausführen; Ergebnis nicht belegt.
- Verweise auf `00-cyrillic-basis.js` in `index.html`, `sw.js`, `README.md`, `NOTICE.md`, `CHANGES.md` und `tests/` suchen; nicht gelesen.
- Zusammenspiel mit `TODO-1.8.2.md` (Runde 2: Griechisch, Entscheidungen L1 bis L17): Änderungen an `el` müssen danach in `src/00a-greek.js` erfolgen.
- `src/34-regions.js` (überschreibt das Feld `group`) auf Einträge für `el`, `ka`, `hy` prüfen; nicht gelesen.
