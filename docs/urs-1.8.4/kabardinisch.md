# Kabardinisch (Neuumsetzung)

Datum: 2026-12-02. Status: Entwurf. Issue: #172.

Auftrag des Nutzers (2026-12-02): Kabardinisch wird überarbeitet; die bisherige Umsetzung wird verworfen und neu gemacht. Referenz laut Nutzer: https://languages.fandom.com/wiki/Kabardian, auch für die Vokale (vergleiche Wikipedia und wikipedia.ru).

Gelesen am 2026-12-02: Die bisherige Umsetzung ist die Zeile `kbd` in `src/04-cyrillic-more.js` (Blob-SHA 7a61148b715cbd9b6c502715c5ed101adc4d0d23). Sie ist zeichengleich mit der Zeile für Awarisch (`av`). Weitere Fundstellen (Beispieltexte, Notizen, Registrierung, `engine.js`, Tests, Hilfeseiten, README.md, NOTICE.md) sind nicht gelesen.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| K1 | Was geschieht mit der bisherigen Umsetzung? | Sie wird verworfen und neu gemacht | bestätigt (Auftrag 2026-12-02) |
| K2 | Welche Schrift? | Kyrillisch, 59 Buchstaben nach der Tabelle unten | Annahme |
| K3 | Welche Quellen? | Fandom (vom Nutzer genannt), Wikipedia, Omniglot; für Vokale zusätzlich wikipedia.ru | bestätigt (Auftrag 2026-12-02), wikipedia.ru nicht gelesen |
| K4 | Wird Чӏ aufgenommen? | Fandom führt Чӏ [t͡ʃʼ], die Wikipedia-Liste mit 59 Buchstaben nicht | offen |
| K5 | Wie wird eingegeben (Tastenfolgen für Mehrfachzeichen, Palochka, ъ und ь)? | Noch nicht festgelegt | offen |
| K6 | Gibt es weitere Schriften (Latein nach ADDER, Perso-Arabisch)? | Nicht Teil dieses Entwurfs | offen |
| K7 | Dialektale Lautwerte von Кӏ und Дж | Betreffen die Aussprache, nicht die Schreibung; die Tabelle nennt beide | Annahme |
| K8 | Zeichen im Code | Nicht-ASCII als `\uXXXX` (Palochka Ӏ U+04C0, ӏ U+04CF) nach der Zeichenregel | Annahme |

## Zeichentabelle (Entwurf)

Grundlage: Wikipedia (en), Abschnitt Cyrillic alphabet; Abweichungen zu Fandom stehen in der letzten Spalte.

| Nr. | Buchstabe | Lautwert | Hinweis |
|-----|-----------|----------|---------|
| 1 | А а | [aː] | |
| 2 | Э э | [a] | |
| 3 | Б б | [b] | |
| 4 | В в | [v] | |
| 5 | Г г | [ɣ] | |
| 6 | Гу гу | [ɡʷ] | |
| 7 | Гъ гъ | [ʁ] | |
| 8 | Гъу гъу | [ʁʷ] | |
| 9 | Д д | [d] | |
| 10 | Дж дж | [d͡ʒ] oder [ɡʲ] | dialektal |
| 11 | Дз дз | [d͡z] | |
| 12 | Е е | [ja/aj] | |
| 13 | Ё ё | [jo] | |
| 14 | Ж ж | [ʒ] | |
| 15 | Жь жь | [ʑ] | |
| 16 | З з | [z] | |
| 17 | И и | [jə/əj] | |
| 18 | Й й | [j] | |
| 19 | К к | [k] | |
| 20 | Ку ку | [kʷ] | |
| 21 | Къ къ | [q] | |
| 22 | Къу къу | [qʷ] | |
| 23 | Кхъ кхъ | [q͡χ] | |
| 24 | Кхъу кхъу | [q͡χʷ] | |
| 25 | Кӏ кӏ | [t͡ʃʼ] oder [kʲʼ] | dialektal |
| 26 | Кӏу кӏу | [kʷʼ] | |
| 27 | Л л | [ɮ] oder [l] | |
| 28 | Лъ лъ | [ɬ] | |
| 29 | Лӏ лӏ | [ɬʼ] | |
| 30 | М м | [m] | |
| 31 | Н н | [n] | |
| 32 | О о | [ɜw] / [wa] | Fandom: [aw/wa] |
| 33 | П п | [p] | |
| 34 | Пӏ пӏ | [pʼ] | |
| 35 | Р р | [r] | |
| 36 | С с | [s] | |
| 37 | Т т | [t] | |
| 38 | Тӏ тӏ | [tʼ] | |
| 39 | У у | [w/əw] | |
| 40 | Ф ф | [f] | |
| 41 | Фӏ фӏ | [fʼ] | |
| 42 | Х х | [x] | |
| 43 | Ху ху | [xʷ] | |
| 44 | Хъ хъ | [χ] | |
| 45 | Хъу хъу | [χʷ] | |
| 46 | Хь хь | [ħ] | |
| 47 | Ц ц | [t͡s] | |
| 48 | Цӏ цӏ | [t͡sʼ] | |
| 49 | Ч ч | [t͡ʃ] | |
| 50 | Ш ш | [ʃ] | |
| 51 | Щ щ | [ɕ] | |
| 52 | Щӏ щӏ | [ɕʼ] | |
| 53 | Ъ ъ | [ˠ] | Modifikator |
| 54 | Ы ы | [ə] | |
| 55 | Ь ь | [ʲ] | Modifikator |
| 56 | Ю ю | [ju] | |
| 57 | Я я | [jaː] | |
| 58 | Ӏ ӏ | [ʔ] | Palochka |
| 59 | Ӏу ӏу | [ʔʷ] | |
| (offen) | Чӏ чӏ | [t͡ʃʼ] | nur Fandom, siehe K4 |

## Quellen

- Wikipedia (en): https://en.wikipedia.org/wiki/Kabardian_language
- Fandom: https://languages.fandom.com/wiki/Kabardian
- Omniglot: https://omniglot.com/writing/kabardian.htm
- Wikipedia (de) und wikipedia.ru: Links nicht geprüft, noch einzufügen.
