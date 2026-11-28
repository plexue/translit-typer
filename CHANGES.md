# 1.4.0 (Basis 1.3.0; Tanwin, Madda und Hamza-Träger für arabische Schriften)
- Neu: Tanwin mit Markierung am Wortende: +an (Fathatan), +in (Kasratan), +un (Dammatan). Das Fathatan steht auf dem letzten Buchstaben, danach folgt ein Alif; nach Alif, Ta marbuta und Hamza entfällt das zusätzliche Alif. Gilt bei Persisch, Urdu, Paschto und Sorani, auch ohne den Schalter „Vokalzeichen setzen“.
- Neu: Madda und Hamza-Träger bei Persisch, Urdu und Paschto, auch ohne den Schalter. Ein Apostroph vor â, ā oder aa ergibt آ, wenn kein Kasra oder Damma davorsteht. Sonst bestimmt der stärkere Vokal von Hamza und Vorvokal den Träger (Kasra ئ vor Damma ؤ vor Fatha أ), ohne Vokal steht ء. Am Wortanfang steht أ (bei a und u) oder إ (bei i). Mit dem Schalter bekommt der Träger vor einem Konsonanten ein Sukun (mo'men → مُؤْمِن). Sorani, Sindhi und Shahmukhi bleiben unverändert.
- Beispiel Persisch: ketab+an qor'ân mo'men so'al ergibt ohne Schalter کتبًا قرآن مؤمن سؤل und mit Schalter کِتَبًا قُرْآن مُؤْمِن سُؤَل.
- Geändert: Ein Apostroph im Wort ergibt bei Persisch, Urdu und Paschto nicht mehr immer ء, und „+an“, „+in“, „+un“ am Wortende bleiben nicht mehr als Pluszeichen stehen. Alle anderen Eingaben liefern dieselbe Ausgabe wie in 1.3.0 (Vergleich mit dem alten Konverter an rund 90 000 Zufallseingaben). Die Hinweistexte für Persisch, Urdu, Paschto und Sorani sind auf die Besonderheiten gekürzt; Buchstaben und Vokalformen stehen in der Schemaübersicht.
- Quellen für die Hamza-Regel (stärkster Vokal) und die Tanwin-Schreibung: englische Wikipedia (Hamza), Lehrseiten zur Hamza-Rechtschreibung und zum Tanwin. Die Zuordnung ist eine pragmatische Umsetzung und nicht von Muttersprachlern geprüft; der Träger richtet sich nach den kurzen Vokalen der Eingabe, lange Vokale davor zählen nicht als Vorvokal.
- Geändert: src/29d-perso-vowels.js, src/47h-vowels-register.js, src/39-notes-b.js, tests/vowels.test.js, index.html, engine.js, sw.js, package.json. NNN Tests. tests/golden.json unverändert.
# 1.3.0 (Basis 1.2.0; Vokalzeichen-Schalter für arabische Schriften)
- Neu: Option „Vokalzeichen setzen“ (Schlüssel vowels, Standard aus). Sie schreibt Fatha, Kasra, Damma, Sukun und Schadda und wirkt nur bei Persisch, Urdu, Paschto und Sorani sowie allen Schriften mit vocalize = true. Sindhi und Shahmukhi nutzen denselben Konverter und bleiben unverändert. Tanwin, Madda und Hamza-Träger folgen später.
- Beispiel Persisch: ketab-e daftar ergibt mit der Option کِتَبِ دَفْتَر, ohne sie کتب دفتر.
- Oberfläche: Schalter nur bei den vier Schriften sichtbar, die Einstellung bleibt nach dem Neuladen erhalten. Die Google-Fonts-Links für Noto Sans Rejang und Noto Sans Buginese sind repariert, Noto Sans Meetei Mayek ist ergänzt.
- Geändert: convert(text, id, opts) und worker.js reichen die Optionen durch, dazu Konverter in src/, engine.js neu gebaut, index.html, style.css, script.js, sw.js, package.json.
- 109 Tests. tests/golden.json unverändert.
# 1.2.0 (Basis 1.1.1; fünf neue Schriften)
- Neu: Hausa Ajami (hau, rtl, Region Afrika, Schriftgruppe Arabische Schrift), Wolofal (wol, rtl, Afrika, Arabische Schrift), Meetei Mayek (mni, Südasien, Indische Schriften), Lontara für Bugis (bug) und Rejang (rej), beide Südostasien. 193 Schriften.
- Hausa Ajami: h ergibt ح (nach Warsh und der Tabelle von r12a), alle Anfangsvokale stehen auf Alif. ASCII-Ersatz für die Sonderbuchstaben: b', d', k', 'y.
- Wolofal: eigener Konverter mit Beispielen, Hinweisen und Tests.
- Meetei Mayek: eigener Konverter mit inhärentem a, Endbuchstaben (Lonsum), Apun Iyek, Vokalzeichen und dem Unicode-Erweiterungsblock (Eingabe mit vorangestelltem +). Das Lonsum ꯢ steht nur bei ausdrücklicher Eingabe; ein i am Wortende nach Vokal ergibt ꯏ.
- Lontara und Rejang: Endkonsonanten und Verdopplungen entfallen bei Lontara, wie in der Schrift üblich. Für Rejang und Lontara sind die Schriftarten Noto Sans Rejang und Noto Sans Buginese vorgesehen.
- Neue Dateien: src/39l-meetei-texts.js, src/47g-meetei-register.js, tests/rejang_lontara.test.js, tests/meetei.test.js sowie die Konverter, Registrierungen und Tests für Hausa Ajami und Wolofal; src/22-nusantara.js ist für Rejang und Lontara erweitert. Beispiele sind eigene Wörter; Buchstabentabellen sind Sachinformationen aus Wikipedia, Omniglot, r12a und den Unicode-Tabellen. Nicht von Muttersprachlern geprüft.
- tests/golden.json neu erzeugt, die bisherigen 188 Schriften unverändert.
# 1.1.1 (Basis 1.1.0; Jawi und Pegon verbessert)
- Jawi: Hamza bei Vokalfolgen (laut لاءوت, main ماءين, buih بوءيه, permintaan ڤرمينتاءن) und nach ke- und se- vor Vokalanfang (keenam کئنم, seindah سئنده, seorang سئورڠ). Das Hamza steht als eigener Buchstabe ء wie in der malaysischen Schreibung; die Beispiele der Library of Congress setzen es teils auf einen Träger. Quellen: Library of Congress Jawi-Pegon-Tabelle (Regel 8), Grammatikseite zu Hamzah im Jawi.
- Pegon: Anfangsformen der Vokale nach der Tabelle der indonesischen Wikipedia („Abjad Pegon“) korrigiert (u أو, é إي, o او, è أي) und die Vokalfolgen ai, au, aé, ao, aê, aè, éi, oi ergänzt (zum Beispiel kai كاي, kaè كاٰي, kéi كَيِ). Ein Hamza gibt es in diesen Vokalfolgen nicht. Noch offen: weitere Vokalfolgen, vokalisierte Form, Sundanesisch eu.
- Test: In tests/ui-smoke.test.js sind die Wartezeiten von 60 und 80 auf 500 Millisekunden verlängert. Der Test scheiterte auf langsameren Rechnern zufällig, auch ohne Änderungen am Code (gleiches Ergebnis auf dem Stand 1.1.0).
- Geändert: src/35e-jawi-pegon.js, src/39h-jawipegon-texts.js, tests/jawipegon.test.js, tests/ui-smoke.test.js. 77 Tests. tests/golden.json: nur jawi, pegj und pegs ändern sich, die übrigen 185 Schriften sind unverändert.
# 1.1.0 (Basis 1.0.0; Jawi und Pegon)
- Neu: Jawi (jawi, Malaiisch in arabischer Schrift, Eingabe in Rumi), Pegon Javanisch (pegj) und Pegon Sundanesisch (pegs). Alle drei rtl, Region Südostasien, Schriftgruppe Arabische Schrift. 188 Schriften, NaN Tests.
- Jawi: Vokale regelbasiert (Alif je nach offener oder geschlossener Silbe, Pepet, Taling, Diphthonge, zweisilbige Wörter ohne Schluss-Alif), Ausnahmewörter als Liste (ada, dia, kita, tiga und weitere), k ergibt ک und q ergibt ق, Wiederholung mit Ziffer 2 (anak2). Quellen: englische Wikipedia (Jawi script), Library of Congress Jawi-Pegon Romanization Table (2012).
- Pegon: kahle Form mit Pepet und Fatha bei é und o, vorangestelltes Alif bei Nasal plus Verschlusslaut und Pepet bei anderen Konsonantenfolgen am Wortanfang. Noch offen: Hamza-Sonderformen bei Vokalfolgen, vokalisierte Form, genaue Schreibung von eu im Sundanesischen. Quellen: englische Wikipedia (Pegon script), Library of Congress.
- Neue Dateien: src/35e-jawi-pegon.js, src/39h-jawipegon-texts.js, src/47d-jawipegon-register.js, tests/jawipegon.test.js. Beispiele sind eigene Wörter; Buchstaben- und Regeltabellen sind Sachinformationen aus den genannten Quellen. Nicht von Muttersprachlern geprüft.
- tests/golden.json neu erzeugt, die bisherigen 185 Schriften unverändert.
# 1.0.0 (Basis v70; Dateien ohne Versionsnummer im Repo-Stamm)
- Erste Version im Stamm des Repositorys. Inhalt wie v70 (185 Schriften, 66 Tests), die Dateien heißen ohne Versionsnummer (index.html, engine.js und so weiter). Die Version steht in package.json, in VERSION in sw.js und als Git-Tag v1.0.0. previous-versions/ bleibt als Archiv.
- Cache: Die Dateinamen erzwingen kein Neuladen mehr. .htaccess setzt no-cache für HTML, JS, CSS und Manifest; sw.js holt die App-Dateien beim Installieren mit cache: reload, VERSION in sw.js wird bei jedem Release erhöht.
- tests/_helpers.js sucht die Dateien ohne Versionsnummer.
- Neu: README.md (Deutsch und Englisch), LICENSE (MIT), NOTICE.md (Schriftarten und Beispieltexte), TODO.md (offene Punkte, darunter Erweiterung der Beispieltexte).
# v70 (Basis v69; neue Schriften)
- Umfang: drei Sprachen mit zusammen fünf neuen Schriften (hyw, ota, otm, tsa, tsc), 185 Schriften, 66 Tests. Zurückgestellt auf eine spätere Version: Sonderformen für Bulgarisch und Serbisch in Kyrillisch.
- Neu: Tsakonisch in griechischer Schrift, zwei Schriften (tsa Digraphen, tsc Costakis), Region Balkan und Südeuropa, Schriftgruppe Griechisch. Eingabe wie Neugriechisch plus Kurztasten sh, tsh, t', k', p', tz' (tsc zusätzlich nn, ll). Schluss-Sigma auch nach Kombinationszeichen. Dateien: src/35d-tsakonian.js, src/39g-tsakonian-texts.js, src/47c-tsakonian-register.js, tests/tsakonian.test.js. Nicht von Muttersprachlern geprüft.
- Neu: Ottomanisch in arabischer Schrift, zwei Schriften (ota und otm), rtl, Region Naher Osten, Schriftgruppe Arabische Schrift. Ottomanisch (Umschrift, ota): buchstabengetreue Eingabe nach İA/LoC-Art mit ASCII-Ersatz (s_ ṡ, z_ ẕ, x ḫ, h. ḥ, s. ṣ, d. ḍ, t. ṭ, z. ẓ, k. ḳ). Ottomanisch (modernes Türkisch, otm): Eingabe in heutiger Schreibung (ş ç ğ ı ö ü â î û), Näherung: a e ı i nur am Wortanfang und am Wortende, o ö u ü als و. Der Punkt gehört nur dann zum Buchstaben, wenn ein Buchstabe folgt. Dateien: src/35c-ottoman.js, src/39f-ottoman-texts.js, src/47b-ottoman-register.js, tests/ottoman.test.js. Nicht von Muttersprachlern geprüft.
- Neu: Westarmenisch (hyw), klassische Rechtschreibung, Eingabe nach der westarmenischen Aussprache (BGN/PCGN-Westarmenisch): p ergibt բ, b պ, t դ, d տ, k գ, g կ, ts ձ, dz ծ, j ճ, ch ջ; Aspirierte mit Apostroph oder ph th q c. Region Kaukasus, Schriftgruppe Georgisch und Armenisch. Dateien: src/35b-western-armenian.js, src/39e-hyw-texts.js, tests/hyw.test.js. Nicht von Muttersprachlern geprüft.
# v69 (Basis v68, neu: IPA mit Eingabe in X-SAMPA)
- Neu: IPA (xs), Eingabe in X-SAMPA nach J. C. Wells, Ausgabe in IPA-Zeichen. Region Phonetik, Schriftgruppe Weitere Schriften. 180 Schriften.
- Umfang: alle Symbole der X-SAMPA-Tabelle der englischen Wikipedia, auch mit Backslash und Gravis (r\ h\ d` und so weiter), alle Zusatzzeichen (_h _0 _~ _j _w und weitere), Längen- und Betonungszeichen, Klicks und Implosive.
- Töne: als Zusatzzeichen (_T _H _M _L _B _R _F) und als Konturen (_H_T _B_L _R_F, mit den Kombizeichen U+1DC4, U+1DC5, U+1DC8); als Tonlinien in spitzen Klammern (<T> <H> <M> <L> <B>, Folgen wie <BT> oder <HTH> Buchstabe für Buchstabe, <R> und <F> für Gesamtanstieg und -abfall).
- Entscheidung: <HT> ergibt ˦˥ (Buchstabe für Buchstabe). Die Tabelle der Quelle nennt ˧˥; die Abweichung steht in den Hinweisen.
- Affrikaten: tS ergibt t und ʃ nebeneinander, t_S ergibt t͡ʃ mit Bindebogen. Der Bindestrich trennt Symbole. Der Backslash gehört zum Symbol und ist bei IPA kein Trenner.
- Nicht umgewandelt: < und > allein, _1 bis _6, Zeichen ohne X-SAMPA-Bedeutung. Der Live-Hinweis für nicht umgewandelte Wörter ist bei IPA aus (findMissingWords in src/50-helpers.js, Schlüssel latinOut).
- Neue Dateien: src/35a-xsampa.js, src/39d-xsampa-texts.js, src/47a-xsampa-register.js, tests/xsampa.test.js. Geändert: src/50-helpers.js.
- 50 Tests (9 neu). tests/golden.json neu erzeugt, die bisherigen 179 Schriften unverändert.
# v68 (Basis v67, Engine in Quelldateien aufgeteilt, plus Sindhi, Shahmukhi, Arebica, Kitab und neues Layout)
- Die Engine liegt jetzt in src/ (59 Dateien nach Schriftsystem und Aufgabe). engine_v68.js wird daraus mit tools/build-engine.js gebaut; tools/build-engine.js --check prüft, dass sie mit src/ übereinstimmt. Änderungen an der Engine erfolgen künftig in src/.
- Die Daten (Schemata, Regionen, Schriftgruppen, Beispiele) sind gegenüber v67 unverändert. Der Merge-Block aus v67 ist aufgelöst: Die 26 Schriften aus v65 stehen jetzt regulär in src/33a-cyrillic-v65.js und src/40a-examples-v65.js, die Engine ist 9,8 KB kleiner. tools/flatten-merge.js hat das einmalig erledigt und vor und nach dem Umbau alle Daten verglichen. 37 Tests grün.
- tools/split-engine.js hat die Aufteilung einmalig erzeugt.
- Neu: Sindhi (sd, arabische Schrift, Umschrift nach Library of Congress mit ASCII-Alternativen des Indus-Roman-Sindhi) und Shahmukhi (pnb, Punjabi in arabischer Schrift). Beide stehen in Südasien und in der Schriftgruppe Arabische Schrift. 177 Schriften. Die Beispielwörter und die Zuordnung ṇ → ݨ, ḷ → ࣇ sind noch nicht von Muttersprachlern geprüft.
- Neu: Bosnisch-Arabisch (bsar, Arebica nach der Buchstabentabelle der bosnischen Wikipedia) und Belarussisch-Arabisch (bear, Kitab, Eingabe in der Łacinka). Beide stehen im Historischen Europa und in der Schriftgruppe Arabische Schrift. Bei Kitab sind die Buchstaben belegt, die Weichheitsregel vor i, die Behandlung von a und e und die Ziffern sind Annahmen; Vokalzeichen werden nicht gesetzt. 179 Schriften.
- Layout: Das Ausgabefeld ist größer, das Eingabefeld kleiner (am Desktop 1 : 1,6, auf dem Handy flacher). Das Eingabefeld lässt sich weiter größer ziehen.
- 41 Tests, darunter neue für Arebica (Vergleich mit den Beispieltexten der bosnischen Wikipedia) und Kitab.
# v67 (Zusammenführung: v66 plus Schriften aus v63 bis v65)
- Basis ist v66 (Zweig auf Basis von v59 plus Korrekturen aus v62). Übernommen sind alle Schriften, die nur in v63 bis v65 existierten (26): tkr ddd kjj ani yrk kca mns sel eve gld itl dlg sjd gag bs wbl kpy alr niv neg ude krl udi ttt tof ess.
- Keine Konflikte: Alle Schriften, die in v65 und v66 vorkommen, sind in beiden Ständen identisch (Vergleich der Schema-Daten).
- 175 Schriften (149 aus v66 plus 26 aus v65). Beispiele (EXAMPLES), Regionen und Schriftgruppen der übernommenen Schriften sind mit übernommen.
- tests/golden.json neu erzeugt. Die 149 bisherigen Schriften sind unverändert, 26 sind neu. 37 Tests grün.
- Erzeugt mit merge-v67.js (previous-versions/). Künftige Versionen bauen auf v67 auf, die Zweige sind damit wieder vereint.
# v66 (Zweig auf Basis von v59 plus Korrekturen aus v62; enthält NICHT v63 bis v65)
- Neu (Südasien, Devanagari-Familie): Marathi (mr), Nepalesisch (ne), Sanskrit (sa), Maithili (mai), Dogri (doi), Chhattisgarhi (hne), Angika (anp).
- Neu: Assamesisch (as, Bengali-Schrift mit ৰ und ৱ).
- Beispiele: Artikel 1 der Menschenrechte aus den Omniglot-UDHR-Seiten, Eingabe per Rückumschrift erzeugt und im Test auf exakte Übereinstimmung geprüft.
- Korrekturen aus v62 (Swanisch _ und ~, Moldauisch-Eingabetabelle) und tests/property.test.js.
- 149 Schriften.
# v65: udi ttt tof ess. # v64: kpy alr niv neg ude krl. # v63: Kaukasus/Sibirien-Block plus v62-Korrekturen.
