# Release-Entscheidungen zu Version 1.8.3

Stand: 2026-12-02, umgezogen am 2026-12-11 aus `docs/urs-1.8.3/release.md`. Status: siehe Tabelle. Ausgelassen sind V3 (Meilenstein und Restpunkte zu #111 und #113; belegt durch die Issues und die PRs #118 und #120) und V6 (Löschen des Branches `doku-release-1-8-3`; erledigt, belegt durch Git). Die Nummern bleiben unverändert.

| Nr. | Frage | Antwort | Status | Datum |
|---|---|---|---|---|
| V1 | Wie verhält sich 1.8.3 zu 1.8.2? | 1.8.3 deckt alles ab; 1.8.2 wird übersprungen und nicht veröffentlicht. Wortlaut des Nutzers: „1.8.3 soll alles abdecken, 1.8.2 wird übersprungen“ | bestätigt | 2026-12-02 |
| V2 | `CHANGES.md`: Archivierung und Neubeginn | Die bisherige Datei wird zum Release 1.8.3 archiviert und `CHANGES.md` neu begonnen. Ort: `CHANGES-archiv.md` im Repo-Stamm, durch Umbenennen (`git mv`), nicht durch Kopieren. Wortlaut des Nutzers: „v2 bestätigt“ (Archivierung) und „CHANGES-archiv.md als Archivname bestätigen“ (Ort) | bestätigt | 2026-12-02 |
| V4 | N'Ko in 1.8.3 | Die N'Ko-Funktionen aus PR #94 (E5 bis E9, E13 bis E20 in `docs/urs-1.8.6/nko.md`) bleiben in 1.8.3, weil sie mit PR #118 in `engine.js` gelangt sind. E21 (Hinweistext, `src/39v-nko-notes.js`) und E23 (`tests/nko.test.js`) werden in 1.8.3 umgesetzt. Die Änderung der N'Ko-Probe in `tests/golden.json` ist gewollt (E7, E10) und kommt in `CHANGES.md`. E11 und E22 (Quellen lesen) bleiben bei 1.8.6. Wortlaut des Nutzers: „v4 bestätigt“ | bestätigt | 2026-12-02 |
| V5 | Verweise auf `CHANGES.md` nach der Archivierung | Weg A: Die neue `CHANGES.md` beginnt mit der Verweiszeile „Frühere Versionen (1.0.0 bis 1.8.1): siehe `CHANGES-archiv.md`.“. `NOTICE.md`, `README.md`, `TODO.md` und weitere Dateien mit Verweisen auf `CHANGES.md` bleiben unverändert. Wortlaut des Nutzers: „V5 und den Wortlaut bestätigen und pushen“ (Antwort auf den Vorschlag der Verweiszeile) | bestätigt | 2026-12-02 |

## Folgen

- N'Ko-Probe in `tests/golden.json` (PR #118): gewollt, siehe E7 und E10 in `docs/urs-1.8.6/nko.md` und V4.
