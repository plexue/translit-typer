# Schemata auftrennen, Entscheidungen

Stand: 2026-12-01. Status: Entwurf; S1 bis S3 und S5 sind bestätigt, S4 ist eine Feststellung aus dem gelesenen Stand.
Auftrag des Nutzers (2026-11-30): Griechisch stehe in der JS-Datei unter Kyrillisch; auf die Frage, ob nur Griechisch oder auch Georgisch und Armenisch herausgelöst werden sollen: „Griechisch, armenisch und georgisch, ja. Alle raus“. Danach: „Erstelle den Branch und führe die Änderung aus“. Zur Version (2026-11-30): „Trage Version 1.8.2 ein“; nach dem Verschieben aller offenen Punkte von 1.8.2 nach 1.8.3 auf `main` (2026-12-01): „1.8.3, Issue“.
Gelesen am 2026-11-30 und 2026-12-01: `src/00-cyrillic-basis.js` (Blob `a8d28e27`, Stand `main` vom 30.11.2026), `src/35-scriptgroups.js` (Blob `74799ff2`), `tools/build-engine.js` (Blob `129278ee`), `package.json`, `TODO.md`, `TODO-1.8.2.md` (Blob `666ccc45`, `main`), `TODO-1.8.3.md` (Blob `e1ac6f20`, Branch `code-schemata-auftrennen` nach dem Merge von `main`). Nicht gelesen: `index.html`, `sw.js`, `README.md`, `NOTICE.md`, `tests/` (außer der Dateiliste), `src/34-regions.js`.

## Entscheidungen

| Nr. | Frage | Antwort | Status | Datum |
|-----|-------|---------|--------|-------|
| S1 | Welche Schemata verlassen `src/00-cyrillic-basis.js`? | `el` (Neugriechisch), `ka` (Georgisch, Mchedruli) und `hy` (Armenisch, phonetisch). Die Datei enthält danach nur noch kyrillische Schemata (`ru`, `be`, `uk`, `bg`, `sr`, `mk`, `uz`, `ky`, `tg`, `mn`, `tt`) | bestätigt | 2026-11-30 |
| S2 | Wohin kommen sie? | `src/00a-greek.js` (`el`) und `src/00b-kartvelian-armenian.js` (`ka`, `hy`), je mit `Object.assign(SCHEMES, {...})`. Der Inhalt der Einträge bleibt wörtlich; neu sind nur ein Kopfkommentar und der Umschlag. Die Namen passen zum Muster `^\d+[a-z]?-.*\.js$` in `tools/build-engine.js` und werden nach `00-cyrillic-basis.js` und vor `01-indic.js` eingebunden | bestätigt (Zustimmung zum gezeigten Push) | 2026-11-30 |
| S3 | Wird `engine.js` im selben Commit geändert? | Nein. `engine.js` entsteht durch `npm run build` und wird lokal vom Nutzer gebaut und eingecheckt; bis dahin schlägt `npm run check` fehl | bestätigt (so dargestellt, Zustimmung zum Push) | 2026-11-30 |
| S4 | Ändert sich die Anzeigegruppe? | Nein. In `src/35-scriptgroups.js` stehen Griechisch (`el`) und Georgisch und Armenisch (`ka`, `xmf`, `sva`, `hy`) schon in eigenen Gruppen. Betroffen ist nur die Dateiorganisation. Die Reihenfolge der Schlüssel in `SCHEMES` bleibt gleich, weil `el`, `ka`, `hy` schon die letzten drei Einträge waren | Feststellung aus dem gelesenen Stand | 2026-11-30 |
| S5 | Zu welcher Version gehört der Punkt? | Version 1.8.3 (zuerst 1.8.2 genannt; seit dem 01.12.2026 liegen alle offenen Punkte von 1.8.2 in 1.8.3). Der offene Punkt ist das Issue #89 (Meilenstein 1.8.3); die Verweiszeile steht in `TODO-1.8.3.md` | bestätigt | 2026-12-01 |

## Umsetzung

- Branch `code-schemata-auftrennen`, Commit `4a7ca4fca5451892dd56b14b785fce6416d501fa`; `engine.js` neu gebaut im Commit `2f07658b6ca4ef49498609f26637bb07631470fa` (9 Einfügungen und 3 Löschungen). Pull Request #88.
- Blob nach dem ersten Push: `00-cyrillic-basis.js` `6a823454`, `00a-greek.js` `0eca3eeb`, `00b-kartvelian-armenian.js` `461a9480`. Größen laut Werkzeug: 2886, 721 und 984 Byte (vorher 4365 Byte in einer Datei).
- `npm test` laut Nutzer: 256 von 256 bestanden (auch nach dem Merge von `main`).
- Ein Zeichenvergleich der neuen Dateien gegen `main` ist nicht erfolgt; nicht belegt.

## Offene Punkte

- Die offenen Punkte dieser Änderung stehen nur im Issue #89 (Verweiszeile in `TODO-1.8.3.md`), nicht hier.
- Änderungen an `el` erfolgen in `src/00a-greek.js`.
