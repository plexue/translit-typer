# Inguschisch (inh)

Datum: 2026-12-11. Status: Entwurf. Issue: #390 (Teil von #386). Vorbild: `docs/urs/tschetschenisch/tschetschenisch.md`.

Zeichenliste: inguschisch-zeichenliste.md. Fragen: inguschisch-fragen.md.

Grundlage: Wikipedia (en), Ingush language (Abschnitte Phonology und Writing system, Konsonantentabelle mit Latein). Die Eingabe folgt dem Tschetschenischen (Nutzer 2026-12-11: "Orientieren wir uns an Tschetschenisch").

Gelesen am 2026-12-11: `inh` in `src/32-cyrillic-kartvelian.js` (Blob-SHA 293a83917b192a7e7a69c96680494bc3cb4fc4e7) ist `Object.assign({}, SCHEMES.ce.map)`. `ce` steht in `src/04-cyrillic-more.js` (Blob-SHA 7a61148b715cbd9b6c502715c5ed101adc4d0d23), die Basis in `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9). Aus einem Suchtreffer bekannt: `tests/property.test.js` nennt `inh`. Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-11: Entwurf. Die Entscheidungen I1 bis I9 sind getroffen oder als Annahme übernommen. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. Die Spalte "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| I1 | Welche Quelle bestimmt die Latein-Eingabe? | Wie beim Tschetschenischen: Latein nach der Wikipedia-Tabelle, mit ASCII-Ersatz nach Tschetschenisch T2 und T4 | bestätigt (Nutzer 2026-12-11: "Orientieren wir uns an Tschetschenisch") |
| I2 | Welche Regeln gelten aus dem Tschetschenischen? | T4 (ASCII-Ersatz für Buchstaben mit Diakritika), T6 (`ı` für Ы), T7 (й plus Vokal getrennt, `ya_` usw.) und T8 (Trenner `\`), T11 (Ejektive, Ь und Ъ), T13 (weitere Trenner und Sonderfolgen, soweit die Buchstaben vorkommen) | Annahme (2026-12-11) |
| I3 | Werden Оь, Уь und Юь erzeugt? | Das Alphabet kennt nach Wikipedia en nur Аь und Яь. Die Eingabe übernimmt trotzdem die Karte von `ce` ohne Ausnahme: `oe`, `ö`, `ue`, `ü`, `yue`, `yü` ergeben оь, уь, юь. Ersetzt die Annahme vom 2026-12-11 | bestätigt (Nutzer 2026-12-11) |
| I4 | Wie werden Е und Э eingegeben? | Wie Tschetschenisch T5: `e` ergibt Э am Wortanfang, nach einem Vokal und nach einem Nicht-Buchstaben, sonst Е. Offen: F1 | Annahme (2026-12-11) |
| I5 | Palochka und Ausgabe | Ӏ hat `j`. Ausgabe nach `docs/urs-1.8.8/palochka.md` B3 wie Tschetschenisch T9: Standard Groß- und Kleinschreibung (Ӏ U+04C0, ӏ U+04CF), Dropdown mit "Nur groß" und "Nur klein" als Alternativen | Annahme (2026-12-11) |
| I6 | Ё, Щ, Ъ, Ы und Ь | Sie stehen in der Zeichenliste in Klammern, weil sie nur in Lehnwörtern und Namen vorkommen (Omniglot). Wikipedia führt sie im Alphabet | Annahme (2026-12-11) |
| I7 | Wird die arabische Schrift aufgenommen? | Nein, nur die kyrillische Schrift. Offen: F2 | Annahme (2026-12-11) |
| I8 | Wie werden die Diphthonge иэ, уо, оа und weitere eingegeben? | Sie sind Buchstabenfolgen, keine eigenen Buchstaben (Wikipedia en). `i\e` und `u\o` nach Tschetschenisch T13, die übrigen ergeben sich aus den Einzelbuchstaben. Offen: F3 | Annahme (2026-12-11) |
| I9 | Wie entsteht die Karte von `inh` im Code? | `inh` übernimmt die neue Karte von `ce` (T1 bis T17) unverändert. Es gibt keine eigene Karte und keine Ausnahme | bestätigt (Nutzer 2026-12-11) |

## Hinweise

- Die Latein-Schreibungen der Quellen weichen voneinander ab: Wikipedia schreibt ГӀ als ğ, Хь als ħ, Ӏ als ȟ und Ч, Ш, Ж als c̈, s̈, z̈. Omniglot nennt č, š, ž, ǧ, ĥ und ʡ (Umschrift aus einer Quelle von 1965). Berkeley nutzt eine reine ASCII-Praxisschreibung (`ch sh zh gh hw rh jk`). KNAB/ISO 9 hat vier weitere Varianten. Hier gilt die Wikipedia-Tabelle (I1).
- Das Alphabet hat 46 Zeichen (Wikipedia en, minlang.iling-ran.ru).
- `inh` übernimmt die Karte von `ce` ohne Ausnahme (I3, I9). оь, уь und юь sind dort gewollt, auch wenn die Quelle sie nicht als Buchstaben führt.

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Palochka: Codepoint nach `palochka.md` B2 (Entwurf).
- Beispiele: 15 Zeilen ohne Beispiel, viele Zeilen mit nur einem Beispiel statt zwei bis drei (B10).
- Fragen F1 bis F4 in `inguschisch-fragen.md`.
- Zeichenliste: Zeilen 8, 9, 43, 44, 45 und die Beispiele folgen der neuen T7 noch nicht (Nutzer 2026-12-11: wartet).
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "inguschisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #390: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en): https://en.wikipedia.org/wiki/Ingush_language | vollständig |
| Omniglot: https://omniglot.com/writing/ingush.htm | Ausschnitt (Alphabettabellen nur als Bild oder Excel; Text, Beispieltext und Umschrift gelesen) |
| Berkeley, Ingush Phonology and Orthography: http://www.linguistics.berkeley.edu/~ingush/orthography.html | Ausschnitt (kyrillische Tabelle ist ein Bild, ASCII-Tabellen lückenhaft) |
| KNAB/TITUS/ISO 9, Ingush (Pedersen 2002): https://transliteration.eki.ee/pdf/Ingush.pdf | vollständig |
| Minority languages of Russia, Ingush: https://minlang.iling-ran.ru/en/node/74 | Ausschnitt (Suchausschnitt) |
| EURPhon, Ingush: https://eurphon.info/languages/html?lang_id=3 | Ausschnitt (Suchausschnitt, Inventar nach Nichols 2011) |
| Fandom: https://languages.fandom.com/wiki/Ingush | nicht abrufbar, nicht gelesen |
| Wikipedia (de): Link nicht geprüft, nicht gelesen |
| Nichols 2011, Ingush Grammar | nicht gelesen |
