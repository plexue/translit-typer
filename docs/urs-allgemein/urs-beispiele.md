# Beispiele in den Zeichenlisten

Datum: 2026-12-05. Status: siehe Tabelle.

Auftrag des Nutzers (2026-12-05): Die Buchstabentabellen in den URS sollen mit Beispielen versehen werden, für jede Schrift-URS.

| Nr. | Frage | Entscheidung | Status | Datum |
|-----|-------|--------------|--------|-------|
| B1 | Reichweite | Alle Schrift-URS in offenen Versionen (größer als 1.8.3). Bestehende Dateien werden angepasst, wenn sie das nächste Mal als Arbeitsgrundlage dienen. Abgeschlossene Versionen bleiben unverändert. | bestätigt (Nutzer) | 2026-12-05 |
| B2 | Welche Tabellen | Alle Tabellen in Zeichenlisten, in denen das Eingabeschema die Eingabe ändert: Buchstaben, Vokale, Zusatzzeichen, Satzzeichen, Ziffern. Zeichen, die das Schema unverändert lässt, bekommen kein Beispiel ("-"). Ersetzt die Fassung vom 2026-12-05 (nur Tabellen mit Lautzuordnung). | bestätigt (Nutzer) | 2026-12-05 |
| B3 | Form | Eine eigene Spalte "Beispiel" in jeder Tabelle, getrennt von der Erklärung. Kein Beleg: "-". | bestätigt (Nutzer) | 2026-12-05 |
| B4 | Herkunft der Beispiele | Zuerst aus der Quelle (Beispieltext, Wikipedia, Omniglot). Fehlt ein Beleg, entsteht das Beispiel aus den Regeln der URS und ist als "Annahme" markiert. Ein Beispiel zeigt immer die Ausgabe des Schemas. Weicht die Quelle davon ab, steht der Unterschied im Hinweis. Nie unbelegt als Quelle ausgegeben. | bestätigt (Nutzer) | 2026-12-05 |
| B5 | Menge | Ein Beispiel je Zeile. Ein weiteres gibt es für jede Stellung, in der das Schema das Zeichen anders ausgibt (zum Beispiel Wortanfang, Wortmitte, Wortende), höchstens drei je Zeile. Mehrere Beispiele stehen in derselben Zelle, getrennt durch ein Semikolon. | ersetzt durch B10 (2026-12-08) | 2026-12-05 |
| B6 | Lücken | Ohne Quelle entstehen Beispiele aus den Regeln der URS, markiert als Annahme. "-" steht nur, wo das Schema nichts ändert oder keine Regel eine Ausgabe liefert. | bestätigt (Nutzer) | 2026-12-05 |
| B7 | Arbeitsweise | Ein Branch und ein PR je Region der Checkliste in Issue #268. Branch-Name: docs-urs-beispiele-<region>, flach und ohne Umlaute. | bestätigt (Nutzer) | 2026-12-05 |
| B8 | PR und Issue | Der letzte PR enthält "Closes #268", die übrigen "Teil von #268". Nach jedem Merge werden die Ids der Region in der Checkliste abgehakt. | bestätigt (Nutzer) | 2026-12-05 |
| B9 | Varianten | Varianten derselben Sprache werden zusammengefasst. Die Abgrenzung (was eine Variante ist) ist offen. | bestätigt (Nutzer) | 2026-12-05 |
| B10 | Menge (ersetzt B5) | Je Zeile zwei bis drei Beispiele in der Spalte "Beispiel", getrennt durch ein Semikolon in derselben Zelle. Gibt das Schema das Zeichen je nach Stellung anders aus (Wortanfang, Wortmitte, Wortende), zeigen die Beispiele diese Stellungen. Herkunft nach B4, Lücken nach B6, unveränderte Zeichen "-" nach B2. Gilt für neue und überarbeitete Tabellen (B1). | bestätigt (Nutzer) | 2026-12-08 |
| B11 | Ablage der Beispieltexte | Die Beispieltexte (Beispielsätze) einer Schrift stehen in der Haupt-URS `docs/urs/<thema>/<thema>.md`, im Abschnitt "Beispieltexte". Nicht in `EXAMPLES.<region>/<schrift>.md` (Issue #324) und nicht in der Zeichenliste. Ersetzt den Vorschlag in Issue #324. | bestätigt (Nutzer) | 2026-12-08 |
| B12 | Aufbau des Abschnitts "Beispieltexte" | Eine Tabelle mit den Spalten Nr., Text (Eingabe), Quelle, Status. Je Schrift drei Zeilen wie bisher in `EXAMPLES`: ein Text oder Satz, ein Satz über die Sprache, eine Zeile mit Zeichen oder Wörtern. Quelle nach B4; fehlt sie, steht "Annahme". | Annahme | 2026-12-08 |
| B13 | Übergang | Bis zur Umsetzung im Code (eigenes Issue) bleibt `src/` (`EXAMPLES`) maßgeblich. Die Texte einer Schrift wandern in die Haupt-URS, wenn die Schrift das nächste Mal als Arbeitsgrundlage dient (wie B1), zum Beispiel im Region-PR zu #268. Abgeschlossene Versionen bleiben unverändert. | Annahme | 2026-12-08 |

## Offene Punkte

- Anwendung auf die bestehenden Zeichenlisten je Schrift (siehe Issue).
- Reihenfolge der Regionen festlegen; Abgrenzung der Varianten (B9) festlegen.
