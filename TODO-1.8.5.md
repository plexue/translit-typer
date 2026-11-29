# Arbeitsstand Version 1.8.5 (Entwurf)

Diese Datei ist die Detailfassung des Plans für Version 1.8.5. `TODO.md` verweist nur auf sie. Die Tabellen und Begründungen stehen in `docs/entscheidungen-1.8.5/varianten.md`.

Stand: 29.11.2026. Status: Entscheidungen D1 bis D11 bestätigt, Umsetzung offen. Wunsch des Nutzers vom 29.11.2026: Fälle wie Tsakonisch sollen als Varianten mit Variantenumschalter angelegt werden.

## Umfang (bestätigt)

- Fünf sichtbare Einträge mit Umschalter, jede Variante verweist auf ein intern fortbestehendes Schema (D7): Tsakonisch (`tsa`, `tsc`), Ottomanisch (`ota`, `otm`), Pegon (`pegj`, `pegs`), Bosnisch, Serbisch, Kroatisch (`bsc`, `bsar`) und Belarussisch (`be`, `bear`).
- Standardvarianten: Digraphen, Umschrift, Javanisch, Kyrillisch (BSC), Kyrillisch (Belarussisch).
- `bsc` ersetzt `sr` und `bs` (Sprach-Attribut `sr-Cyrl`, Label „Bosnisch, Serbisch, Kroatisch“); `cnr` bleibt getrennt und baut auf `bsc` auf.
- Getrennt bleiben `jawi` und `cnr` (bestätigt) sowie `run`, `run2`, `fuh`, `ar` und `arn` (Annahme, nicht einzeln bestätigt).
- Zählung: Es zählen die Einträge der Liste, nach 1.8.5 sind es 204 (Annahme: 210 nach 1.8.1 minus sechs Einträge).

## Aufgaben (Umsetzung)

- [ ] Mechanismus (D10): Elternschema mit `variantTitle` und `variants [{ key, label, scheme }]`, Kindschema mit `variantOf`, keine Einträge der Kinder in Liste und Beispiel-Chips, gespeichertes Kindschema wird beim Laden als Elterneintrag mit Variante gezeigt.
- [ ] Verhalten der Gruppenansicht, des Vollständigkeitstests und der Beispiel-Chips am Code prüfen, bevor gebaut wird (nicht gelesen).
- [ ] `sr` und `bs` durch `bsc` ersetzen; Fundstellen und Reihenfolge der Änderungen stehen in der Entscheidungsdatei (Abschnitt „Fundstellen von `sr` und `bs`“); danach `cnr` auf `SCHEMES.bsc.map` umstellen.
- [ ] Hinweise je Eintrag (D5), höchstens 450 Zeichen, Varianten darin benannt; der BSC-Hinweis macht keine Aussage zur Amtlichkeit der Schrift; vor dem Schreiben eine Quelle prüfen.
- [ ] Tests: Zeilen von `sr` und `bs` in `tests/golden.json` durch `bsc` ersetzen (absichtliche Änderung, `git diff --numstat` prüfen, in `CHANGES.md` vermerken); Vollständigkeitsprüfung um `variantOf` und `bsc` erweitern; Eingabe-Ausgabe-Fälle von `bsc` als feste Tests erhalten.
- [ ] Gespeicherte Auswahl (`translit.lang`) von `sr` und `bs` auf `bsc` abbilden.
- [ ] Zahl der Schriften in `README.md`, `index.html`, `manifest.webmanifest` prüfen (Meta-Beschreibung „über 200“ bleibt wahr).

## Vor dem Bauen zu lesen (noch nicht gelesen)

Der Rest von `script.js`, `src/43-keysof.js`, `src/47m-register-v180.js`, die Gruppenansicht der Sprachauswahl, `worker.js`, der Golden-Erzeuger unter `tools/` oder `tests/`, `convertPerso`, die Zeilen von `sr` und `bs` in `src/36-examples-a.js`, `src/37-notes-a.js` und `src/40a-examples-v65.js`. Dazu eine Quelle zur Schriftverwendung von Bosnisch, Serbisch und Kroatisch für den BSC-Hinweis.

## Übernommene offene Punkte aus früheren Versionen

Aus `TODO.md` übernommen (Entscheidung T3 in `docs/entscheidungen-allgemein/todo-struktur.md`), Text unverändert. Die Tag- und Release-Punkte stehen in `TODO-2.0.0.md`. Die Prüfung der Bestandssysteme in Version 1.8.2 nutzt diese Liste als Ausgangslage.

### Offen aus Version 1.8.0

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

### Offen aus Version 1.7.0

- [ ] Altungarisch: Entscheiden, ob die Zahlzeichen mit dem Faktor vor Hunderter und Tausender (`#200`, `#25000`) und die automatischen Ligaturen so gewünscht sind. Offen: eine Schalterermöglichkeit für Ligaturen aus, `#0` und Zahlen ab 1000000.
- [ ] Altungarisch: q, w und y stehen als Zuordnung auf k, v und i. oldhungarian.eu führt sie auch als eigene Doppelformen; entscheiden, ob eine Auswahl angeboten wird.

### Offen aus Version 1.6.0

- [ ] Arabisch, Umschrift: Hamzat al-waṣl (ابن, اسم) lässt sich nicht eingeben, ein Vokal am Wortanfang ergibt immer einen Hamza-Träger (أ إ). Eine Eingabe-Markierung klären.
- [ ] Arabisch, Umschrift: Sonderfälle dokumentieren oder entschärfen: `ah` am Wortende ergibt immer ة (`shah` → `\` zum Trennen), und die Großbuchstaben S T D Z H gelten als emphatisch (`Salām` → صلام, Namen am Satzanfang).
- [ ] Arabizi: Die Ziffernbelegung folgt der üblichen Chat-Belegung (8 ق, 9 ص). Regional gibt es Abweichungen (zum Beispiel 2 oder 9 für ق); optional wählbar machen.
- [ ] Arabisch, Umschrift: In der Suche der Sprachauswahl (Alias in `script.js`) die Begriffe „Arabizi“, „DIN 31635“ und „Chat-Alphabet“ ergänzen.
- [ ] `CHANGES.md`, Eintrag 1.1.0: Dort steht „NaN Tests“; die Testzahl nachtragen.

### Offen aus Version 1.5.2

- [ ] Swanisch: Segoe UI zeigt die Kombinationszeichen nur unter Windows und mit nach rechts verschobenen Akzenten. Auf anderen Systemen bleiben vermutlich Kästchen (Noto Serif Georgian hat die Zeichen nicht in der cmap, siehe Projekt notofonts/georgian, Eintrag 7). Bessere Lösung suchen (selbst gehostete Schrift mit richtig sitzenden Kombinationszeichen oder Fix in Noto abwarten) und den Swanisch-Hinweis um eine Warnung ergänzen, falls keine Lösung kommt. Auf macOS, Linux und Android prüfen.

### Offen aus Version 1.5.1

- [ ] Die alten, langen Hinweistexte in `src/37-notes-a.js`, `src/39-notes-b.js` und den `39…`-Dateien entfernen: Seit 1.5.1 überschreibt `src/39p-notes-short.js` sie, sie sind toter Text. Entweder die gekürzten Texte an die Ursprungsorte zurückführen und `39p` löschen, oder `39p` behalten und die alten Einträge streichen.
- [ ] 20 Hinweise liegen noch zwischen 450 und 658 Zeichen (jawi, bug, fa, pegj, wol, bo, ur, hau, hung, osge, mni, mnt, rej, ota, bopo, bear, otm, shaw, xs, tod). Weiter straffen oder die Schemaübersicht um die fehlenden Angaben erweitern (Vokal- und Anfangsformen bei Jawi und Pegon, Lonsum, Erweiterungszeichen und Ziffern bei Meetei Mayek, Konsonanten- und Vokallisten bei Rejang, Lontara und Birmanisch). Danach die Obergrenze in `tests/notes-short.test.js` von 700 absenken.
- [ ] Die übrigen Hinweise (bis 450 Zeichen) auf Wiederholungen aus der Schemaübersicht prüfen.
- [ ] Installierbarkeit außerhalb von Chrome und Edge prüfen (Firefox, Safari auf iOS, Chrome auf Android).
- [ ] Das Skript zur Verlustprüfung der Hinweise (alte gegen neue `engine.js`) liegt nur im Temp-Verzeichnis. Bei Bedarf als Werkzeug nach `tools/` übernehmen.

### Offen aus Version 1.5.0

- [ ] Altungarisch: Die Varianten von ö, ü und ű (Nikolsburg, Rudimenta, Forrai-Rechtschreibung) von Kennern prüfen lassen und gegebenenfalls eine Auswahl anbieten. Derzeit: ö und ü Nikolsburg, ű Rudimenta.
- [ ] Shavian: Eingabe nach Buchstabennamen oder nach englischer Rechtschreibung (Wörterbuch) als Alternative zur Lautschrift; Namenpunkt und die Abkürzungen (the, of, and, to, for) eventuell automatisch setzen.
- [ ] Shavian steht bei „Historisches Europa“ als Behelf, weil keine Region passt. Prüfen, ob eine eigene Region oder eine andere Zuordnung besser ist.
- [ ] Osage: Längen- und Tonzeichen werden nur durchgereicht. Regeln für Betonung und Dehnung und die Reihenfolge der Kombinationszeichen prüfen.

### Offen aus Version 1.4.0

- [ ] Prüfen, ob die einmaligen Skripte `tools/flatten-merge.js` und `tools/split-engine.js` bleiben sollen (das Verzeichnis `previous-versions/` ist seit 1.5.0 entfernt).
- [ ] Hamza-Träger bei Persisch, Urdu und Paschto: entscheiden, ob lange Vokale (zum Beispiel `u` in Persisch) als Vorvokal zählen sollen. Derzeit zählen nur kurze Vokale.

### Offen aus Version 1.3.0

- [ ] Schalter für weitere arabisch basierte Schriften (siehe Ideen in `TODO.md`).

### Offen aus Version 1.2.0

- [ ] Schriftarten prüfen: Werden Hausa Ajami und Wolofal ohne Kästchen dargestellt, oder braucht es Scheherazade New? (Noto Sans Rejang, Noto Sans Buginese und Noto Sans Meetei Mayek sind seit 1.3.0 eingetragen.)
- [ ] Meetei Mayek: offen sind das Lonsum ꯢ, die Satzzeichen des Erweiterungsblocks und die Schreibung der Anfangsvokale e und o (derzeit die moderne Form mit ꯑ).

### Offen aus Version 1.1.1

- [ ] Pegon: weitere Vokalfolgen (zum Beispiel aa, ae, ea) und die genaue Schreibung von ia und ua prüfen (derzeit Annahme).
- [ ] Pegon Sundanesisch: genaue Schreibung von eu klären (derzeit wie Pepet).
- [ ] Jawi: Das Hamza steht als eigener Buchstabe ء; die Beispiele der Library of Congress setzen es teils auf einen Träger (zum Beispiel ؤ). Prüfen, welche Form gelten soll.
- [ ] Pegon mit Kasra, Damma und Sukun (vokalisierte Form); hängt am Vokalisierungs-Schalter.
- [ ] Madurisch (Pèghu) und Gorontalo in Pegon.

## Offene Punkte

- Die Tag- und Release-Punkte aus den Versionen 1.2.0, 1.3.0, 1.6.0 und 1.7.0 stehen in `TODO-2.0.0.md` (Entscheidung T4).
- `CHANGES.md` Zeile 17 nennt für 1.8.0 die Datei `TODO-1.9.0.md`, die im Repo nicht gesehen wurde (alter Fehler im Changelog, kein Teil der Umsetzung).
- Nicht von Muttersprachlern geprüft: Kennzeichnung in den Hinweisen, wo zutreffend.
