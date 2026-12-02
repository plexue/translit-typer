# Release 1.8.3, Entscheidungen

Stand: 2026-12-02. Status: siehe Tabelle.

| Nr. | Frage | Antwort | Status | Datum |
|---|---|---|---|---|
| V1 | Wie verhält sich 1.8.3 zu 1.8.2? | 1.8.3 deckt alles ab; 1.8.2 wird übersprungen und nicht veröffentlicht. Wortlaut des Nutzers: „1.8.3 soll alles abdecken, 1.8.2 wird übersprungen“ | bestätigt | 2026-12-02 |
| V2 | `CHANGES.md`: Archivierung und Neubeginn | Die bisherige Datei wird zum Release 1.8.3 archiviert und `CHANGES.md` neu begonnen. Ort: `CHANGES-archiv.md` im Repo-Stamm, durch Umbenennen (`git mv`), nicht durch Kopieren. Wortlaut des Nutzers: „v2 bestätigt“ (Archivierung) und „CHANGES-archiv.md als Archivname bestätigen“ (Ort) | bestätigt | 2026-12-02 |
| V3 | #111 (Pontisch) und #113 (Arvanitisch) | Beide bleiben in 1.8.3 (geschlossen, Meilenstein 1.8.3). Der Code ist gemergt: PR #118 (`aat`) und PR #120 (`pnt`), beide mit dem Titel-Präfix „Version 1.8.3“. Die Restpunkte (Nachtrag zu A33, Annahmen in `pontisch.md`, Darstellung des Haceck bei `pnt`) kommen nach 1.8.4. Die erste Fassung von V3 („v3 in 1.8.4“) beruhte auf einem veralteten Stand und ist ersetzt. Wortlaut des Nutzers: „ja, so verschieben“ (Antwort auf den Vorschlag, die Restpunkte nach 1.8.4 zu verschieben) | bestätigt | 2026-12-02 |
| V4 | N'Ko in 1.8.3 | Die N'Ko-Funktionen aus PR #94 (E5 bis E9, E13 bis E20 in `docs/urs-1.8.6/nko.md`) bleiben in 1.8.3, weil sie mit PR #118 in `engine.js` gelangt sind. E21 (Hinweistext, `src/39v-nko-notes.js`) und E23 (`tests/nko.test.js`) werden in 1.8.3 umgesetzt. Die Änderung der N'Ko-Probe in `tests/golden.json` ist gewollt (E7, E10) und kommt in `CHANGES.md`. E11 und E22 (Quellen lesen) bleiben bei 1.8.6. Wortlaut des Nutzers: „v4 bestätigt“ | bestätigt | 2026-12-02 |
| V5 | Verweise auf `CHANGES.md` nach der Archivierung | Weg A: Die neue `CHANGES.md` beginnt mit der Verweiszeile „Frühere Versionen (1.0.0 bis 1.8.1): siehe `CHANGES-archiv.md`.“. `NOTICE.md`, `README.md`, `TODO.md` und weitere Dateien mit Verweisen auf `CHANGES.md` bleiben unverändert. Wortlaut des Nutzers: „V5 und den Wortlaut bestätigen und pushen“ (Antwort auf den Vorschlag der Verweiszeile) | bestätigt | 2026-12-02 |
| V6 | Branch `doku-release-1-8-3` | Der Branch wird gelöscht, nicht gemergt. Er trägt zwei Commits (`310d809`, `fbf4646`) mit einer älteren Fassung von `docs/urs-1.8.3/release.md` (V1 bis V3, Blob `1892e64`); die aktuelle Fassung liegt auf `version/1.8.3`. Es gab keinen PR. Wortlaut des Nutzers: „Den Branch wie vorgeschlagen löschen“ und „gelöscht und V6 bestätigen“. Die Branch-Liste auf GitHub zeigt den Branch nicht mehr (2026-12-02) | bestätigt | 2026-12-02 |

## Folgen

- #111 und #113 bleiben geschlossen mit Meilenstein 1.8.3; in `CHANGES.md` stehen Pontisch und Arvanitisch im Eintrag 1.8.3.
- N'Ko-Probe in `tests/golden.json` (PR #118): gewollt, siehe E7 und E10 in `docs/urs-1.8.6/nko.md` und V4.
- Testlauf auf `version/1.8.3` am 2026-12-02 (Ausgabe des Nutzers): `node tools/build-engine.js --check` meldet „OK“, 310 Tests, 310 bestanden. Auf dem Release-Stand noch zu wiederholen; `package.json` und `sw.js` sind auf 1.8.3 angehoben (Commits `c82a441`, `22a7f8f`).
- `docs/urs-1.8.3/umfang.md` ist am 2026-12-02 angepasst (17 Issues, alle geschlossen, Commit `2d9c271`).
