# Selkupisch (`sel`): Überarbeitung (Runde 3)

Stand: 02.12.2026 | Status: bestätigt (S5 bis S17 bestätigt; Zeichenlisten am 30.11.2026 gegen Wikipedia en und den Spiegel der Wikipedia ru geprüft)

Auftrag des Nutzers am 30.11.2026: Runde 3 ist Selkupisch (`sel`). Damit ist die in `TODO-1.8.2.md` offene „erste Region“ für Runde 3 ersetzt (Status: bestätigt durch den Auftrag). Eine weitere vorhandene kyrillische Sprache wird mitverbessert: Chantisch (`kca`), siehe S8.

Quellen:
- Wikipedia ru, Selkupische Schrift: https://ru.wikipedia.org/wiki/Селькупская_письменность (gelesen wurde der Spiegel https://selkup.fu-lab.ru/index.php/Селькупская_письменность; ob er der Wikipedia entspricht, ist nicht belegt)
- Wikipedia en, Northern Selkup: https://en.wikipedia.org/wiki/Northern_Selkup
- Wikipedia en, Selkup languages: https://en.wikipedia.org/wiki/Selkup_languages
- Wikipedia de: https://de.wikipedia.org/wiki/Selkupische_Sprache (nicht im Detail gelesen)
- Omniglot: https://omniglot.com/writing/selkup.htm (nur Titel gelesen)
- Oxford Guide to the Uralic Languages, Kapitel 38 „Selkup“ (2022)
- Chantisch (nur Suchausschnitte, nicht vollständig gelesen): Wiktionary de, Ӛ: https://de.wiktionary.org/wiki/Ӛ ; Khanty alphabet (Berikium33 Wiki, Fandom, Version 2000): https://berikium33.fandom.com/wiki/Khanty_alphabet ; Wikipedia en, List of Cyrillic letters: https://en.wikipedia.org/wiki/List_of_Cyrillic_letters ; Geonames: https://www.geonames.de/alphkl.html

## Entscheidungen

- S5 (bestätigt am 30.11.2026): ң entfällt. `ng` und `ñ` ergeben ӈ (wie bei `yrk`, `kca`, `mns` und `eve`). Beleg: Das Taz-Alphabet enthält ӈ, kein ң (Wikipedia en und ru). ң steht nur im Narym-Vorschlag von 1993 (Pustai und Kuper), der laut Wikipedia ru keine Verbreitung fand.
- S6 (bestätigt am 30.11.2026, ohne ө): `q` ergibt ӄ, `ə` ergibt ә, `ü` und `ue` ergeben ӱ. Belege im Bestand (gelesen in `src/33a-cyrillic-v65.js`, Blob-SHA 5ba382b5): `q` → ӄ bei `kpy`, `itl`, `niv`, `ess`, `alr`; `ə` → ә bei `alr`, `ude`, `itl`, `tof`, `wbl`; `ü` und `ue` → ӱ bei `krl` und `gag`. Die Eingabe für ө steht in S10. Offen zur Prüfung vor dem Bauen: Großschreibung (`noCase`) und die drei Prüfungen in `tests/property.test.js` (nicht gelesen). Folge von `ue`: Wer „ue“ als у plus е meint, schreibt `u\e` (Trenner `\`).
- S7 (bestätigt am 30.11.2026): Nordselkupisch (Taz) und Südselkupisch werden unterschieden. Zeitliche Einordnung: siehe S13.
- S8 (bestätigt am 30.11.2026, Lesart des Nutzers „Nimm Chantisch“): Neben `sel` wird genau eine weitere vorhandene kyrillische Sprache verbessert: Chantisch (`kca`). Nicht gewählt wurden Ewenisch (`eve`) und Tofalarisch (`tof`). Dolganisch (`dlg`) und Mansisch (`mns`) wurden gegen Suchausschnitte der Quellen verglichen und fielen als Kandidaten weg (Dolganisch: Ӈ, Ө, Ү, Һ sind vorhanden; Mansisch: die Makron-Vokale sind vorhanden; beides nur aus Suchausschnitten). Stand von `kca` im Bestand (gelesen in `src/33a-cyrillic-v65.js`, Blob-SHA 5ba382b5): Sonderzeichen nur `ng` und `ñ` → ӈ, `oe` und `ö` → ӧ, `lh` → ԓ. Laut Suchausschnitten zeigt das Chantische Alphabet darüber hinaus Ӓ, Ӑ, Ә, Ӛ, Қ oder Ӄ, Ԓ, Ӈ oder Ң (Fandom, Version 2000), Ӛ als chantischen Buchstaben (Wiktionary de) und Ө bei Khanty (Wikipedia en, Liste); die vollständige Buchstabenliste und die Anzahl sind nicht belegt (Geonames nennt 39 Buchstaben für einen Eintrag „ostyganna alfavit“, die Zuordnung zu einem Dialekt ist unklar). Die Quellen zeigen Dialektvarianten (Қ oder Ӄ, Ӈ oder Ң); das ist dieselbe Frage wie S7 bei `sel`. Eine eigene Recherche und eigene Entscheidungen (Dialekt, Zeichenliste, Eingaben) folgen in einer eigenen Entscheidungsdatei und stehen als offene Punkte in `TODO-1.8.2.md`.
- S9 (bestätigt am 30.11.2026, Lesart des Nutzers „ï und i:“ plus Rückfrage „ae als weitere Variante“): ӓ und і werden aufgenommen. ӓ: `ä` und `ae`. і: `ï` und `i:`. Belege im Bestand (gelesen in `src/33a-cyrillic-v65.js`): `ä` und `ae` → ӓ bei `krl`, `gag` und `sjd`; `ï` → і bei `tof`. Folgen: Wer a und e meint, schreibt `a\e`; ein Doppelpunkt direkt nach `i` (zum Beispiel „hi: “) ergibt і, wer den Doppelpunkt meint, schreibt `i\:`. `i_` für і (wie bei `tof`) wurde nicht übernommen. Zu prüfen vor dem Bauen: `property.test.js` und Engine (nicht gelesen).
- S10 (bestätigt am 30.11.2026, Option A): `ö` und `oe` bleiben ӧ (Bestand von `sel` unverändert). ө bekommt die Eingabe `o:`. Folgen und offene Prüfungen: Ein Doppelpunkt direkt nach `o` (zum Beispiel „dato: dann“) ergibt ө; wer den Doppelpunkt meint, schreibt `o\:`. `:` steht bei `el` schon für das Trema (`i:'`, `y:`, `e:u`), die Tabelle von `sel` hat bisher keinen Eintrag mit `:`. Zu prüfen vor dem Bauen: ob `property.test.js` (Satzzeichen bleiben unverändert) und die Engine das zulassen (nicht gelesen); die Eingabe für das lange ө steht in S12.
- S11 (bestätigt am 30.11.2026, Lesart des Nutzers „s11 bestätigt. Die Tabelle bleibt so.“): Wikipedia ru und en sind die Hauptquellen, Omniglot ist die Gegenprobe. Die Buchstabentabelle des Taz-Alphabets (41 Paare, Abschnitt „Recherche: Alphabete“) bleibt unverändert. Die Omniglot-Alphabettabelle wurde weiterhin nicht gelesen.
- S12 (bestätigt am 30.11.2026, Lesart des Nutzers „Macron als combining diacritical mark, mit der Taste = nach Vokal“ und „alle Vokale“): Lange Vokale werden mit dem kombinierenden Makron (U+0304) geschrieben. Eingabe: `=` direkt nach dem Vokal, für alle Vokale des Taz-Alphabets: а ӓ е ә ё и і о ө ӧ у ӱ ы э ю я. Es wird der kombinierende Makron an den Grundbuchstaben gehängt, kein vorkomponiertes ӣ oder ӯ. Bei mehrbuchstabigen Eingaben steht `=` nach der ganzen Eingabe, zum Beispiel `ya=`, `o:=`, `i:=`, `ae=` und `ue=` (Annahme, vom Nutzer nicht ausdrücklich bestätigt). Folge: Ein Gleichheitszeichen direkt nach einem Vokal (zum Beispiel „a=b“) ergibt einen Makron; wer das Zeichen meint, schreibt `a\=`. Die bestehenden Makron-Eingaben bei `eve` (Verdoppelung, zum Beispiel `aa`) und `mns` (`a_`) bleiben unverändert; eine Vereinheitlichung ist nicht beschlossen. Zu prüfen vor dem Bauen: ob `property.test.js` und die Engine `=` zulassen und ob die Schriftart den Makron auf kyrillischen Buchstaben zeigt (beides nicht gelesen).
- S13 (bestätigt am 30.11.2026, Option C): Südselkupisch kommt erst nach Version 1.8.5. Runde 3 überarbeitet nur das Nordschema `sel` (Taz). Süd wird später eine Variante von `sel` (Umbau nach D7 und D10 in `TODO-1.8.5.md`). Der offene Punkt steht in `TODO-1.8.6.md` (S15).
- S14 (bestätigt am 30.11.2026, Lesart des Nutzers „a“): Die erste Südvariante ist Schoschkupisch (Mittelob, 1999); die Antwort „a“ war mehrdeutig, gewählt wurde die zuerst genannte Variante. Ket (1998) und Narym folgen danach; Tjujkum (2023) erst, wenn das Alphabet genauer belegt ist (Annahme zur Reihenfolge). Die ID des Südschemas ist offen und wird erst vor dem Bauen auf Existenz geprüft.
- S15 (bestätigt am 30.11.2026, Lesart des Nutzers „S15 todo 1.8.6“): Der offene Punkt für Südselkupisch steht in `TODO-1.8.6.md` (Commit `052eb34a`, Blob-SHA `4a8a754b098381a1380385292ebce9ee3136f2b7`). Annahme: Der Umfang von Version 1.8.6 neben N'Ko ist noch zu bestätigen. Der Punkt steht nur dort, nicht zusätzlich in `TODO.md` (T2).
- S16 (bestätigt am 02.12.2026, Lesart des Nutzers „4 a“): Die Eingaben `ye=`, `je=`, `yo=`, `jo=`, `yu=`, `ju=`, `ya=`, `ja=` und `eh=` bleiben in `src/36a-selkup.js` (Blob-SHA `d243425`). Sie ergeben den jeweiligen Vokal mit kombinierendem Makron (U+0304), wie bei den Grundeingaben in S12. Damit ist die Annahme zu mehrbuchstabigen Eingaben in S12 für diese Einträge bestätigt. Quelle der Frage: #147.
- S17 (bestätigt am 02.12.2026, Lesart des Nutzers „Status auf bestätigt setzen“ und „S1 jetzt auch bestätigen“): Der Status dieser Datei steht auf „bestätigt“. S1 ist bestätigt: Grundlage des Nordschemas ist der Taz-Dialekt (Wikipedia en und ru). Der Vermerk steht im Abschnitt „Annahmen“, wie bei S3 und S4. Quelle der Frage: #147.

## Ausgangslage (gelesen am 30.11.2026)

`sel` steht in `src/33a-cyrillic-v65.js` (Blob-SHA 5ba382b594b67e70f64a4ff384c93b082e7505e3, `main` 37e4c418). Die Zeile ist das allgemeine Kyrillisch-Grundschema mit vier Sonderzeichen: `ng` ergibt ң, `ñ` ergibt ӈ, `oe` und `ö` ergeben ӧ.

Der Varianten-Mechanismus: `src/47l-variants.js` (Blob-SHA 63a36e95bc538908349979cd0f225439a9182aff) liest `variants` je Schema, der erste Eintrag ist der Standard. Der Umbau auf `variantOf` ist in `TODO-1.8.5.md` geplant (D7, D10) und nicht umgesetzt.

Nicht gelesen: Hinweistext, Beispiele, Schriftart, `tests/golden.json` und `tests/property.test.js` (jeweils für `sel`), die Omniglot-Alphabettabelle (Excel-Datei auf der Seite).

## Recherche: Alphabete (Stand 30.11.2026)

Nordselkupisch (Taz), heutige Schriftsprache, 41 Buchstabenpaare (Wikipedia en und ru, die Tabellen stimmen überein): А Ӓ Б В Г Д Е Ә Ё Ж З И І Й К Ӄ Л М Н Ӈ О Ө Ӧ П Р С Т У Ӱ Ф Х Ц Ч Ш Щ Ъ Ы Ь Э Ю Я. Lange Vokale werden mit Makron geschrieben. Б, Г, Д, Ж, З, Ф, Х, Ц, Щ und Ъ kommen nur in russischen Lehnwörtern vor. Hinweis: Beide Quellen schreiben das O mit dem lateinischen Buchstaben (U+004F); hier steht das kyrillische О (U+041E).

Entwicklung des Taz-Alphabets (Wikipedia en und ru): 1931 lateinische Schrift (Mittel-Taz als Grundlage); 1937 Kyrillisch (Russisches Alphabet mit den Zusatzzeichen аʼ, нг, оʼ, оа, уʼ, эʼ, erste Bücher 1940); 1953 Fibel mit еʼ, кʼ, нʼ, уʼ; Wiederbelebung 1986 (Fibel) und Wörterbuch 1988 mit ө, ӱ, ӄ und ӈ; ӧ und ә kamen später dazu; ӓ und і seit Anfang der 2000er (Lehrbuch Kuznecova u. a. 2002).

Südselkupische Alphabete (Wikipedia ru, Spiegel):
- Schoschkupisch (Mittelob), seit 1999: Ӷ und Җ sind zusätzlich, ebenso И̇ (и mit U+0307) und Ӭ; Ӓ nur fakultativ; kein Ә, Ө, І. In Ausgaben von 1993 bis 1997 steht statt Җ der Digraph дж. Das gemeinsame Wörterbuch von 2005 fügt Ю̈ (ю̈) hinzu für /ӱ/ nach palatalisiertem Konsonant.
- Narym, Stand Ende 2010er: Ӓ, Ӷ, Җ, И̇, Ҷ und ӽ (Kleinbuchstabe in der Quelle) sind zusätzlich; kein Ә, Ө, І.
- Ket (Alatalo, Wörterbuch 1998): Ӓ, Ӷ, Җ, Ӑ und Akut auf д, л, н, т (д́, л́, н́, т́); kein Ә, Ө. Ӑ ӑ ist in der Quelle ausdrücklich für den neutralen Laut (Schwa) vorgeschlagen.
- Tjujkum (2023): ein lateinisches `I i` entspricht Ӱ ӱ anderer Dialekte; das Alphabet hat weder Ӈ noch ң.

## Befunde (nur gemeldet, B4: nichts wird ohne Auftrag geändert)

- F1: `ng` ergibt bei `sel` ң, bei `yrk`, `kca`, `mns` und `eve` ӈ; `ñ` ergibt bei `sel` ӈ. Beleg für ң beim Selkupischen gibt es nur den Narym-Vorschlag von 1993 (siehe S5).
- F2: Im Taz-Alphabet stehen ӄ, ө, ә und ӱ (Wikipedia en und ru); sie fehlen in `sel`. Der Omniglot-Titel (шӧльӄумыт әты) nutzt ӧ, ӄ und ә; der Omniglot-Text und die Alphabettabelle dort wurden nicht gelesen.
- F3: ӧ und ө stehen im Taz-Alphabet getrennt (Wikipedia en und ru).
- F4 (geklärt): 1937 und 1980er sind zwei verschiedene kyrillische Alphabete (Wikipedia en und ru).
- F5: Grundlage der Schriftsprache ist der Taz-Dialekt (Nordselkupisch); Mittel-Taz war schon 1931 die Grundlage.
- F6: Die Buchstaben ӓ und і fehlen in `sel`.

## Annahmen (Status: Annahme)

- S1: Grundlage des Nordschemas ist der Taz-Dialekt, heutiger Standard (Wikipedia en und ru). Mit S17 bestätigt am 02.12.2026.
- S3: ө wird ergänzt, Eingabe `o:` (S10); ӄ, ә und ӱ sind mit S6 bestätigt.
- S4: Die Zeichenliste kommt aus Wikipedia en und ru; Omniglot dient als Gegenprobe (Alphabettabelle dort nicht gelesen). Mit S11 bestätigt.

## Fragen (offen)

Keine offenen Fragen zu `sel` in dieser Datei. Die offenen Punkte zu Chantisch (S8) stehen in `TODO-1.8.2.md`.
