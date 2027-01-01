# Eingabe: Trenner und Ziffern

Stand: 2026-12-19 (Verweise auf `docs/urs/editor/editor.md` in ER-T2, ER-T4, der Zeile "Markdown-Modus" und ER-K5, Abschnitt Puffer mit ER-P1 und ER-P2, 2026-12-19; übrige Einträge 2026-12-12). ER-T9, ER-T17, ER-Z3 (Status), ER-Z4, ER-Z5, ER-Z6, ER-Z7, ER-Z8, ER-Z9, ER-Z10, ER-Z11, ER-Z12, ER-Z13, ER-Z14, ER-Z15, ER-Z16, ER-Z17, ER-Z18, ER-Z19 und Offene Punkte am 2027-01-01. Status: je Eintrag. Issues: #212, #216, #330, #350 (Meilenstein 1.8.5), #647 (Puffer). Es gilt die Projektanweisung. Ersetzt `trenner-plus.md` (T1 bis T16) und `zahlenbehandlung.md` (Z1 bis Z7). Kennungen: `ER-T` für Trenner, `ER-Z` für Ziffern, `ER-P` für den Puffer; siehe `README.md`.

## Trenner

Auftrag des Nutzers (2026-12-04) im Gespräch zur Fula-Zeichenliste (#210): "kollisionen koennen mit Trennzeichen + oder Backslash vermieden werden" und "+ soll global dieselbe Rolle wie Backslash als Trenner".

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| ER-T1 | Wie werden Kollisionen bei Digraphen aufgelöst? | Ein Trenner zwischen den Tasten verhindert die Digraph-Bildung. Beispiel: `b+h` oder `b\h` ergibt b und h einzeln, nicht das Zeichen für `bh`. | bestätigt (Auftrag) | 2026-12-04 |
| ER-T2 | Welche Zeichen sind Trenner? | `+` und der Backslash, beide mit derselben Rolle. Die Regel gilt global, nicht nur für Fula. Im Editor gilt zuerst der Markdown-Escape (`docs/urs/editor/editor.md` E19). | bestätigt (Auftrag); Verweis ergänzt 2026-12-19 | 2026-12-04 |
| ER-T3 | Wie verträgt sich der Trenner `+` mit dem Präfix `+` der N'Ko-Kürzel (`+dg`, `+nw`, `+h`, `+l` und weitere)? | Offen. Siehe Issue #212 (Meilenstein 1.8.7). | offen | 2026-12-04 |
| ER-T4 | Ausnahmen von ER-T2 | X-SAMPA (`xs`): `+` und `\` sind dort eigene Zeichen (`_+`, `h\`). Zu Hangul und Kana siehe ER-T13. Im Editor folgt `xs` der allgemeinen Backslash-Regel (`docs/urs/editor/editor.md` E19). | bestätigt (X-SAMPA, Nutzer 2026-12-03); Verweis ergänzt 2026-12-19 | 2026-12-04 |
| ER-T5 | Echtes Plus | `\+` oder `++` ergibt ein Pluszeichen. Ergänzt durch ER-T14. | Annahme (Nutzer nannte beides als möglich) | 2026-12-04 |
| ER-T6 | Schemata, in denen `+` schon eine Aufgabe hat | Siehe Abschnitt "Belegung von `+` im Code". Dort gilt `+` nicht als Trenner, bis eine Lösung entschieden ist; `\` bleibt Trenner. Für die in ER-T8 bis ER-T10 genannten Schemata ist die Lösung entschieden. | Entwurf | 2026-12-04 |
| ER-T7 | Arabisch (Chat-Alphabet), Persisch mit Vokalen und Meetei Mayek | Entschieden in ER-T8 und ER-T9, siehe Issue #216. | bestätigt (Nutzer) | 2026-12-04 |
| ER-T8 | Meetei Mayek (`mni`, `35h-meetei-mayek.js`) | `+` bleibt Präfix (`+ii`, `+e` und weitere). Dort trennt nur `\`. | bestätigt (Nutzer) | 2026-12-04 |
| ER-T9 | Arabisch (`ar`, `29e-arabic-b.js`; bis A9 `arn`) und Persisch, Urdu, Paschto, Sorani (`fa`, `ur`, `ps`, `ckb`, `29d-perso-vowels.js`) | Das Tanwin-Suffix `+an`, `+in`, `+un` am Wortende hat Vorrang. An jeder anderen Stelle trennt `+`. | bestätigt (Nutzer) | 2026-12-04 |
| ER-T10 | Übrige Schemata mit eigener Belegung von `+` | `nko`, `my`, `si`, `bo`, `mnt`, `mnc`, `sib`, `tod` und `xs` behalten ihre Rolle von `+`; dort trennt nur `\`. Khmer (`km`) ist keine Ausnahme, `+` ist dort frei (`23-myanmar-khmer.js` gelesen). | bestätigt (Nutzer) für die Ausnahmen; Khmer Befund | 2026-12-04 |
| ER-T11 | Alleinstehendes `+` | `+` trennt nur, wenn davor und danach ein Zeichen ohne Leerraum steht. Sonst bleibt es ein Pluszeichen (zum Beispiel "1 + 2", am Zeilenanfang oder am Zeilenende). | bestätigt (Nutzer) | 2026-12-04 |
| ER-T12 | Trenner bei Abugida-Schemata | `+` wirkt wie `\`: Es unterbricht auch die Verbindung von Konsonant und Vokal (`k+a` ergibt Konsonant und selbständigen Vokal). | bestätigt (Nutzer) | 2026-12-04 |
| ER-T13 | Hangul und Kana | Sie werden in die Regel und in die Tests einbezogen. | bestätigt (Nutzer) | 2026-12-04 |
| ER-T14 | Wörtliches Pluszeichen | `\+` ergibt in allen Schemata außer `xs` ein sichtbares `+`. Das gilt auch in den Schemata mit eigener Belegung von `+` (`ko`, `my`, `bo`, `mnt`, `mnc`, `sib`, `tod`). `++` ist nur dort zugesichert, wo `+` Trenner ist; in `bo` ergibt `ka++ma` einen Stapel ohne Plus. Das ergänzt ER-T5. In `xs` bleibt der Backslash Teil der X-SAMPA-Notation (`h\`), dort gibt es kein `\+`. | Browsertest bestätigt (my, bo, Mongolisch, ko; Nutzer 2026-12-04); xs-Ausnahme Annahme | 2026-12-04 |
| ER-T16 | Trennt der Apostroph `'` in `ugar`, `shi` und `kkar`? | Nein. In `ugar` (Uigurisch, arabisch), `shi` (Berber, Tashelhit, arabisch) und `kkar` (Kasachisch China, arabisch) trennen nur `+` und der Backslash (ER-T2). Der Apostroph ist dort kein Trenner mehr. Er wird wie ein Satzzeichen behandelt, also unverändert ausgegeben. Code und Tests folgen in einem eigenen Issue (#330). | bestätigt (Nutzer: "Als Trenner sollen nur \ und + agieren, wie ueberall"; alle drei Schemata; "wie Satzzeichen") | 2026-12-08 |
| ER-T17 | Welche Schemata nimmt der Code vom Trenner `+` aus, und wie verhalten sich `sd`, `pnb` und `bsar`? | `PLUS_OWN` in `src/49-generic.js` nimmt zusätzlich `mni` (siehe ER-T8) und `thp` (Thai Paiboon) aus. In `thp` ergibt `+` das Wiederholungszeichen ๆ (U+0E46) und `\+` ein Pluszeichen (`src/35z-thai-paiboon.js`); eine Entscheidung dazu steht in keiner gelesenen URS (`docs/urs/thai/thai.md` nicht gelesen). `sd`, `pnb` und `bsar` stehen nicht in `PLUS_OWN`: Dort wird `+` vor `convertPerso` zu `\` und trennt, `\+` ergibt ein Pluszeichen. `tests/trenner-plus.test.js` (ER-T2, ER-T11 und ER-T14) deckt diese Schemata ab; alle Tests der Datei bestanden im Lauf des Nutzers am 2027-01-01 auf dem Branch `trenner-plus-nachtrag`. | Annahme (aus dem Code gelesen, in der App nicht geprüft) | 2027-01-01 |

Die Nummer T15 gibt es in der Quelle nicht; die Nummern bleiben unverändert.

### Belegung von `+` im Code

Stand 2026-12-04, aus `plus-treffer.txt` und `plus-treffer-2.txt` des Nutzers. Gelesen sind nur `26-tibetan.js`, `28-mongolian-yi.js` und `35a-xsampa.js`.

| Datei | Rolle von `+` |
|---|---|
| `09-nko.js` | Präfix der Kürzel (#212) |
| `23-myanmar-khmer.js` | Stapelzeichen U+1039 |
| `26-tibetan.js` | Stapel-Operator |
| `27-sinhala.js` | ZWJ U+200D |
| `28-mongolian-yi.js` | Steuerzeichen U+202F |
| `29d-perso-vowels.js` | Suffix `+an`, `+in`, `+un` |
| `29e-arabic-b.js` | Suffix `+an`, `+in`, `+un` und Präfix-Schlüssel |
| `35h-meetei-mayek.js` | Präfix `+ii`, `+e` und weitere |
| `35a-xsampa.js` | `_+` Diakritikum |

Dazu `cu` (Akzent-Präfix, `docs/urs/altkirchenslawisch/altkirchenslawisch-e11-e32.md`, E11).

## Ziffern

Auftrag des Nutzers (2026-12-08, Issue #350): "Für Ziffern z. B. möchte ich zukünftig die Behandlung vereinheitlichen (z.b. bei hindi: hindi-ziffern, # erzeugt westliche ziffern." Präzisiert am selben Tag: "Grob soll gelten: normale Ziffern = eigene Ziffern. #-Präfix = westliche Ziffern." und "g lass lepcha erstmal so".

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| ER-Z1 | Grundregel | Für Schriften mit eigenen Dezimalziffern ergibt eine normale (ASCII-)Ziffer die Ziffer der Schrift. `#` unmittelbar vor einer Ziffer ergibt die westliche Ziffer; das `#` entfällt. | bestätigt (Nutzer, "grob") | 2026-12-08 |
| ER-Z2 | Lepcha | `lep` bleibt zunächst wie es ist: Ziffern bleiben westlich, `#` vor den Ziffern ergibt Lepcha-Ziffern. | bestätigt (Nutzer) | 2026-12-08 |
| ER-Z3 | Wirkung von `#` | `#` wirkt auf die ganze folgende Ziffernfolge (wie bei `lep`: `#2026`). Steht keine Ziffer danach, bleibt `#` unverändert (`#a` ergibt `#` plus a). | bestätigt (Nutzer, 2027-01-01) | 2026-12-08 |
| ER-Z4 | Schriften ohne eigene Ziffern | Ziffern bleiben unverändert; `#` vor einer Ziffer hat keine Wirkung und bleibt stehen (`#12` bleibt `#12`). | bestätigt (Nutzer, Option A, 2027-01-01) | 2026-12-08 |
| ER-Z5 | Schriften mit mehreren Ziffernformen | Die heutige Form gilt weiter, außer bei Jawi: `jawi` bekommt wie `pegj` und `pegs` die arabisch-indischen Ziffern (U+0660 bis U+0669). Es gilt ER-Z1: `#` davor ergibt die westliche Ziffer. Die `2` direkt nach einem Buchstaben ergibt weiterhin ٢ (Wiederholungszeichen). Änderungen bei anderen Schemata je Schrift später. | bestätigt (Nutzer, Option A, 2027-01-01) | 2026-12-08 |
| ER-Z6 | Mende | `mnd` hat nur 1 bis 9; `0` bleibt `0`. | bestätigt (Nutzer, 2027-01-01) | 2026-12-08 |
| ER-Z7 | Reihenfolge | Erst diese URS, dann der Code. Der Code kommt mit Meilenstein 1.8.5 (Issue #350) in einem eigenen PR. | bestätigt (Nutzer): Meilenstein 1.8.8; Reihenfolge nach Projektanweisung; Meilenstein 1.8.5: bestätigt (Nutzer, Option A, 2027-01-01) | 2026-12-08 |
| ER-Z8 | Arabisch (`ar`, bis A9 `arn`): Gilt A3 oder ER-Z1 (ER-K2)? | ER-Z1 gilt. Eine ASCII-Ziffer ergibt die arabisch-indische Ziffer, `#` davor die westliche. Die Arabizi-Buchstaben `3 5 6 7 8 9` bleiben innerhalb eines Wortes Buchstaben wie heute im Code. A3 in `docs/urs/arabisch/arabisch-schema.md` entfällt (A13). | bestätigt (Nutzer, Option A) | 2027-01-01 |
| ER-Z9 | Altungarisch (`hung`): Bleibt `#` plus Zahl für Rovás-Zahlzeichen, oder gilt ER-Z1 (ER-K3)? | `hung` ist eine Ausnahme von ER-Z1, wie `lep` in ER-Z2: `#` plus Zahl von 1 bis 999999 ergibt die Rovás-Zahlzeichen (U+10CFA bis U+10CFF); normale Ziffern bleiben unverändert. Bei `#0` oder Zahlen über 999999 bleibt der Text unverändert, wie heute im Code. | bestätigt (Nutzer) | 2027-01-01 |
| ER-Z10 | Kaschmiri (`ks`): Welche Ziffernform gilt (ER-K4)? | Die erweiterten arabisch-indischen Ziffern (U+06F0 bis U+06F9), wie Urdu. Es gilt ER-Z1: Eine ASCII-Ziffer ergibt die Schriftziffer, `#` davor die westliche. Bezug: E9 in `docs/urs/ipa-kaschmiri-arabisch/ipa-kaschmiri-arabisch.md` (Issue #337). | bestätigt (Nutzer) | 2027-01-01 |
| ER-Z11 | Kasachisch China (`kkar`): Welche Ziffernform gilt (ER-K4)? | Die erweiterten arabisch-indischen Ziffern (U+06F0 bis U+06F9), wie Urdu und Kaschmiri (ER-Z10). Es gilt ER-Z1: Eine ASCII-Ziffer ergibt die Schriftziffer, `#` davor die westliche. Die Eingabe der Ziffern als ASCII wie bei `ugar` hat der Nutzer abgelehnt. | bestätigt (Nutzer, Option A) | 2027-01-01 |
| ER-Z12 | Berber Tashelhit (`shi`): Welche Ziffernform gilt (ER-K4)? | Die arabisch-indischen Ziffern (U+0660 bis U+0669), wie im Arabischen (ER-Z8). Es gilt ER-Z1: Eine ASCII-Ziffer ergibt die Schriftziffer, `#` davor die westliche. Westliche Ziffern als Standard, wie sie in Marokko üblich sind, hat der Nutzer abgelehnt. | bestätigt (Nutzer, Option A) | 2027-01-01 |
| ER-Z13 | Swahili Ajami (`sw`): Welche Ziffernform gilt (ER-K4)? | Die arabisch-indischen Ziffern (U+0660 bis U+0669), wie im Arabischen (ER-Z8) und bei `shi` (ER-Z12). Es gilt ER-Z1: Eine ASCII-Ziffer ergibt die Schriftziffer, `#` davor die westliche. Westliche Ziffern als Standard hat der Nutzer abgelehnt. | bestätigt (Nutzer, Option A) | 2027-01-01 |
| ER-Z14 | Schemata mit eigenen Ziffern, die sie heute unverändert lassen (ER-K1): Umstellen? | Ja, alle. Betroffen sind `hi`, `bn`, `pa`, `gu`, `or`, `ta`, `te`, `kn`, `ml`, `mr`, `ne`, `sa`, `mai`, `doi`, `hne`, `anp`, `as`, `new`, `si`, `th` und `lo`. Es gilt ER-Z1: Eine ASCII-Ziffer ergibt die Dezimalziffer der Schrift, `#` davor die westliche, auch wo im Alltag westliche Ziffern üblich sind (Hindi, Tamil, Telugu, Thai). `ks`, `kkar`, `shi` und `sw` regeln ER-Z10 bis ER-Z13, `ugar` regelt ER-Z19. Schriften mit mehreren Ziffernformen regelt ER-Z5. | bestätigt (Nutzer) | 2027-01-01 |
| ER-Z15 | Paiboon-Eingaben (`thp`, künftig `lo` und `km`): Tonziffer oder ER-Z1? | Eine Ziffer 1 bis 5 direkt hinter einer Silbe ergibt das Tonzeichen (`docs/urs/thai/thai.md` E10). Jede andere ASCII-Ziffer ergibt die Ziffer der Schrift (thai.md E12, ER-Z1), `#` davor die westliche. | bestätigt (Nutzer, Option A) | 2027-01-01 |
| ER-Z16 | Thai, Rota (`th`): Gilt ER-Z14 trotz der unveränderten Rota-Belegung in `docs/urs/thai/thai.md`? | Ja. ER-Z14 gilt für `th`: Eine ASCII-Ziffer ergibt die Thai-Ziffer, `#` davor die westliche. Die Aussage in `thai.md`, die Rota-Belegung bleibe unverändert, gilt für Ziffern nicht; die Kopfzeile von `thai.md` ist anzupassen. | bestätigt (Nutzer, Option A) | 2027-01-01 |
| ER-Z17 | Paiboon-Eingaben: `#` hinter einem Buchstaben und vor einer Ziffer (zum Beispiel `am#2`)? | Ein `#` unmittelbar hinter einem Buchstaben bleibt Zählzeichen oder Umschalter (`docs/urs/thai/thai.md` E13, E23, E24, E43); eine Ziffer danach ist die Tonziffer nach ER-Z15. Das Präfix `#` für westliche Ziffern (ER-Z1, ER-Z3) gilt dort nur am Wortanfang, nach Leerzeichen oder nach einem Nicht-Buchstaben. Eine westliche Ziffer direkt hinter einer Silbe schreibt man mit Trenner (`-#1`). | bestätigt (Nutzer, Option A) | 2027-01-01 |
| ER-Z18 | Xiao'erjing (`xej`): Welche Ziffernform gilt? | Die arabisch-indischen Ziffern (U+0660 bis U+0669), wie im Arabischen (ER-Z8). Es gilt ER-Z1: Eine ASCII-Ziffer ergibt die Schriftziffer, `#` davor die westliche. | bestätigt (Nutzer, Option A) | 2027-01-01 |
| ER-Z19 | Uigurisch arabisch (`ugar`): Bleibt es bei ASCII-Ziffern (ER-K4)? | Nein. Es gilt ER-Z1 mit den erweiterten arabisch-indischen Ziffern (U+06F0 bis U+06F9, wie Urdu und Kaschmiri): Eine ASCII-Ziffer ergibt die Schriftziffer, `#` davor die westliche. Die Aussage von r12a, Uigurisch verwende ASCII-Ziffern, gilt dafür nicht mehr. Bezug: `docs/urs/uigurisch/uigurisch.md` E13. | bestätigt (Nutzer) | 2027-01-01 |

### Bestandsaufnahme der Ziffern (Code, Stand 2026-12-08)

Eigene Ziffern als Standard (ASCII-Ziffer ergibt Schriftziffer):

| Gruppe | Schemata | Ziffern | Lesestand |
|---|---|---|---|
| Arabische Schrift, arabisch-indisch | `hau`, `wol`, `arn`, `ar`, `ckb`, `bsar`, `bear`, Osmanisch (`35c`) | ٠ bis ٩ | `hau`, `wol`, `arn`, `ckb`, `ar`: gelesen; `bsar`, `bear`, `35c`: Fragment |
| Arabische Schrift, erweitert | `fa`, `ur`, `ps`, `sd`, `pnb` | ۰ bis ۹ | gelesen |
| Jawi und Pegon | beide Varianten | je Variante westlich oder ٠ bis ٩; `2` nach einem Buchstaben ergibt ٢ | Fragment |
| Südostasien | `my`, `km`, `ntl`, `tth`, `jv`, `ban`, `sun` | eigene | gelesen |
| Tibetisch, Mongolisch | `bo`, `mnt`, `mnc`, `sib`, `tod` | eigene (U+0F20, U+1810) | gelesen |
| Afrika | `nko`, `adlm`, `gara`, `osm`, `vai`, `med`, `mnd` (nur 1 bis 9) | eigene | `nko`, `adlm`, `gara`, `osm`, `vai`, `mnd`: gelesen; `med`: Fragment |
| Südasien | `mni`, `olck` | eigene | `mni` gelesen; `olck`: Ergebnis in `tests/golden.json` (Fragment), Quelldatei nicht gefunden |

Eigene Ziffern vorhanden (nach Unicode), Schema lässt sie unverändert:

| Gruppe | Schemata |
|---|---|
| Indische Schriften | `hi`, `bn`, `pa`, `gu`, `or`, `ta`, `te`, `kn`, `ml`, `mr`, `ne`, `sa`, `mai`, `doi`, `hne`, `anp`, `as`, `new` |
| Singhalesisch, Thai, Lao | `si`, `th`, `lo` (Rota-Tastenbelegung) |
| Arabische Schrift | `ugar` (r12a: ASCII-Ziffern, damit heute richtig; ab ER-Z19 erweiterte arabisch-indische Ziffern), `xej` (ab ER-Z18 arabisch-indische Ziffern), `kkar`, `shi`, `ks` (Kaschmiri-URS E9: Umsetzung geplant, Issue #337), `sw` |

Unverändert, weil die Schrift keine eigenen Dezimalziffern hat (nach Unicode, nicht einzeln im Code geprüft): Kyrillisch, Griechisch, Georgisch, Armenisch, Hebräisch, Syrisch, Samaritanisch, Mandäisch, Phönizisch, Ugaritisch, Altpersisch, Thaana, Hangul, Kana, Bopomofo, Lisu, Yi, Tifinagh, Geʽez, Koptisch, Ägyptisch, Meroitisch, Cherokee, Cree, Ojibwe, Inuktitut, Deseret, Runen, Ogham, Gotisch, Alt-Italisch, Glagolitisch, Linear B, Vietnamesisch (lateinisch), Bamum (`bam`, gelesen), Rejang, Lontara, Batak (im Code `dig: null`), Phags-pa, Shavian, Todhri, Alttürkisch, Osage, Bassa Vah, Baybayin, Hanunó'o, Buhid, Tagbanwa. Armi und Zypriotisch lassen Ziffern bewusst unverändert (URS Imperial Aramaic A3). Die Aussage, dass diese Schriften keine eigenen Dezimalziffern haben, stammt aus dem Unicode-Standard (Terminology for Digits, Kapitel 22), nicht aus dem Code.

Belegung von `#` im Code:

| Schema | Verhalten |
|---|---|
| `lep` | `#` vor Ziffern ergibt Lepcha-Ziffern (Gegenteil von ER-Z1; bleibt nach ER-Z2) |
| `hung` (`35l`, `47k`) | `#` plus Zahl 1 bis 999999 ergibt Rovás-Zahlzeichen (U+10CFA bis U+10CFF); kollidiert mit ER-Z1 |
| `ar` (`25-near-east`) | `#k #y #T #D #r #n #h #e #H` sind persische und Urdu-Buchstaben; kollidiert nicht mit `#` vor Ziffern |
| `bo` | `#` allein ist das Anfangszeichen ༅; kollidiert nicht mit `#` vor Ziffern |
| Markdown-Modus | `#` am Zeilenanfang leitet eine Überschrift ein; im Editor bleibt `#12` am Zeilenanfang Taste, und `# ` mit Leerzeichen ist die Überschrift (`docs/urs/editor/editor.md` E17) |

Abweichungen zwischen URS und Code:

- Arabisch: Die URS `docs/urs/arabisch/arabisch-schema.md` A3 (03.12.2026) verlangt `#0` bis `#9` für die Ziffern. Der Code (`ar`, `arn`) macht jede ASCII-Ziffer zur arabisch-indischen; bei Arabizi bleiben `3 5 6 7 8 9` im Wort Buchstaben. ER-Z1 ersetzt A3, falls ER-K2 entsprechend entschieden wird.
- Kaschmiri: Die Ziffern sind im Code nicht umgesetzt (URS E9, Issue #337).

Zentraler Hebel (Beobachtung, keine Entscheidung): `convertScheme` in `src/49-generic.js` ruft vor jedem Konverter `plusToSeparator` auf (Trenner `+`). Ein vergleichbarer Schritt für `#` vor Ziffern gälte für alle Schemata; `lep` und `hung` müssten ausgenommen werden. Die Umsetzung ist nicht Teil dieser Datei.

Nicht gelesen für die Bestandsaufnahme: `00*`, `02`, `04`, `05`, `06` bis `08`, `14`, `16`, `19` bis `21`, `30` bis `33b`, `35a`, `35b`, `35d`, `35i` bis `35k`, `35u` bis `35z`, `36a`, `41` bis `46`, `48*`, `engine.js`, die Tests außer den Fragmenten.

## Puffer

Gilt für den Editor (Issue #647, Wortlaut der Entscheidungen in `docs/urs/editor/editor.md` E16 und E26). Der Puffer ist das Wort, das beim Tippen noch nicht festgeschrieben ist.

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| ER-P1 | Wie wird die Einheit des Festschreibens je Schema festgelegt? | Im Kopf der Schrift-URS steht das Feld `Puffereinheit` mit den Werten `wort`, `silbe` und `wort-auswahl`. Ohne Eintrag gilt `wort`. Der Generator übernimmt das Feld in die Schemadaten. | bestätigt (Nutzer, F4 Option B; Feld Option A) | 2026-12-19 |
| ER-P2 | Welche Schemata brauchen eine andere Einheit als `wort`? | Der Prototyp (F6) prüft Rota, Laotisch, Mongolisch, Hangul, Myanmar, Khmer und Thai; alle anderen Schemata gelten als `wort`. Das Ergebnis geht in die jeweilige Schrift-URS. Als Beispiele nennt `editor.md` E16 Tibetisch (`silbe`) und Thai Paiboon (`wort-auswahl`); Thai gilt im Prototyp zunächst wie `wort` mit dem ersten Treffer (E26). | bestätigt (Nutzer, F4 Frage 2 Option C) | 2026-12-19 |

## Offene Punkte

- ER-T3: Zusammenspiel mit der N'Ko-Eingabe; Kollisionen mit der bestehenden Eingabe sind nicht geprüft (#212).
- Ob der Trenner selbst als Zeichen eingegeben werden kann (zum Beispiel `++`) ist nicht entschieden (ER-T5 ist Annahme).
- Ob die Regel in allen bestehenden Schriftsystemen gilt, ist nicht geprüft. Nicht gelesen: alle Konverter-Typen außer Generic, Abugida, Syllabic, Myanmar, Khmer, Mongolisch, Tibetisch, Meetei, Arabisch B, Persisch (`convertPerso`) und Persisch mit Vokalen.
- ER-T12 bei den `perso`-Schemata (`sd`, `pnb`, `bsar`): `persoWord` zählt die Position eines Vokals ohne den Trenner, ein Vokal nach dem Trenner bekäme also die Mittel- oder Endform statt der Anfangsform. Aus dem Code gelesen, in der App nicht geprüft. Ein Test dafür fehlt: `tests/trenner-plus.test.js` prüft ER-T12 nur mit `hi`, `ta` und `bn`.
- ER-T10 und ER-T14 nennen unterschiedliche Listen von Schemata mit eigener Belegung von `+` (T10: `nko`, `si`; T14: `ko`). Abgleich nicht geprüft.
- ER-T16: Code und Tests in Issue #330.
- ER-P2: Ergebnis der Erhebung durch den Prototyp (`docs/urs/editor/editor-fragen.md` F4).
- ER-K1: Entschieden am 2027-01-01 (ER-Z14).
- ER-K2: Entschieden am 2027-01-01 (ER-Z8).
- ER-K3: Entschieden am 2027-01-01 (ER-Z9).
- ER-K4: Entschieden am 2027-01-01 (ER-Z10 bis ER-Z13). `ugar`: geändert durch ER-Z19.
- ER-K5: Entschieden (Wirkung von ER-Z1 und ER-Z3 im Markdown-Modus), siehe `docs/urs/editor/editor.md` E17.
- ER-Z3: Bestätigt am 2027-01-01.
- ER-Z4: Bestätigt am 2027-01-01.
- ER-Z5: Bestätigt am 2027-01-01 (Jawi; andere Schemata mit mehreren Ziffernformen nicht geprüft).
- ER-Z6: Bestätigt am 2027-01-01.
- ER-Z15, offen: die Kopfzeile von `docs/urs/thai/thai.md` ist an ER-Z16 anzupassen; Ahom-Ziffern sind in `docs/urs/ahom/ahom.md` E13 geregelt (PR #1056); `docs/urs/thai/thai.md` ab E66 nicht gelesen.
- Die Bestandsaufnahme ist nicht vollständig; vor dem Code ist ein vollständiger Durchgang nötig.
- Tests: `tests/lepcha.test.js` und `tests/golden.json` prüfen Ziffern; welche Zeilen sich ändern, ist nicht geprüft.
