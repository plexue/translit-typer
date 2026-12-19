# Editor: Fragen

Datum: 2026-12-19. Status: Entwurf. Kopf und Entscheidungen: `editor.md`.

| Nr. | Frage | Annahme oder Optionen | Status | Datum |
|---|---|---|---|---|
| F1 | Widerspruch: E4 (Schemata ohne Neubau) gegen HS-W3 (Schema wird aus der URS erzeugt) und SS-S1 bis SS-S3 (Schriftmodule in `src/`, Manifest). Bleibt die URS die Quelle, und erzeugt der Generator Dateien, die der Editor zur Laufzeit lädt? Oder wird das Schema selbst die Quelle? | Annahme: Die URS bleibt Quelle; der Generator schreibt Schemadaten (zum Beispiel JSON) in einen Ordner, den der Editor zur Laufzeit liest. Dann braucht eine neue Schrift den Generator, aber keinen Neubau von `engine.js`. | offen | 2026-12-19 |
| F2 | Das Ziel des Meilensteins 1.9.9 lautet „Links zu Omniglot.com und Wikipedia je Schriftsystem“. Wird das Ziel geändert, oder bekommt der Editor einen eigenen Meilenstein? | offen | offen | 2026-12-19 |
| F3 | Ersetzt der Editor den Zwei-Felder-Modus ganz, oder bleibt dieser wählbar? | offen | offen | 2026-12-19 |
| F4 | Wann schreibt der Puffer fest (E7)? Die Wortgrenze ist je Schrift anders (Tibetisch: Leerzeichen wird Tsheg; traditionelle Mongolisch: `+`; Thai: Wörterbuch; Rota: wiederholte Taste). | Annahme: Einheit je Schema festlegen; Standard ist das Wort. | offen | 2026-12-19 |
| F5 | Wie wirken Escape-Zeichen (`\`, `+`) und Markdown-Syntaxzeichen im Puffer zusammen, zum Beispiel `*`, `_` bei Khmer (`s_Rii`)? Bezug: #645. | offen | offen | 2026-12-19 |
| F6 | CodeMirror 6 mit Bundle oder `textarea` mit Overlay? Das Bundle widerspricht dem README-Satz „ohne Build-Schritt für die Nutzung“. | offen; Prototyp auf echten Geräten (Android, iOS) | offen | 2026-12-19 |
| F7 | Was geschieht mit vorhandenem Text beim Wechsel der Zielschrift? | Annahme: Er bleibt in der alten Schrift. | offen | 2026-12-19 |
| F8 | Dateien öffnen und speichern (`.txt`, `.md`)? Zielschrift und Markdown-Syntax in UTF-8. | offen | offen | 2026-12-19 |
| F9 | Betrieb lokal: `https` mit Zertifikat der eigenen CA, `localhost` oder nur `http`? Schriftarten lokal statt Google Fonts? | offen | offen | 2026-12-19 |
| F10 | Welche Optionen bleiben (Vokalzeichen, Varianten, Markdown-Optionen, Schriftgröße)? Wo erscheinen Eingabeschema und Hinweise? | offen | offen | 2026-12-19 |
