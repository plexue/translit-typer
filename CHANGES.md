Frühere Versionen (1.0.0 bis 1.8.1): siehe `CHANGES-archiv.md`.
# 1.8.5 (Basis 1.8.4; Akzent auf jotierten Vokalen bei Russisch und Ukrainisch)
- Geändert (#322; F1 bis F5 und Abschnitte B und C in docs/urs/gagausisch/gagausisch.md): Gagausisch (gag, Kyrillisch) folgt der URS. j ergibt ж. y ergibt й, wenn ein Vokalbuchstabe davor oder danach steht, sonst ы; yy ergibt йы am Wortanfang und nach einem Vokal, sonst ый. ı ergibt ы. ya, yu, yo ergeben йа, йу, йо; я, ю, ё über ya_, yu_, yo_; ye ergibt е. c, dj und dzh ergeben ӂ; ц über ţ, ț und tz. ê und e_ ergeben э. ş und ș ergeben ш; щ über shch, şç und șç. q ergibt к, qu ergibt кв, x ergibt кс, w ergibt в; Q und X in Wörtern aus Großbuchstaben bleiben Großbuchstaben (QATAR, XEROX). I und İ ergeben И. Der Trenner \ verhindert Digraphe.
- Entfallen (gag): je, ja, ju, jo, ts, sch, eh und kh; х nur noch über h.
- Hinweis: Gagausisch-Latein (31 Buchstaben) bekommt kein eigenes Schema (F6, Antwort A). Wörter in Großbuchstaben (AKIL) ergeben АКИЛ (bekannte Einschränkung).
- Geändert (Technik): Kontextfunktionen in CTX bekommen zusätzlich den Eingabetext und die Position; bestehende Funktionen sind davon nicht betroffen.
- 382 Tests (Lauf vom 2026-12-11 auf code-schema-gagausisch), davon 1 fehlgeschlagen: Hilfeseiten-Test (#296). Neu: 7 Tests für gag. Schriften: unverändert (212).
- Hinweis: Die Zeilen für gag in tests/golden.json ändern sich absichtlich (j, W, kh). Sechs weitere Zeilen (ru, uk, rue, rsk, myv, mdf; „Hello World 123“, W wird В) sind auf den Stand von #317 nachgeführt.
- Neu (#317; W1 bis W3 in docs/urs-1.8.5/w-wie-v.md): ru und uk: w ergibt в und W ergibt В, wie v; nur als einzelner Buchstabe, kein Akzent. Neu: tests/w-wie-v.test.js. Gesamtzahl der Tests und Lauf: nicht belegt.
- Geändert (#313; J5 bis J10 in docs/urs-1.8.5/akzent-jotiert.md): Die Schlüssel ia, iu, io und die Akzentformen iá, iú, ió, ié aus dem Eintrag zu #306 gelten nicht mehr. ia, iu, io und ie bleiben bei Russisch (ru: иа, иу, ио, ие) und Ukrainisch (uk: іа, іу, іо, іе) getrennt. Das ändert das Verhalten ohne Akzent noch einmal; bei ru ergibt ie jetzt ие (vorher иэ).
- Neu: ru und uk: ja/ya ergibt я, ju/yu ergibt ю; ru: jo/yo ergibt ё, йо nur mit Trenner (j+o oder j\o). uk: nur je/ye ergibt є; jo/yo ergibt йо am Wortanfang und nach Vokal, ьо nach Konsonant und nach ь nur о (miljon, mil'on und mil'jon ergeben мільон); ii ergibt ії (Ii ergibt Ії, II ergibt ІЇ); der Akzent steht bei jó, yó, jo´, yo´ immer auf dem о.
- 373 Tests (Lauf vom 2026-12-07 auf code-jotierung-313), davon 1 fehlgeschlagen: Hilfeseiten-Test (#296). 8 Tests in tests/akzent-jotiert.test.js (vorher 5). Schriften: unverändert.
- Hinweis: Dieser Eintrag beschreibt nur den Teil zu #306; weitere Teile von 1.8.5 (zum Beispiel Mobil-Ausgabe, #302): nicht belegt.
- Neu: Akzent auf jotierten Vokalen bei Russisch (ru) und Ukrainisch (uk) (#306; J1 bis J4 in docs/urs-1.8.5/akzent-jotiert.md). Vorkomponierte Formen ergeben Buchstabe plus Akut (U+0301): já, jú, yá, yú, iá, iú (ru und uk), ió (ru), jé, yé, ié (ru nach der Kontextregel ruYe, uk є), jí, yí (uk).
- Neu: Schlüssel, die auch ohne Akzent gelten: ru ia, iu, io, ie (ie wie je); uk je (є), ia, iu. Das ändert das Verhalten ohne Akzent.
- Hinweis: Mit ia wird „Maria“ bei ru zu „Маря“; ein Backslash (Mari\a) verhindert das.
- 370 Tests (Lauf vom 2026-12-07), davon 1 fehlgeschlagen: Hilfeseiten-Test, schon vor #306 (#296). Neu: 5 Tests in tests/akzent-jotiert.test.js. Schriften: unverändert (keine neue Schrift).
- Quellen: nicht belegt (Entscheidungen in docs/urs-1.8.5/akzent-jotiert.md).
# 1.8.4 (Basis 1.8.3; Serbisch, Bosnisch, Makedonisch)
- Neu: Akzente bei slawischen kyrillischen Schriften (#128, #129): Akut (U+0301) bei Russisch (ru), Belarussisch (be) und Ukrainisch (uk), Gravis (U+0300) bei Bulgarisch (bg) und Makedonisch (mk), jeweils als Kombinationszeichen hinter einem Vokal (bei mk auch hinter р und л). Eingabe: ´ (bei bg und mk auch der Backtick) hinter dem Buchstaben; vorkomponierte Zeichen wie á werden zerlegt.
- Hinweis: rue und rsk sind zurückgestellt (#292); sr, bs und cnr bekommen ein eigenes Akzentsystem (#291).
- Neu: Akzent vor dem Vokal bei Bulgarisch (bg) und Makedonisch (mk): ´ oder der Backtick direkt vor einem Vokal ergibt Vokal plus Gravis (U+0300), sodass ´yg`yl und y`gy`l dasselbe ergeben (#299; E32 in docs/urs-1.8.4/akzent-vor-vokal.md).
- Neu: Bulgarisch (bg): jo und yo nach einem Konsonanten ergeben ьо, zum Beispiel miljon wird мильон; am Wortanfang und nach einem Vokal bleibt alles wie bisher (#299, E33).
- 11 Tests in tests/akzent-slawisch.test.js und tests/akzent-vor-vokal.test.js bestehen (Lauf vom 2026-12-06); Gesamtzahl nach #299: nicht belegt. Schriften: unverändert.
- Hinweis: Der Hinweistext in index.html nennt den Akzent vor dem Vokal noch nicht.
- 356 Tests (Lauf vom 2026-12-06), davon 1 fehlgeschlagen: Hilfeseiten-Test, schon vor den Akzenten (#296). Schriften: unverändert (keine neue Schrift).
- Hinweis: Dieser Eintrag beschreibt nur den Teil zu Serbisch, Bosnisch und Makedonisch; weitere Teile von 1.8.4 (zum Beispiel Montenegrinisch, #271): nicht belegt.
- Neu: Serbisch (sr), Bosnisch (bs) und Makedonisch (mk): `q w x y` und die Großschreibung der Digraphe (`lJ`, `nJ`, `dŽ`; bei mk auch `gJ`, `kJ`, `dZ`) und von `Q` und `X` in Wörtern aus Großbuchstaben. sr und bs: `tj` und `cj` für ћ. mk: `ǵ` und `ḱ`, Hinweistext erweitert (#274, #279).
- Geändert: Makedonisch heißt jetzt „Makedonisch“ statt „Mazedonisch“, „mazedonisch“ bleibt als Suchbegriff (#279). Die Beispielzeilen 4 und 6 von sr, bs und mk in tests/golden.json ändern sich absichtlich (`W` wird `В`, `y` wird `и`).
- 332 Tests (vorher 310). Schriften: nicht belegt (der Teil zu Serbisch, Bosnisch und Makedonisch fügt keine hinzu).
- Quellen: nicht belegt (Quellen stehen in den Entscheidungsdateien unter docs/urs-1.8.4/).
# 1.8.3 (Basis 1.8.1; Arvanitisch, Pontisch, Chantisch, Selkupisch, Griechisch aufgeräumt)
- Hinweis: Version 1.8.2 wurde übersprungen und nicht veröffentlicht; 1.8.3 deckt deren Umfang ab.
- Neu: Arvanitisch (aat) und Pontisch (pnt), beide in der Schriftgruppe Griechisch (#113, #111; PR #118, PR #120). 212 Schriften (vorher 210).
- Geändert: Chantisch (kca): Tje-Buchstabe erscheint nicht mehr als Kästchen, Schriftart angepasst, Restpunkte erledigt (#72, #86, #124). Selkupisch (sel): Runde 3 (#67, #147; PR #121). Evenki und Ewenisch (evn, eve): Makron (#70). Einzelheiten: nicht belegt.
- Geändert: Altkirchenslavisch (cu): Akzente (#65). Griechisch: alte el-Einträge aufgeräumt (#106). Schemata aufgetrennt: Griechisch, Georgisch und Armenisch aus 00-cyrillic-basis.js (#89). Tastenleiste: Taste ' bei cprt, otk, todr (#78). Kyprische Silbenschrift (cprt): Hinweis präzisiert (#75), gegen Wikipedia gelesen (#76); tests/vowels.test.js für armi und cprt geprüft (#79). Einzelheiten: nicht belegt.
- Geändert: N'Ko: Hinweistext neu (src/39v-nko-notes.js); die N'Ko-Probe in tests/golden.json ändert sich absichtlich (Trema, E7 und E10 in docs/urs-1.8.6/nko.md).
- Neue Dateien in src/: 00a-greek.js, 00b-kartvelian-armenian.js, 32a-kartvelian.js, 35y-arvanitic.js, 35z-evenki.js, 35z-khanty.js, 35z-pontic.js, 36a-selkup.js, 39s-el-texts.js, 39t-arvanitic-texts.js, 39u-pontic-texts.js, 39v-nko-notes.js, 40i-selkup-texts.js, 40j-khanty-texts.js, 40k-evenki-texts.js, 47q-arvanitic-register.js, 47r-pontic-register.js. Neue Tests: arvanitic, chantisch, el, kca-font, makron-evn-eve, nko, pontic, selkup (je .test.js).
- 310 Tests (vorher 248). tests/golden.json: 56 Zeilen hinzugefügt, 36 gelöscht. Neu: aat, pnt. Geändert: el, evn, eve, kca, nko, sel, tsa, tsc. Die übrigen 202 Schriften sind unverändert.
- Quellen: nicht belegt (Quellen stehen in den Entscheidungsdateien unter docs/urs-1.8.3/ und docs/urs-1.8.6/).
