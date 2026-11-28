# Offene Punkte / To do

Stand: Version 1.1.1 (veröffentlicht), Arbeit an 1.2.0 (fünf neue Schriften). Diese Datei wird bei jeder Änderung gepflegt und auf `main` übertragen. Die Reihenfolge stellt keine Gewichtung dar.

## In Arbeit (Version 1.2.0)

Fünf neue Schriften. Vor dem Bauen werden die Quellen gelesen (Seiten von r12a, Omniglot, Unicode) und die Eingabetabellen als Entwurf vorgelegt. Jede Schrift braucht eine passende Schriftart: vorher prüfen, ob es eine Noto-Familie gibt.

- [ ] Hausa Ajami (arabische Schrift, Afrika): Zusatzbuchstaben für ɓ, ɗ, ƙ und ƴ, Vokale mit Hilfszeichen; die genauen Zeichen vorher an der Quelle prüfen.
- [ ] Wolofal (Wolof in arabischer Schrift, Afrika): alle Vokale mit Hilfszeichen, Zusatzbuchstaben für c, g, ñ, ŋ und p, ع für Vokalfolgen.
- [ ] Meetei Mayek (Manipuri, Südasien): Hauptblock und Erweiterungsblock (e, o, ii, uu, aai, au, aau) kommen beide hinein (entschieden), dazu Endbuchstaben (Lonsum), Vokalzeichen und Ziffern.
- [ ] Lontara (Bugis und Makassar, Südostasien): Endkonsonanten fallen weg (entschieden), weil die Schrift keine Zeichen dafür hat; die Hinweise erklären das.
- [ ] Rejang (Südostasien): Buchstaben, Vokalzeichen, Endkonsonantenzeichen und Virama.

## Offen aus Version 1.1.1

- [ ] Pegon: weitere Vokalfolgen (zum Beispiel aa, ae, ea) und die genaue Schreibung von ia und ua prüfen (derzeit Annahme).
- [ ] Pegon Sundanesisch: genaue Schreibung von eu klären (derzeit wie Pepet).
- [ ] Jawi: Das Hamza steht als eigener Buchstabe ء; die Beispiele der Library of Congress setzen es teils auf einen Träger (zum Beispiel ؤ). Prüfen, welche Form gelten soll.
- [ ] Pegon mit Kasra, Damma und Sukun (vokalisierte Form); hängt am Vokalisierungs-Schalter.
- [ ] Madurisch (Pèghu) und Gorontalo in Pegon.

## Erledigt

- [x] Version 1.1.1: Jawi-Hamza, Pegon Anfangsformen und Vokalfolgen, UI-Test mit längeren Wartezeiten (PR #8).
- [x] Version 1.1.0: Jawi, Pegon Javanisch und Pegon Sundanesisch, 188 Schriften (PR #7).
- [x] Version 1.0.0 (PR #6) auf Basis von v70 (PR #5): Westarmenisch, Ottomanisch, Tsakonisch.

## Ideen und Wünsche

- [ ] Vokalisierungs-Schalter für alle arabisch basierten Schriften: Ausgabe mit und ohne Vokalzeichen, die Zeichen werden automatisch gesetzt, wo die Regeln es erlauben. Betrifft Arabisch, Persisch, Urdu, Paschto, Sorani, Sindhi, Shahmukhi, Bosnisch-Arabisch, Belarussisch-Arabisch, Ottomanisch, Jawi, Pegon und später Ajami. Das Pegon mit Kasra, Damma und Sukun hängt daran.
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
- [ ] Beschreibung in `index.html` (`meta name="description"`) nennt noch „über 110 Schriften“; auf die aktuelle Zahl bringen.
- [ ] Muttersprachliche Prüfung der Beispiele und Zuordnungen, besonders bei den neueren Schriften (Westarmenisch, Ottomanisch, Tsakonisch, Sindhi, Shahmukhi, Arebica, Kitab, Jawi, Pegon).
- [ ] Release-Prüfliste in `README.md` abarbeiten, bevor ein Tag gesetzt wird.
- [ ] Release-Prüfliste in `README.md` ergänzen: Zweige nicht wie den Tag benennen (sonst scheitert das Pushen des Tags) und vor `git add -A` die Dateiliste mit `git status --short` prüfen.
- [ ] Die Dateien `.gitignore` und `patch-release-names.js` sind versehentlich mit Version 1.1.0 auf `main` gelandet: prüfen, ob sie bleiben sollen, sonst entfernen.
- [ ] `tests/ui-smoke.test.js` arbeitet mit festen Wartezeiten und scheiterte auf langsameren Rechnern zufällig. Langfristig auf Ereignisse statt feste Wartezeiten umstellen.

## Neue Schriften (Vorschläge von Perplexity)

Auswahl nach Omniglot (Schriften nach Kontinenten), den Unicode-Versionen 16 und 17 und der Liste der noch nicht kodierten Schriften. Regionen mit wenigen Einträgen (Südostasien, Afrika, Südasien, Amerika) stehen vorn. Vor dem Bauen wird jede Zuordnung an Quellen geprüft; die Aufwandsangaben sind Schätzungen. Neue Unicode-Schriften brauchen eine Schriftart, die sie darstellt: vorher prüfen, ob es eine passende Noto-Familie gibt.

### Afrika

- [ ] Ajami für weitere Sprachen: Fula, Swahili und weitere (nach Hausa und Wolofal).
- [ ] Beria Erfe (Zaghawa, Tschad und Sudan; neu in Unicode 17).
- [ ] Amharisch und Tigrinya mit eigenen Eingabekonventionen (zuerst prüfen, wie `gez` aufgebaut ist).

### Südostasien

- [ ] Indonesische Abugidas: Batak, Lampung, Sasak, Cham (Lontara und Rejang sind in Arbeit).
- [ ] Tai Viet, Shan, Mon und Tai Yo (neu in Unicode 17).

### Südasien

- [ ] Newa, Lepcha, Limbu, Chakma, Saurashtra (Meetei Mayek ist in Arbeit).
- [ ] Neue Schriften aus Unicode 16 und 17: Ol Onal, Sunuwar, Gurung Khema, Kirat Rai, Tolong Siki, Tulu-Tigalari (wenige Quellen).

### Europa, Naher Osten, Zentralasien

- [ ] Todhri (historisches Albanisch; neu in Unicode 16).
- [ ] Altungarische Runen (Rovás) und Shavian.
- [ ] Jiddisch (YIVO-Orthographie, hebräische Schrift) und Ladino.
- [ ] Altturkisch (Orchon-Schrift).

### Amerika

- [ ] Osage, Blackfoot und Carrier (Kanadische Silbenschrift); ergänzen Cherokee, Cree, Ojibwe und Inuktitut.

### Eher nicht (Begründung)

- Ozeanien und Südamerika: Rongorongo, Woleai und die Maya-Hieroglyphen sind in Unicode nicht kodiert, es gibt keine Zeichen zum Ausgeben. Beobachten, ob sich das ändert.
- Keilschrift (Sumerisch, Akkadisch): Zeichen haben mehrere Lesungen, die Eingabe über Silbenwerte wäre mehrdeutig.
- Chinesisch (Hanzi) aus Pinyin: Jede Silbe hat sehr viele mögliche Zeichen. Bopomofo deckt den lautlichen Teil ab.
