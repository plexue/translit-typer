# Tatisch (ttt)

Datum: 2026-12-11. Status: Entwurf. Issue: #405 (Teil von #386). Vorbild: `docs/urs/awarisch/awarisch.md` (Branch docs-urs-dagestan-1, Issue #396).

Zeichenliste: tatisch-zeichenliste.md (Tabelle 1 Dagestan, Tabelle 2 Aserbaidschan). Fragen: tatisch-fragen.md.

Grundlage: Wikipedia (en), Tat language (Caucasus) und Tat alphabet (Cyrillic alphabets, Alphabets correspondence table), Omniglot (Tat, Juhuri). Die Eingabe folgt dem Bestand der Dagestan-Schemata im Code. Das ist ein Vorschlag, der Nutzer hat ihn noch nicht ausdrücklich bestätigt (siehe TTT1 und F1).

Gelesen am 2026-12-11: `ttt` in `src/33a-cyrillic-v65.js` (Blob-SHA 63ee41d056505217b0e46e081dfe369af1455508), Bezeichnung "Tatisch und Juhuri (Dagestan-Kyrillisch)", hat die Zusatztasten `gh`, `h`, `xj`, `ue`/`ü`, `|`; `kh` ergibt х. Die Basis steht in `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9). Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-12: Entwurf. Alle Einträge sind Annahme oder Entwurf, soweit nicht als bestätigt (Nutzer) vermerkt. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| TTT1 | Welche Eingabe gilt? | Bestand der Dagestan-Schemata, soweit das Alphabet sie braucht: `gh` für Гъ, `h` für Гь, `xj` für Хь, `ue` und `ü` für Уь, Palochka `\|` für ГӀ. Offen: F1 | Annahme (2026-12-11) |
| TTT2 | Welche Zeichen stehen in der Zeichenliste? | Die 38 Buchstaben des Dagestan-Alphabets (Wikipedia, Tat alphabet, von Hand gezählt). Дж, УӀ und ХӀ wurden später gestrichen oder ersetzt | Annahme (2026-12-11) |
| TTT3 | Palochka und Ausgabe | Eingabe `\|`. Ausgabe nach `docs/urs-1.8.8/palochka.md` B3: Standard Groß- und Kleinschreibung (Ӏ U+04C0, ӏ U+04CF), Dropdown mit "Nur groß" und "Nur klein" als Alternativen. Heute gibt der Code immer ӏ aus. Die Quelle schreibt ГӀ mit lateinischem I | Annahme (2026-12-11) |
| TTT4 | Trenner | `\` trennt, wo ein Kürzel mit zwei Einzelbuchstaben kollidiert, zum Beispiel `s\h` für с+гь (Muster Tschetschenisch T7 und T8) | Annahme (2026-12-11) |
| TTT5 | Welche Schriften? | Kyrillisch in zwei Varianten des Alphabets: Dagestan (primäre Variante, Standard) und Aserbaidschan. Das lateinische Alphabet der Muslim-Tats und die hebräische Schrift sind nicht Teil dieser URS | bestätigt (Nutzer: "Es gibt zwei Varianten des Alphabets. Dagestan und Azerbaijan ... Dagestan ist die primäre Variante.") (2026-12-12) |
| TTT6 | Umfang der Variante Aserbaidschan | Die Zeichenliste führt beide Alphabete in einer Datei. Tabelle 2 enthält die 30 Buchstaben der Alphabetliste (Wikipedia en, Tat alphabet) und zusätzlich Ғ ғ aus der Korrespondenztabelle | bestätigt (Nutzer: "Nimm die 30 Buchstaben der Liste und ergänze Ғ") (2026-12-12) |
| TTT7 | Umsetzung der Variante | Über den Variantenmechanismus nach `docs/urs-1.8.5/varianten.md` D7 und D10: Elternschema `ttt` (Dagestan, Standard) mit `variantTitle` und `variants [{ key, label, scheme }]`, Kindschema mit `variantOf` für Aserbaidschan, eigenes Beispiel. Der Mechanismus ist noch nicht gebaut (Issue #246, Meilenstein 1.8.6; `src/47l-variants.js` auf main kennt kein `scheme`). Kennung und Beschriftung offen: F4, F9 | Annahme (2026-12-12) |

## Hinweise

- Die Wikipedia-Seiten geben keine Zuordnung Buchstabe zu IPA für das kyrillische Alphabet. Die IPA-Spalte enthält deshalb Annahmen nach Z4: die IPA des lateinischen Gegenstücks, gestützt auf die Phonologie des Apsheron-Dialekts (Wikipedia en, Tat language (Caucasus)).
- Die Tabelle "Alphabets correspondence" nennt Е und Э für /ə/ ("Е е, Э э").
- Die Spalte "Latein" nennt das moderne lateinische Alphabet Aserbaidschans (Wikipedia en, Tat alphabet, Alphabets correspondence). Es dient nur als Vergleich und ist nicht Teil des Schemas (TTT5).
- Die Alphabetliste des Aserbaidschan-Alphabets (30 Buchstaben) enthält Ғ nicht, die Korrespondenztabelle schon. Ҝ steht in der Liste, hat aber keine Zeile in der Korrespondenztabelle. Die Quelle nennt für Й auch die Form Ј (Korrespondenztabelle und Omniglot-Beispieltext). Wikipedia (kv) nennt für Хь und ГӀ die Zeichen Ħ und Ⱨ; Wikipedia (en) nennt Ћ und Ԧ. Die URS folgt Wikipedia (en).
- Im Dagestan-Alphabet steht Ы, in der Korrespondenztabelle fehlt die Zeile. Ё, Ц, Щ, Ъ, Ь, Ю und Я haben dort in den Aserbaidschan-Spalten "-".

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Palochka: Codepoint nach `palochka.md` B2 (Entwurf).
- Beispiele (B10, B11): 31 Zeilen in Tabelle 1 ohne Beispiel, in Tabelle 2 alle Zeilen ohne Beispiel. Echte Wörter sind recherchiert (Omniglot Tat und Juhuri, juhuri.ru), aber noch nicht eingetragen.
- Fragen F1 bis F9 in `tatisch-fragen.md`.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "tatisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #405 und für das Variantenissue: offen. Der Mechanismus hängt an #246.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Tat language (Caucasus): https://en.wikipedia.org/wiki/Tat_language_(Caucasus) | Ausschnitt (Phonology, Writing system, Vocabulary) |
| Wikipedia (en), Tat alphabet: https://en.wikipedia.org/wiki/Tat_alphabet | vollständig (2026-12-12) |
| Omniglot, Tat: https://www.omniglot.com/writing/tat.htm | Seitentext gelesen (2026-12-12), Excel-Tafel nicht |
| Omniglot, Juhuri: https://www.omniglot.com/writing/juhuri.htm | Seitentext gelesen (2026-12-12), Excel-Tafel nicht |
| Juhuri-Wörterbuch (STMEGI): https://juhuri.ru/ | Ausschnitt (Seiten Ц, Щ, Ё) |
| Wikipedia (kv), Тат кыв: https://kv.wikipedia.org/wiki/%D0%A2%D0%B0%D1%82_%D0%BA%D1%8B%D0%B2 | Ausschnitt |
| Fandom: https://languages.fandom.com/wiki/Tat | nicht abgerufen |
| KNAB/ISO 9, EURPhon | nicht gelesen |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
