# Fragen zu Hilfedateien pro Schrift (#235)

Stand: 2026-12-05. Zu `hilfedateien.md`.

| Nr. | Frage | Vorschlag | Status |
|-----|-------|-----------|--------|
| F1 | #136 liegt auf `code-hilfeseiten-pilot` (Meilenstein 1.8.5), nicht in `main`. Wann kommt der Pilot nach `main`? Der Generator-Code fuer #235 haengt davon ab | Pilot zuerst mergen, dann Code fuer #235 auf `version/1.8.4` | offen |
| F2 | In welchen Ordner im Webroot kopiert der Build die HTML-Seiten? Name vorher auf Vorhandensein pruefen | `help/<sprache>/<region>/<schrift>.html` | offen |
| F3 | Gilt #136 Entscheidung 8 (Hinweise nur Deutsch, englischer Vermerk) auch fuer die HTML-Seiten? | Ja, unveraendert | offen |
| F4 | Wie sind Varianten in der Markdown-Datei auszuzeichnen, damit der Generator sie erkennt? | Ueberschrift zweiter Ebene je Variante; Vorschlag nach Lesen von `tools/build-help.js` | offen |
| F5 | Titel von #235 enthaelt "Schift" | Auf "Schrift" aendern; erfordert Einzelbestaetigung | offen |
| F6 | Sind die zehn Pilotschriften (H11) in `engine.js` vorhanden? | Pruefen, bevor Seiten entstehen | offen |
| F7 | Soll `docs/urs-1.8.4/umfang.md` weiter Teil des Umfangs sein, obwohl Meilensteine der einzige Ort fuer Umfang sind (Projektanweisung)? | Offen, Migration laut Projektanweisung unbestimmt | offen |
