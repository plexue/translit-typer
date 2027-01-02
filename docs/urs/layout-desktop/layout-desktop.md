# Desktop-Layout (#281)

Stand: 2027-01-02. Status: siehe Tabelle.

Bezug: Issue #281.

## Ist-Stand

- Die Layoutanforderungen stehen im Abschnitt „Entscheidungen“; es gilt jeweils der dort angegebene Status.
- Für den Editor sind zusätzlich die Entscheidungen in `docs/urs/editor/editor.md` zu berücksichtigen. Das frühere Zwei-Felder-Layout darf nicht ungeprüft auf den Editor übertragen werden.
- Sonderzeichen-Tasten entfallen nach L28. Für die Hinweisleiste gilt L29; dessen mobile Geltung ist weiterhin als Annahme dokumentiert.
- Ein erneuter Abgleich des aktuellen Codes sowie neue Test- oder Buildläufe sind durch diese Dokumentationsbereinigung nicht belegt.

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
| L9 | Unteres Drittel | Steuerzeile (Harakat falls vorhanden, Varianten, Markdown-Schalter, Kopieren, Beispiel, Leeren), darunter Eingabefeld | bestätigt (Nutzer: "Passt"); Sonderzeichen-Tasten ersetzt durch L28 | 2026-12-06 |
| L10 | Breite | Das Desktop-Layout gilt ab 761 px; darunter bleibt das bisherige Layout | bestätigt (Nutzer: "Das passt so") | 2026-12-06 |
| L11 | Verteilung der Zeichen | Spaltenweise auf die Paare (wie `splitColumns`) | bestätigt | 2026-12-06 |
| L12 | Anzahl der Paare | Am Desktop immer zwei Paare "Zeichen / Code". `ruleColumnsFor` und sein Test bleiben unverändert; die Schwellen 560 und 980 px gelten mobil | bestätigt | 2026-12-06 |
| L13 | Link "Eingabeschema" im Live-Hinweis | Öffnet am Desktop den Tab; mobil bleibt das bisherige Verhalten | bestätigt | 2026-12-06 |
| L14 | Markdown | Optionen und Schalter in der Steuerzeile; die Vorschau belegt den Ausgabebereich | bestätigt | 2026-12-06 |
| L15 | Sprachen, Beispiel, Leeren | "Sprachen" als Dropdown über dem Eingabefeld; das Overlay klappt nach oben über das Ausgabefeld. "Beispiel" und "Leeren" in der Steuerzeile | bestätigt; Sonderzeichentasten ersetzt durch L28 | 2026-12-06 |
| L16 | Kopfzeilen | Die Kopfzeile der Seite bleibt unverändert. K-Schalter und Schriftgrößenleiste stehen in der Kopfzeile des Ausgabefelds neben "Zielschrift" | bestätigt | 2026-12-06 |
| L17 | Bezeichnung, Zähler, Kopieren | "Eingabe (Latein)" und `inInfo` in der Leiste über dem Eingabefeld; `outInfo` in der Kopfzeile des Ausgabefelds; "Text/Markdown kopieren" und "HTML kopieren" in der Steuerzeile | bestätigt | 2026-12-06 |
| L18 | Live-Hinweis "n Wörter nicht umgewandelt" | Eigene Zeile direkt unter dem Ausgabefeld, nur bei Bedarf | bestätigt | 2026-12-06 |
| L19 | Hinweis unter den Feldern (`#hintWrap`) | Für die Hinweisleiste gilt L29. | bestätigt; ersetzt durch L29 | 2026-12-06 |
| L20 | Tabellenleiste | Kompakt: Filter, Zähler und "Alle n anzeigen" in einer Zeile; der Einleitungssatz entfällt | bestätigt | 2026-12-06 |
| L21 | Breite der Tab-Spalte | Mindestens 400 px; die Hinweise stehen unter der Tabelle, ab etwa 1800 px daneben | bestätigt | 2026-12-06 |
| L22 | `.info-grid` | Entfällt ab 761 px; mobil bleibt es | bestätigt | 2026-12-06 |
| L23 | Umsetzung des Layouts | Neues HTML-Gerüst mit CSS-Raster: Beide Layouts (ab 761 px und darunter) entstehen nur per CSS, ohne Verschieben der Elemente per JS. Das mobile Layout entsteht im selben Gerüst (siehe L25) und kann später getrennt angepasst werden. Vor dem PR Test im Browser (mobil und Desktop) | bestätigt (Nutzer: "Schreibe den Doku-Commit für Variante b") | 2026-12-06 |
| L24 | Höhe der rechten Spalte | Die rechte Spalte geht über die ganze Höhe der Karte; Steuerzeile und Eingabe liegen nur unter dem Ausgabefeld (etwa 2/3 der Breite) | bestätigt (Nutzer: "Lass die Spalte über die ganze Höhe gehen") | 2026-12-06 |
| L25 | Mobile Anordnung (unter 761 px) | Einspaltiges Raster im selben Gerüst. Reihenfolge: Ausgabe, Live-Hinweis, Steuerzeile (Markdown, Kopieren, Beispiel, Leeren, Optionen), Eingabe mit "Sprachen", Seitenspalte (Eingabeschema, Hinweise). Für den Entfall der Kurzfassung der Hinweise gilt L29; die mobile Geltung ist dort als Annahme dokumentiert. Gegenüber dem bisherigen Layout stehen die Schalter nicht mehr in den Fußzeilen der Felder. Der Umschaltpunkt 761 px aus L10 bleibt | bestätigt (Nutzer: "1. a"); Kurzfassung der Hinweise ersetzt durch L29 | 2026-12-06 |
| L26 | Umsetzung der Dateien | Die Änderungen an `index.html`, `style.css`, `script.js` und den Tests schreibt der Nutzer lokal; Perplexity liefert die Änderungen und prüft den Stand auf dem Branch | bestätigt (Nutzer: "das mache ich lokal") | 2026-12-06 |
| L27 | Box "Bedienung und Hinweise" (`#allNotesBox`) | Startet am Desktop und mobil eingeklappt. Der Block in `script.js`, der sie ab 1000 px öffnet, entfällt | bestätigt (Nutzer: "Eingeklappt starten", "l27 ja") | 2026-12-06 |
| L28 | Sonderzeichen-Tasten (`#keys`) | Entfallen überall (Desktop und mobil): Leiste, Code in `script.js`, CSS `.keys` und `.key`, Test "Tastenleiste" (#78, T1). Die Eingabe läuft über die normale Tastatur, der ASCII-Ersatz bleibt. Ersetzt die Tasten in L9 und L15 | bestätigt (Nutzer: "Überall weg") | 2026-12-06 |
| L29 | Hinweisleiste unter dem Ausgabefeld (`#hintWrap`) | Entfällt: Titel, Kurzfassung, "Mehr anzeigen", `#ctxNotes`, Merker `translit.hintopen`. Der Hinweis zur Schrift steht in der Seitenspalte (`#sideHint`), die Notizen in `#allNotes`; mobil steht die Seitenspalte nach der Eingabe. Ersetzt L19 und die Kurzfassung in L25 | bestätigt (Nutzer: "Diese Hinweisleiste soll auch weg"); Geltung mobil: Annahme | 2026-12-06 |

## Offene Punkte

- Inhalt des Tabs "Optionen" kommt später (L4).
- Abgleich der Layouttests mit L23, L27, L28 und L29: `tests/ui-smoke.test.js` und `tests/rules.test.js`, insbesondere Breakpoints, `allNotesBox`, `.info-grid`, die entfernte Tastenleiste und die Hinweisleiste. Ob weitere Anpassungen erforderlich sind, ist nicht geprüft.
- Verweise auf die entfernten Bedienelemente in `README.md` und `index.html` sowie auf `hintWrap`, `hintToggle` und `ctxNotes` abgleichen. Ein aktueller Nachweis ihrer vollständigen Bereinigung liegt hier nicht vor.
