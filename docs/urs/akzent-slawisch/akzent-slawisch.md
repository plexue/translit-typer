# Akzente bei slawischen kyrillischen Schriften, Entscheidungen

Stand: 2026-12-24 (E35 bis E37 und Abschnitt Regeln, 2026-12-27; E39 neu, 2026-12-28; E38, J14 bis J16, 2026-12-28; Zusammenführung). Status: je Eintrag. Diese Datei führt zwei Quellen zusammen (AU-O9, `docs/urs-allgemein/aufbau.md`): Teil 1 aus `docs/urs-1.8.4/akzent-slawisch.md` (Blob `d41614dbb0e868a0b9fc00a84b52a45ccbac075f`, Version 1.8.4) und Teil 2 aus `docs/urs-1.8.5/akzent-jotiert.md` (Blob `1109dd269c699cbf52477dff4dce69af3300bd68`, Version 1.8.5). Der Inhalt beider Teile ist wortgleich übernommen; geändert sind nur die Überschriftsebenen. Die Nummern E1 bis E31 und J1 bis J10 bleiben unverändert. Pfade im übernommenen Text, die auf `docs/urs-1.8.4/` oder `docs/urs-1.8.5/` zeigen, nennen die Quellen in ihrem damaligen Zustand und sind nicht angepasst. Fragen: `akzent-slawisch-fragen.md`. Zeichenliste: `akzent-slawisch-zeichenliste.md`. Beide Dateien liegen in diesem Ordner.

## Teil 1: Akzente bei slawischen kyrillischen Schriften (Version 1.8.4)

Stand: 2026-12-06. Status: Entwurf. Bestätigt sind E1 bis E7 und E9 bis E30; E31 ist ein Entwurf. Die Darstellung (F6, E8) ist offen.
Auftrag des Nutzers (2026-11-29): „Als todo für Version 1.8.4: Akutakzent bei allen slawischen kyrillischen Schriften hinzufügen. Ausser bei Bulgarisch. Das bekommt den gravis aktuent. Jeweils als combining diacritical mark.“
Antworten des Nutzers (2026-11-30): Zu F1: „f1 ja“. Zu F2: „f2 ja, gilt“ (Lesart: eine gemeinsame Taste in allen Schriften; die Taste steht in E10). Zu F3: „die mögliche kollision ignorieren wir. Die tritt eigentlich nnicht auf. Abschließend geklärt.“ und „f3 ja“ (Antwort auf die Lesart „jeder Buchstabe, Kollision nicht behandelt“). Zu F4: „nicht zusammenführen. Akut: das ist korrekt.“ und „auch bei cu getrennt.“ Zu F5: „immer an“. Zu F6: „teste ich bis version 1.8.8“. Zu F7: „ok“. Zu F8: „´“, dann „lesart b. bei bg `“ (Antwort auf die Wahl zwischen a und b, siehe E10). Zu E3: „E3 bestätigen und weitermachen“ (Antwort auf den Bericht über den Abgleich der Codepoints).
Gelesen am 2026-11-29: `src/00-cyrillic-basis.js`, `src/04-cyrillic-more.js`, `src/30-historic-europe.js`, `src/32-cyrillic-kartvelian.js` und `src/33a-cyrillic-v65.js` (nur diese Dateien). Nicht gelesen: die übrigen Dateien in `src/`, die Eingabe-Engine, Hinweise, Beispiele, Schriftart und Tests.

### Entscheidungen

| Nr. | Frage | Antwort | Status | Datum |
|-----|-------|---------|--------|-------|
| E1 | Auftrag | Bei den slawischen kyrillischen Schriften kommt der Akut als Kombinationszeichen (U+0301) dazu; bei Bulgarisch ist es der Gravis (U+0300). Version 1.8.4 | bestätigt | 2026-11-29 |
| E2 | Schriftenliste (F1) | Akut bei `ru`, `be`, `uk`, `rue`, `rsk`, `sr`, `cnr`, `mk`, `bs`; Gravis bei `bg`; ausgenommen `cu` (siehe `docs/urs/altkirchenslawisch/altkirchenslawisch.md`) und `mol` (Moldauisch, rumänische Eingabe). Abgleich am 2026-12-02: keine weitere Schrift (siehe E12) | bestätigt (Liste), Abgleich siehe E12 | 2026-11-30 |
| E3 | Codepoints | Akut U+0301 und Gravis U+0300. Am 2026-11-30 geprüft: In der Zeichentabelle „Combining Diacritical Marks“ von Unicode (Version 18.0, `unicode.org/charts/PDF/U0300.pdf`) ist U+0300 COMBINING GRAVE ACCENT und U+0301 COMBINING ACUTE ACCENT. Python `unicodedata` (Unicode-Datenbank 15.0.0) nennt dieselben Namen, Kategorie `Mn`, Kombinationsklasse 230. Die Zeichen U+00B4 (ACUTE ACCENT) und U+0060 (GRAVE ACCENT) sind Kategorie `Sk` und kombinieren nicht. Die Zeichen U+0340 und U+0341 sind laut Zeichentabelle gleichwertig zu U+0300 und U+0301, ihre Verwendung wird dort nicht empfohlen. Die Versionen der Quellen unterscheiden sich (18.0 und 15.0.0); für diese zwei Zeichen ist dazu nichts belegt (Annahme: keine Folge) | bestätigt | 2026-11-29 (bestätigt 2026-11-30) |
| E4 | Eine Taste für alle Schriften (F2) | Das Zeichen wird in allen Schriften aus E2 mit derselben Taste getippt (eine Taste für den Akut, eine für den Gravis); welche Tasten, steht in E10. Lesart der Antwort „ja, gilt“ (nicht ausdrücklich bestätigt) | bestätigt, Lesart Annahme | 2026-11-30 |
| E5 | Basisbuchstaben (F3) | Das Zeichen darf auf jeden Buchstaben folgen, nicht nur auf Vokale. Die mögliche Kollision bei `cnr` (`ś` und `ź` stehen in der Tabelle schon als `с` oder `з` plus U+0301) wird nicht behandelt; nach Angabe des Nutzers tritt sie nicht auf. Abschließend geklärt | bestätigt | 2026-11-30 |
| E6 | Normalisierung (F4) | Kein NFC: Buchstabe und Kombinationszeichen bleiben getrennt. Prüfung mit Python `unicodedata` (Unicode-Datenbank 15.0.0) über den ganzen Bereich U+0400 bis U+052F: Mit Akut (U+0301) haben nur `г` und `к` (je Groß- und Kleinbuchstabe) ein vorgefertigtes Zeichen (`ѓ`, `ќ`), mit Gravis (U+0300) nur `и` und `е` (`ѝ` U+045D, `ѐ` U+0450). Folge: Bei `bg` bleibt `и` plus U+0300 getrennt und wird nicht zu `ѝ`. Der Nutzer will dasselbe auch bei `cu` („auch bei cu getrennt“); die Änderung von E20 und E30 in `docs/urs-1.8.2/` ist in dieser Datei nicht eingetragen (siehe E42 in `docs/urs/altkirchenslawisch/altkirchenslawisch.md`) | bestätigt | 2026-11-30 |
| E7 | Schalter (F5) | Immer an, kein Schalter (wie bei `cu`, E19). Normale Zeichen, die mit der Taste kollidieren, schützt `\` (Annahme, mit den neuen Tasten nicht getestet) | bestätigt | 2026-11-30 |
| E8 | Schriftart (F6) | Der Nutzer prüft die Darstellung (Buchstabe plus Kombinationszeichen ohne Kästchen) bis Version 1.8.8. Welche Familie die Schriften nutzen, ist nicht gelesen | offen (Nutzer, bis Version 1.8.8) | 2026-11-30 |
| E9 | Tests (F7) | Neue Fallzeilen in `tests/golden.json`; bestehende Zeilen bleiben unverändert (nur hinzugefügte Zeilen, `git diff --numstat`); die Prüfungen in `tests/property.test.js` gelten weiter. Die Anzahl der Fallzeilen steht in E12. Die Änderung von Tests braucht beim Bauen eine eigene Bestätigung | bestätigt, Anzahl in E12 | 2026-11-30 |
| E10 | Eingabe (F8) | Wahl b: In den Schriften aus E2 gilt für den Akut die Taste `´` (U+00B4), bei `bg` für den Gravis der Backtick. Das unterscheidet sich von `cu` (dort `/` und `<`, `docs/urs/altkirchenslawisch/altkirchenslawisch-e01-e10.md`, E10). Zur Wahl standen a (`´` zusätzlich als Alias, daneben dieselben Kürzel wie bei `cu`) und b (`´` statt der Kürzel von `cu`, nur in 1.8.4). Risiken, nicht geprüft: `´` und der Backtick sind auf deutschen Tastaturen Tottasten (laut `altkirchenslawisch-e01-e10.md`, E9 und E10, aus Suchauszügen; das Eingabefeld könnte `´` und den folgenden Buchstaben zu einem Zeichen wie `é` verschmelzen); ob die Zeichen in den Tabellen der Schriften aus E2 als Schlüssel frei sind (nicht gelesen); Verhalten im Markdown-Modus | bestätigt, Risiken offen | 2026-11-30 |
| E11 | Ort der Darstellungsprüfung (F6, E8) | E8 bleibt der einzige Ort; es gibt kein eigenes Issue. Der Nutzer prüft bis Version 1.8.8. Auftrag des Nutzers (2026-12-02): „nimm E8 in der Datei“ | bestätigt | 2026-12-02 |
| E12 | Anzahl der Fallzeilen (F7, E9) | Je Schrift aus E2 ein neuer Fall, zusammen zehn Zeilen in `tests/golden.json` (neun Akut, eine Gravis bei `bg`). Der Abgleich der Schriftenliste (E2) mit `src/34-regions.js` (Blob `f036927…`) und den Tabellen in `src/00-cyrillic-basis.js`, `src/32-cyrillic-kartvelian.js` und `src/33a-cyrillic-v65.js` hat am 2026-12-02 keine weitere slawische kyrillische Schrift ergeben (nicht in jeder Datei von `src/` geprüft). Auftrag des Nutzers (2026-12-02): „Nimm Vorschlag a für Punkt 2“ | bestätigt | 2026-12-02 |
| E13 | Ort der neuen Schlüssel (E10) und `myv`, `mdf` | Die Schlüssel für `´` und den Backtick kommen in eine neue Datei nach `33a` (Name `33b-slawisch-akzent.js` ist ein Vorschlag, nicht geprüft). Sie nennt die zehn Schriften aus E2 ausdrücklich. Die Tabellen von `ru`, `uk` und `sr` bleiben unverändert. Folge: `myv` und `mdf` (kopieren `SCHEMES.ru.map`) bekommen den Akut nicht. Siehe #129 | bestätigt | 2026-12-02 |
| E14 | Schriftenliste ändert sich (E2) | `mk` bleibt beim Akut. `sr`, `cnr` und `bs` bekommen ein eigenes Akzentsystem (Issue #291, Meilenstein 1.9.9) und fallen aus E2. Damit gilt hier der Akut bei `ru`, `be`, `uk`, `rue`, `rsk`, `mk` (sechs) und der Gravis bei `bg`, zusammen sieben Schriften. E2 bleibt als Text stehen; E12 (zehn Fallzeilen) und E13 (zehn Schriften) sind damit überholt, Zahlen werden beim Bauen neu festgelegt | bestätigt | 2026-12-06 |
| E15 | Eingabe des Akuts (E10) | Option A: `´` mit der Leertaste dahinter genügt, keine zweite Taste. Der Backtick steht ebenfalls nur hinter dem Buchstaben | bestätigt | 2026-12-06 |
| E16 | Vorkomponierte Zeichen | Vorkomponierte Zeichen aus der Tottaste (zum Beispiel `á` aus `´a`) werden zerlegt: Tabellenwert des Grundbuchstabens plus Kombinationszeichen. Das ist keine NFC-Normalisierung (E6 bleibt). Die Zuordnung wird Schrift für Schrift in `akzent-slawisch-zeichenliste.md` festgelegt; Russisch braucht nach Angabe des Nutzers Zusatzregeln (noch offen). Ausgangsfall: Tottaste an der deutschen Tastatur (Test mit `sr`, siehe #129) | bestätigt (Prinzip), Schriften einzeln offen | 2026-12-06 |
| E17 | Bulgarisch (`bg`) | Gravis (U+0300). Eingabe: Backtick oder `´` hinter dem Buchstaben ergibt Buchstabe plus U+0300. Vorkomponiert `à è ì ò ù ỳ` (Groß und Klein) werden zerlegt; `á é í ó ú ý` gelten als Alias für die Gravis-Variante. `и` plus U+0300 bleibt getrennt (E6). Zeichenliste: `akzent-slawisch-zeichenliste.md` | bestätigt (`ý` als Alias auch, 2026-12-06) | 2026-12-06 |
| E18 | Basisbuchstaben, ändert E5 | Der Akut (bei `bg` der Gravis) steht nur auf Vokalen. E5 („jeder Buchstabe“) bleibt als Text stehen und gilt für die sieben Schriften nicht mehr. Ausnahme `mk`: Auch `р` und `л` tragen den Akut, immer. Steht `´` (bei `bg` der Backtick) hinter einem Nichtvokal, bleibt es ein loses Zeichen. Die Vokale je Schrift stehen in `akzent-slawisch-zeichenliste.md`. Dort gilt `rsk` ohne `і`, weil die Tabelle `і` nicht erzeugt. Die Anpassung von E17 (nur Vokale) folgt daraus | bestätigt (`ъ` bei `bg` als Vokal auch, 2026-12-06) | 2026-12-06 |
| E19 | Russisch (`ru`) | Akut (U+0301) auf Vokalen. `é` ergibt `е` plus U+0301, nicht `э`. Bei mehrbuchstabigen Schlüsseln steht der Akut hinter dem ganzen Ergebnis, wenn dessen letztes Zeichen ein Vokal ist (`yje´` zu `ые` plus Akut auf `е`); `x´` (`кс`) bleibt ohne Akut, das `´` ein loses Zeichen. `yo´` und `jo´` ergeben `ё` plus U+0301. `ь` und `ъ` tragen keinen Akut. Zeichenliste: `akzent-slawisch-zeichenliste.md` | bestätigt (`ý` als Alias für `ы` plus Akut auch, 2026-12-06) | 2026-12-06 |
| E20 | `rue` und `rsk` zurückgestellt | `rue` und `rsk` kopieren heute `SCHEMES.uk.map` und bekommen eigene Schemata statt einer Kopie. Die Akzentregeln für beide folgen danach, nicht heute. Die Zeilen zu `rue` und `rsk` in E18 und in der Vokalliste bleiben stehen und gelten als vorläufig. Bis dahin gilt der Akut bei `ru`, `be`, `uk` und `mk`, der Gravis bei `bg`. Das Issue dafür ist #292 (ohne Meilenstein). Siehe E14 | bestätigt | 2026-12-06 |
| E21 | Ukrainisch (`uk`) | Die Regeln von `ru` (E19) gelten: Akut (U+0301) auf Vokalen; `é` ergibt `е` plus U+0301, nicht `є`; bei mehrbuchstabigen Schlüsseln steht der Akut hinter dem ganzen Ergebnis, wenn dessen letztes Zeichen ein Vokal ist; `ь` trägt keinen Akut. `ý` ergibt `и` plus U+0301. Zeichenliste: `akzent-slawisch-zeichenliste.md` | bestätigt (`ý` auch, 2026-12-06) | 2026-12-06 |
| E22 | Belarussisch (`be`) | Akut (U+0301) auf Vokalen. `é` ergibt `э` plus U+0301 (anders als bei `ru`, E19). `ié`, `jé` und `yé` ergeben `е` plus U+0301, ohne Bedingung; ebenso `iá`, `já`, `yá` zu `я`, `iú`, `jú`, `yú` zu `ю` und `ió`, `jó`, `yó` zu `ё`, jeweils plus U+0301. `yo´`, `jo´` und `io´` ergeben `ё` plus U+0301. `yje´` ergibt `ые` mit Akut auf dem `е`; `y´je` ergibt `ы` plus Akut, dann `е`; beides muss möglich sein (Randfall, Einzelheiten offen). `ý` ergibt `ы` plus U+0301. `ў` ist ein Nichtvokal, der Akut bleibt ein loses Zeichen. Zeichenliste: `akzent-slawisch-zeichenliste.md` | bestätigt (`ý` auch, 2026-12-06) | 2026-12-06 |
| E23 | Makedonisch (`mk`) mit Gravis | `mk` nutzt das System von `bg`: Gravis (U+0300) statt des Akuts. Das ändert E2 und E14 für `mk`; deren Text bleibt stehen. Backtick oder `´` hinter einem Vokal ergibt Vokal plus U+0300. Vokale: `а е и о у`, dazu `р` und `л` (immer, wie in E18). Vorkomponiert `à è ì ò ù` (Groß und Klein) werden zerlegt; `á é í ó ú` gelten als Alias für die Gravis-Variante. `и` plus U+0300 bleibt getrennt (E6). `ŕ` (U+0155) und `ĺ` (U+013A) ergeben `р` und `л` plus U+0300. Danach gilt der Akut bei `ru`, `be` und `uk` (`rue` und `rsk` zurückgestellt, E20), der Gravis bei `bg` und `mk`. Zeichenliste: `akzent-slawisch-zeichenliste.md` | bestätigt | 2026-12-06 |
| E24 | Trennregel bei Schlüsseln, regelt Randfälle in E22 | Gilt für alle Schriften mit mehrbuchstabigen Schlüsseln (`ru`, `be`, `uk`, `bg`, `mk`). Steht der Akut (bei `bg` und `mk` der Gravis) nach einem Vokal mitten in einer möglichen Buchstabenfolge, gehört er zum Buchstaben davor, und die Folge wird dort getrennt; der Rest wird neu gelesen: `y´je` ergibt `ы` plus Akut, dann `е`; `y´e` ergibt `ы` plus Akut, dann `е`; `i´o` ergibt `і` plus Akut, dann `о`; `ýje` ist gleich `y´je`. Dagegen bleibt `yje´` der Schlüssel `yje` mit Akut hinter dem ganzen Ergebnis (`ые`, Akut auf `е`; E19, E22). Steht das Zeichen mitten in einer Folge nach einem Nichtvokal, bleibt es lose und trennt die Folge: `s´h` ergibt `с´х`, nicht `ш`. Ersetzt in E22 den Zusatz „Randfall, Einzelheiten offen“ | bestätigt | 2026-12-06 |
| E25 | Makedonisch (`mk`), Ausnahmen zu E23 | `ǵ` (U+01F5) und `ḱ` (U+1E31) ergeben weiter `ѓ` und `ќ` (K6 in `makedonisch.md`) und werden nicht nach E16 zerlegt. Für `ý` gibt es bei `mk` keine Regel | bestätigt | 2026-12-06 |
| E26 | Bulgarisch (`bg`), mehrbuchstabige Schlüssel und Nichtvokale | `y` plus Gravis ergibt `ъ` plus U+0300. `yu` plus Gravis und `ya` plus Gravis ergeben `ю` oder `я` plus U+0300, der Gravis steht hinter dem ganzen Ergebnis (wie E19 und E24). Backtick oder `´` hinter `ь` (`'`) bleibt ein loses Zeichen. `ѝ` bekommt keine Regel, weil die Tabelle sie nicht erzeugt (E6). Zeichenliste: `akzent-slawisch-zeichenliste.md` | bestätigt | 2026-12-06 |
| E27 | Backtick im Markdown-Modus bei `bg` und `mk` | Es gibt keine Sonderbehandlung. Zwei Backticks im selben Absatz ergeben einen Code-Abschnitt (Befund in #129, aus `script.js` gelesen); `\`` als Ausweg genügt. Aussage des Nutzers (2026-12-06): „Backtickverhalten kein problem“ | bestätigt | 2026-12-06 |
| E28 | Tottaste auf Mac | Die Tottaste auf der deutschen Tastatur verhält sich auf dem Mac wie unter Windows (siehe #129). Aussage des Nutzers (2026-12-06): „Mac verhält sich wie Windows.“ Die einzelnen Eingaben und Schriften (`bg`, `mk`) des Tests sind nicht belegt | bestätigt | 2026-12-06 |
| E29 | Tests für die Akzente, ersetzt E9 und E12 | Neue Fälle stehen in einer eigenen Testdatei `tests/akzent-slawisch.test.js`, nicht in `tests/golden.json`. Grund: `golden.json` entsteht aus `EXAMPLES` und `PROBES` (`tools/make-golden.js`) und wird nach Position verglichen (`tests/schemes.test.js`); neue Schlüssel ändern diese Zeilen nicht. Pro Zeile der Zeichenliste ein Fall; die Zahl wird beim Bauen festgelegt. E9 und E12 bleiben als Text stehen, die Angabe zu `golden.json` und die zehn Fallzeilen gelten nicht mehr. Aussage des Nutzers (2026-12-06): „Bestätige E29“ | bestätigt | 2026-12-06 |
| E30 | `y´e` bei `ru` und `be`, ändert in E24 nur dieses Beispiel | Der Rest nach dem Akut wird neu gelesen (E24). Bei `ru` ergibt `e` am Wortanfang, nach einem Vokal und nach einem Kombinationszeichen `э`; bei `be` ergibt `e` immer `э` (`src/41-context.js`, Blob `540b656f`). Darum ergibt `y´e` bei `ru` und `be` `ы` plus U+0301, dann `э`. Bei `uk`, `bg` und `mk` ergibt `e` immer `е`; dort gilt das Beispiel aus E24 weiter. E24 bleibt als Text stehen. Aussage des Nutzers (2026-12-06): „Ich wähle A“ | bestätigt | 2026-12-06 |
| E31 | Hinweistext zu Akut und Gravis (#249) | Eine Zeile in `index.html` (Liste „Bedienung und Hinweise“) mit `data-for="ru be uk bg mk"`; nicht für `sr`, `bs`, `cnr` (E14) und nicht für `rue`, `rsk` (E20). Wortlaut: „Akzent (ru, be, uk, bg, mk): ´ hinter einem Vokal setzt einen Akzent als Kombinationszeichen (Akut; bei bg und mk Gravis, dort auch mit dem Backtick). Auf der deutschen Tastatur tippst du ´ und danach die Leertaste. Vorkomponierte Zeichen wie á werden ebenfalls umgewandelt. Hinter einem Konsonanten bleibt ´ unverändert.“ Zeichen als Code in `<code>`-Tags, Nicht-ASCII-Zeichen als `&#xXXXX;` (Zeichenregel), Länge unter 700 Zeichen (Test). `\` wird nicht genannt: E7 ist ungeprüft, und `a\´` ergibt nach dem Lesen von `src/49-generic.js` vermutlich ebenfalls einen Akzent (nicht gelaufen). Aussage des Nutzers (2026-12-06): „Hinweis in doku“ | Entwurf (Wortlaut) | 2026-12-06 |
| E35 | Zentrale Akzentfälle (Regeltyp 15) | Die Akzentfälle von `ru`, `be`, `uk`, `bg` und `mk` stehen im Abschnitt "Regeln" dieser Datei (je Schrift ein Unterabschnitt "#### `<Schema-Id>`" mit eigenen Mengen und eigener Tabelle); die Themendateien führen sie nicht mehr. `rue` und `rsk` sind zurückgestellt (E20), `sr`, `cnr` und `bs` ausgeschlossen (E14). | Entwurf (Nutzer, Option B, 2026-12-27) | 2026-12-27 |
| E36 | Namenskonflikt | Gleiche Schlüssel oder gleiche Mengennamen in Themendatei und Akzentdatei sind ein Fehler, den der Leser mit Zeile meldet. Die Mengen der Akzentdatei tragen das Präfix `akz`. | Entwurf (Nutzer, Option A, 2026-12-27) | 2026-12-27 |
| E37 | Zeichenliste | `akzent-slawisch-zeichenliste.md` bleibt bis zur allgemeinen Umstellung nach ZL-Z7 unverändert, außer dem Abschnitt Ukrainisch: Er enthält zusätzlich eine Tabelle im Format nach ZL-Z10 (neun Spalten) mit den vorkomponierten Zeichen `á`, `é`, `í`, `ó`, `ú`, `ý`. Der Generator liest Akzentregeln aus "Regeln" dieser Datei und für `uk` zusätzlich die Zeilen dieser Tabelle. | Entwurf (Nutzer, Option A, 2026-12-28); die Fassung vom 2026-12-27 (Nutzer, Option B) entfällt | 2026-12-28 |
| E38 | `vowelBefore` ohne Menge (`ru`) | Bei `jé`, `yé` gilt nach einem Vokal die Menge `akzvokale` statt der globalen Vokalmenge (HS-W19); ob beide Mengen gleich sind, ist nicht geprüft. | Entwurf (Nutzer, Option A, 2026-12-28) | 2026-12-28 |
| E39 | Akzent in der Variante `latynka` (`uk`) | Die Taste `´` (U+00B4) hinter einem Vokal der Ausgabe ergibt U+0301, wie bei `uk` (Zeile `´`). Keine `j`-, `i`- und `y`-Formen, keine vorkomponierten Zeichen (`y` ergibt in der Łatynka `и`, Zeile 11 der Zeichenliste; `ya` ist dort kein Schlüssel). Beispiel: `mja´so` = `м’я́со` (abgeleitet, nicht berechnet). `be` bleibt offen. | Entwurf (Nutzer, Option B, 2026-12-28); Format des Unterabschnitts: Entwurf (Perplexity) | 2026-12-28 |

### Offene Punkte

- Die offenen Punkte dieser Version stehen als Issues; der Umfang steht im Meilenstein 1.8.4 (Stand 2026-12-05); Entscheidungen zum Umfang: `entscheidungen.md`.

## Teil 2: Akzent auf jotierten Vokalen bei Russisch und Ukrainisch (Version 1.8.5)

Stand: 2026-12-07. Status: J1 bis J10 bestätigt (J4 durch J5 teilweise ersetzt), offene Punkte siehe unten. Issues: #306 und #313 (Meilenstein 1.8.5).
Auftrag des Nutzers (2026-12-07): „Es geht um Akzente auf Russischen und Ukrainischen jotierten Vokalen (ja, ju, ji, je)“. Titel des Issues vor der Korrektur: „já ja´ ji´ jí  werden nicht richtung umgewandelt“.
Antworten des Nutzers (2026-12-07): Richtung Lateinisch nach Kyrillisch: „Ja“. Ergebnis: „Ein я mit combining acute accent.“ Schreibweisen: „Beide Schreibweisen.“ Gleiche Behandlung in beiden Sprachen: „ja.“ Zu `ji` bei Russisch: „Nein, ji gilt nur für ukrainisch.“ Zu `je` bei Ukrainisch: „є mit combining acute accent“. Zu `y` und `i` als Vorsilbe: „ja“. Zu J1: „Ja“. Zu J2 (`ru`): „Bleibt so“. Zu J2 (`uk`): „Je ist auch ohne Akzent є“. Zu J3: „Ja“. Zu J4: „Nein. Anpassen“, dann „J4 2“ (neue Schlüssel) und „1“ (die neuen Schlüssel gelten immer, auch ohne Akzent, wie bei `be`). Zum Text dieser Datei: „Ja, der Text passt so“.
Auftrag des Nutzers (2026-12-07, später, Issue #313): „In Russian and Ukrainian, I want ia iu io to be treated as ja/ya and yu/ju. ё shall be jo/yo (also the accented version) in Russian and je/ye shall be Є in Ukrainian.“ Danach: „nur ja/ya ergeben я“, „Nur Ju/ya ergeben ю“ (gelesen als `ju`/`yu`, bestätigt), „ia und iu werden separat gelassen“, „Im ukrainischen gilt: nur je/ye ergeben є“, „Im russischen ergeben nur noch jo/yo ё. Für йо muss escapet werden“, „im ukrainischen soll ii am Wortende automatisch zu ї konvertiert werden“. Antworten (2026-12-07): `io` bleibt getrennt, „Russisch und Belarussisch“ für den Akzent bei ё, Escape: „Das vorhandene \ mit Alias + zwischen Buchstaben“, „ie wird zu іе in uk“, „miljon = мільон, mil'on = мільон, mil'jon = мільон. Analog mit y anstatt j.“, „Ii wird zu Ії. Auch am Wortanfang. Streich Wortende.“, „In allen Varianten (jó/yó/yo´/jo´) wird das о akzentuiert. Das gilt unabhängig davon, ob das j/y zu й oder ь wird.“, „ergänze akzent-jotiert. Meilenstein 1.8.5“.

Gelesen am 2026-12-07 (vollständig): `src/42-slawisch-akzent.js` (Blob `e3a30b2b`), `tests/akzent-slawisch.test.js` (Blob `863d256b`), `src/00-cyrillic-basis.js` (Blob `aeba6ef3`), `src/41-context.js` (Blob `540b656f`), `docs/urs-1.8.4/akzent-slawisch.md` (Blob `e59a4f7a`), `docs/urs-1.8.4/akzent-slawisch-zeichenliste.md`. Nicht gelesen: Engine, `docs/urs-1.8.5/` außer der Dateiliste. Stand `main`: `1a2c16d8`.
Für J5 bis J10 gelesen (2026-12-07, vollständig): diese Datei (Blob `5107522e`), `docs/urs-1.8.4/akzent-slawisch.md` (Blob `e59a4f7a`), `docs/urs-allgemein/trenner-plus.md` (Blob `594b1e1c`), Issue #306. Nicht gelesen: Code, Tests, die Branches `code-akzent-jotiert-306` und `changes-jotiert-306`, `akzent-slawisch-zeichenliste.md`.

### Ist-Stand

- Bei `ru` kennt die Tabelle `ja`, `ju`, `ya`, `yu`, `ye`, `je`, `yo`, `jo`. Dazu `ye` und `je` über die Kontextregel `ruYe` (`е` am Wortanfang, nach Vokal, `ь`, `ъ`; sonst `ье`). Die Schlüssel `ji`, `ie`, `ia`, `iu`, `io` fehlen.
- Bei `uk` kennt die Tabelle `ja`, `ju`, `ya`, `yu`, `ye`, `ie`, `yi`, `ji`. Die Schlüssel `je`, `ia`, `iu` fehlen; `je` ergibt heute `й` + `е`.
- Bei `uk` legt die Zeichenliste `ya´`, `ja´`, `yu´`, `ju´`, `yi´`, `ji´`, `ye´` und `ie´` fest (E21). Nach dem Code sollten `ja´`, `ju´` und `ji´` schon funktionieren (nicht ausgeführt).
- Bei `be` gelten `ia`, `io`, `iu`, `ie` und die vorkomponierten Formen `já`, `jú`, `jé`, `jó` (E22). Das ist das Vorbild.
- `src/42-slawisch-akzent.js` kennt bei `ru` und `uk` nur die Einzelbuchstaben `á é í ó ú ý`. Vermutung, nicht ausgeführt: `já` wird als `й` plus `а` plus U+0301 gelesen.
- Die Tests enthalten bei `ru` und `uk` keine Eingabe mit `j`.

### Entscheidungen

Zeichenfolge immer Buchstabe plus U+0301, kein NFC (E6). Tasten wie in E10 und E15: `´` (U+00B4) hinter dem Schlüssel; vorkomponierte Zeichen werden nach E16 zerlegt.

| Nr. | Regel | Status | Datum |
|-----|-------|--------|-------|
| J1 | `ja´` und `ju´` gelten bei `ru` und `uk` schon. Neu festgelegt: `já` und `jú` ergeben `я` und `ю` + U+0301 | bestätigt | 2026-12-07 |
| J2 | `ru`: `je´` und `jé` folgen der Kontextregel `ruYe` (`е` + U+0301 am Wortanfang, nach Vokal, `ь`, `ъ`; sonst `ье`, Akut auf `е`). `uk`: `je` ergibt immer `є`, auch ohne Akzent (neuer Schlüssel); `je´` und `jé` ergeben `є` + U+0301 | bestätigt | 2026-12-07 |
| J3 | `uk`: `ji´` bleibt wie bestätigt; neu ist `jí` als `ї` + U+0301. `ru`: keine Regel, `ji` bleibt `й` + `и` | bestätigt | 2026-12-07 |
| J4 | Neue Schlüssel wie bei `be`, sie gelten immer, auch ohne Akzent. `ru`: `ia` zu `я`, `iu` zu `ю`, `io` zu `ё`, `ie` wie `je` (`ruYe`). `uk`: `ia` zu `я`, `iu` zu `ю`. Mit Akzent gilt jeweils U+0301 dahinter, in beiden Schreibweisen (`ia´` und `iá`). Dazu kommen die vorkomponierten Formen der vorhandenen Schlüssel (`yá`, `yú`, `yé` bei `ru` und `uk`, `yí` und `ié` bei `uk`) | bestätigt, durch J5 teilweise ersetzt | 2026-12-07 |
| J5 | Ersetzt J4 teilweise. `ia`, `iu`, `io` und die Akzentformen (`ia´`, `iá`, `ié`) sind keine Schlüssel mehr. `ru`: `ia`, `iu`, `io`, `ie` ergeben `иа`, `иу`, `ио`, `ие`. `uk`: `ia`, `iu`, `io`, `ie` ergeben `іа`, `іу`, `іо`, `іе`. J4 bleibt als Text stehen. Die vorkomponierten Formen der vorhandenen Schlüssel (`yá`, `yú`, `yé`, `yí`) aus J4 bleiben | bestätigt | 2026-12-07 |
| J6 | `ru`: nur `ja`/`ya` ergeben `я`, nur `ju`/`yu` ergeben `ю`, nur `jo`/`yo` ergeben `ё`. `йо` nur mit Trenner (`j+o`, `j\o`; `trenner-plus.md`, T2). `y+o` ergibt bei `ru` `ыо`, weil `y` dort `ы` ergibt. Der Akzent bei `ё` gilt bei `ru` und `be` | bestätigt | 2026-12-07 |
| J7 | `uk`: nur `ja`/`ya` ergeben `я`, nur `ju`/`yu` ergeben `ю`, nur `je`/`ye` ergeben `є`. `io` ergibt `іо`. `j+o` ergibt `йо` | bestätigt | 2026-12-07 |
| J8 | `uk`: `jo`/`yo` ergeben `йо` am Wortanfang und nach Vokal, `ьо` nach Konsonant. Nach dem Apostroph (`ь`) ergibt `jo`/`yo` nur `о`, der Apostroph bleibt `ь`. `miljon`, `mil'on` und `mil'jon` ergeben `мільон`; ebenso mit `y` statt `j` | bestätigt | 2026-12-07 |
| J9 | `uk`: `ii` ergibt `ії`, überall im Wort (nicht nur am Wortende), sofort beim Tippen. `Ii` ergibt `Ії`, `II` ergibt `ІЇ`. `іі` erreicht man mit Trenner (`i+i`, `i\i`; Annahme) | bestätigt, Trenner Annahme | 2026-12-07 |
| J10 | Akzent bei `jo`/`yo` (`jó`, `yó`, `jo´`, `yo´`): U+0301 steht immer auf dem `о`, unabhängig davon, ob `й`, `ь` oder bei `ru` `ё` entsteht | bestätigt | 2026-12-07 |
| J11 | `ru`: `ia`, `io`, `iu`, `ie` ergeben `я`, `ё`, `ю`, `е` am Wortanfang, nach Vokal, nach `ь` und nach `ъ`, sonst `иа`, `ио`, `иу`, `ие`. Ersetzt J5 und J6 für `ru`, soweit sie diese vier Schlüssel betreffen; `uk` bleibt (J5, J7). Entscheidung: E5 und E6 in `docs/urs/russisch/russisch.md`. | Entwurf (Nutzer, 2026-12-26) | 2026-12-26 |
| J12 | `uk`: Ersetzt J5 für `ie` und J8; J5 und J7 bleiben für `ia`, `io`, `iu`, `ja`, `ju`, `je`, `ye`. `ie` ergibt `є` (und löst den automatischen Apostroph aus). `jo`/`yo` nach Konsonant: `ьо` nach д т з с ц л н, sonst `йо`; nach `ь` (`'`) `йо`; am Wortanfang und nach Vokal `йо`. `miljon` = `мільон` und die Regel "nach dem Apostroph ergibt `jo`/`yo` nur `о`" aus J8 entfallen. Entscheidung: E5, E6 und E8 in `docs/urs/ukrainisch/ukrainisch.md`. | bestätigt (Nutzer, Option A, 2026-12-26), soweit E6 und E8; die Apostroph-Automatik (E7) ist am 2026-12-28 bestätigt; für `ia` und `iu` gilt J14 | 2026-12-26 |
| J13 | `uk`: `yyá`, `yyú`, `yyé`, `yyí` ergeben `и` plus `я`, `ю`, `є`, `ї` plus U+0301 (Akut hinter dem ganzen Ergebnis, E21). `yya´`, `yyu´`, `yye´`, `yyi´` ergeben dasselbe über E21. Entscheidung: E11 in `docs/urs/ukrainisch/ukrainisch.md`. | Entwurf (Nutzer, Option A, 2026-12-27) | 2026-12-27 |
| J14 | `uk`: Ersetzt J5, J7 und J12 für `ia` und `iu`. `ia` ergibt `я`, `iu` ergibt `ю`; mit Akzent ergeben `iá`, `ia´` und `iú`, `iu´` dasselbe plus U+0301; die Apostroph-Automatik gilt wie bei `ya`/`ja` und `yu`/`ju` (E7). `io` bleibt `іо` (J5, J7), `ie` ergibt `є` (J12). Entscheidung: E5 in `docs/urs/ukrainisch/ukrainisch.md`. | bestätigt (Nutzer, Option A, 2026-12-28) | 2026-12-28 |
| J15 | `uk`: Ergänzt J12 und J14. `ié` ergibt `є` plus U+0301, wie `yé` und `jé` und wie `ie´` (E6); die Apostroph-Automatik gilt wie bei `ye´` (E7). Beispiel: `piésa` = `п’є́са`. Entscheidung: E25 in `docs/urs/ukrainisch/ukrainisch.md`. | bestätigt (Nutzer, Option A, 2026-12-28) | 2026-12-28 |
| J16 | `uk`: Ergänzt J14 und J15. Steht unmittelbar vor `iá`, `iú` oder `ié` ein Vokalbuchstabe (`akzvokale`), gilt die Zeile nicht ("nicht anwenden"): `i` ergibt і, der Rest а, у, е mit U+0301. Wie E26 für `ia`, `iu`, `ie`. Beispiel: `aiá` = `аіа` + U+0301 (Annahme, kein belegtes Wort). Entscheidung: E26 in `docs/urs/ukrainisch/ukrainisch.md`. | bestätigt (Nutzer, Option B, 2026-12-28) | 2026-12-28 |

### Offene Punkte

- Folge von J4, nicht geprüft: Wörter mit getrenntem `i` plus Vokal (zum Beispiel „Maria“) ergeben mit `ia` ein `я`. Ob `\` davor dies nach E7 verhindert, ist eine Annahme und nicht getestet. Mit J5 gegenstandslos.
- Die neuen Schlüssel ändern das Verhalten ohne Akzent. Ob dafür ein eigenes Issue nötig ist, hat der Nutzer nicht entschieden. Für J5 bis J10 gilt das Issue #313.
- Verhalten von `jí` und `já` im Zusammenspiel mit der Trennregel E24 und mit `be` (E22) ist nicht geprüft.
- Die Engine ist nicht gelesen. Ob `ja´` und `ji´` schon funktionieren, ist offen.
- Die Zahl der neuen Testfälle wird beim Bauen festgelegt (eine Zeile der Zeichenliste, ein Fall; E29).
- J5 bis J10: Code und Tests sind nicht gelesen. Ob die Branches `code-akzent-jotiert-306` und `changes-jotiert-306` Code für J4 enthalten, ist offen.
- J9: Verhalten von `iii` und von `ii` neben dem Trenner ist nicht entschieden.
- J8: Verhalten von `jo`/`yo` nach `й`, `ъ` und anderen Zeichen außer Vokal, Konsonant und `ь` ist nicht entschieden.

## Regeln

### Regeltyp 15 (Kontextfunktion)

Stand: 2026-12-27. Status: Entwurf (Nutzer, Option B und Option A, 2026-12-27). Aufbau nach HS-W19 und SS-F40. Die Akzentfälle von `ru`, `be`, `uk`, `bg` und `mk` stehen nur hier; die Themendateien führen sie nicht mehr. Die Mengen dieses Abschnitts heißen mit Präfix `akz` und kommen in der Themendatei nicht vor (E36). Die Tabellen sind aus den Themendateien übernommen (Stand `main`); Bedingungen sind mit " oder " getrennt (E18 in `docs/urs/ukrainisch/ukrainisch.md`).

#### `ru`

Mengen (`sets`): `akzvokale` = а е ё и о у ы э ю я.

| Eingabe | Nr. | Bedingung (ODER) | Ausgabe |
|---|---|---|---|
| `´` (U+00B4) | 1 | `vowelBefore` = `akzvokale` | U+0301 |
| `jé`, `yé` (U+00E9) | 1 | `wordStart` oder `vowelBefore` = `akzvokale` oder `charBefore` = ь oder `charBefore` = ъ | е + U+0301 |
| `jé`, `yé` (U+00E9) | 2 | (immer) | ье + U+0301 |

#### `be`

Mengen (`sets`): `akzvokale` = а е ё і о у ы э ю я.

| Eingabe | Nr. | Bedingung (ODER) | Ausgabe |
|---|---|---|---|
| `´` (U+00B4) | 1 | `vowelBefore` = `akzvokale` | U+0301 |

#### `uk`

Mengen (`sets`): `akzvokale` = а е є и і ї о у ю я; `akzweich` = д т з с ц л н; `akzlabiale` = б п в м ф; `akzdavor` = а е є и і ї о у ю я р ^ (`^` = Wortanfang).

| Eingabe | Nr. | Bedingung (ODER) | Ausgabe |
|---|---|---|---|
| `´` (U+00B4) | 1 | `vowelBefore` = `akzvokale` | U+0301 |
| `jó`, `yó` (U+00F3) | 1 | `wordStart` oder `vowelBefore` = `akzvokale` | йо + U+0301 |
| `jó`, `yó` (U+00F3) | 2 | `charBefore` = ь | йо + U+0301 |
| `jó`, `yó` (U+00F3) | 3 | `charBefore` = `akzweich` | ьо + U+0301 |
| `jó`, `yó` (U+00F3) | 4 | (immer) | йо + U+0301 |
| `yá`, `já` (U+00E1) | 1 | `charsBefore` = `akzlabiale`; `akzdavor` | ’я + U+0301 |
| `yá`, `já` (U+00E1) | 2 | (immer) | я + U+0301 |
| `iá` (U+00E1) | 1 | `vowelBefore` = `akzvokale` | nicht anwenden |
| `iá` (U+00E1) | 2 | `charsBefore` = `akzlabiale`; `akzdavor` | ’я + U+0301 |
| `iá` (U+00E1) | 3 | (immer) | я + U+0301 |
| `yú`, `jú` (U+00FA) | 1 | `charsBefore` = `akzlabiale`; `akzdavor` | ’ю + U+0301 |
| `yú`, `jú` (U+00FA) | 2 | (immer) | ю + U+0301 |
| `iú` (U+00FA) | 1 | `vowelBefore` = `akzvokale` | nicht anwenden |
| `iú` (U+00FA) | 2 | `charsBefore` = `akzlabiale`; `akzdavor` | ’ю + U+0301 |
| `iú` (U+00FA) | 3 | (immer) | ю + U+0301 |
| `yé`, `jé` (U+00E9) | 1 | `charsBefore` = `akzlabiale`; `akzdavor` | ’є + U+0301 |
| `yé`, `jé` (U+00E9) | 2 | (immer) | є + U+0301 |
| `ié` (U+00E9) | 1 | `vowelBefore` = `akzvokale` | nicht anwenden |
| `ié` (U+00E9) | 2 | `charsBefore` = `akzlabiale`; `akzdavor` | ’є + U+0301 |
| `ié` (U+00E9) | 3 | (immer) | є + U+0301 |
| `yí`, `jí` (U+00ED) | 1 | `charsBefore` = `akzlabiale`; `akzdavor` | ’ї + U+0301 |
| `yí`, `jí` (U+00ED) | 2 | (immer) | ї + U+0301 |

Hinweis: Bei `jo´` und `yo´` setzt die Zeile `´` den Akzent hinter das о (J10).

#### `uk`, Variante `latynka`

Mengen (`sets`): `akzvokale` = а е є и і ї о у ю я.

| Eingabe | Nr. | Bedingung (ODER) | Ausgabe |
|---|---|---|---|
| `´` (U+00B4) | 1 | `vowelBefore` = `akzvokale` | U+0301 |

#### `bg`

Mengen (`sets`): `akzvokale` = а е и о у ъ ю я.

| Eingabe | Nr. | Bedingung (ODER) | Ausgabe |
|---|---|---|---|
| `´` (U+00B4) | 1 | `vowelBefore` = `akzvokale` | U+0300 |
| `` ` `` (U+0060) | 1 | `vowelBefore` = `akzvokale` | U+0300 |

Hinweis: Der Akzent vor dem Vokal (E32) entfällt (E34 in `docs/urs/akzent-vor-vokal/akzent-vor-vokal.md`): `´` und der Backtick vor einem Vokal bleiben lose Zeichen.

#### `mk`

Mengen (`sets`): `akzvokale` = а е и о у р л (р und л tragen den Gravis immer, E18).

| Eingabe | Nr. | Bedingung (ODER) | Ausgabe |
|---|---|---|---|
| `´` (U+00B4) | 1 | `vowelBefore` = `akzvokale` | U+0300 |
| `` ` `` (U+0060) | 1 | `vowelBefore` = `akzvokale` | U+0300 |

Hinweis: Der Akzent vor dem Vokal (E32) entfällt (E34 in `docs/urs/akzent-vor-vokal/akzent-vor-vokal.md`): `´` und der Backtick vor einem Vokal bleiben lose Zeichen.
