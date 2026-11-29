# Arbeitsstand Version 1.8.2 (Entwurf)

Diese Datei ist die Detailfassung des Plans für Version 1.8.2. Sie wird nach jeder Runde beantworteter Fragen aktualisiert und vor dem Build mit `TODO.md` abgeglichen; `TODO.md` bleibt die Gesamtliste.

Stand: 29.11.2026. Status: Entwurf, Fragen B1 bis B7 offen. Bestätigt am 29.11.2026: Akzente im Altkirchenslavischen (`cu`) gehören in Version 1.8.2, Priorität hoch (siehe unten). Angelegt auf Wunsch des Nutzers: Ab Version 1.8.2 werden Bestandssysteme (die vorhandenen Schriften und Eingabesysteme) geprüft und verbessert. Version 1.8.1 (Imperial Aramaic und Kyprische Silbenschrift) ist die letzte Version mit neuen Schriften vor dieser Phase (Annahme: danach gibt es bis auf Weiteres keine neuen Schriften; das ist mit dem Nutzer zu bestätigen).

## Ziel

- Jede vorhandene Schrift wird gegen belegte Quellen (Unicode, Wikipedia, Omniglot, r12a, Library of Congress) geprüft.
- Fehler in Zuordnungen, Kontextregeln, Hinweisen, Beispielen, Schriftarten und Tests werden behoben.
- Annahmen, die bisher in `TODO.md` und in den Hinweisen stehen, werden belegt oder bleiben ausdrücklich gekennzeichnet.

## Priorität hoch: Akzente im Altkirchenslavischen (`cu`)

Auftrag des Nutzers am 29.11.2026: Akzente beim Altkirchenslavischen in Version 1.8.2, hohe Priorität. Bestätigt ist die Aufnahme in 1.8.2 und die hohe Priorität. Die Reihenfolge innerhalb der Runde 1 (Annahme: diese Aufgabe steht vor der Prüfung der übrigen Schriften) und alle Einzelheiten sind offen. Detailfassung und Fragen A1 bis A7: `docs/entscheidungen-1.8.2/akzente-cu.md` (Entwurf).

Ausgangslage (am 29.11.2026 gelesen): `cu` steht in `tests/property.test.js` in der Liste der kyrillischen Schriften. Dort gelten drei Prüfungen: Jeder Eingabeschlüssel ergibt allein getippt seinen Eintrag der Tabelle, kyrillische Eingabe, Ziffern und Satzzeichen bleiben unverändert, die Beispiele enthalten keine Lateinreste. Neue Regeln dürfen diese Prüfungen nicht verletzen oder müssen sie ausdrücklich anpassen. Nicht gelesen: die Tabelle von `cu`, ihre Eingabe, Hinweis, Beispiele und Schriftart.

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

- [ ] B1 Umfang: Alle Schriften (210 nach 1.8.1, Annahme) lassen sich nicht in einer Version prüfen. Vorschlag: Prüfung in Runden nach Region (`src/34-regions.js`); Version 1.8.2 ist Runde 1, jede weitere Runde eine Patch-Version.
- [ ] B2 Reihenfolge der Runden: Vorschlag: zuerst die Akzente im Altkirchenslavischen (hohe Priorität, bestätigt), dann die Schriften mit offenen Punkten oder Annahmen (siehe unten), dann die übrigen nach Region.
- [ ] B3 Prüfbericht: je Schrift eine Datei `docs/pruefung-1.8.2/<id>.md` mit Quellen, Befund, Änderungen und offenen Punkten (Vorschlag).
- [ ] B4 Fehler und Verbesserungen: Fehler (falsches Zeichen, falsche Regel) in derselben Runde beheben; Verbesserungen (neue Optionen, Schalter) nur nach Entscheidung und in `TODO.md` eintragen.
- [ ] B5 Tests: Rundlauf- oder Beispieltest je Schrift und Prüfung der Zeichentabellen gegen die Schemaübersicht (siehe Ideen in `TODO.md`, „Tests für alle Schriften“).
- [ ] B6 Muttersprachler: Wie lassen sich Zuordnungen prüfen lassen (zum Beispiel Aufruf im Repository, Issue-Vorlage)? Offen.
- [ ] B7 Verhältnis zu Version 2.0.0: Ob die Prüfrunden vor 2.0.0 (Ende der Release-Pause) abgeschlossen sein sollen. Offen.

## Übernommene offene Punkte aus `TODO.md`

Die Details stehen in `TODO.md` im jeweiligen Abschnitt „Offen aus Version x“ und werden hier nicht wiederholt.

- Version 1.8.0: Swahili Ajami, Kasachisch (China), Kaschmiri, Xiao'erjing, Newa, Lepcha, Batak (Toba), Alttürkisch, Todhri.
- Version 1.7.0: Altungarisch (Zahlzeichen, q w y, Tag).
- Version 1.6.0: Arabisch, Umschrift (Hamzat al-waṣl, Sonderfälle, Arabizi), `CHANGES.md` Eintrag 1.1.0 (Testzahl).
- Version 1.5.2: Swanisch (Kombinationszeichen und Schriftart).
- Version 1.5.1: alte Hinweistexte in `src/37-notes-a.js`, `src/39-notes-b.js` und den `39…`-Dateien, 20 Hinweise über 450 Zeichen, Installierbarkeit.
- Version 1.5.0: Altungarisch (Varianten), Shavian (Eingabe, Region), Osage (Längen- und Tonzeichen).
- Version 1.4.0: Hamza-Träger bei Persisch, Urdu und Paschto.
- Version 1.2.0: Schriftarten für Hausa Ajami und Wolofal, Meetei Mayek (Lonsum, Satzzeichen, Anfangsvokale).
- Version 1.1.1: Pegon (Vokalfolgen, ia, ua, eu), Jawi (Hamza).
- Version 1.8.1: Kyprische Silbenschrift: Bei Silben ohne Zeichen bleibt nur der Konsonant lateinisch (zum Beispiel `ze` ergibt `z` plus das Zeichen für `e`); der Hinweis sagt „Silben ohne Zeichen bleiben lateinisch“ und ist dazu ungenau. Hinweis präzisieren, `docs/entscheidungen-1.8.1/cprt.md` (C3) nachtragen.

## Vorgehen (Vorschlag)

1. Die Fragen B1 bis B7 und A1 bis A7 beantworten; Antworten in `docs/entscheidungen-1.8.2/` ablegen (Datum und Status).
2. Runde 1 festlegen und je Schrift den Prüfbericht schreiben (nur aus belegten Quellen).
3. Eigenen Branch anlegen (Name nicht wie ein Tag), Änderungen in `src/`, danach `npm run build`, `npm run check`, `npm test`.
4. `TODO.md` nach jeder Runde aktualisieren.

## Offene Punkte

- Fragen B1 bis B7 beantworten.
- Fragen A1 bis A7 zu den Akzenten im Altkirchenslavischen beantworten (hohe Priorität); Quellen dazu lesen.
- Aufnahme in `TODO.md` (Abschnitt „Plan Version 1.8.2“) steht noch aus; diese Datei ist bis dahin die einzige Quelle.
