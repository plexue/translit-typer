# Weg über die URS: Hilfeseite und Schema

Datum: 2026-12-08. Status: siehe Tabelle.

Auftrag des Nutzers (2026-12-08): „Die Hilfeseiten sollten aus den urs erstellt werden. Nicht aus den Schemata. Also URS > Hilfe + Schema. Der Weg geht immer über die URS.“ Auf die Rückfragen (2026-12-08): „Tabelle aus *-zeichenliste.md und den Hinweisen.“ und „Er soll aus der URS erzeugt werden. Ein Test erfolgt trotzdem.“ Zu Ort der Hinweise und Zeichenregel (2026-12-08): „1. Bestätigt.“ und „4. Bestätigt.“

Gelesen am 2026-12-08 (Stand `main` 633281fb, danach PR #347): `tools/build-help.js` (Blob `b5f0aa5d`, vollständig), `docs/urs-1.8.4/hilfedateien.md` und `hilfedateien-fragen.md` (vollständig), `docs/urs-1.9.9/hilfeseiten.md` (vollständig), `docs/urs-allgemein/hilfedateien-neue-schriften.md`, `arbeitsreihenfolge-urs-code.md`, `urs-zeichentabellen.md`, `urs-dateien.md`, `schema-grundsaetze.md`, `urs-ordner.md` (vollständig), `docs/urs-2.5.0/entscheidungen.md` (vollständig), `src/35n-uyghur-arabic.js` (Blob `ac68bd0b`, vollständig), `src/35f-wolofal.js` (Blob `c58667bc`, vollständig), `src/35o-kazakh-arabic.js` (Blob `92362eaf`, vollständig), `src/35p-berber.js` (Blob `78351448`, vollständig), `src/35q-kashmiri.js` (Blob `5d5386d8`, vollständig), `src/35r-swahili-ajami.js` (Blob `bc9a91b7`, vollständig), `ipa-uigurisch-arabisch-zeichenliste.md` (Blob `3898c6b7`, vollständig), `ipa-wolofal-zeichenliste.md` (Blob `2cb0affe`, vollständig). Ausschnitt (Codesuche): `README.md`. Nicht gelesen: `engine.js`, Tests, die übrigen Zeichenlisten.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| W1 | Was ist die Quelle? | Die URS ist die einzige Quelle für Zeichenzuordnung, IPA und Hinweise. Hilfeseite und Schema werden daraus abgeleitet, nie umgekehrt. | bestätigt (Auftrag) | 2026-12-08 |
| W2 | Woraus entsteht die Hilfeseite? | Die Tabelle aus `<thema>-zeichenliste.md`, die Hinweise aus dem Abschnitt „Hinweise“ in `<thema>.md`. | bestätigt (Nutzer) | 2026-12-08 |
| W3 | Woraus entsteht das Schema? | Das Schema wird aus der URS erzeugt. Ein Test prüft trotzdem, dass Schema und URS übereinstimmen. | bestätigt (Nutzer) | 2026-12-08 |
| W4 | Was gilt bei Abweichung? | Die URS gilt. Die Abweichung wird als Issue gemeldet. | Annahme | 2026-12-08 |
| W5 | Format der Zeichenliste | Die Spalten werden über die Kopfzeile erkannt; die zweite Spalte (Name der Schrift) ist die Ausgabe. Eingaben stehen in Backticks, mehrere mit Komma getrennt. Eine Zeile mit Eingaben ist eine direkte Zuordnung, eine Zeile ohne Backticks („-“ oder Text) ist keine. (1, 2) Eine Zeile hat genau eine Ausgabe; Gruppen wie Ziffern und Satzzeichen stehen in einzelnen Zeilen. (3) Ein vorangestelltes U+25CC ist nur Anzeige. (4) Positionsformen stehen beschriftet in der Ausgabezelle (`Anfang: X; Mitte: Y; Ende: Z`); die Beschriftungen legt der Regeltyp fest. (5) Kommen Groß- und Kleinform eines Buchstabens als Eingaben für verschiedene Ausgaben vor, gilt die Eingabe exakt, sonst ohne Unterschied. (6) Das Format wird zuerst an einer Liste erprobt und danach in `urs-zeichentabellen.md` als Z10 festgelegt. | Entwurf; Punkte 3 und 5 bestätigt (Nutzer) | 2026-12-08 |
| W6 | Kontextregeln (Anfangsformen, Sukun, Hamza, Wortmarke) | Die Algorithmen bleiben Code-Module. Die URS benennt den Regeltyp und liefert seine Daten; Daten und Regelauswahl des Schemas werden aus der URS erzeugt. `<thema>.md` enthält die Abschnitte „Regeln“ (Typ und Parameter) und „Beispiele“ (Eingabe und erwartete Ausgabe), die zugleich der Test aus W3 sind. Ein neuer Regeltyp braucht erst eine Entscheidung in `docs/urs-allgemein/`, dann Code. Typen nach Lesen von sechs Schemata: längster Treffer; Trenner `\` und `'`; Positionsformen (`shi`, `ks`); Hamza vor Vokal (`ugar`); Wortmarke nach Vokalharmonie (`kkar`); Palatal, Nasal, Halbvokal (`ks`); Träger und Vokalzeichen (`sw`); Silbenregeln (`wol`); Ziffern und Satzzeichen (`wol`). | Grundsatz bestätigt (Nutzer); Typenliste Entwurf | 2026-12-08 |
| W7 | Zeichenregel für erzeugten Code | Erzeugter Code unter `src/` schreibt Nicht-ASCII-Zeichen als `\uXXXX`. | bestätigt (Nutzer) | 2026-12-08 |
| W8 | Was wird abgelöst? | `hilfedateien.md` H1, H4, H18; `hilfeseiten.md` Entscheidung 2 und 5; E1 in `ipa-hausa-ajami.md`, `ipa-kaschmiri-arabisch.md`, `ipa-uigurisch-arabisch.md`, `ipa-wolofal.md`. Die Dateien bekommen beim Umzug nach `urs-ordner.md` (O6) einen Hinweis auf W1. | Annahme | 2026-12-08 |
| W9 | Was gilt für den Bestand? | Bis zur Umstellung bleiben vorhandene Hilfeseiten und Generator wie sie sind. Die Umstellung der Bestandsschriften folgt N3 in `hilfedateien-neue-schriften.md` (2.5.0). | Annahme | 2026-12-08 |

## Offene Punkte

- W5 Punkte 1, 2, 4 und 6 und die Typenliste von W6 bestätigen oder ändern.
- Die Typenliste stammt aus dem Code und ist nicht durch Ausführung geprüft; die Zeichenlisten von Hausa und Kaschmiri sind nicht gelesen.
- Z10 in `urs-zeichentabellen.md` eintragen, sobald das Format an einer Liste erprobt ist.
- Generator als eigenes Issue (`technik`, `perplexity`) anlegen.
- `README.md` sagt, die Hilfeseiten würden aus dem Quellcode erzeugt; der Satz wird mit dem Generator geändert.
- Die Projektanweisung enthält die Zeile „Der Weg geht immer über die URS“ bereits.
