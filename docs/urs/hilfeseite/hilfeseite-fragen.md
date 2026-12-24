# Fragen zur Hilfeseite einer Schrift (#136, #235)

Stand: 2026-12-24. Zu `hilfeseite.md`. Die Fragen F1 bis F8 sind wörtlich aus `docs/urs-1.8.4/hilfedateien-fragen.md` (Stand 2026-12-05, Blob 0cd902d2c15c3982d048076ff78d1b94ab2eeaa6) übernommen; Status und Wortlaut unverändert. Verweise auf `hilfedateien.md` in den Zeilen meinen jetzt den Abschnitt "Erzeugung und Ablage" in `hilfeseite.md`.

Ablösung (Nutzer, Option A, 2026-12-24, bestätigt): F4 ist durch HS-W8 und HS-W10 abgelöst (Varianten aus den Zeichenlistenabschnitten), F6 durch HP-P1 (zehn Pilotschriften), F8 durch HS-W8 und HS-W14 (Region aus dem Kopf der Themendatei). Die Zeilen F4, F6 und F8 bleiben wörtlich stehen.

| Nr. | Frage | Vorschlag | Status |
|-----|-------|-----------|--------|
| F1 | Wann kommt der Pilot aus #136 nach `main`? Der Generator-Code fuer #235 haengt davon ab | Erledigt: Der Pilot ist ueber PR #143 und #144 seit 2026-12-02 in `main`. Keine Abhaengigkeit; der Code fuer #235 baut auf `tools/build-help.js` auf `version/1.8.4` auf | beantwortet (Annahme) |
| F2 | In welchen Ordner im Webroot kopiert der Build die HTML-Seiten? | `help/<sprache>/<region>/<schrift>.html` im Wurzelverzeichnis. Der Name ist dort nicht vorhanden (Stand `main` 24cdf51); der ASCII-Test prueft den Ordner, daher gilt H5 | beantwortet (Annahme) |
| F3 | Gilt #136 Entscheidung 8 (Hinweise nur Deutsch, englischer Vermerk) auch fuer die HTML-Seiten? | Ja, unveraendert (H13) | beantwortet (Annahme) |
| F4 | Wie sind Varianten in der Markdown-Datei auszuzeichnen, damit der Generator sie erkennt? | Aus `variantTitle` und `variants` des Schemas: `variantTitle` als Ueberschrift zweiter Ebene, je Variante eine dritte Ebene; weitere Varianten nur mit den abweichenden Zeilen (H6, H14). Rest offen: Signatur von `sc.convert` mit Option `variant`, Pruefung an der Xiaoerjing-Seite | beantwortet (Annahme) |
| F5 | Titel von #235 enthaelt "Schift" | Erledigt am 2026-12-05 mit Einzelbestaetigung: Der Titel lautet "Hilfedateien pro Schrift in docs". Die Anfuehrung in `hilfedateien.md` zitiert den alten Titel mit Hinweis | erledigt |
| F6 | Sind die zehn Pilotschriften (H11) in `engine.js` vorhanden? | Teilweise geprueft per Codesuche in `src/`: Die zehn Schemata in H11 sind dort vorhanden. `engine.js` selbst ist nicht gelesen. Khinalug und Kaitag fehlen (Meilenstein 1.8.8) | beantwortet (Annahme) |
| F7 | Soll `docs/urs-1.8.4/umfang.md` weiter Teil des Umfangs sein, obwohl Meilensteine der einzige Ort fuer Umfang sind (Projektanweisung)? | Nein, die Datei bleibt unveraendert; Umfang ist der Meilenstein 1.8.4 (H12). Die Zeile fuer #235 wurde deshalb aus `umfang.md` wieder entfernt | beantwortet (Annahme) |
| F8 | `ab`, `kbd` und `arn` haben im Code `group: ""`. Setzt `src/34-regions.js` die Region spaeter? Sonst bricht `build-help.js` bei diesen Schemata ab | Ja: `src/34-regions.js` setzt `group` fuer alle IDs in `REGIONS` beim Laden (ab und kbd: Kaukasus, arn: Naher Osten). Kein Abbruch bei diesen Schemata. Rest: spaeter angehaengte IDs mit `group: ''` (z. B. ota, otm) bekommen keine Region; der Generator leitet sie aus `REGIONS` ab (H15) | beantwortet (Annahme) |
