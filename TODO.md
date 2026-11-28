# Offene Punkte / To do

Stand: Version 1.0.0, Arbeit an 1.1.0 (Jawi und Pegon). Diese Datei wird bei jeder Änderung gepflegt und auf `main` übertragen. Die Reihenfolge stellt keine Gewichtung dar.

## In Arbeit (Version 1.1.0)

- [ ] Jawi (`jawi`, Malaiisch in arabischer Schrift, Eingabe in Rumi). Entschieden: Vokale regelbasiert nach den Tendenzen der Rechtschreibung (Näherung mit Ausnahmen), `k` ergibt ک und `q` ergibt ق, Zahlen westlich, Wiederholung mit `anak2`. Beispiele aus Wikipedia und eigene Wörter, Quelle in `NOTICE.md`.
- [ ] Pegon Javanisch (`pegj`) und Pegon Sundanesisch (`pegs`): kahle Form mit e-pepet (ۤ) und Fatha bei é und o, Cluster am Wortanfang (Nasal plus Verschlusslaut: vorangestelltes اَ; sonst Pepet). Vokalisierte Variante über den Vokalisierungs-Schalter (siehe unten). Madurisch und Gorontalo später.
- [ ] Pegon: Vokalfolgen mit Hamza-Sonderformen (zum Beispiel aa, ai, au, ae, ao) nach der Tabelle der Wikipedia-Seite zu Pegon. Bisher werden die Vokale nur hintereinander geschrieben (außer ia und ua). Vorher die Tabelle vollständig lesen: im Auszug fehlen Teile (zum Beispiel o am Wortanfang, derzeit اَو angenommen).
- Region Südostasien, Schriftgruppe Arabische Schrift, eigener Konverter wie bei Ottomanisch; Persisch und Sindhi bleiben unberührt.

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
- [ ] Muttersprachliche Prüfung der Beispiele und Zuordnungen, besonders bei den neueren Schriften (Westarmenisch, Ottomanisch, Tsakonisch, Sindhi, Shahmukhi, Arebica, Kitab).
- [ ] Release-Prüfliste in `README.md` abarbeiten, bevor ein Tag gesetzt wird.

## Neue Schriften (Vorschläge von Perplexity)

Auswahl nach Omniglot (Schriften nach Kontinenten), den Unicode-Versionen 16 und 17 und der Liste der noch nicht kodierten Schriften. Regionen mit wenigen Einträgen (Südostasien, Afrika, Südasien, Amerika) stehen vorn. Vor dem Bauen wird jede Zuordnung an Quellen geprüft; die Aufwandsangaben sind Schätzungen. Neue Unicode-Schriften brauchen eine Schriftart, die sie darstellt: vorher prüfen, ob es eine passende Noto-Familie gibt.

### Afrika

- [ ] Ajami (Arabisch für afrikanische Sprachen): Hausa, Wolofal (Wolof), Fula, Swahili und weitere. Aufwand gering bis mittel, wie Sindhi.
- [ ] Beria Erfe (Zaghawa, Tschad und Sudan; neu in Unicode 17).
- [ ] Amharisch und Tigrinya mit eigenen Eingabekonventionen (zuerst prüfen, wie `gez` aufgebaut ist).

### Südostasien

- [ ] Madurisch (Pèghu) und Gorontalo in Pegon (nach Jawi und Pegon Javanisch und Sundanesisch).
- [ ] Indonesische Abugidas: Batak, Lontara (Makasar und Bugis), Rejang, Lampung, Sasak, Cham.
- [ ] Tai Viet, Shan, Mon und Tai Yo (neu in Unicode 17).

### Südasien

- [ ] Meetei Mayek (Manipuri), Newa, Lepcha, Limbu, Chakma, Saurashtra.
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
