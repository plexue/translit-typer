# Zeichenlisten: Spalten und Beispiele

Stand: 2026-12-13. Status: je Eintrag. Issues: #545 (Spalten und Regel in allen Bestandslisten; ersetzt #323), #268 (Beispiele je Region), #540. Es gilt die Projektanweisung. Ersetzt `urs-zeichentabellen.md` (Z2 Rest, Z3, Z4, Z6 (durch ZL-Z10 ersetzt), Z7, Z9, Z10) und `urs-beispiele.md` (B2 bis B4, B6 bis B11). Kennungen: siehe `README.md`.

## Spalten

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| ZL-Z2 | Was steht in den Spalten IPA und Status? | IPA: Lautwert. Status: Entwurf, bestätigt oder Annahme. Die übrigen Spalten regelt ZL-Z10. | bestätigt (Nutzer) | 2026-12-07 |
| ZL-Z3 | Welche Beispiele haben Lehnwortbuchstaben? | Lehnwörter, belegt aus einer Quelle; ohne Beleg als Annahme markiert. | bestätigt (Nutzer) | 2026-12-07 |
| ZL-Z4 | IPA ohne eigene Quelle? | IPA der lateinischen Entsprechung, als Annahme markiert. | bestätigt (Nutzer) | 2026-12-07 |
| ZL-Z6 | Was steht in "Latein", wenn die Quellschrift nicht Latein ist (zum Beispiel Perso-Arabisch)? | Die Spalte heißt dann so wie die Quellschrift. | ersetzt durch ZL-Z10 (Nutzer, Option A, 2026-12-13); vorher bestätigt (Nutzer) | 2026-12-07 |
| ZL-Z7 | Werden vorhandene Zeichenlisten angepasst? | Ja, alle Zeichenlisten, auch die abgeschlossener Versionen (Nachbereitung), in Version 2.0.0. Reihenfolge nach Version aufsteigend, Beginn 1.8.4. Die Zeichenspalte zeigt Groß- und Kleinbuchstaben, wenn verfügbar. | bestätigt (Nutzer; Zeitpunkt 2.0.0: Nutzer, Option c, 2026-12-12) | 2026-12-12 |
| ZL-Z9 | Wie stehen Zeichen ohne Lautwert, Hilfszeichen und Zeichen, die das Schema nicht erzeugt, in einer Zeichenliste? | Sie stehen in derselben Tabelle nach den Buchstaben, die Nummern laufen durch. IPA "-", wenn es keinen Lautwert gibt. Eingabe "-", wenn das Schema das Zeichen nicht erzeugt (Vorschlag aus der Wolofal-Liste; Nutzer: "Wie bei uighurisch. Vielleicht sollte das auch in die URS"). | bestätigt (Nutzer: "Z9 bestätigt.") | 2026-12-08 |
| ZL-Z10 | Welche Spalten hat jede Zeichenliste? (ersetzt Z1, Z2 teilweise, Z6, Z8 und die Spaltenregeln in `HS-W5`) | Neun Spalten, alle Pflicht: Nr. · Zeichen der Zielschrift (die Ausgabe; Groß- und Kleinform, ZL-Z7) · IPA · Latein · Eingabe · Regel · Begründung · Beispiel · Status. Eingabe enthält Eingaben in Backticks, mehrere mit Komma, oder "-", kein Fließtext. Regel enthält Regeltyp und Parameter oder "-" (`HS-W6`). Latein nennt immer die lateinische Grundform des Zeichens, auch wenn sie mit der Eingabe übereinstimmt; "-" steht nur, wenn es keine lateinische Entsprechung gibt (zum Beispiel bei Ziffern, Satzzeichen und Hamza). Gibt es mehrere Eingaben für ein Zeichen, steht die Grundform (zum Beispiel `ë` bei den Eingaben `é`, `ë`, `ee`). Die Spalte heißt immer "Latein", auch wenn die Zielschrift nicht Latein ist. Eine Zeile hat genau eine Ausgabe. Gruppen wie Ziffern, Satzzeichen und Klammern stehen in einzelnen Zeilen, die Nummern laufen durch; Zeichen ohne Lautwert und Zeichen, die das Schema nicht erzeugt, regelt ZL-Z9. Status und Datum stehen in einer Zelle ("Entwurf (2026-12-12)"). Begründung enthält Beleg und "heute: ...", Beispiel folgt ZL-B10 und ZL-B11. Für das Lesen durch den Generator gelten zusätzlich die Punkte (1) bis (4) von `HS-W5`. | bestätigt (Nutzer, 2026-12-12; Fassung "Latein immer ausgefüllt"); Spaltenname immer "Latein": Nutzer, Option A, 2026-12-13; Doppelung zu HS-W5 aufgelöst: Nutzerauftrag, 2026-12-13; Wiederholung zu ZL-Z9 gekürzt: Nutzerauftrag, 2026-12-13 | 2026-12-13 |

## Beispiele

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| ZL-B2 | Welche Tabellen? | Alle Tabellen in Zeichenlisten, in denen das Eingabeschema die Eingabe ändert: Buchstaben, Vokale, Zusatzzeichen, Satzzeichen, Ziffern. Zeichen, die das Schema unverändert lässt, bekommen kein Beispiel ("-"). | bestätigt (Nutzer) | 2026-12-05 |
| ZL-B3 | Form? | Eine eigene Spalte "Beispiel" in jeder Tabelle, getrennt von der Erklärung. Kein Beleg: "-". | bestätigt (Nutzer) | 2026-12-05 |
| ZL-B4 | Herkunft der Beispiele? | Zuerst aus der Quelle (Beispieltext, Wikipedia, Omniglot). Fehlt ein Beleg, entsteht das Beispiel aus den Regeln der URS und ist als "Annahme" markiert. Ein Beispiel zeigt immer die Ausgabe des Schemas. Weicht die Quelle davon ab, steht der Unterschied im Abschnitt "Hinweise" von `<thema>.md`. Nie unbelegt als Quelle ausgegeben. | bestätigt (Nutzer); präzisiert durch ZL-B11; Fundstelle der Abweichung klargestellt (Nutzer, Option b, 2026-12-13) | 2026-12-13 |
| ZL-B6 | Lücken? | Ohne Quelle entstehen Beispiele aus den Regeln der URS, markiert als Annahme. "-" steht nur, wo das Schema nichts ändert oder keine Regel eine Ausgabe liefert. | bestätigt (Nutzer); präzisiert durch ZL-B11 | 2026-12-05 |
| ZL-B7 | Arbeitsweise? | Ein Branch und ein PR je Region der Checkliste in Issue #268. Branch-Name: `docs-urs-beispiele-<region>`, flach und ohne Umlaute. | bestätigt (Nutzer) | 2026-12-05 |
| ZL-B8 | PR und Issue? | Der letzte PR enthält "Closes #268", die übrigen "Teil von #268". Nach jedem Merge werden die Ids der Region in der Checkliste abgehakt. | bestätigt (Nutzer) | 2026-12-05 |
| ZL-B9 | Varianten? | Varianten derselben Sprache werden zusammengefasst. Die Abgrenzung (was eine Variante ist) ist offen. | bestätigt (Nutzer) | 2026-12-05 |
| ZL-B10 | Menge? | Je Zeile zwei bis drei Beispiele in der Spalte "Beispiel", getrennt durch ein Semikolon in derselben Zelle. Gibt das Schema das Zeichen je nach Stellung anders aus (Wortanfang, Wortmitte, Wortende), zeigen die Beispiele diese Stellungen. Herkunft nach ZL-B4, Lücken nach ZL-B6, unveränderte Zeichen "-" nach ZL-B2. Gilt für neue und überarbeitete Tabellen. | bestätigt (Nutzer) | 2026-12-08 |
| ZL-B11 | Echte Wörter zuerst? | Beispiele sind echte, belegte Wörter der jeweiligen Sprache. Nur wenn die Suche in den Quellen von ZL-B4 kein belegtes Wort ergibt, ist eine Annahmekombination erlaubt. Dann steht in der Spalte Status "Annahme", und die Begründung nennt "heute: Beispiel Annahme". Die Quellen der Beispiele stehen im Kopf der jeweiligen Zeichenliste, nicht je Beispiel; die Begründung belegt die Zuordnung des Zeichens. Lehnwörter: ZL-Z3 gilt unverändert. Geltungsbereich: neue und überarbeitete Listen; Bestandslisten bekommen echte Wörter beim nächsten Gebrauch, ohne Termin. | bestätigt (Nutzer, 2026-12-13; Kennzeichnung der Annahme im Status: Nutzer, Option A); Geltungsbereich bestätigt (Nutzer, Option c) | 2026-12-13 |

Die Nummern ZL-Z1, ZL-Z5, ZL-Z8, ZL-B1 und ZL-B5 werden nicht vergeben (Z1 und Z8 sind in ZL-Z10 aufgegangen); die Nummern bleiben unverändert.

## Offene Punkte

- Erprobung des Formats ZL-Z10 an der Liste Uigurisch (aus `HS-W5`): steht aus.
- Die Spalten "Latein" und "Regel" fehlen in allen vorhandenen Zeichenlisten. Umsetzung in Issue #545 (Meilenstein 2.0.0).
- ZL-B9: Abgrenzung der Varianten festlegen. Reihenfolge der Regionen der Checkliste in #268 festlegen.
