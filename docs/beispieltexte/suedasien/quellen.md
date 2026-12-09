# Quellen der Beispieltexte: Südasien

Datum: 2026-12-09. Zeile 4 der Textdateien ist Artikel 1 der Allgemeinen Erklärung der Menschenrechte in der Eingabeschreibung der Schrift. Zeilen 1 bis 3 stehen unverändert in `src/36-examples-a.js`.

| ID | Sprache | Quelle | Status |
|----|---------|--------|--------|
| hi | Hindi | Devanagari-Text (hin) aus [Geonames, Article 1 in 78 Languages](https://www.geonames.de/udhr.html), dort OHCHR als Quelle genannt (vollständig gelesen). Eingabeschreibung nach `src/01-indic.js` mit ausgeschriebenem a vor Konsonanten und .n für Anusvara, mit einer eigenen Nachbildung der Regeln berechnet; offen ist, ob die Engine ein Vokalzeichen nach einem Vokal ("bhaaiichaare") als eigenen Vokal setzt und ob ein Punkt am Satzende zu । wird. In der App nicht geprüft. | Annahme |
| gu | Gujarati | Text (guj) aus der [Lindat-Tabelle](https://lindat.mff.cuni.cz/services/teitok-live/udmorph/index.php?action=examples) (vollständig gelesen); Geonames hat kein Gujarati. Eingabeschreibung nach `src/01-indic.js` (wie Hindi, um 0x180 verschoben), mit einer eigenen Nachbildung der Regeln berechnet, in der App nicht geprüft. | Annahme |
| bn | Bengalisch | Text (ben) aus [Geonames, Article 1 in 78 Languages](https://www.geonames.de/udhr.html), dort OHCHR als Quelle genannt (vollständig gelesen). Eingabeschreibung nach `src/01-indic.js` mit den Bengali-Abweichungen (y für য়, Y für য); "sakalera\i" setzt das unabhängige ই nach র. Mit einer eigenen Nachbildung der Regeln berechnet, in der App nicht geprüft. | Annahme |
