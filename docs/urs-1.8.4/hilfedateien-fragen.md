# Fragen zu Hilfedateien pro Schrift (#235)

Stand: 2026-12-05. Zu `hilfedateien.md`.

| Nr. | Frage | Vorschlag | Status |
|-----|-------|-----------|--------|
| F1 | Wann kommt der Pilot aus #136 nach `main`? Der Generator-Code fuer #235 haengt davon ab | Erledigt: Der Pilot ist ueber PR #143 und #144 seit 2026-12-02 in `main`. Keine Abhaengigkeit; der Code fuer #235 baut auf `tools/build-help.js` auf `version/1.8.4` auf | beantwortet (Annahme) |
| F2 | In welchen Ordner im Webroot kopiert der Build die HTML-Seiten? | `help/<sprache>/<region>/<schrift>.html` im Wurzelverzeichnis. Der Name ist dort nicht vorhanden (Stand `main` 24cdf51); der ASCII-Test prueft den Ordner, daher gilt H5 | beantwortet (Annahme) |
| F3 | Gilt #136 Entscheidung 8 (Hinweise nur Deutsch, englischer Vermerk) auch fuer die HTML-Seiten? | Ja, unveraendert | offen |
| F4 | Wie sind Varianten in der Markdown-Datei auszuzeichnen, damit der Generator sie erkennt? | Ueberschrift zweiter Ebene je Variante. `tools/build-help.js` kennt bisher keine Varianten und nur drei Schemata (`PILOT`) | offen |
| F5 | Titel von #235 enthaelt "Schift" | Auf "Schrift" aendern; erfordert Einzelbestaetigung | offen |
| F6 | Sind die zehn Pilotschriften (H11) in `engine.js` vorhanden? | Pruefen, bevor Seiten entstehen | offen |
| F7 | Soll `docs/urs-1.8.4/umfang.md` weiter Teil des Umfangs sein, obwohl Meilensteine der einzige Ort fuer Umfang sind (Projektanweisung)? | Offen, Migration laut Projektanweisung unbestimmt | offen |
