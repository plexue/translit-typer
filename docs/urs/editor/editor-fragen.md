# Editor: Fragen

Datum: 2026-12-19. Status: Entwurf. Kopf und Entscheidungen: `editor.md`.

| Nr. | Frage | Annahme oder Optionen | Status | Datum |
|---|---|---|---|---|
| F1 | Widerspruch: E4 (Schemata ohne Neubau) gegen HS-W3 (Schema wird aus der URS erzeugt) und SS-S1 bis SS-S3 (Schriftmodule in `src/`, Manifest). Die URS bleibt die Quelle (HS-W1). Was heißt „ohne Neubau“? Optionen: (A) Der Generator (#580) schreibt je Schrift eine Datei mit Schemadaten (zum Beispiel `src/schemes/<id>.json`) und ein Manifest; der Editor lädt sie zur Laufzeit; `engine.js` wird nicht neu gebaut, ein Generator-Befehl ist nötig. (B) Wie bisher geplant: Der Generator erzeugt Module, `build-engine.js` baut `engine.js`; E4 entfällt oder wird auf „ein Befehl“ abgeschwächt. (C) Der Browser liest die URS-Dateien selbst; kein Generator-Lauf, aber ein Parser für die Zeichenliste mit neun Spalten und für die Regeltypen, und `docs/` muss ausgeliefert werden. In allen Optionen brauchen Schriften mit neuem Regeltyp oder eigenem Konverter Code (HS-W6). | Entscheidung: Option A. Offen: Ob JSON unter die Zeichenregel und den ASCII-Test fällt (die Regel nennt `.js`, `.html` und `.css`); Name und Format des Manifests; die Anpassung von HS-W3 und SS-S1 bis SS-S3 (Schemadaten statt Modul in `engine.js`) braucht eine Entscheidung in `docs/urs-allgemein/`, bevor Code entsteht. | bestätigt (Nutzer, Option A) | 2026-12-19 |
| F2 | Das Ziel des Meilensteins 1.9.9 lautet „Links zu Omniglot.com und Wikipedia je Schriftsystem“. Wird das Ziel geändert, oder bekommt der Editor einen eigenen Meilenstein? | offen | offen | 2026-12-19 |
| F3 | Ersetzt der Editor den Zwei-Felder-Modus ganz, oder bleibt dieser wählbar? | offen | offen | 2026-12-19 |
| F4 | Wann schreibt der Puffer fest (E7)? Die Wortgrenze ist je Schrift anders (Tibetisch: Leerzeichen wird Tsheg; traditionelle Mongolisch: `+`; Thai: Wörterbuch; Rota: wiederholte Taste). | Annahme: Einheit je Schema festlegen; Standard ist das Wort. | offen | 2026-12-19 |
| F5 | Wie wirken Escape-Zeichen (`\`, `+`) und Markdown-Syntaxzeichen im Puffer zusammen, zum Beispiel `*`, `_` bei Khmer (`s_Rii`)? Bezug: #645. | offen | offen | 2026-12-19 |
| F6 | CodeMirror 6 mit Bundle oder `textarea` mit Overlay? Das Bundle widerspricht dem README-Satz „ohne Build-Schritt für die Nutzung“. | offen; Prototyp auf echten Geräten (Android, iOS) | offen | 2026-12-19 |
| F7 | Was geschieht mit vorhandenem Text beim Wechsel der Zielschrift? | Annahme: Er bleibt in der alten Schrift. | offen | 2026-12-19 |
| F8 | Dateien öffnen und speichern (`.txt`, `.md`)? Zielschrift und Markdown-Syntax in UTF-8. | offen | offen | 2026-12-19 |
| F9 | Betrieb lokal: `https` mit Zertifikat der eigenen CA, `localhost` oder nur `http`? Schriftarten lokal statt Google Fonts? | offen | offen | 2026-12-19 |
| F10 | Welche Optionen bleiben (Vokalzeichen, Varianten, Markdown-Optionen, Schriftgröße)? Wo erscheinen Eingabeschema und Hinweise? | offen | offen | 2026-12-19 |
