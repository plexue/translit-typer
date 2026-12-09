# Quellen der Beispieltexte: Zentralasien

Datum: 2026-12-09. Zeile 4 der Textdateien ist Artikel 1 der Allgemeinen Erklärung der Menschenrechte in der Eingabeschreibung der Schrift. Zeilen 1 bis 3 stehen unverändert in `src/36-examples-a.js`.

| ID | Sprache | Quelle | Status |
|----|---------|--------|--------|
| kk | Kasachisch | Kyrillischer Text (kaz) aus [Geonames, Article 1 in 78 Languages](https://www.geonames.de/udhr.html), dort OHCHR als Quelle genannt (vollständig gelesen). Die Lindat-Tabelle hat denselben Text mit einem Tippfehler ("кұқықтары") und anderen Trennstrichen; sie ist nicht übernommen. Eingabeschreibung nach `src/04-cyrillic-more.js` und `src/00-cyrillic-basis.js` (ä gh q ng ö ū ü h i ï), mit einer eigenen Nachbildung der Regeln berechnet, in der App nicht geprüft. | Annahme |
| mn | Mongolisch | Kyrillischer Text (mon) aus [Geonames, Article 1 in 78 Languages](https://www.geonames.de/udhr.html), dort OHCHR als Quelle genannt (vollständig gelesen). Eingabeschreibung nach `src/00-cyrillic-basis.js` (kh zh ö ü), mit einer eigenen Nachbildung der Regeln berechnet, in der App nicht geprüft. | Annahme |
| tg | Tadschikisch | Kyrillischer Text (tgk) aus der [Lindat-Tabelle](https://lindat.mff.cuni.cz/services/teitok-live/udmorph/index.php?action=examples) (vollständig gelesen); Geonames hat kein Tadschikisch. Eingabeschreibung nach `src/00-cyrillic-basis.js` (gh q h j), mit einer eigenen Nachbildung der Regeln berechnet, in der App nicht geprüft. | Annahme |
| uz | Usbekisch (Kyrillisch) | Lateinischer Text (uzb) aus [Geonames, Article 1 in 78 Languages](https://www.geonames.de/udhr.html), dort OHCHR als Quelle genannt (vollständig gelesen). Die Lindat-Tabelle (uzn) schreibt "boʻlib tugʻiladilar" und ist nicht übernommen. Die Eingabe ist der lateinische Text; das Schema (`src/00-cyrillic-basis.js`) macht daraus Kyrillisch. Bekannte Abweichung: e am Wortanfang ergibt е statt э, und "xamda" ergibt "хамда". In der App nicht geprüft. | Annahme |
