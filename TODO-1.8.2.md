# Arbeitsstand Version 1.8.2 (Entwurf)

Diese Datei ist die Detailfassung des Plans für Version 1.8.2. Sie wird nach jeder Runde beantworteter Fragen aktualisiert und vor dem Build mit `TODO.md` abgeglichen; `TODO.md` zeigt nur den Verweis.

Stand: 30.11.2026. Status: Entwurf; B4 ist beantwortet (Wahl c: Funde nur melden); B7 ist bis zum Abschluss von Runde 1 offen gelassen (Wahl c); B1 und B2 sind beantwortet und Runde 1 ist nur `cu` (`docs/entscheidungen-1.8.2/pruefung-bestandsschriften.md`); B3, B5 und B6 sind am 29.11.2026 auf Wunsch des Nutzers nach Version 1.9.0 verschoben (`TODO-1.9.0.md`); die Schriftart Ponomar für `cu` ist nach Version 1.9.0 verschoben (`TODO-1.9.0.md`, E41 in `docs/entscheidungen-1.8.2/akzente-cu.md`). Bestätigt am 29.11.2026: Akzente im Altkirchenslavischen (`cu`) gehören in Version 1.8.2, Priorität hoch (siehe #65); `cu` wird zum Kirchenslawischen im engeren Sinn erweitert (E4). Angelegt auf Wunsch des Nutzers: Ab Version 1.8.2 werden Bestandssysteme (die vorhandenen Schriften und Eingabesysteme) geprüft und verbessert. Version 1.8.1 (Imperial Aramaic und Kyprische Silbenschrift) ist die letzte Version mit neuen Schriften vor dieser Phase; neue Schriften sind danach nicht ausgeschlossen (T12 in `docs/entscheidungen-allgemein/todo-struktur.md`).

Zuschnitt (bestätigt am 30.11.2026, `docs/entscheidungen-1.8.2/zuschnitt-1-8-2.md`): Version 1.8.2 umfasst Runde 1 (`cu`, Akzente) und Runde 2 (Griechisch sowie Evenki/Ewenisch, Makron); die erste Region folgt als Runde 3 (Runde 3 ist Selkupisch, Auftrag des Nutzers am 30.11.2026), ab Runde 3 gilt je Runde eine Patch-Version (B1 geändert).

## Ziel

- Jede vorhandene Schrift wird gegen belegte Quellen (Unicode, Wikipedia, Omniglot, r12a, Library of Congress) geprüft.
- Fehler in Zuordnungen, Kontextregeln, Hinweisen, Beispielen, Schriftarten und Tests werden gemeldet und nur auf Anweisung des Nutzers behoben (B4, Wahl c).
- Annahmen, die bisher in `TODO.md` und in den Hinweisen stehen, werden belegt oder bleiben ausdrücklich gekennzeichnet.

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
- [ ] #73 B7: Verhältnis zu Version 2.0.0

## Ausgangslage: offene Punkte früherer Versionen

Die offenen Punkte der Versionen 1.1.1 bis 1.8.0 stehen in `TODO-1.8.5.md` (Abschnitt „Übernommene offene Punkte aus früheren Versionen“), die offenen Punkte von Version 1.8.1 als Issues #75 bis #79 (siehe „Offene Punkte“). Sie werden hier nicht wiederholt. Die Prüfung der Bestandssysteme nutzt diese Listen als Ausgangslage. Offene Punkte, die in einer Prüfrunde erledigt werden, werden dort abgehakt.

## Vorgehen (Vorschlag)

1. Die Frage B7 nach Runde 1 beantworten; B4 und A1 bis A7 sind beantwortet; Antworten in `docs/entscheidungen-1.8.2/` ablegen (Datum und Status).
2. Runde 1 ist nur `cu` (Akzente, B1); Runde 2 sind Griechisch und Evenki/Ewenisch; die erste Region folgt in Runde 3 (Z7); Runde 3 ist Selkupisch (Auftrag des Nutzers am 30.11.2026). Der Prüfbericht je Schrift (B3) ist nach Version 1.9.0 verschoben.
3. Eigenen Branch anlegen (Name nicht wie ein Tag), Änderungen in `src/`, danach `npm run build`, `npm run check`, `npm test`.
4. Nach jeder Runde den Stand in dieser Datei und die erledigten Punkte in `TODO-1.8.5.md` und den Issues #75 bis #79 aktualisieren; `TODO.md` zeigt nur den Verweis.

## Offene Punkte

- [ ] #67 Runde 3: Selkupisch (`sel`)
- [ ] #72 Runde 3: Chantisch (`kca`)
- [ ] #68 Griechisch (`el`, Neugriechisch): Runde 2
- [ ] #65 Akzente im Altkirchenslavischen (`cu`)
- [x] Umsetzung der Akzente, Lesen (erledigt am 29.11.2026): `mk` (`src/00-cyrillic-basis.js`), `src/43-keysof.js`, `src/50-helpers.js`, `src/47-interface.js`, `core.js` und `index.html` gelesen; `^ ~ + { } / < > = °` sind in `cu` frei; die Befunde stehen in `docs/entscheidungen-1.8.2/akzente-cu.md`.
- Die Schriftart Ponomar (E22, E26) ist am 30.11.2026 nach Version 1.9.0 verschoben (E41; zuvor nach 1.8.3) und steht nur noch in `TODO-1.9.0.md`. Bis dahin gilt für `cu` weiter „Noto Serif“; ob es die Zeichen aus E7 darstellt, ist nicht belegt.
- [x] Verweis auf diese Datei in `TODO.md`: erledigt (Tabelle „Versionen“, Zeile 1.8.2; Stand der Zeile am 30.11.2026 mit Runde 2 und Runde 3 nachgezogen).
- [ ] Beim Release dieser Version (T7): `DONE.md` leeren und neu beginnen. Vorher in `TODO.md` die Zeile „1.0.0 bis 1.8.1 erledigt“ in der Tabelle „Versionen“ und den Satz in „Neue Schriften“ („Schriften der Versionen bis 1.8.1 stehen in `DONE.md` …“) auf `CHANGES.md` umstellen. Prüfen, ob `CHANGES.md` die Details bis 1.8.1 vollständig enthält (nicht geprüft).
- [x] Makron, Code entwerfen (L16): erledigt am 30.11.2026 über PR #35. Diff für `src/32-cyrillic-kartvelian.js`, `src/41-context.js` und `src/33a-cyrillic-v65.js` im Chat zeigen, dann eigener Branch (der Pull Request braucht eine eigene Bestätigung). Vorher die Dateien neu lesen; die Befunde stammen vom Stand `82950142`, `main` ist weiter.
- [ ] #70 Makron bei Evenki und Ewenisch (`evn`, `eve`)
- [ ] #75 Kyprische Silbenschrift (`cprt`): Hinweis zu Silben ohne Zeichen präzisieren
- [ ] #76 Kyprische Silbenschrift (`cprt`): Wikipedia-Artikel gegenlesen
- [ ] #77 Imperial Aramaic (`armi`): Zahlzeichen und Abschnittszeichen
- [ ] #78 Tastenleiste: Taste `'` bei `cprt`, `otk`, `todr`
- [ ] #79 `tests/vowels.test.js` für `armi` und `cprt` prüfen
