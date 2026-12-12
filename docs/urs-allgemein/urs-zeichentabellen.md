# Spalten der Zeichentabellen, Entscheidungen

Stand: 2026-12-12 (Z10 neu; vorher 2026-12-07). Issue: #323. Status: siehe Tabelle.

Auftrag des Nutzers (2026-12-07): „Übernimm die tabellenueberschriften in die urs Anweisungen für zeichentabellen“. Vorbild: `docs/urs-1.8.5/gagausisch-zeichenliste.md` (Issue #322). Ergänzt `urs-beispiele.md` (B3: eigene Spalte „Beispiel“); diese Datei ändert sie nicht.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| Z1 | Welche Spalten hat die Haupttabelle einer Zeichenliste? | Nr. · Zeichen (die Überschrift nennt die Schrift, zum Beispiel „Kyrillisch“) · IPA · Latein · Eingabevorschlag · Begründung · Beispiel · Status | bestätigt (Nutzer: „Ja, passt“) | 2026-12-07 |
| Z2 | Was steht in den Spalten? | IPA: Lautwert. Latein: Entsprechung im lateinischen Alphabet der Sprache, „-“ wenn keine. Eingabevorschlag: Tasten im Schema. Begründung: Beleg und „heute: …“ für den Stand im Bestand. Beispiel: nach B3 bis B6 in `urs-beispiele.md`. Status: Entwurf, bestätigt oder Annahme | bestätigt (Nutzer) | 2026-12-07 |
| Z3 | Welche Beispiele haben Lehnwortbuchstaben? | Lehnwörter, belegt aus einer Quelle; ohne Beleg als Annahme markiert | bestätigt (Nutzer) | 2026-12-07 |
| Z4 | IPA ohne eigene Quelle? | IPA der lateinischen Entsprechung, als Annahme markiert | bestätigt (Nutzer) | 2026-12-07 |
| Z5 | Wo gilt das? | Alle Zeichenlisten in offenen Versionen (größer als 1.8.3). Neue Dateien von Anfang an, bestehende beim nächsten Gebrauch (wie B1 in `urs-beispiele.md` und G3 in `urs-dateien.md`) (erweitert durch Z7) | bestätigt (Nutzer) | 2026-12-07 |
| Z6 | Was steht in „Latein“, wenn die Quellschrift nicht Latein ist (zum Beispiel Perso-Arabisch)? | Die Spalte heißt dann so wie die Quellschrift | bestätigt (Nutzer) | 2026-12-07 |
| Z7 | Werden vorhandene Zeichenlisten angepasst? | Ja, alle Zeichenlisten, auch in abgeschlossenen Versionen (Nachbereitung). Reihenfolge nach Version aufsteigend, Beginn 1.8.4. Die Zeichenspalte zeigt Groß- und Kleinbuchstaben, wenn verfügbar | bestätigt (Nutzer) | 2026-12-08 |
| Z8 | Gilt die Spalte „Latein“ auch bei IPA-Listen, deren Eingabe schon lateinisch ist (Hausa, Kaschmiri, Uigurisch, Wolofal)? | Nein. Die Spalte Latein entfällt. Spalten: Nr. · Zeichen der Zielschrift (die Überschrift nennt die Schrift, zum Beispiel „Arabisch“) · IPA · Eingabevorschlag · Begründung · Beispiel · Status; Status und Datum stehen in einer Zelle („Entwurf (2026-12-05)“). Gilt für die vier Listen unter `docs/urs-1.8.4/` (`ipa-*-zeichenliste.md`) | ersetzt durch Z10 (2026-12-12); vorher bestätigt (Nutzer: „Ja, die Spaltenfolge gilt für alle vier Listen“) | 2026-12-08 |
| Z9 | Wie stehen Zeichen ohne Lautwert, Hilfszeichen und Zeichen, die das Schema nicht erzeugt, in einer IPA-Liste? | Sie stehen in derselben Tabelle nach den Buchstaben, die Nummern laufen durch. IPA „-“, wenn es keinen Lautwert gibt. Eingabevorschlag „-“, wenn das Schema das Zeichen nicht erzeugt (Vorschlag aus der Wolofal-Liste; Nutzer: „Wie bei uighurisch. Vielleicht sollte das auch in die URS“) | bestätigt (Nutzer: „Z9 bestätigt.“) | 2026-12-08 |
| Z10 | Welche Spalten hat jede Zeichenliste? (ersetzt Z8 und das Format in W5 von `weg-ueber-urs.md`; für Spaltenfolge, Spaltennamen und Statuszelle gilt Z10 vor Z1 und Z2) | Neun Spalten, alle Pflicht: Nr. · Zeichen der Zielschrift (Groß- und Kleinform, Z7) · IPA · Latein · Eingabe · Regel · Begründung · Beispiel · Status. Eingabe enthält Eingaben in Backticks, mehrere mit Komma, oder „-“, kein Fließtext. Regel enthält Regeltyp und Parameter oder „-“ (W5 (2), W6). Latein nennt immer die lateinische Grundform des Zeichens, auch wenn sie mit der Eingabe übereinstimmt; „-“ steht nur, wenn es keine lateinische Entsprechung gibt (zum Beispiel bei Ziffern, Satzzeichen und Hamza). Gibt es mehrere Eingaben für ein Zeichen, steht die Grundform (zum Beispiel `ë` bei den Eingaben `é`, `ë`, `ee`). Latein heißt wie die Quellschrift (Z6). Gruppen wie Ziffern, Satzzeichen und Klammern stehen in einzelnen Zeilen, je eine Ausgabe (W5 (4)), ebenso Zeichen ohne Lautwert und Zeichen, die das Schema nicht erzeugt (Z9); die Nummern laufen durch. Status und Datum stehen in einer Zelle („Entwurf (2026-12-12)“). Begründung enthält Beleg und „heute: …“, Beispiel folgt B10 und B11. Z9 gilt unverändert, mit der Spalte „Eingabe“ statt „Eingabevorschlag“. Die Punkte (1) bis (7) von W5 gelten weiter. | Entwurf (Auftrag des Nutzers: „Ersetze Z8 durch Z10“, „Übernehme Lösung c in den Branch“, „Ja, nimm diese Alternative für Z10“) | 2026-12-12 |

## Offene Punkte

- Z10 ist Entwurf, bis der Nutzer es ausdrücklich bestätigt.
- W5 in `docs/urs-allgemein/weg-ueber-urs.md` nennt noch acht Spalten (ohne Latein, mit „Eingabevorschlag“); die Anpassung an Z10 steht im selben Branch aus.
- Alle vorhandenen Zeichenlisten brauchen die Spalten „Latein“ und „Regel“ nach Z7 und W5 (8); Umfang prüfen, eigener PR.
