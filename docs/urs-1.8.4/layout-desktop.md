# Desktop-Layout (#281)

Stand: 2026-12-06. Status: siehe Tabelle.

Bezug: Issue #281 "Desktop-Layout: Ausgabe oben, Tabs rechts, Steuerzeile unten". Branch `darstellung-layout-desktop`. Der Nutzer hat die Version 1.8.4 genannt, wählte aber einen eigenen Branch; ein Meilenstein ist nicht gesetzt.

Auftrag des Nutzers (2026-12-06): Wortlaut siehe Issue #281.

## Ist-Stand

- Gelesen (2026-12-06), je vollständig: `core.js` (214764f), `sw.js` (03016b8), `tests/ui-smoke.test.js` (248ee85), `tests/core.test.js` (027ff95), `tests/rules.test.js` (4176ab0), `tests/_helpers.js` (8dd6209), `tests/ascii.test.js` (e1f73f7), `tests/notes.test.js` (c567aab), `tests/notes-short.test.js` (6ec45a8). Als Ausschnitt gelesen (das Lesewerkzeug schneidet ab) plus vom Nutzer eingefügtes Ende, nicht gegen die Quelle abgeglichen: `index.html` (35eaf07), `style.css` (e1c14b1), `script.js` (a5145f5). Nicht gelesen: `engine.js`, `worker.js`, übrige Tests.
- Ab 761 px liegen Eingabe links und Ausgabe rechts nebeneinander (Spalten 1 : 1,6, Regel "v68" in `style.css`). Bis 760 px steht die Ausgabe oben, die Eingabe unten.
- Das Eingabeschema (`#rules`) und die Hinweise stehen unter der Karte in `.info-grid`, ab 1000 px nebeneinander (Eingabeschema links 1,55 : 1). Die Hinweise unter den Feldern (`#hintWrap`) sind auf zwei Zeilen eingeklappt.
- Die Tabelle gibt es schon: `buildRuleTable` baut zwei Spalten "Zeichen" und "Eingabe"; `splitColumns` und `ruleColumnsFor` (in `core.js`, gelesen) verteilen sie je nach Breite auf mehrere Tabellen nebeneinander (ab 560 px zwei, ab 980 px drei). Dazu Filter und Grenze `RULE_LIMIT` = 120.
- Der Eingabecode steht in `<code>`-Chips in `ui-monospace, Consolas, monospace`.
- Skripte hängen an der Struktur: `.panel.right .panel-head` (Schriftgrößenleiste), `.panel.left .foot-actions` (Schalter "Sprachen") und der Link `#rules` im Live-Hinweis.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|-----|-------|--------------|--------|-------|
| L1 | Ausgabefeld | Auch am Desktop oben, etwa 2/3 der Fensterbreite und der obere Teil der Höhe | Entwurf | 2026-12-06 |
| L2 | Rechte Spalte | Etwa 1/3 der Fensterbreite, mit Tabs | Entwurf | 2026-12-06 |
| L3 | Tab "Eingabeschema" | Tabelle sowie Hinweise zur Schrift und einklappbar die Bedienung; ersetzt `.info-grid` am Desktop | bestätigt | 2026-12-06 |
| L4 | Tab "Optionen" | Bleibt ausgeblendet; die Tab-Leiste erscheint erst bei einem zweiten Tab | bestätigt | 2026-12-06 |
| L5 | Dritter Tab | Entfällt | bestätigt | 2026-12-06 |
| L6 | Tabellenspalten | Vier Spalten als zwei Paare "Zeichen / Code", schmale Zeilen | bestätigt (Nutzer: "Ja") | 2026-12-06 |
| L7 | Tabellenformat | Zielzeichen dezent hervorgehoben; Code zentriert und in Monospace | bestätigt | 2026-12-06 |
| L8 | Zielschrift, Schriftgröße | In die Kopfzeile des Ausgabefelds | bestätigt (Nutzer: "Passt") | 2026-12-06 |
| L9 | Unteres Drittel | Steuerzeile (Harakat falls vorhanden, Varianten, Markdown-Schalter, Kopieren, Beispiel, Leeren), darunter Sonderzeichen-Tasten und Eingabefeld | bestätigt (Nutzer: "Passt"); Sonderzeichen-Tasten ersetzt durch L28 | 2026-12-06 |
| L10 | Breite | Das Desktop-Layout gilt ab 761 px; darunter bleibt das bisherige Layout | bestätigt (Nutzer: "Das passt so") | 2026-12-06 |
| L11 | Verteilung der Zeichen | Spaltenweise auf die Paare (wie `splitColumns`) | bestätigt | 2026-12-06 |
| L12 | Anzahl der Paare | Am Desktop immer zwei Paare "Zeichen / Code". `ruleColumnsFor` und sein Test bleiben unverändert; die Schwellen 560 und 980 px gelten mobil | bestätigt | 2026-12-06 |
| L13 | Link "Eingabeschema" im Live-Hinweis | Öffnet am Desktop den Tab; mobil bleibt das bisherige Verhalten | bestätigt | 2026-12-06 |
| L14 | Markdown | Optionen und Schalter in der Steuerzeile; die Vorschau belegt den Ausgabebereich | bestätigt | 2026-12-06 |
| L15 | Sprachen, Beispiel, Leeren | "Sprachen" als Dropdown über dem Eingabefeld, zusammen mit den Sonderzeichentasten; das Overlay klappt nach oben über das Ausgabefeld. "Beispiel" und "Leeren" in der Steuerzeile | bestätigt; Sonderzeichentasten ersetzt durch L28 | 2026-12-06 |
| L16 | Kopfzeilen | Die Kopfzeile der Seite bleibt unverändert. K-Schalter und Schriftgrößenleiste stehen in der Kopfzeile des Ausgabefelds neben "Zielschrift" | bestätigt | 2026-12-06 |
| L17 | Bezeichnung, Zähler, Kopieren | "Eingabe (Latein)" und `inInfo` in der Leiste über dem Eingabefeld; `outInfo` in der Kopfzeile des Ausgabefelds; "Text/Markdown kopieren" und "HTML kopieren" in der Steuerzeile | bestätigt | 2026-12-06 |
| L18 | Live-Hinweis "n Wörter nicht umgewandelt" | Eigene Zeile direkt unter dem Ausgabefeld, nur bei Bedarf | bestätigt | 2026-12-06 |
| L19 | Hinweis unter den Feldern (`#hintWrap`) | Die Kurzfassung (zwei Zeilen) bleibt unter dem Ausgabefeld; "Mehr anzeigen" klappt sie auf. Sie wird aus `NOTES` erzeugt, nicht als zweite `<li data-for>`-Liste. Der volle Hinweis steht zusätzlich im Tab | bestätigt; ersetzt durch L29 | 2026-12-06 |
| L20 | Tabellenleiste | Kompakt: Filter, Zähler und "Alle n anzeigen" in einer Zeile; der Einleitungssatz entfällt | bestätigt | 2026-12-06 |
| L21 | Breite der Tab-Spalte | Mindestens 400 px; die Hinweise stehen unter der Tabelle, ab etwa 1800 px daneben | bestätigt | 2026-12-06 |
| L22 | `.info-grid` | Entfällt ab 761 px; mobil bleibt es | bestätigt | 2026-12-06 |
| L23 | Umsetzung des Layouts | Neues HTML-Gerüst mit CSS-Raster: Beide Layouts (ab 761 px und darunter) entstehen nur per CSS, ohne Verschieben der Elemente per JS. Das mobile Layout entsteht im selben Gerüst (siehe L25) und kann später getrennt angepasst werden. Vor dem PR Test im Browser (mobil und Desktop) | bestätigt (Nutzer: "Schreibe den Doku-Commit für Variante b") | 2026-12-06 |
| L24 | Höhe der rechten Spalte | Die rechte Spalte geht über die ganze Höhe der Karte; Steuerzeile und Eingabe liegen nur unter dem Ausgabefeld (etwa 2/3 der Breite) | bestätigt (Nutzer: "Lass die Spalte über die ganze Höhe gehen") | 2026-12-06 |
| L25 | Mobile Anordnung (unter 761 px) | Einspaltiges Raster im selben Gerüst. Reihenfolge: Ausgabe, Live-Hinweis, Steuerzeile (Markdown, Kopieren, Beispiel, Leeren, Optionen), Eingabe mit "Sprachen", Kurzfassung der Hinweise, Seitenspalte (Eingabeschema, Hinweise). Gegenüber dem bisherigen Layout stehen die Schalter nicht mehr in den Fußzeilen der Felder. Der Umschaltpunkt 761 px aus L10 bleibt | bestätigt (Nutzer: "1. a"); Kurzfassung der Hinweise ersetzt durch L29 | 2026-12-06 |
| L26 | Umsetzung der Dateien | Die Änderungen an `index.html`, `style.css`, `script.js` und den Tests schreibt der Nutzer lokal; Perplexity liefert die Änderungen und prüft den Stand auf dem Branch | bestätigt (Nutzer: "das mache ich lokal") | 2026-12-06 |
| L27 | Box "Bedienung und Hinweise" (`#allNotesBox`) | Startet am Desktop und mobil eingeklappt. Der Block in `script.js`, der sie ab 1000 px öffnet, entfällt | bestätigt (Nutzer: "Eingeklappt starten", "l27 ja") | 2026-12-06 |
| L28 | Sonderzeichen-Tasten (`#keys`) | Entfallen überall (Desktop und mobil): Leiste, Code in `script.js`, CSS `.keys` und `.key`, Test "Tastenleiste" (#78, T1). Die Eingabe läuft über die normale Tastatur, der ASCII-Ersatz bleibt. Ersetzt die Tasten in L9 und L15 | bestätigt (Nutzer: "Überall weg") | 2026-12-06 |
| L29 | Hinweisleiste unter dem Ausgabefeld (`#hintWrap`) | Entfällt: Titel, Kurzfassung, "Mehr anzeigen", `#ctxNotes`, Merker `translit.hintopen`. Der Hinweis zur Schrift steht in der Seitenspalte (`#sideHint`), die Notizen in `#allNotes`; mobil steht die Seitenspalte nach der Eingabe. Ersetzt L19 und die Kurzfassung in L25 | bestätigt (Nutzer: "Diese Hinweisleiste soll auch weg"); Geltung mobil: Annahme | 2026-12-06 |

## Erledigte Punkte

Die früheren offenen Punkte 1 bis 7 sind entschieden: 1 in L7, 2 in L11, 3 in L13, 4 in L14, 5 in L15, 6 in L4, 7 in L22. Punkt 8 (Wirkung auf Tests und `core.js`) ist unten unter 2 und 3 beschrieben. Der spätere Punkt zur Höhe der rechten Spalte ist in L24 entschieden.

## Offene Punkte

1. Inhalt des Tabs "Optionen" kommt später.
2. Tests anpassen (nicht Teil dieses Commits): `tests/ui-smoke.test.js` (Breakpoint 1000 px und `allNotesBox`) und `tests/rules.test.js` (Test "Layout" mit `.info-grid` und `@media (min-width: 1000px)`).
3. `tests/ascii.test.js`: Sinken die Nicht-ASCII-Zahlen von `index.html`, `script.js`, `style.css` oder `core.js`, wird die Zahl in ALTLASTEN im selben Commit gesenkt. Neuer Code nur mit Codepoints.
4. `engine.js` und `worker.js` sind nicht gelesen.
5. Meilenstein: Version 1.8.4 erst anlegen mit mindestens zwei konkreten Issues; bisher nur #281.
6. Das mobile Layout soll später angepasst werden können (siehe L25).
7. Form der Lieferung der Änderungen an den Nutzer (L26) ist noch zu klären.
8. Tests anpassen (zu L28 und L29): Test "Tastenleiste" in `tests/ui-smoke.test.js` entfällt; Tests und Verweise zu `hintWrap`, `hintToggle` und `ctxNotes` prüfen; `README.md` Zeile 15 und der Satz in `index.html` Zeile 210 (Sonderzeichen) anpassen.
