# Arbeitsstand Version 1.8.2 (Entwurf)

Diese Datei ist die Detailfassung des Plans für Version 1.8.2. Sie wird nach jeder Runde beantworteter Fragen aktualisiert und vor dem Build mit `TODO.md` abgeglichen; `TODO.md` zeigt nur den Verweis.

Stand: 30.11.2026. Status: Entwurf; B4 ist beantwortet (Wahl c: Funde nur melden); B7 ist bis zum Abschluss von Runde 1 offen gelassen (Wahl c); B1 und B2 sind beantwortet und Runde 1 ist nur `cu` (`docs/entscheidungen-1.8.2/pruefung-bestandsschriften.md`); B3, B5 und B6 sind am 29.11.2026 auf Wunsch des Nutzers nach Version 1.9.0 verschoben (`TODO-1.9.0.md`); die Schriftart Ponomar für `cu` ist nach Version 1.9.0 verschoben (`TODO-1.9.0.md`, E41 in `docs/entscheidungen-1.8.2/akzente-cu.md`). Bestätigt am 29.11.2026: Akzente im Altkirchenslavischen (`cu`) gehören in Version 1.8.2, Priorität hoch (siehe unten); `cu` wird zum Kirchenslawischen im engeren Sinn erweitert (E4). Angelegt auf Wunsch des Nutzers: Ab Version 1.8.2 werden Bestandssysteme (die vorhandenen Schriften und Eingabesysteme) geprüft und verbessert. Version 1.8.1 (Imperial Aramaic und Kyprische Silbenschrift) ist die letzte Version mit neuen Schriften vor dieser Phase (Annahme: danach gibt es bis auf Weiteres keine neuen Schriften; das ist mit dem Nutzer zu bestätigen).

Zuschnitt (bestätigt am 30.11.2026, `docs/entscheidungen-1.8.2/zuschnitt-1-8-2.md`): Version 1.8.2 umfasst Runde 1 (`cu`, Akzente) und Runde 2 (Griechisch sowie Evenki/Ewenisch, Makron); die erste Region folgt als Runde 3 (Runde 3 ist Selkupisch, Auftrag des Nutzers am 30.11.2026), ab Runde 3 gilt je Runde eine Patch-Version (B1 geändert).

## Ziel

- Jede vorhandene Schrift wird gegen belegte Quellen (Unicode, Wikipedia, Omniglot, r12a, Library of Congress) geprüft.
- Fehler in Zuordnungen, Kontextregeln, Hinweisen, Beispielen, Schriftarten und Tests werden gemeldet und nur auf Anweisung des Nutzers behoben (B4, Wahl c).
- Annahmen, die bisher in `TODO.md` und in den Hinweisen stehen, werden belegt oder bleiben ausdrücklich gekennzeichnet.

## Priorität hoch: Akzente im Altkirchenslavischen (`cu`)

Auftrag des Nutzers am 29.11.2026: Akzente beim Altkirchenslavischen in Version 1.8.2, hohe Priorität. Bestätigt ist die Aufnahme in 1.8.2 und die hohe Priorität. Die Reihenfolge innerhalb der Runde 1 (E2, bestätigt am 29.11.2026: diese Aufgabe steht vor der Prüfung der übrigen Schriften) ist festgelegt; die Einzelheiten stehen in den Entscheidungsdateien. Detailfassung (Entwurf): Entscheidungen E1 bis E10 in `docs/entscheidungen-1.8.2/akzente-cu-e01-e10.md`, Entscheidungen E11 bis E32 in `docs/entscheidungen-1.8.2/akzente-cu-e11-e32.md`, Entscheidungen ab E33 in `docs/entscheidungen-1.8.2/akzente-cu.md`, Zeichenliste in `docs/entscheidungen-1.8.2/akzente-cu-zeichenliste.md`, Fragen A1 bis A7 in `docs/entscheidungen-1.8.2/akzente-cu-fragen.md`.

Sprachstand (E4, bestätigt am 29.11.2026): `cu` wird zum Kirchenslawischen im engeren Sinn (liturgische Form, Synodal-Fassung) erweitert, nicht nur um Akzente. Folgen (E5, bestätigt am 29.11.2026): Der bestehende frühkyrillische Bestand bleibt unverändert, die Erweiterung kommt hinzu. Die Erweiterung der Buchstaben kommt in einer eigenen Version (E28); Buchstabenmenge und Versionsnummer sind offen.

Umfang der Akzente (E3 und E6, bestätigt am 29.11.2026): Alle Akzente und Hauchzeichen (Gruppe 1) und die weiteren Zeichen über dem Wort (Gruppe 2: Titlo, Pokrytie, Vzmet, Kavyka, Payerok, Palatalisierung) kommen in diese Version, damit historische und liturgische Dokumente möglichst korrekt dargestellt werden können. Die Zeichenliste steht in `docs/entscheidungen-1.8.2/akzente-cu-zeichenliste.md` und ist eine Annahme, bis UTN #41 Abschnitt 2.4 vollständig gelesen ist.

Ausgangslage (am 29.11.2026 gelesen): `cu` steht in `tests/property.test.js` in der Liste der kyrillischen Schriften. Dort gelten drei Prüfungen: Jeder Eingabeschlüssel ergibt allein getippt seinen Eintrag der Tabelle, kyrillische Eingabe, Ziffern und Satzzeichen bleiben unverändert, die Beispiele enthalten keine Lateinreste. Neue Regeln dürfen diese Prüfungen nicht verletzen oder müssen sie ausdrücklich anpassen. Die Tabelle von `cu` steht in `src/32-cyrillic-kartvelian.js` (gelesen am 29.11.2026, Einzelheiten in der Entscheidungsdatei). Nicht gelesen: die Eingabe-Engine, Hinweis, Beispiele und Schriftart.

## Makron bei Evenki und Ewenisch (`evn`, `eve`)

Auftrag des Nutzers am 30.11.2026: Bei Evenki und Even fehlen die Makrons für die langen Vokale (Runde 2, Z1 und Z7). Entscheidungen L1 bis L17 (bestätigt am 30.11.2026): lange Vokale nur mit dem kombinierenden Makron U+0304 (keine vorkomponierten Zeichen); bei Evenki und Ewenisch zusätzlich die Eingabe durch Verdoppelung, ein einfaches `e` immer `э`, die j-Formen wie die y-Formen, `ӫ` entfällt und `ō` ergibt `о` + U+0304, langes `ө` über `öö` und `oeoe`. Detailfassung: `docs/entscheidungen-1.8.2/makron-evn-eve.md`, Tabellen und Testfälle: `docs/entscheidungen-1.8.2/makron-evn-eve-zeichenliste.md` (Entwurf; gemergt als PR #33). Die Zuordnung zu Version 1.8.2 ist bestätigt (L14). Code, Tests und Pull Request brauchen eine eigene Bestätigung (L16: zuerst als Diff im Chat zeigen).

Umgesetzt (Stand 30.11.2026, laut Nutzer): Code über PR #35 nach `main` gemergt (`main` danach `2153a68`, aus der Ausgabe des Nutzers). Geändert: `src/32-cyrillic-kartvelian.js` (`evn`), `src/41-context.js` (`evn` aus `eStart`), `src/33a-cyrillic-v65.js` (nur die `eve`-Zeile), `engine.js` (neu gebaut), `tests/golden.json` (8 Einfügungen und 8 Löschungen, nur `evn` und `eve`). `npm test` laut Nutzer grün; die Zahl der Tests ist nicht belegt. Offen: eigene Testdatei, Hinweistexte, Prüfung der Beispiele.

## Prüfkriterien je Schrift

1. Zeichentabelle gegen eine Quelle lesen; bei Unicode-Schriften den Block mit Python `unicodedata` auf Vollständigkeit und Namen prüfen.
2. Eingabe: Mehrdeutigkeiten, längste Übereinstimmung, `\\` als Trenner, Groß- und Kleinschreibung (`noCase`).
3. Kontextregeln und Randfälle (Wortanfang, Wortende, Folgen von Zeichen).
4. Schreibrichtung (`rtl`, `vertical`) gegen die Quelle prüfen.
5. Schriftart: Wird jedes Zeichen ohne Kästchen dargestellt (Noto-Abdeckung)? Eintrag in `index.html`, `style.css`, `NOTICE.md`.
6. Hinweis: höchstens 450 Zeichen (in begründeten Fällen bis 700), letzter Satz „Nicht von Muttersprachlern geprüft.“, wo zutreffend; keine Wiederholung aus der Schemaübersicht.
7. Beispiele: eigene Wörter oder frei lizenzierte Texte; Quelle im Changelog.
8. Tests: je Schrift feste Eingabe-Ausgabe-Fälle; `tests/golden.json` nur mit `npm run golden` neu erzeugen, danach `git diff --numstat` prüfen.

## Fragen für die Entscheidungsdatei (vor dem Bauen vorlegen)

- [x] B1 Umfang (beantwortet am 29.11.2026, Wahl a): Prüfung in Runden nach Region (`src/34-regions.js`); Version 1.8.2 ist Runde 1, jede weitere Runde eine Patch-Version. Die Zahl von 210 Schriften ist eine Annahme. Runde 1 ist nur `cu` (R1, 29.11.2026). Siehe `docs/entscheidungen-1.8.2/pruefung-bestandsschriften.md`. Geändert am 30.11.2026 (Z3, `docs/entscheidungen-1.8.2/zuschnitt-1-8-2.md`): Version 1.8.2 umfasst Runde 1 (`cu`) und Runde 2 (Griechisch, Evenki/Ewenisch); die erste Region ist Runde 3, ab Runde 3 gilt je Runde eine Patch-Version.
- [x] B2 Reihenfolge der Runden (beantwortet am 29.11.2026, Wahl a): zuerst die Akzente im Altkirchenslavischen, dann die Schriften mit offenen Punkten oder Annahmen, dann die übrigen nach Region. Siehe `docs/entscheidungen-1.8.2/pruefung-bestandsschriften.md`.
- B3, B5 und B6 sind am 29.11.2026 nach Version 1.9.0 verschoben und stehen nur noch in `TODO-1.9.0.md` (die Wahl c zu B3 steht in `docs/entscheidungen-1.8.2/pruefung-bestandsschriften.md`).
- [x] B4 Fehler und Verbesserungen (beantwortet am 30.11.2026, Wahl c): Alles wird nur gemeldet, nichts wird ohne Auftrag geändert, auch keine Fehler. Siehe `docs/entscheidungen-1.8.2/pruefung-bestandsschriften.md`.
- [ ] B7 Verhältnis zu Version 2.0.0 (Wahl c am 29.11.2026): offen gelassen, bis Runde 1 abgeschlossen ist; dann entscheiden, ob die Prüfrunden vor 2.0.0 (Ende der Release-Pause) abgeschlossen sein sollen. Siehe `docs/entscheidungen-1.8.2/pruefung-bestandsschriften.md`.

## Ausgangslage: offene Punkte früherer Versionen

Die offenen Punkte der Versionen 1.1.1 bis 1.8.0 stehen in `TODO-1.8.5.md` (Abschnitt „Übernommene offene Punkte aus früheren Versionen“), die offenen Punkte von Version 1.8.1 in `TODO-1.8.1.md`. Sie werden hier nicht wiederholt. Die Prüfung der Bestandssysteme nutzt diese Listen als Ausgangslage. Offene Punkte, die in einer Prüfrunde erledigt werden, werden dort abgehakt.

## Vorgehen (Vorschlag)

1. Die Frage B7 nach Runde 1 beantworten; B4 und A1 bis A7 sind beantwortet; Antworten in `docs/entscheidungen-1.8.2/` ablegen (Datum und Status).
2. Runde 1 ist nur `cu` (Akzente, B1); Runde 2 sind Griechisch und Evenki/Ewenisch; die erste Region folgt in Runde 3 (Z7); Runde 3 ist Selkupisch (Auftrag des Nutzers am 30.11.2026). Der Prüfbericht je Schrift (B3) ist nach Version 1.9.0 verschoben.
3. Eigenen Branch anlegen (Name nicht wie ein Tag), Änderungen in `src/`, danach `npm run build`, `npm run check`, `npm test`.
4. Nach jeder Runde den Stand in dieser Datei und die erledigten Punkte in `TODO-1.8.5.md` und `TODO-1.8.1.md` aktualisieren; `TODO.md` zeigt nur den Verweis.

## Offene Punkte

- B7 nach Abschluss von Runde 1 entscheiden.
- [ ] Runde 3 ist Selkupisch (`sel`, Auftrag des Nutzers am 30.11.2026; Branch `doku-runde-3-selkupisch`): Die Fragen S5 bis S15 sind am 30.11.2026 beantwortet; Entscheidungen, Befunde F1 bis F6 und Annahmen S1, S3 und S4 stehen in `docs/entscheidungen-1.8.2/selkupisch-runde-3.md`. Offen: Code als Diff im Chat zeigen (Code, Tests und Pull Request brauchen eine eigene Bestätigung); vor dem Bauen `tests/property.test.js` und die Engine auf die neuen Eingaben prüfen (`o:`, `i:`, `=`, `ae`, `ue`, Großschreibung `noCase`); Hinweis, Beispiele, Schriftart (Makron auf kyrillischen Buchstaben) und Tests von `sel` lesen. Südselkupisch steht nur in `TODO-1.8.6.md`.
- [ ] Runde 3, Chantisch (`kca`, S8, bestätigt am 30.11.2026): eigene Recherche und eigene Entscheidungsdatei (Dialekt, Zeichenliste, Eingaben; den Dateinamen vorher auf Existenz prüfen). Die bisherigen Funde stammen nur aus Suchausschnitten (siehe S8 in `docs/entscheidungen-1.8.2/selkupisch-runde-3.md`). Code erst nach den Entscheidungen, als Diff im Chat.
- [ ] Griechisch (`el`, Neugriechisch) gehört zu Version 1.8.2 und ist Runde 2 (E11 und E12, bestätigt am 30.11.2026, `docs/entscheidungen-1.8.2/el-eingabe.md`); nur modernes Griechisch. Antikes/polytonisches Griechisch und der Schalter: siehe `TODO-2.0.0.md`. Die Reihenfolge „Griechisch zuerst“ in `docs/entscheidungen-1.8.2/griechisch-neugriechisch.md` ist durch E11 überholt (Runde 1 ist nur `cu`). Die Spannung zu B1 ist durch Z3 aufgelöst (B1 geändert am 30.11.2026): Griechisch bleibt bei Version 1.8.2 (E12).
- [ ] Griechisch, Eingabe (E1 bis E16 in `docs/entscheidungen-1.8.2/el-eingabe.md`, alles bestätigt am 30.11.2026): ΐ und ΰ nur über `y` (`i:'`, `y:'`), `y:` → ϋ, `u` und `ou` → ου (υ nur über `y`), `au` und `eu` → αυ und ευ (`au'` → αύ, `eu'` → εύ), `ēu`, `e:u` und `eeu` → ηυ, `b` am Wortanfang μπ, η über `ē`, `e:` und `ee`, `h` allein entfällt, Hinweistext, `tests/el.test.js`; Tsakonisch (`tsa`, `tsc`) folgt `el`, die Hinweise nennen die Tasten (E16). Umgesetzt und über PR #29 und PR #30 nach `main` gemergt; laut Nutzer `npm test` 256 von 256 bestanden, Browsertest erfolgreich. Weitere Diphthonge (ωυ und andere): nach Version 1.9.0 verschoben (Z4, `TODO-1.9.0.md`). Die alten `el`-Einträge in `src/36-examples-a.js` und `src/37-notes-a.js` (überschrieben durch `src/39s-el-texts.js`) aufräumen: zurückgestellt (Z5, Korrekturrunde nach Version 2.0.0, `TODO-2.0.0.md`). Offen: `tests/ui-smoke.test.js` und `src/35x-cypriot.js` sind nicht gelesen.
- Fragen A1 bis A7 zu den Akzenten im Altkirchenslavischen sind im Umfang beantwortet (E3 bis E40); die Umsetzungsdetails stehen in den Punkten „Umsetzung der Akzente“.
- [ ] Quellen zu den Akzenten lesen (Liste in `docs/entscheidungen-1.8.2/akzente-cu.md`, Abschnitt „Zu lesende Quellen“).
- [ ] Zeichenliste der Akzente (Gruppe 1 und 2, E3 und E6) gegen UTN #41 Abschnitt 2.4 prüfen und mit Python `unicodedata` die Codepoints und Namen kontrollieren.
- [ ] Erweiterung von `cu` zum Kirchenslawischen (E4, E5 in `docs/entscheidungen-1.8.2/akzente-cu-e01-e10.md`, E28 in `docs/entscheidungen-1.8.2/akzente-cu-e11-e32.md`): Buchstabenmenge des Synodal-Alphabets aus einer Quelle festlegen und die Versionsnummer der eigenen Version bestimmen (nicht Teil von 1.8.2).
- [ ] Umsetzung der Akzente, Zeichenliste: U+A67E und U+A67F in `akzente-cu-zeichenliste.md` korrigieren (laut Prüfung mit `unicodedata` keine kombinierenden Zeichen).
- [x] Umsetzung der Akzente, Lesen (erledigt am 29.11.2026): `mk` (`src/00-cyrillic-basis.js`), `src/43-keysof.js`, `src/50-helpers.js`, `src/47-interface.js`, `core.js` und `index.html` gelesen; `^ ~ + { } / < > = °` sind in `cu` frei; die Befunde stehen in `docs/entscheidungen-1.8.2/akzente-cu.md`.
- [ ] Umsetzung der Akzente, Lesen: `script.js` (Markdown-Verarbeitung), die `cu`-Zeilen in `tests/golden.json`, den Hinweistext und die Beispiele von `cu` in `src/` lesen. Der Live-Hinweis bei unbekannten Namen in Klammern ist entschieden (E29: bleibt unverändert).
- Die Schriftart Ponomar (E22, E26) ist am 30.11.2026 nach Version 1.9.0 verschoben (E41; zuvor nach 1.8.3) und steht nur noch in `TODO-1.9.0.md`. Bis dahin gilt für `cu` weiter „Noto Serif“; ob es die Zeichen aus E7 darstellt, ist nicht belegt.
- [ ] Umsetzung der Akzente, Tabelle (E9 bis E15, E17, E23, E24, E27, E38 und E39): Kürzel, Präfix, Namen und Zahlwerte in die Tabelle von `cu` einbauen, kein NFC (E42) und Reihenfolge nach E20.
- [ ] Umsetzung der Akzente, Tests (E21): Fallzeilen in `tests/golden.json` (bestehende Zeilen unverändert, `git diff --numstat`) und automatische Prüfung in `tests/property.test.js` (Änderung braucht eigene Bestätigung).
- [ ] Umsetzung der Akzente, Markdown: Verhalten von `/`, `<`, `>`, `=`, `~` und `+` im Markdown-Modus prüfen (E10, E11, E19); `script.js` ist noch nicht gelesen.
- [x] Verweis auf diese Datei in `TODO.md`: erledigt (Tabelle „Versionen“, Zeile 1.8.2; Stand der Zeile am 30.11.2026 mit Runde 2 und Runde 3 nachgezogen).
- [ ] Beim Release dieser Version (T7): `DONE.md` leeren und neu beginnen. Vorher in `TODO.md` die Zeile „1.0.0 bis 1.8.1 erledigt“ in der Tabelle „Versionen“ und den Satz in „Neue Schriften“ („Schriften der Versionen bis 1.8.1 stehen in `DONE.md` …“) auf `CHANGES.md` umstellen. Prüfen, ob `CHANGES.md` die Details bis 1.8.1 vollständig enthält (nicht geprüft).
- [x] Makron, Code entwerfen (L16): erledigt am 30.11.2026 über PR #35. Diff für `src/32-cyrillic-kartvelian.js`, `src/41-context.js` und `src/33a-cyrillic-v65.js` im Chat zeigen, dann eigener Branch (der Pull Request braucht eine eigene Bestätigung). Vorher die Dateien neu lesen; die Befunde stammen vom Stand `82950142`, `main` ist weiter.
- [ ] Makron, Tests: neue Testdatei (Namen vorher auf Existenz prüfen) nach der Tabelle in `docs/entscheidungen-1.8.2/makron-evn-eve-zeichenliste.md`; danach `npm run golden` und `git diff --numstat`, `npm run build`, `npm run check` und `npm test` (Nutzer). Ob `engine.js` aus `src/` gebaut wird, ist nicht belegt. `npm run golden`, `npm run build` und `npm test` sind gelaufen (laut Nutzer); die neue Testdatei `tests/makron-evn-eve.test.js` ist nicht gepusht. Nicht Teil von PR #35.
- [ ] Makron, `tests/golden.json` (Annahme, nicht bestätigt): Gelöscht werden dürfen nur geänderte `evn`- und `eve`-Zeilen, jede einzeln im Diff begründet durch L3, L8, L11 oder L12; Zeilen anderer Schriften bleiben unverändert. Stand von `main` (am 30.11.2026 gelesen, nur die Ausgaben, nicht die Eingaben): `evn` hat 8 Einträge, `eve` ebenso. Voraussichtlich betroffen (aus den Ausgaben abgeleitet, nicht belegt): Zeilen 4, 5 und 7 von `eve`, Zeile 3 von `eve` (`ӫ`), Zeilen 4 und 5 von `evn`. Welche Datei die Eingaben festlegt, ist nicht gelesen (vermutlich unter `tools/`). Ergebnis laut Nutzer: nur `evn` und `eve` geändert, 8 Einfügungen und 8 Löschungen. Die Annahme ist damit nicht bestätigt, bis der Nutzer sie bestätigt.
- [ ] Makron, vorher lesen (nicht gelesen): `isLetter`, `POSTPROCESS`, `tools/build-engine.js`, `tests/property.test.js`, die vorhandenen Tests zu `evn` und `eve` und die Datei, die die Eingaben für `tests/golden.json` festlegt.
- [ ] Makron, prüfen (nicht gelesen): Hat `eve` weitere Einträge mit `ӫ`? Kommen in Beispielen, Hinweisen oder Tests zu `evn` und `eve` die bisherigen Eingaben vor (`ja`, `je`, `ju`, `jo` als `й`-Formen, `e` mitten im Wort als `е`, `ō` als `ӫ`)? Ob der Hinweistext zu `evn` und `eve` um die Eingabe der Makrons ergänzt wird, ist nicht besprochen und offen.
