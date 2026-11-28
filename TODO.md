# Offene Punkte / To do

Stand: Version 1.5.0 (veröffentlicht). Diese Datei wird bei jeder Änderung gepflegt und auf `main` übertragen. Die Reihenfolge stellt keine Gewichtung dar.

## Offen aus Version 1.5.0

- [ ] Altungarisch: Ligaturen (AMB, ENC, AND, EMP, ENT, AK, UNK, US, ECH) und Zahlzeichen ergänzen; klären, was mit q, w, x und y geschehen soll (bleiben derzeit lateinisch).
- [ ] Altungarisch: Die Varianten von ö, ü und ű (Nikolsburg, Rudimenta, Forrai-Rechtschreibung) von Kennern prüfen lassen und gegebenenfalls eine Auswahl anbieten. Derzeit: ö und ü Nikolsburg, ű Rudimenta.
- [ ] Shavian: Eingabe nach Buchstabennamen oder nach englischer Rechtschreibung (Wörterbuch) als Alternative zur Lautschrift; Namenpunkt und die Abkürzungen (the, of, and, to, for) eventuell automatisch setzen.
- [ ] Shavian steht bei „Historisches Europa“ als Behelf, weil keine Region passt. Prüfen, ob eine eigene Region oder eine andere Zuordnung besser ist.
- [ ] Osage: Längen- und Tonzeichen werden nur durchgereicht. Regeln für Betonung und Dehnung und die Reihenfolge der Kombinationszeichen prüfen.
- [ ] Muttersprachliche Prüfung von Shavian, Altungarisch und Osage.

## Offen aus Version 1.4.0

- [ ] Prüfen, ob die einmaligen Skripte `tools/flatten-merge.js` und `tools/split-engine.js` bleiben sollen (das Verzeichnis `previous-versions/` ist seit 1.5.0 entfernt).
- [ ] Hamza- und Tanwin-Regeln von Muttersprachlern prüfen lassen (Träger nach dem stärkeren Vokal, Fathatan auf dem Buchstaben vor dem Alif).
- [ ] Hamza-Träger bei Persisch, Urdu und Paschto: entscheiden, ob lange Vokale (zum Beispiel `u` in Persisch) als Vorvokal zählen sollen. Derzeit zählen nur kurze Vokale.
- [ ] Hinweistexte der übrigen Schriften nach dem Muster von 1.4.0 kürzen: nur Besonderheiten, der Rest steht in der Schemaübersicht.

## Offen aus Version 1.3.0

- [ ] GitHub-Release v1.3.0: Der Titel enthält einen Tippfehler („Vokalezeichen-Schalter“); in „Vokalzeichen-Schalter“ ändern.
- [ ] Schalter für weitere arabisch basierte Schriften (siehe Ideen).

## Offen aus Version 1.2.0

- [ ] GitHub-Release v1.2.0: Titel und Beschreibung sind noch leer; nachtragen (Text aus `CHANGES.md`).
- [ ] Schriftarten prüfen: Werden Hausa Ajami und Wolofal ohne Kästchen dargestellt, oder braucht es Scheherazade New? (Noto Sans Rejang, Noto Sans Buginese und Noto Sans Meetei Mayek sind seit 1.3.0 eingetragen.)
- [ ] Meetei Mayek: offen sind das Lonsum ꯢ, die Satzzeichen des Erweiterungsblocks und die Schreibung der Anfangsvokale e und o (derzeit die moderne Form mit ꯑ).
- [ ] Muttersprachliche Prüfung von Hausa Ajami, Wolofal, Meetei Mayek, Lontara und Rejang.

## Offen aus Version 1.1.1

- [ ] Pegon: weitere Vokalfolgen (zum Beispiel aa, ae, ea) und die genaue Schreibung von ia und ua prüfen (derzeit Annahme).
- [ ] Pegon Sundanesisch: genaue Schreibung von eu klären (derzeit wie Pepet).
- [ ] Jawi: Das Hamza steht als eigener Buchstabe ء; die Beispiele der Library of Congress setzen es teils auf einen Träger (zum Beispiel ؤ). Prüfen, welche Form gelten soll.
- [ ] Pegon mit Kasra, Damma und Sukun (vokalisierte Form); hängt am Vokalisierungs-Schalter.
- [ ] Madurisch (Pèghu) und Gorontalo in Pegon.

## Erledigt

- [x] Version 1.5.0: Shavian (48 Buchstaben), Altungarisch (Rovás, rechts nach links, 39 Buchstaben) und Osage (36 Buchstaben mit Nasalpunkt), 196 Schriften, Schriftarten Noto Sans Shavian, Old Hungarian und Osage eingetragen, 143 Tests (PR #12). Das Verzeichnis `previous-versions/` ist entfernt, `.gitignore` bereinigt, `patch-release-names.js` gelöscht.
- [x] Version 1.4.0: Tanwin (`+an`, `+in`, `+un`), Madda und Hamza-Träger für Persisch, Urdu und Paschto (auch ohne den Schalter), Hinweistexte für Persisch, Urdu, Paschto und Sorani auf die Besonderheiten gekürzt, 119 Tests (PR #11). Die Meta-Beschreibung in `index.html` nennt bereits „über 190 Schriften“.
- [x] Version 1.3.0: Vokalisierungs-Schalter (Option `vowels`, Standard aus) für Persisch, Urdu, Paschto und Sorani mit Fatha, Kasra, Damma, Sukun und Schadda; Schriftarten für Rejang, Buginese und Meetei Mayek eingetragen, 109 Tests (PR #10).
- [x] Version 1.2.0: Hausa Ajami, Wolofal, Meetei Mayek (mit Erweiterungsblock), Lontara (Bugis) und Rejang, 193 Schriften, 101 Tests (PR #9).
- [x] Version 1.1.1: Jawi-Hamza, Pegon Anfangsformen und Vokalfolgen, UI-Test mit längeren Wartezeiten (PR #8).
- [x] Version 1.1.0: Jawi, Pegon Javanisch und Pegon Sundanesisch, 188 Schriften (PR #7).
- [x] Version 1.0.0 (PR #6) auf Basis von v70 (PR #5): Westarmenisch, Ottomanisch, Tsakonisch.

## Ideen und Wünsche

- [ ] Vokalisierungs-Schalter für die übrigen arabisch basierten Schriften (Persisch, Urdu, Paschto und Sorani sind seit 1.3.0 dabei): Arabisch, Sindhi, Shahmukhi, Bosnisch-Arabisch, Belarussisch-Arabisch, Ottomanisch, Jawi, Pegon, Hausa Ajami und Wolofal. Die Zeichen werden automatisch gesetzt, wo die Regeln es erlauben. Das Pegon mit Kasra, Damma und Sukun hängt daran. Sindhi und Shahmukhi nutzen den Konverter von Persisch und brauchen eigene Regeln.
- [ ] Beispieltexte erweitern. Für jede Schrift mehr und längere Texte, mit Quelle und Lizenz in `CHANGES.md` und `NOTICE.md`. Nur gemeinfreie oder frei lizenzierte Texte oder eigene Sätze verwenden.
- [ ] Sonderformen für Serbisch und Bulgarisch in Kyrillisch (für eine spätere Version zurückgestellt).
- [ ] Englische Oberfläche (Interface, Hinweise und Beispiele zweisprachig; Umfang noch offen).
- [ ] Favicon pro Alphabet? (Idee, noch zu prüfen)
- [ ] Export? (Idee, Formate und Umfang offen)
- [ ] Markdown und Rich Text? (Idee, Umfang offen; der Markdown-Modus mit Vorschau und „HTML kopieren“ besteht bereits)
- [ ] Font-Picker? (Idee: Schriftart pro Zielschrift wählbar)
- [ ] Umschriften des Chinesischen ineinander umwandeln: Pinyin, Gwoyeu Romatzyh, Yale und Wade-Giles (in beide Richtungen).

## Vorschläge von Perplexity

- [ ] Google-Fonts-Schriften selbst hosten (WOFF2 im Repository, `@font-face` in `style.css`, OFL-Text und Copyright-Hinweis beilegen). Dann entfällt die Übertragung der IP-Adresse an Google. Siehe `NOTICE.md`.
- [ ] Muttersprachliche Prüfung der Beispiele und Zuordnungen, besonders bei den neueren Schriften (Westarmenisch, Ottomanisch, Tsakonisch, Sindhi, Shahmukhi, Arebica, Kitab, Jawi, Pegon).
- [ ] Release-Prüfliste in `README.md` abarbeiten, bevor ein Tag gesetzt wird.
- [ ] Release-Prüfliste in `README.md` ergänzen: Zweige nicht wie den Tag benennen (sonst scheitert das Pushen des Tags) und vor `git add -A` die Dateiliste mit `git status --short` prüfen.
- [ ] `tests/ui-smoke.test.js` arbeitet mit festen Wartezeiten und scheiterte auf langsameren Rechnern zufällig. Langfristig auf Ereignisse statt feste Wartezeiten umstellen.
- [ ] Browser-Cache nach Updates: Der Service Worker liefert zuerst den Cache und lädt neu im Hintergrund; Nutzer sehen eine neue Version erst nach dem zweiten Laden. Optional einen Hinweis „Neue Version verfügbar“ mit Neuladen-Knopf ergänzen.

## Neue Schriften (Vorschläge von Perplexity)

Auswahl nach Omniglot (Schriften nach Kontinenten), den Unicode-Versionen 16 und 17 und der Liste der noch nicht kodierten Schriften. Regionen mit wenigen Einträgen (Südostasien, Afrika, Südasien, Amerika) stehen vorn. Vor dem Bauen wird jede Zuordnung an Quellen geprüft; die Aufwandsangaben sind Schätzungen. Neue Unicode-Schriften brauchen eine Schriftart, die sie darstellt: vorher prüfen, ob es eine passende Noto-Familie gibt.

### Afrika

- [ ] Ajami für weitere Sprachen: Fula, Swahili und weitere (nach Hausa und Wolofal).
- [ ] Beria Erfe (Zaghawa, Tschad und Sudan; neu in Unicode 17).
- [ ] Amharisch und Tigrinya mit eigenen Eingabekonventionen (zuerst prüfen, wie `gez` aufgebaut ist).

### Südostasien

- [ ] Indonesische Abugidas: Batak, Lampung, Sasak, Cham (Lontara und Rejang sind seit 1.2.0 dabei).
- [ ] Tai Viet, Shan, Mon und Tai Yo (neu in Unicode 17).

### Südasien

- [ ] Newa, Lepcha, Limbu, Chakma, Saurashtra (Meetei Mayek ist seit 1.2.0 dabei).
- [ ] Neue Schriften aus Unicode 16 und 17: Ol Onal, Sunuwar, Gurung Khema, Kirat Rai, Tolong Siki, Tulu-Tigalari (wenige Quellen).

### Europa, Naher Osten, Zentralasien

- [ ] Todhri (historisches Albanisch; neu in Unicode 16).
- [ ] Jiddisch (YIVO-Orthographie, hebräische Schrift) und Ladino.
- [ ] Alttürkisch (Orchon-Schrift).

### Amerika

- [ ] Blackfoot und Carrier (Kanadische Silbenschrift); ergänzen Cherokee, Cree, Ojibwe und Inuktitut (Osage ist seit 1.5.0 dabei).

### Eher nicht (Begründung)

- Ozeanien und Südamerika: Rongorongo, Woleai und die Maya-Hieroglyphen sind in Unicode nicht kodiert, es gibt keine Zeichen zum Ausgeben. Beobachten, ob sich das ändert.
- Keilschrift (Sumerisch, Akkadisch): Zeichen haben mehrere Lesungen, die Eingabe über Silbenwerte wäre mehrdeutig.
- Chinesisch (Hanzi) aus Pinyin: Jede Silbe hat sehr viele mögliche Zeichen. Bopomofo deckt den lautlichen Teil ab.
