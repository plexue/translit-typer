# Offene Punkte / To do

Stand: Version 1.8.1 (gemergt als PR #21, Merge-Commit 060585d; kein Tag, kein GitHub-Release; GitHub-Releases sind bis 2.0.0 ausgesetzt). Nächste Version: 1.8.2. Diese Datei zeigt nur den Verweis auf die Plan-Dateien je Version und die Abschnitte ohne Versionsbezug; offene Punkte einer Version stehen nur in deren `TODO-x.x.x.md` (Entscheidung T2 in `docs/entscheidungen-allgemein/todo-struktur.md`). Erledigte Versionen stehen in `DONE.md`. Diese Datei wird bei jeder Änderung gepflegt und auf `main` übertragen. Die Reihenfolge stellt keine Gewichtung dar.

## Versionen

| Version | Stand | Plan-Datei |
|---|---|---|
| 1.8.1 | umgesetzt (PR #21); offene Punkte: Kypros-Hinweis, Quellen gegenlesen, Zahl- und Abschnittszeichen bei Imperial Aramaic, Tastenleiste, `vowels.test.js` | `TODO-1.8.1.md` |
| 1.8.2 | Entwurf: Prüfung der Bestandssysteme; Runde 1 nur `cu` (Akzente, Priorität hoch), Runde 2 Griechisch und Evenki/Ewenisch (Makron; Entscheidungen L1 bis L17 bestätigt, Code offen), erste Region als Runde 3; Fragen A1 bis A7 im Umfang beantwortet (E3 bis E40), Umsetzung offen; B7 offen; B3, B5 und B6 nach 1.9.0 verschoben | `TODO-1.8.2.md` |
| 1.8.3 | Entwurf: Umfang offen | `TODO-1.8.3.md` |
| 1.8.4 | Entwurf: Akut (Bulgarisch: Gravis) als Kombinationszeichen bei den slawischen kyrillischen Schriften; Fragen F1 bis F5, F7 und F8 beantwortet, F6 (Darstellung, Prüfung durch den Nutzer bis 1.8.8) offen | `TODO-1.8.4.md` |
| 1.8.5 | Entwurf, Entscheidungen D1 bis D11 bestätigt: Varianten-Schalter für Bestandsschriften; sammelt die offenen Punkte der Versionen 1.1.1 bis 1.8.0 | `TODO-1.8.5.md` |
| 1.9.0 | Entwurf: Umfang offen; Abgleich der arabischen Zeichen in `TODO-1.8.5.md`; B3, B5 und B6 aus 1.8.2; Schriftart Ponomar für `cu` aus 1.8.3; Griechisch, weitere Diphthonge aus 1.8.2 | `TODO-1.9.0.md` |
| 1.9.9 | Entwurf: Links zu Omniglot.com und Wikipedia je Schriftsystem auf der Eingabeseite, direkt über der Eingabeschema-Tabelle; Fragen Q1 bis Q6 offen | `TODO-1.9.9.md` |
| 2.0.0 bis 2.3.0 | Entwurf: Ende der Release-Pause, Themefarben, Schriftart-Auswahl, Tags und Releases; Korrekturrunde nach 2.0.0 (Omniglot-Abgleich Evenki/Ewenisch, alte `el`-Einträge) | `TODO-2.0.0.md` |
| 1.0.0 bis 1.8.1 | erledigt | `DONE.md` |

## Zurückgestellt (kein Termin)

- [ ] Kabyle (kein Standard; Schalter für g: ڨ oder ݣ; offen sind č, ǧ, c und j), Fula Ajami (Adamawa; c, ŋ und die Vorgenasalen fehlen in der Tabelle), Tai Viet (Noto-Schriftart prüfen), Blackfoot (Kanadische Silbenschrift; Schriftart offen), Kirgisisch in arabischer Schrift (Tabelle fehlt, siehe unten).

## Ideen und Wünsche

- [ ] Lehnwörter (bis Version 2.5.0): Allgemein fremdschriftige Wörter mitten im Text für alle Schriften eingeben können; speziell arabische, persische und russische Lehnwörter bei Kasachisch und Xiao'erjing.
- [ ] WX-Eingabe für indische Schriften: Eingabe in der WX-Notation (ASCII-Schema aus der Computerlinguistik, entstanden am IIT Kanpur, in der indischen NLP-Forschung verbreitet) als Alternative zur Hindi-Konvention. Merkmale laut Wikipedia: jeder Konsonant und jeder Vokal hat genau ein Zeichen; Kleinbuchstaben für unbehauchte Konsonanten und kurze Vokale, Großbuchstaben für behauchte Konsonanten und lange Vokale; die retroflexen Laute stehen auf `t T d D`, die dentalen auf `w W x X`; Anunasika `z`; die Operatoren `Y`, `V` und `Z` für Zeichen außerhalb von Devanagari und das Nukta. Quellen: Wikipedia (WX notation), Akshar Bharati, Chaitanya und Sangal 1996 (Anhang B). Offen: Schalter oder eigene Schemata, für welche Schriften (`hi bn pa gu or ta te kn ml mr ne sa mai doi hne anp as`, später Newa), Umgang mit den Operatoren, und der Widerspruch zur vorhandenen Eingabe, in der Großbuchstaben die Retroflexe bezeichnen (`T D N`), während `T` in WX ṭh ist. Die Tabelle vor dem Bauen an den Quellen prüfen.
- [ ] Alttürkisch: historische Schreibung mit ausgelassenen mittleren Vokalen als Schalter oder Automatik prüfen.
- [ ] Lepcha: Nukta (U+1C37) ergänzen (das Ran-Zeichen U+1C36 ist seit 1.8.0 umgesetzt).
- [ ] Meilensteine (GitHub Milestones) definieren, zum Beispiel: 1.8.0 (erledigt: 11 Schriften, Varianten-Schalter, zusammengeführte Beispiele), 1.8.1 (erledigt: zwei neue Schriften), 1.8.2 (Prüfung der Bestandssysteme), 1.8.5 (Varianten-Schalter für Bestandsschriften), 2.0.0 (Ende der Release-Pause, Altlasten aufräumen), Darstellung (2.0.0 bis 2.3.0: Themefarben und Schriftart-Auswahl), Qualität (Tests für alle Schriften, Hinweistexte), Technik (Schriftarten selbst hosten, Hinweis auf neue Versionen, UI-Tests stabilisieren) und Neue Schriften (Vorrat nach Regionen). Anlegen und offene Punkte zuordnen; Zeitpunkt offen.
- [ ] Klassisches Latein als Ausgabe (Beispiel: Latium → LATIVM). Grundregel: Großbuchstaben, U und V ergeben V, J ergibt I. Offen: Worttrenner (Interpunkt), W als VV und die claudischen Buchstaben.
- [ ] Vokalzeichen-Schalter für Sindhi und Shahmukhi (Urdu hat ihn bereits). Klären, ob sie die Urdu-Regeln übernehmen oder eigene Regeln brauchen (siehe nächster Punkt).
- [ ] Tests für alle Schriften: Umfang klären (zum Beispiel Rundlauf- oder Beispieltest je Schrift, Prüfung der Zeichentabellen gegen die Schemaübersicht).
- [ ] Vokalisierungs-Schalter für die übrigen arabisch basierten Schriften (Persisch, Urdu, Paschto und Sorani sind seit 1.3.0 dabei, Arabisch in der Umschrift seit 1.6.0): Arabisch (Buckwalter), Sindhi, Shahmukhi, Bosnisch-Arabisch, Belarussisch-Arabisch, Ottomanisch, Jawi, Pegon, Hausa Ajami und Wolofal. Die Zeichen werden automatisch gesetzt, wo die Regeln es erlauben. Das Pegon mit Kasra, Damma und Sukun hängt daran. Sindhi und Shahmukhi nutzen den Konverter von Persisch und brauchen eigene Regeln.
- [ ] Richtigen gemeinsamen Beispieltext pro Schrift schreiben (ersetzt „Beispieltexte erweitern“): ein Text, der in allen Schriften umwandelbar ist, eigene Sätze oder frei lizenziert, Quelle in `CHANGES.md` und `NOTICE.md`. Bis dahin gilt die Übergangslösung aus Version 1.8.0 (drei Beispiele zusammengefügt).
- [ ] Weitere Varianten-Schalter: Der Mechanismus besteht seit 1.8.0 (Xiao'erjing). Tsakonisch und ähnliche Fälle sind für 1.8.5 geplant (siehe `TODO-1.8.5.md`). Später Kabyle (g), Fula Ajami (Dialekte), weitere nach Bedarf.
- [ ] Xiao'erjing: Alltags-System. Beschlossen, aber ohne belegte Zeichentabelle; warten, bis eine Quelle vorliegt.
- [ ] Batak: weitere Dialekte (Karo, Simalungun, Mandailing, Pakpak), wenn belegte Tabellen vorliegen (Toba ist seit 1.8.0 dabei).
- [ ] Arabische Schriften: Zeichenabdeckung von Noto Sans Arabic prüfen (zum Beispiel ڭ, ݣ, ٴ und die Kaschmiri-Zeichen); bei Lücken eine zweite Familie ergänzen (zum Beispiel Noto Naskh Arabic).
- [ ] Sonderformen für Serbisch und Bulgarisch in Kyrillisch (für eine spätere Version zurückgestellt).
- [ ] Englische Oberfläche (Interface, Hinweise und Beispiele zweisprachig; Umfang noch offen).
- [ ] Favicon pro Alphabet? (Idee, noch zu prüfen)
- [ ] Export? (Idee, Formate und Umfang offen)
- [ ] Markdown und Rich Text? (Idee, Umfang offen; der Markdown-Modus mit Vorschau und „HTML kopieren“ besteht bereits)
- [ ] Font-Picker? (Idee: Schriftart pro Zielschrift wählbar; siehe `TODO-2.0.0.md`)
- [ ] Umschriften des Chinesischen ineinander umwandeln: Pinyin, Gwoyeu Romatzyh, Yale und Wade-Giles (in beide Richtungen).

## Vorschläge von Perplexity

- [ ] Google-Fonts-Schriften selbst hosten (WOFF2 im Repository, `@font-face` in `style.css`, OFL-Text und Copyright-Hinweis beilegen). Dann entfällt die Übertragung der IP-Adresse an Google. Siehe `NOTICE.md`.
- [ ] Release-Prüfliste in `README.md` abarbeiten, bevor ein Tag gesetzt wird.
- [ ] Release-Prüfliste in `README.md` ergänzen: Zweige nicht wie den Tag benennen (sonst scheitert das Pushen des Tags) und vor `git add -A` die Dateiliste mit `git status --short` prüfen.
- [ ] `tests/ui-smoke.test.js` arbeitet mit festen Wartezeiten und scheiterte auf langsameren Rechnern zufällig. Langfristig auf Ereignisse statt feste Wartezeiten umstellen.
- [ ] Browser-Cache nach Updates: Der Service Worker liefert zuerst den Cache und lädt neu im Hintergrund; Nutzer sehen eine neue Version erst nach dem zweiten Laden. Optional einen Hinweis „Neue Version verfügbar“ mit Neuladen-Knopf ergänzen.
- [ ] Release-Prüfliste in `README.md` ergänzen: Vor dem Anlegen neuer Dateien prüfen, ob der Name schon existiert (in 1.5.1 wurde `tests/notes.test.js` versehentlich überschrieben und aus `main` wiederhergestellt).
- [ ] Release-Prüfliste in `README.md` ergänzen: Bei einer neuen Schrift oder einem neuen Schema `tests/golden.json` (`npm run golden`, danach `git diff --numstat` prüfen: keine gelöschten Zeilen) und `tests/vowels.test.js` (Liste der vokalisierbaren Schemata) mitpflegen; sonst scheitern zwei Tests (so in 1.6.0).

## Neue Schriften (Vorschläge von Perplexity)

Auswahl nach Omniglot (Schriften nach Kontinenten), den Unicode-Versionen 16 und 17 und der Liste der noch nicht kodierten Schriften. Regionen mit wenigen Einträgen (Südostasien, Afrika, Südasien, Amerika) stehen vorn. Vor dem Bauen wird jede Zuordnung an Quellen geprüft; die Aufwandsangaben sind Schätzungen. Neue Unicode-Schriften brauchen eine Schriftart, die sie darstellt: vorher prüfen, ob es eine passende Noto-Familie gibt. Schriften der Versionen bis 1.8.1 stehen in `DONE.md`, die zurückgestellten Schriften in „Zurückgestellt“; sie werden hier nicht noch einmal geführt.

### Afrika

- [ ] Ajami für weitere Sprachen (Swahili ist seit 1.8.0 dabei, Fula bei den zurückgestellten): Mandinka, Songhay, Kanuri, Yoruba und Tamasheq.
- [ ] Beria Erfe (Zaghawa, Tschad und Sudan; neu in Unicode 17). Noch keine Noto-Schriftart; erst angehen, wenn eine Schriftart verfügbar ist.
- [ ] Amharisch und Tigrinya mit eigenen Eingabekonventionen (zuerst prüfen, wie `gez` aufgebaut ist).
- [ ] Tifinagh-Varianten für Berber (Neo-Tifinagh, Amtsschrift für Tamazight in Marokko seit 2003); zuerst prüfen, ob eine Tifinagh-Schrift schon im Projekt ist (`tfng` ist vorhanden).

### Südostasien

- [ ] Indonesische Abugidas: Lampung, Sasak, Cham (Batak ist seit 1.8.0 dabei; Lontara und Rejang sind seit 1.2.0 dabei).
- [ ] Shan, Mon und Tai Yo (neu in Unicode 17; Tai Viet steht bei den zurückgestellten).

### Südasien

- [ ] Limbu, Chakma, Saurashtra (Newa und Lepcha sind seit 1.8.0 dabei; Meetei Mayek ist seit 1.2.0 dabei).
- [ ] Neue Schriften aus Unicode 16 und 17: Ol Onal, Sunuwar, Gurung Khema, Kirat Rai, Tolong Siki, Tulu-Tigalari (wenige Quellen).
- [ ] Arabische Schrift in Südasien: Belutschisch, Brahui, Saraiki.

### Europa, Naher Osten, Zentralasien

- [ ] Kirgisisch in arabischer Schrift, sobald die vollständige Zeichentabelle vorliegt (Omniglot hat sie als Grafik). Regel: ق und ع nur mit Hinterzungenvokalen, ك und گ nur mit Vorderzungenvokalen.
- [ ] Jiddisch (YIVO-Orthographie, hebräische Schrift) und Ladino.
- [ ] Weitere kleine Alphabete der Antike, die in `src/34-regions.js` fehlen: Lykisch, Lydisch, Karisch und Altpermisch (Noto-Familien und Quellen vorher prüfen).

### Amerika

- [ ] Carrier (Kanadische Silbenschrift); ergänzen Cherokee, Cree, Ojibwe und Inuktitut (Osage ist seit 1.5.0 dabei, Blackfoot bei den zurückgestellten). Hinweis: `chr`, `cr`, `oj` und `iu` stehen schon in der Region Nordamerika; zuerst prüfen, was fehlt.

### Eher nicht (Begründung)

- Ozeanien und Südamerika: Rongorongo, Woleai und die Maya-Hieroglyphen sind in Unicode nicht kodiert, es gibt keine Zeichen zum Ausgeben. Beobachten, ob sich das ändert.
- Keilschrift (Sumerisch, Akkadisch): Zeichen haben mehrere Lesungen, die Eingabe über Silbenwerte wäre mehrdeutig.
- Chinesisch (Hanzi) aus Pinyin: Jede Silbe hat sehr viele mögliche Zeichen. Bopomofo deckt den lautlichen Teil ab.
