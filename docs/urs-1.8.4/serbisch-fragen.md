# Serbisch und Bosnisch: Fragen und Widersprüche

Stand: 06.12.2026. Zu `serbisch.md` und `serbisch-zeichenliste.md`.

## Beantwortet

| Nr. | Frage | Antwort | Status | Datum |
|---|---|---|---|---|
| F1 | IPA: Die Wikipedia-Seite (Serbian Cyrillic alphabet) nennt /ʐ/, /t͡ʂ/, /d͡ʐ/, /ʂ/ und /v/, mylanguages.org /ʒ/, /tʃ/, /dʒ/, /ʃ/ und /ʋ/. Welche Werte? | Die Werte von Gaj's Latin alphabet wie bei Montenegrinisch (S4). | bestätigt | 06.12.2026 |
| F2 | Zeitpunkt: M16 und B3 sagen, `sr` und `bs` bleiben in 1.8.4 unverändert. | Variante A: jetzt für `sr` und `bs` (S3). | bestätigt | 06.12.2026 |
| F3 | Die Karte von `bs` (`src/33a-cyrillic-v65.js`): identisch mit `sr`? | Ja: dieselben Schlüssel und Werte, Label „Bosnisch (Kyrillisch)“ (Blob `63ee41d0` gelesen; `sr` aus `src/00-cyrillic-basis.js`, Stand früherer Lesung). | Befund | 06.12.2026 |
| F4 | Aliase `ch`, `sh`, `zh`, `dzh`: in keiner gelesenen Quelle für Serbisch belegt, stehen aber in der Karte. Bleiben sie? | Ja, sie bleiben (S8); `dj` ebenfalls bestätigt. | bestätigt | 06.12.2026 |
| F10 | `tj` und `cj` für ћ (Wunsch des Nutzers zu Zeile 23): Gilt das für `sr` und `bs` gleichermaßen, obwohl bei Bosnisch Wörter mit echtem тј oder цј den Trenner `\` brauchen (M17, `cjelina`)? Wahl: A für `sr` und `bs`, B nur für `sr` (eigene Karte für `bs`, S2 ändert sich), C keine Eingabe. | Option A (S9). | bestätigt | 06.12.2026 |

## Offene Fragen

| Nr. | Frage | Status |
|---|---|---|
| F5 | Hinweistext von `sr` und `bs`: Soll er `q w x y` und den Trenner `\` nennen? Vorschlag: nein in 1.8.4, weil D8 den Hinweis für `bsc` in 1.8.5 vorsieht. Ein vorhandener Hinweis zu `sr` oder `bs` ist nicht gelesen (Codesuche ohne Treffer). | offen |
| F6 | `tests/golden.json`: Welche Zeilen von `sr` und `bs` ändern sich? (nicht gefunden, nicht gelesen) | offen |
| F7 | Erwarten Nutzer von Bosnisch und Kroatisch andere Zuordnungen von `q w x y`? (aus #274, nicht geprüft) | offen |
| F8 | Omniglot-Tabellen und Excel zum serbischen Alphabet: nicht lesbar. languages.fandom.com: nicht gelesen. Link zu eurphon.info (Eintrag „Serbian (Standard Ekavian)“): Adresse nicht ermittelt. | offen |
| F9 | `cnr` steht laut Suchtreffer in `src/32-cyrillic-kartvelian.js` als `SCHEMES.sr.map` plus `ś` und `ź`, M16 nennt `src/32b-montenegrin.js`. Wo liegt die gültige Definition, und erbt `cnr` Änderungen an `sr`? `src/32b-montenegrin.js` und `src/48a-montenegrin.js` sind vor dem Code vollständig zu lesen. | offen |
