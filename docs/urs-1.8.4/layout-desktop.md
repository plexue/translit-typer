# Desktop-Layout (#281)

Stand: 2026-12-06. Status: siehe Tabelle.

Bezug: Issue #281 "Desktop-Layout: Ausgabe oben, Tabs rechts, Steuerzeile unten". Branch `darstellung-layout-desktop`. Der Nutzer hat die Version 1.8.4 genannt, wählte aber einen eigenen Branch; ein Meilenstein ist nicht gesetzt.

Auftrag des Nutzers (2026-12-06): Wortlaut siehe Issue #281.

## Ist-Stand

- Gelesen (Stand `main` dea9367, 2026-12-06): `script.js`, `index.html`, `style.css` (je vollständig). Nicht gelesen: `core.js`, `engine.js`, `tests/`, `sw.js`.
- Ab 761 px liegen Eingabe links und Ausgabe rechts nebeneinander (Spalten 1 : 1,6, Regel "v68" in `style.css`). Bis 760 px steht die Ausgabe oben, die Eingabe unten.
- Das Eingabeschema (`#rules`) und die Hinweise stehen unter der Karte in `.info-grid`, ab 1000 px nebeneinander (Eingabeschema links 1,55 : 1). Die Hinweise unter den Feldern (`#hintWrap`) sind auf zwei Zeilen eingeklappt.
- Die Tabelle gibt es schon: `buildRuleTable` baut zwei Spalten "Zeichen" und "Eingabe"; `splitColumns` und `ruleColumnsFor` (in `core.js`, nicht gelesen) verteilen sie je nach Breite auf mehrere Tabellen nebeneinander. Dazu Filter und Grenze `RULE_LIMIT` = 120.
- Der Eingabecode steht in `<code>`-Chips in `ui-monospace, Consolas, monospace`.
- Skripte hängen an der Struktur: `.panel.right .panel-head` (Schriftgrößenleiste), `.panel.left .foot-actions` (Schalter "Sprachen") und der Link `#rules` im Live-Hinweis.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|-----|-------|--------------|--------|-------|
| L1 | Ausgabefeld | Auch am Desktop oben, etwa 2/3 der Fensterbreite und der obere Teil der Höhe | Entwurf | 2026-12-06 |
| L2 | Rechte Spalte | Etwa 1/3 der Fensterbreite, mit Tabs | Entwurf | 2026-12-06 |
| L3 | Tab 1 | "Eingabeschema": links Zeichentabelle, rechts Hinweise | Entwurf | 2026-12-06 |
| L4 | Tab 2 | "Optionen", Inhalt kommt später | Entwurf | 2026-12-06 |
| L5 | Tab 3 | Entfällt | Entwurf | 2026-12-06 |
| L6 | Tabellenspalten | Vier Spalten als zwei Paare "Zeichen / Code", schmale Zeilen | bestätigt (Nutzer: "Ja") | 2026-12-06 |
| L7 | Tabellenformat | Zielzeichen dezent hervorgehoben; Code zentriert, in Quellcode-Schreibweise | Entwurf (Schriftart offen, siehe Fragen) | 2026-12-06 |
| L8 | Zielschrift, Schriftgröße | In die Kopfzeile des Ausgabefelds | bestätigt (Nutzer: "Passt") | 2026-12-06 |
| L9 | Unteres Drittel | Steuerzeile (Harakat falls vorhanden, Varianten, Markdown-Schalter, Kopieren, Beispiel, Leeren), darunter Sonderzeichen-Tasten und Eingabefeld | bestätigt (Nutzer: "Passt") | 2026-12-06 |
| L10 | Breite | Das Desktop-Layout gilt ab 761 px; darunter bleibt das bisherige Layout | bestätigt (Nutzer: "Das passt so") | 2026-12-06 |

## Offene Punkte

1. Schriftart des Codes: "Quellcode-Schreibweise" ist nichtproportional, der Auftrag nennt "Proportionale Schriftart". Vorschlag: Monospace, wie die bestehenden `<code>`-Chips.
2. Verteilung der Zeichen auf die zwei Paare: zeilenweise oder spaltenweise. Vorschlag: spaltenweise (wie `splitColumns`, nicht gelesen).
3. Link `#rules` im Live-Hinweis muss den Tab "Eingabeschema" öffnen statt zu scrollen.
4. Markdown-Optionen (`#mdOpts`): wohin? Vorschlag: in die Steuerzeile, sichtbar nur im Markdown-Modus.
5. Beispiel-Chips (`#examples`, Schalter "Sprachen"): bleiben sie am Eingabefeld?
6. Tab "Optionen": leer oder ausgeblendet, bis er Inhalt hat?
7. Bisheriger Bereich unter der Karte (`.info-grid`): entfällt am Desktop, sobald der Tab da ist. Mobil bleibt er.
8. Wirkung auf Tests (`tests/`) und `core.js` ist nicht geprüft.
