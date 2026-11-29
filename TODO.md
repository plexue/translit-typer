# Offene Punkte / To do

Stand: Version 1.8.0 (gemergt als PR #20; kein Tag, kein GitHub-Release; GitHub-Releases sind bis 2.0.0 ausgesetzt). Nächste Version: 1.8.1 (Entscheidungen am 29.11.2026 bestätigt, Umsetzung folgt; Detailfassung in `TODO-1.8.1.md`). Danach 1.8.2 (Prüfung der Bestandssysteme, Detailfassung in `TODO-1.8.2.md`) und 1.8.5 (Varianten-Schalter für Bestandsschriften). Diese Datei wird bei jeder Änderung gepflegt und auf `main` übertragen. Die Reihenfolge stellt keine Gewichtung dar.

## Plan Version 1.8.1 (Entscheidungen bestätigt, Umsetzung offen)

Umfang: zwei neue, einfache Schriften (Auswahl des Assistenten). Detailfassung: `TODO-1.8.1.md`; Entscheidungen: `docs/entscheidungen-1.8.1/armi.md` und `cprt.md` (alle Vorschläge am 29.11.2026 angenommen).

- [ ] Imperial Aramaic (`armi`, Naher Osten, Gruppe „Hebräisch, Syrisch und Verwandte“, von rechts nach links, 22 Konsonantenbuchstaben, Eingabe wie Phönizisch, Vokale bleiben unverändert, Zahlzeichen und Abschnittszeichen nicht umgesetzt, Noto Sans Imperial Aramaic). Neue Dateien: `src/35w-imperial-aramaic.js`.
- [ ] Kyprische Silbenschrift (`cprt`, Historisches Europa, Gruppe „Antike und frühe Alphabete“, von rechts nach links, 55 Silbenzeichen, Eingabe silbenweise wie Linear B, ohne Aliase, Noto Sans Cypriot). Neue Dateien: `src/35x-cypriot.js`, `src/47p-register-v181.js`.
- [ ] Beispiele und Hinweise beider Schriften in `src/40h-texts-v181.js` (neu).
- [ ] Schriftarten eintragen (`index.html`, `style.css`, `NOTICE.md`), Version erhöhen, `CHANGES.md` (neuer Eintrag ganz oben), `README.md`, `index.html`, `src/`; `tests/golden.json` mit `npm run golden` neu erzeugen und nur die neuen Zeilen prüfen; `tests/vowels.test.js` mitpflegen.
- [ ] Wikipedia-Artikel „Cypriot syllabary“ vollständig gegenlesen (Silbenstruktur, Doppelwerte, geschlossene Silben); der Abruf war gekürzt.

## Plan Version 1.8.2 (Entwurf): Bestandssysteme prüfen und verbessern

Ab Version 1.8.2 werden die vorhandenen Schriften und Eingabesysteme gegen belegte Quellen geprüft und verbessert (Wunsch des Nutzers vom 29.11.2026). Detailfassung, Prüfkriterien und offene Fragen B1 bis B7: `TODO-1.8.2.md`.

- [ ] Priorität hoch (bestätigt am 29.11.2026): Akzente im Altkirchenslavischen (`cu`). Alle Einzelheiten offen, Fragen A1 bis A7 und Quellen in `docs/entscheidungen-1.8.2/akzente-cu.md`; Annahme: erste Aufgabe der Runde 1.
- [ ] Fragen B1 bis B7 beantworten (Umfang je Runde, Reihenfolge, Prüfbericht je Schrift, Fehler und Verbesserungen, Tests, Muttersprachler, Verhältnis zu 2.0.0).
- [ ] Runde 1 festlegen und prüfen; Annahme: weitere Runden folgen als Patch-Versionen (1.8.3, 1.8.4); noch nicht bestätigt.
- [ ] Die „Offen aus Version …“-Abschnitte weiter unten sind die Ausgangsliste der Prüfung.

## Plan Version 1.8.5 (Entwurf): Varianten-Schalter für Bestandsschriften

Fälle wie Tsakonisch sollen als Varianten mit Variantenumschalter angelegt werden (Wunsch des Nutzers vom 29.11.2026, Version 1.8.5).

Ausgangslage (am Quelltext gelesen, 29.11.2026):

- Tsakonisch besteht aus zwei getrennten Schemata: `tsa` (Digraphen) und `tsc` (Costakis), beide mit `type:'tsakonian'`, beide auf der Karte von Neugriechisch (`SCHEMES.el.map`) plus Zusatzzeichen (`src/35d-tsakonian.js`, Konverter in `src/47c-tsakonian-register.js`). Beide stehen in der Region „Balkan und Südeuropa“ und in der Schriftgruppe „Griechisch“.
- Der Mechanismus für Varianten besteht seit 1.8.0 (`src/47l-variants.js`): Ein Schema nennt `variantTitle` und `variants [{ key, label }, ...]`, der erste Eintrag ist der Standard, der Konverter erhält `opts.variant`. Erster Nutzer ist Xiao'erjing.

Offene Fragen (vor dem Bauen vorlegen):

- [ ] D1 Zielstruktur für Tsakonisch: ein Schema (zum Beispiel `tsa`) mit den Varianten Digraphen und Costakis; Annahme: Digraphen ist der Standard (erster Eintrag), `tsc` entfällt als eigenes Schema.
- [ ] D2 Verhalten bisheriger Auswahl: Prüfen, ob die Kennung `tsc` irgendwo gespeichert oder verlinkt wird (zum Beispiel im Browser oder in der Adresse); nicht geprüft.
- [ ] D3 Tests: Die Zeilen von `tsc` in `tests/golden.json` ändern sich absichtlich; vorher klären, wie sie erhalten bleiben (zum Beispiel als Variante im selben Schema), und in `CHANGES.md` vermerken.
- [ ] D4 Weitere Fälle: Prüfen, welche Schemata zusammengehören. Kandidaten (Annahme, nicht gelesen): `run`, `run2` und `fuh` (drei Runenreihen, historisch eigene Systeme, vermutlich besser getrennt lassen), `ota` und `otm`, `pegj` und das sundanesische Pegon, `bsar` und `bear`. Regel vorschlagen: Variante, wenn dieselbe Schrift und Sprache unterschiedlich geschrieben wird; eigenes Schema, wenn Schriftsystem oder Sprache verschieden sind.
- [ ] D5 Hinweistexte: je Schema ein Hinweis (höchstens 450 Zeichen) mit den Varianten; Kennzeichnung „Nicht von Muttersprachlern geprüft.“ wo zutreffend.
- [ ] D6 Zusammenhang mit Version 1.8.2: Die Prüfrunden können Kandidaten für D4 liefern.

## Zurückgestellt (kein Termin)

- [ ] Kabyle (kein Standard; Schalter für g: ڨ oder ݣ; offen sind č, ǧ, c und j), Fula Ajami (Adamawa; c, ŋ und die Vorgenasalen fehlen in der Tabelle), Tai Viet (Noto-Schriftart prüfen), Blackfoot (Kanadische Silbenschrift; Schriftart offen), Kirgisisch in arabischer Schrift (Tabelle fehlt, siehe unten).

## Offen aus Version 1.8.0

Details je Schrift in `TODO-1.8.1.md`.

- [ ] Swahili Ajami: Betonungsträger der vollen Konvention (vorletzte Silbe) fehlen.
- [ ] Kasachisch (China): ц ё э sind abgeleitet, nicht belegt; Quellen uneinheitlich bei Х (ح oder خ).
- [ ] Kaschmiri: Jazm über mittlerem -r und -j und feinere Reihenfolge der Kombinationszeichen fehlen.
- [ ] Xiao'erjing: `-eng` in der Quelle uneinheitlich; Silben ohne Eintrag (ei, eng, den, kei, nia) bleiben lateinisch; Erhua fehlt; Formen von `bing` und `ling` prüfen.
- [ ] Newa: Nukta-Formen für Newar nicht belegt; Ziffern, OM, Avagraha und Final Anusvara fehlen.
- [ ] Lepcha: Quellen (r12a, Wikipedia) vollständig gegenlesen; `ʒ`, Nukta und Satzzeichen fehlen; Grenzfälle der Endkonsonanten.
- [ ] Batak (Toba): Quellen vollständig gegenlesen; Kongressform 2022, `x`; Annahme `t` = ᯖ.
- [ ] Alttürkisch: Yenisei-Buchstaben und ORKHON OP fehlen; Ligaturbedingungen außer oq und ök aus dem Vokal abgeleitet.
- [ ] Todhri: Betonungszeichen und Ligatur të fehlen; Namensliste von Unicode 16.0 gegenlesen.

## Ausblick Versionen 2.0.0 bis 2.3.0

- [ ] Themefarben: Ab Version 2.0.0 besprechen, bis Version 2.3.0 umsetzen. Nutzer wählen die Themefarben über ein Schaltelement, ähnlich wie beim Dunkelmodus (die Auswahl wird im Browser gespeichert und wirkt zusammen mit hell und dunkel). Offen: Zahl und Art der Paletten, Kontrast und Lesbarkeit prüfen, Auswirkungen auf `style.css` und die Vorschau.
- [ ] Schriftart-Auswahl: Sans-Serif wählbar machen (ab 2.0.0 besprechen, bis 2.3.0 umsetzen). Offen: Gilt die Auswahl für die Oberfläche, die Ausgabe oder beides, wird auch Serif angeboten, und was passiert bei Schriften ohne passende Familie? Hängt mit dem Font-Picker (siehe Ideen) und den Schriftarten der Zielschriften zusammen.

## Offen aus Version 1.7.0

- [ ] Altungarisch: Entscheiden, ob die Zahlzeichen mit dem Faktor vor Hunderter und Tausender (`#200`, `#25000`) und die automatischen Ligaturen so gewünscht sind. Offen: eine Schaltermöglichkeit für Ligaturen aus, `#0` und Zahlen ab 1000000.
- [ ] Altungarisch: q, w und y stehen als Zuordnung auf k, v und i. oldhungarian.eu führt sie auch als eigene Doppelformen; entscheiden, ob eine Auswahl angeboten wird.
- [ ] Tag `v1.7.0`: offen, ob er gesetzt wird. GitHub-Releases sind bis 2.0.0 ausgesetzt.

## Offen aus Version 1.6.0

- [ ] Arabisch, Umschrift: Hamzat al-waṣl (ابن, اسم) lässt sich nicht eingeben, ein Vokal am Wortanfang ergibt immer einen Hamza-Träger (أ إ). Eine Eingabe-Markierung klären.
- [ ] Arabisch, Umschrift: Sonderfälle dokumentieren oder entschärfen: `ah` am Wortende ergibt immer ة (`shah` → `\` zum Trennen), und die Großbuchstaben S T D Z H gelten als emphatisch (`Salām` → صلام, Namen am Satzanfang).
- [ ] Arabizi: Die Ziffernbelegung folgt der üblichen Chat-Belegung (8 ق, 9 ص). Regional gibt es Abweichungen (zum Beispiel 2 oder 9 für ق); optional wählbar machen.
- [ ] Arabisch, Umschrift: In der Suche der Sprachauswahl (Alias in `script.js`) die Begriffe „Arabizi“, „DIN 31635“ und „Chat-Alphabet“ ergänzen.
- [ ] Tag `v1.6.0`: offen, ob er gesetzt wird. GitHub-Releases sind bis 2.0.0 ausgesetzt (Tag und Release v1.5.2 bestehen).
- [ ] `CHANGES.md`, Eintrag 1.1.0: Dort steht „NaN Tests“; die Testzahl nachtragen.

## Offen aus Version 1.5.2

- [ ] Swanisch: Segoe UI zeigt die Kombinationszeichen nur unter Windows und mit nach rechts verschobenen Akzenten. Auf anderen Systemen bleiben vermutlich Kästchen (Noto Serif Georgian hat die Zeichen nicht in der cmap, siehe Projekt notofonts/georgian, Eintrag 7). Bessere Lösung suchen (selbst gehostete Schrift mit richtig sitzenden Kombinationszeichen oder Fix in Noto abwarten) und den Swanisch-Hinweis um eine Warnung ergänzen, falls keine Lösung kommt. Auf macOS, Linux und Android prüfen.

## Offen aus Version 1.5.1

- [ ] Die alten, langen Hinweistexte in `src/37-notes-a.js`, `src/39-notes-b.js` und den `39…`-Dateien entfernen: Seit 1.5.1 überschreibt `src/39p-notes-short.js` sie, sie sind toter Text. Entweder die gekürzten Texte an die Ursprungsorte zurückführen und `39p` löschen, oder `39p` behalten und die alten Einträge streichen.
- [ ] 20 Hinweise liegen noch zwischen 450 und 658 Zeichen (jawi, bug, fa, pegj, wol, bo, ur, hau, hung, osge, mni, mnt, rej, ota, bopo, bear, otm, shaw, xs, tod). Weiter straffen oder die Schemaübersicht um die fehlenden Angaben erweitern (Vokal- und Anfangsformen bei Jawi und Pegon, Lonsum, Erweiterungszeichen und Ziffern bei Meetei Mayek, Konsonanten- und Vokallisten bei Rejang, Lontara und Birmanisch). Danach die Obergrenze in `tests/notes-short.test.js` von 700 absenken.
- [ ] Die übrigen Hinweise (bis 450 Zeichen) auf Wiederholungen aus der Schemaübersicht prüfen.
- [ ] Installierbarkeit außerhalb von Chrome und Edge prüfen (Firefox, Safari auf iOS, Chrome auf Android).
- [ ] Das Skript zur Verlustprüfung der Hinweise (alte gegen neue `engine.js`) liegt nur im Temp-Verzeichnis. Bei Bedarf als Werkzeug nach `tools/` übernehmen.

## Offen aus Version 1.5.0

- [ ] Altungarisch: Die Varianten von ö, ü und ű (Nikolsburg, Rudimenta, Forrai-Rechtschreibung) von Kennern prüfen lassen und gegebenenfalls eine Auswahl anbieten. Derzeit: ö und ü Nikolsburg, ű Rudimenta.
- [ ] Shavian: Eingabe nach Buchstabennamen oder nach englischer Rechtschreibung (Wörterbuch) als Alternative zur Lautschrift; Namenpunkt und die Abkürzungen (the, of, and, to, for) eventuell automatisch setzen.
- [ ] Shavian steht bei „Historisches Europa“ als Behelf, weil keine Region passt. Prüfen, ob eine eigene Region oder eine andere Zuordnung besser ist.
- [ ] Osage: Längen- und Tonzeichen werden nur durchgereicht. Regeln für Betonung und Dehnung und die Reihenfolge der Kombinationszeichen prüfen.

## Offen aus Version 1.4.0

- [ ] Prüfen, ob die einmaligen Skripte `tools/flatten-merge.js` und `tools/split-engine.js` bleiben sollen (das Verzeichnis `previous-versions/` ist seit 1.5.0 entfernt).
- [ ] Hamza-Träger bei Persisch, Urdu und Paschto: entscheiden, ob lange Vokale (zum Beispiel `u` in Persisch) als Vorvokal zählen sollen. Derzeit zählen nur kurze Vokale.

## Offen aus Version 1.3.0

- [ ] GitHub-Release v1.3.0: Der Titel enthält einen Tippfehler („Vokalezeichen-Schalter“); in „Vokalzeichen-Schalter“ ändern.
- [ ] Schalter für weitere arabisch basierte Schriften (siehe Ideen).

## Offen aus Version 1.2.0

- [ ] GitHub-Release v1.2.0: Titel und Beschreibung sind noch leer; nachtragen (Text aus `CHANGES.md`).
- [ ] Schriftarten prüfen: Werden Hausa Ajami und Wolofal ohne Kästchen dargestellt, oder braucht es Scheherazade New? (Noto Sans Rejang, Noto Sans Buginese und Noto Sans Meetei Mayek sind seit 1.3.0 eingetragen.)
- [ ] Meetei Mayek: offen sind das Lonsum ꯢ, die Satzzeichen des Erweiterungsblocks und die Schreibung der Anfangsvokale e und o (derzeit die moderne Form mit ꯑ).

## Offen aus Version 1.1.1

- [ ] Pegon: weitere Vokalfolgen (zum Beispiel aa, ae, ea) und die genaue Schreibung von ia und ua prüfen (derzeit Annahme).
- [ ] Pegon Sundanesisch: genaue Schreibung von eu klären (derzeit wie Pepet).
- [ ] Jawi: Das Hamza steht als eigener Buchstabe ء; die Beispiele der Library of Congress setzen es teils auf einen Träger (zum Beispiel ؤ). Prüfen, welche Form gelten soll.
- [ ] Pegon mit Kasra, Damma und Sukun (vokalisierte Form); hängt am Vokalisierungs-Schalter.
- [ ] Madurisch (Pèghu) und Gorontalo in Pegon.

## Erledigt

- [x] Version 1.8.0: elf neue Schriften (arabische Schrift: Swahili Ajami, Berber/Tashelhit, Uigurisch, Kasachisch in China, Kaschmiri, Xiao'erjing; außerdem Newa, Lepcha, Batak Toba, Alttürkisch/Orkhon und Todhri), 208 Schriften, Varianten-Schalter als Auswahlliste (erster Nutzer: Xiao'erjing), mehrzeilige Beispiele (`EXAMPLE_TEXTS`), Schriftarten Noto Sans Newa, Lepcha, Batak, Old Turkic und Noto Serif Todhri eingetragen, 240 Tests (PR #17 bis #20). `tests/golden.json`: 110 Zeilen hinzugefügt, keine gelöscht. Kein Tag, kein GitHub-Release.
- [x] Version 1.7.0: Altungarisch mit den neun Ligaturen (automatisch, `\` verhindert sie), q = k, w = v, x = k + sz, y = i und Zahlzeichen mit `#` (additiv, Hunderter und Tausender mit vorangestelltem Faktor), 160 Tests (PR #16). `tests/golden.json` nur in zwei Altungarisch-Zeilen geändert. Kein GitHub-Release.
- [x] Version 1.6.0: Arabisch, Umschrift (DIN 31635) und Arabizi (Schema `arn`, Naher Osten) mit Vokalzeichen-Schalter, Hamza-Trägern, Artikel, Tanwin und den Wortende-Alternativen für ى und ة; `tests/golden.json` nur um `arn` ergänzt, 154 Tests (PR #15). Kein GitHub-Release.
- [x] Version 1.5.2: Swanisch mit Segoe UI für Ausgabe, Vorschau und Schema-Tabelle (Kästchen bei den Kombinationszeichen unter Windows), 148 Tests (PR #14). Tag und Release v1.5.2 bestehen.
- [x] Version 1.5.1: Installieren-Fix (PNG-Icons in Manifest, `index.html` und `sw.js`, der Installieren-Button erscheint) und 41 Hinweise über 450 Zeichen auf die Besonderheiten gekürzt (`src/39p-notes-short.js`), 146 Tests (PR #13).
- [x] Version 1.5.0: Shavian (48 Buchstaben), Altungarisch (Rovás, rechts nach links, 39 Buchstaben) und Osage (36 Buchstaben mit Nasalpunkt), 196 Schriften, Schriftarten Noto Sans Shavian, Old Hungarian und Osage eingetragen, 143 Tests (PR #12). Das Verzeichnis `previous-versions/` ist entfernt, `.gitignore` bereinigt, `patch-release-names.js` gelöscht.
- [x] Version 1.4.0: Tanwin (`+an`, `+in`, `+un`), Madda und Hamza-Träger für Persisch, Urdu und Paschto (auch ohne den Schalter), Hinweistexte für Persisch, Urdu, Paschto und Sorani auf die Besonderheiten gekürzt, 119 Tests (PR #11). Die Meta-Beschreibung in `index.html` nennt bereits „über 190 Schriften“.
- [x] Version 1.3.0: Vokalisierungs-Schalter (Option `vowels`, Standard aus) für Persisch, Urdu, Paschto und Sorani mit Fatha, Kasra, Damma, Sukun und Schadda; Schriftarten für Rejang, Buginese und Meetei Mayek eingetragen, 109 Tests (PR #10).
- [x] Version 1.2.0: Hausa Ajami, Wolofal, Meetei Mayek (mit Erweiterungsblock), Lontara (Bugis) und Rejang, 193 Schriften, 101 Tests (PR #9).
- [x] Version 1.1.1: Jawi-Hamza, Pegon Anfangsformen und Vokalfolgen, UI-Test mit längeren Wartezeiten (PR #8).
- [x] Version 1.1.0: Jawi, Pegon Javanisch und Pegon Sundanesisch, 188 Schriften (PR #7).
- [x] Version 1.0.0 (PR #6) auf Basis von v70 (PR #5): Westarmenisch, Ottomanisch, Tsakonisch.

## Ideen und Wünsche

- [ ] Lehnwörter (bis Version 2.5.0): Allgemein fremdschriftige Wörter mitten im Text für alle Schriften eingeben können; speziell arabische, persische und russische Lehnwörter bei Kasachisch und Xiao'erjing.
- [ ] WX-Eingabe für indische Schriften: Eingabe in der WX-Notation (ASCII-Schema aus der Computerlinguistik, entstanden am IIT Kanpur, in der indischen NLP-Forschung verbreitet) als Alternative zur Hindi-Konvention. Merkmale laut Wikipedia: jeder Konsonant und jeder Vokal hat genau ein Zeichen; Kleinbuchstaben für unbehauchte Konsonanten und kurze Vokale, Großbuchstaben für behauchte Konsonanten und lange Vokale; die retroflexen Laute stehen auf `t T d D`, die dentalen auf `w W x X`; Anunasika `z`; die Operatoren `Y`, `V` und `Z` für Zeichen außerhalb von Devanagari und das Nukta. Quellen: Wikipedia (WX notation), Akshar Bharati, Chaitanya und Sangal 1996 (Anhang B). Offen: Schalter oder eigene Schemata, für welche Schriften (`hi bn pa gu or ta te kn ml mr ne sa mai doi hne anp as`, später Newa), Umgang mit den Operatoren, und der Widerspruch zur vorhandenen Eingabe, in der Großbuchstaben die Retroflexe bezeichnen (`T D N`), während `T` in WX ṭh ist. Die Tabelle vor dem Bauen an den Quellen prüfen.
- [ ] Alttürkisch: historische Schreibung mit ausgelassenen mittleren Vokalen als Schalter oder Automatik prüfen.
- [ ] Lepcha: Nukta (U+1C37) ergänzen (das Ran-Zeichen U+1C36 ist seit 1.8.0 umgesetzt).
- [ ] Meilensteine (GitHub Milestones) definieren, zum Beispiel: 1.8.0 (erledigt: 11 Schriften, Varianten-Schalter, zusammengeführte Beispiele), 1.8.1 (zwei neue Schriften), 1.8.2 (Prüfung der Bestandssysteme), 1.8.5 (Varianten-Schalter für Bestandsschriften), 2.0.0 (Ende der Release-Pause, Altlasten aufräumen), Darstellung (2.0.0 bis 2.3.0: Themefarben und Schriftart-Auswahl), Qualität (Tests für alle Schriften, Hinweistexte), Technik (Schriftarten selbst hosten, Hinweis auf neue Versionen, UI-Tests stabilisieren) und Neue Schriften (Vorrat nach Regionen). Anlegen und offene Punkte zuordnen; Zeitpunkt offen.
- [ ] Klassisches Latein als Ausgabe (Beispiel: Latium → LATIVM). Grundregel: Großbuchstaben, U und V ergeben V, J ergibt I. Offen: Worttrenner (Interpunkt), W als VV und die claudischen Buchstaben.
- [ ] Vokalzeichen-Schalter für Sindhi und Shahmukhi (Urdu hat ihn bereits). Klären, ob sie die Urdu-Regeln übernehmen oder eigene Regeln brauchen (siehe nächster Punkt).
- [ ] Tests für alle Schriften: Umfang klären (zum Beispiel Rundlauf- oder Beispieltest je Schrift, Prüfung der Zeichentabellen gegen die Schemaübersicht).
- [ ] Vokalisierungs-Schalter für die übrigen arabisch basierten Schriften (Persisch, Urdu, Paschto und Sorani sind seit 1.3.0 dabei, Arabisch in der Umschrift seit 1.6.0): Arabisch (Buckwalter), Sindhi, Shahmukhi, Bosnisch-Arabisch, Belarussisch-Arabisch, Ottomanisch, Jawi, Pegon, Hausa Ajami und Wolofal. Die Zeichen werden automatisch gesetzt, wo die Regeln es erlauben. Das Pegon mit Kasra, Damma und Sukun hängt daran. Sindhi und Shahmukhi nutzen den Konverter von Persisch und brauchen eigene Regeln.
- [ ] Richtigen gemeinsamen Beispieltext pro Schrift schreiben (ersetzt „Beispieltexte erweitern“): ein Text, der in allen Schriften umwandelbar ist, eigene Sätze oder frei lizenziert, Quelle in `CHANGES.md` und `NOTICE.md`. Bis dahin gilt die Übergangslösung aus Version 1.8.0 (drei Beispiele zusammengefügt).
- [ ] Weitere Varianten-Schalter: Der Mechanismus besteht seit 1.8.0 (Xiao'erjing). Tsakonisch und ähnliche Fälle sind für 1.8.5 geplant (siehe oben). Später Kabyle (g), Fula Ajami (Dialekte), weitere nach Bedarf.
- [ ] Xiao'erjing: Alltags-System. Beschlossen, aber ohne belegte Zeichentabelle; warten, bis eine Quelle vorliegt.
- [ ] Batak: weitere Dialekte (Karo, Simalungun, Mandailing, Pakpak), wenn belegte Tabellen vorliegen (Toba ist seit 1.8.0 dabei).
- [ ] Arabische Schriften: Zeichenabdeckung von Noto Sans Arabic prüfen (zum Beispiel ڭ, ݣ, ٴ und die Kaschmiri-Zeichen); bei Lücken eine zweite Familie ergänzen (zum Beispiel Noto Naskh Arabic).
- [ ] Sonderformen für Serbisch und Bulgarisch in Kyrillisch (für eine spätere Version zurückgestellt).
- [ ] Englische Oberfläche (Interface, Hinweise und Beispiele zweisprachig; Umfang noch offen).
- [ ] Favicon pro Alphabet? (Idee, noch zu prüfen)
- [ ] Export? (Idee, Formate und Umfang offen)
- [ ] Markdown und Rich Text? (Idee, Umfang offen; der Markdown-Modus mit Vorschau und „HTML kopieren“ besteht bereits)
- [ ] Font-Picker? (Idee: Schriftart pro Zielschrift wählbar; siehe Ausblick 2.0.0 bis 2.3.0)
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

Auswahl nach Omniglot (Schriften nach Kontinenten), den Unicode-Versionen 16 und 17 und der Liste der noch nicht kodierten Schriften. Regionen mit wenigen Einträgen (Südostasien, Afrika, Südasien, Amerika) stehen vorn. Vor dem Bauen wird jede Zuordnung an Quellen geprüft; die Aufwandsangaben sind Schätzungen. Neue Unicode-Schriften brauchen eine Schriftart, die sie darstellt: vorher prüfen, ob es eine passende Noto-Familie gibt. Schriften aus dem Plan 1.8.1 und den zurückgestellten Schriften stehen dort und werden hier nicht noch einmal geführt.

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
