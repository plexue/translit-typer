# Mobil-Layout: Ausgabe bei offener Tastatur angeheftet (#302, #316)

Stand: 2026-12-12. Status: siehe Tabelle.

Bezug: Issue #302 "Mobil-Layout: Ausgabefeld bei geöffneter iPhone-Tastatur nicht sichtbar" (Meilenstein 1.8.5, gemerged in PR #304). Folge: Issue #316 "Mobil-Layout: Eingabefeld bei offener iPhone-Tastatur nicht im Bild" (Meilenstein 1.8.5). Verwandt: docs/urs/layout-desktop/layout-desktop.md, L25 und L23.

Folge zu #316: Issue #515 "Mobil-Layout: Ausgabe bei offener iPhone-Tastatur nicht im Bild (Folge zu #316)" (Meilenstein 1.8.5).

Folge: Issue #517 "Mobil-Layout: Ausgabetext überlagert bei offener Tastatur die Zeile mit der Zeichenzahl" (Meilenstein 1.8.5).

Auftrag des Nutzers (2026-12-06): Auf dem iPhone ist das Ausgabefeld bei offener Tastatur nicht zu sehen. Ohne Tastatur ist es sichtbar. Die Ausgabe soll oben angeheftet bleiben, und zwar nur, solange die Tastatur offen ist.

Auftrag des Nutzers (2026-12-07): Nach #304 bleibt die Ausgabe oben stehen, aber beim Tippen ins Eingabefeld springt die Seite von allein zur Tabelle des Eingabeschemas, und das Eingabefeld ist nicht zu sehen. Der Nutzer wählt Weg A (fester Rahmen). Die Steuerzeile soll bei offener Tastatur nichts zeigen.

Auftrag des Nutzers (2026-12-12): Nach #514 ist bei offener Tastatur nur das Eingabefenster zu sehen. Der Nutzer will nur den Bereich nutzen, der nicht von der Tastatur verdeckt wird, und Weg 2 mit `position: absolute` ausprobieren.

Auftrag des Nutzers (2026-12-12, nach Screenshot IMG_5470): Die Überlagerung im Ausgabeblock wird als Issue #517 geführt (Nutzer: "Ja, lege das Issue für die Überlagerung an").

## Ist-Stand

- Gelesen (2026-12-06): `script.js` (c920b42) und `style.css` (c158e23) vollständig, je aus mehreren Teilen (Lesewerkzeug und vom Nutzer eingefügte Auszüge, nicht gegen die Blobs abgeglichen); `tests/ui-smoke.test.js` (15d406c) und `docs/urs/layout-desktop/layout-desktop.md` (402cfe4) vollständig. Als Ausschnitt gelesen: `index.html` (c871fcc), bis `#allNotes`. Nicht gelesen: `engine.js`, `worker.js`, übrige Tests.
- Mobil (bis 760 px) ist `.card.desk` ein einspaltiges Grid mit den Bereichen out, live, ctl, in, side (`style.css`, Abschnitt "Desktop-Layout (#281)"). Die Ausgabe steht oben, die Eingabe darunter. Die Zeile "out" ist nur so hoch wie die Ausgabe; ein `position: sticky` am Grid-Item hätte darin keinen Raum zum Wandern.
- Mobile Mindesthöhen (`style.css`, v68): Ausgabe `clamp(9rem, 32vh, 22rem)`, Eingabe `clamp(5rem, 14vh, 9rem)`.
- Das Eingabefeld `#in` hat `autofocus`.
- Das Sprachmenü (`.lang-menu`) liegt im Kopf der Ausgabe und ist unter 641 px `position: fixed`.
- In `script.js` und `style.css` gibt es keinen Code für `visualViewport` und keinen Fokus- oder `resize`-Handler im Zusammenhang mit der Tastatur. `position: sticky` kommt nur bei `.sl-title` und `.info-notes` vor, nicht bei der Ausgabe.
- Vermutung, nicht geprüft: iOS scrollt beim Fokus zum Eingabefeld, und die Ausgabe wandert aus dem sichtbaren Bereich.
- Befund auf dem iPhone (Nutzer, 2026-12-07, Safari, Dunkelmodus, Screenshots IMG_5464 und IMG_5465): Der Code aus #304 ist aktiv, die Ausgabe bleibt oben angeheftet. Beim Tippen ins Eingabefeld springt die Seite von allein zur Tabelle des Eingabeschemas. Das Eingabefeld ist nicht zu sehen und erscheint beim Hochscrollen wieder. Im angehefteten Block überlagert der Text der Ausgabe die Zeile mit der Zeichenzahl und die Knöpfe K, A−, A+ und 100 %.
- Gelesen am 2026-12-07, nur als Ausschnitt: Suchtreffer in `style.css` (Ausgabe des Nutzers) zu `zone-out`, `zone-in`, `zone-side`, `panel-head`, `md-out`, `#out` und `textarea`. Nicht gelesen: die vollständigen Regeln dazu und die Media-Queries.
- Gelesen am 2026-12-12: `style.css` Zeilen 437 bis 517 (Blob 6fc45eef, Ausgabe des Nutzers), `script.js` Zeilen 983 bis 1012 (Blob ab5418af) und aus `index.html` nur die Zeilen mit `zone-` und `class="panel"`. Die Regeln in den Zeilen 484 und 500 (`min-height: 5rem`, `min-height: 8rem`) stehen in `@media (min-width: 761px)` und wirken auf dem iPhone nicht. Auf Mobil gelten `.panel textarea` (`clamp(10rem, 34vh, 22rem)`), `.panel.right textarea` (`clamp(6.5rem, 20vh, 13rem)`) und `.panel.left textarea` (`clamp(9rem, 28vh, 18rem)`), alle mit geringerer Spezifität als die Regel aus #304 (Zeile 512). Die Mindesthöhen unter "v68" stehen nicht in den gelesenen Zeilen. `.zone-out` und `.zone-in` tragen die Klassen `panel right` und `panel left`.
- Ursache der Überlagerung: nicht belegt. Vermutung: `.panel-head` (`min-height`, `flex-wrap: wrap`) schrumpft in einem Container mit `max-height`, und sein Inhalt ragt in die Ausgabe.
- Befund auf dem iPhone (Nutzer, 2026-12-12, nach #514): Nur das Eingabefenster ist zu sehen, die Ausgabe nicht. Gerät, iOS-Version, Safari oder PWA und Ausrichtung nicht gemeldet, kein Screenshot. Ursache nicht belegt.
- Befund auf dem iPhone (Nutzer, 2026-12-12, 15:49, Safari, privater Tab, Hellmodus, Screenshot IMG_5470): Bei offener Tastatur sind Ausgabe und Eingabe gleichzeitig zu sehen. Der Ausgabetext liegt über der Zeile mit Zielschrift und Zeichenzahl; die Knöpfe K, A−, A+ und 100 % sind nicht überlagert. Die Ausgabe zeigt nur eine Textzeile. Zwischen dem Rahmen und der Tastatur bleiben etwa 240 px frei (aus dem Screenshot geschätzt). Welche Fassung (#514 oder #516) der Screenshot zeigt, ist nicht belegt.
- Gelesen am 2026-12-12 (Ausgaben des Nutzers, Stand vor #516): `style.css` Zeilen 508 bis 521 und `script.js` Zeilen 983 bis 1012. Der Block setzt `flex: 0 0 auto` nur auf `.zone-out` und `.zone-in`; für `.panel-head` und die Kinder von `.zone-out` steht dort keine Regel.
- Befund auf dem iPhone (Nutzer, 2026-12-12, 16:35, Safari, privater Tab, Dunkelmodus, Screenshot IMG_5472): Bei offener Tastatur ist die Ausgabe zwei Zeilen hoch, ohne Kopfzeile; geschätzt etwa 26 % der sichtbaren Höhe. In `style.css` Zeilen 508 bis 521 hat `.zone-out` `flex: 0 0 auto` und nur `max-height`, das Textfeld nur `min-height: 3rem` (Issue #524). Ob die Seite den Stand nach #523 lief: nicht belegt.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|-----|-------|--------------|--------|-------|
| M1 | Verhalten der Ausgabe mobil | Die Ausgabe bleibt oben angeheftet | bestätigt (Nutzer: "Ausgabe bleibt oben angeheftet") | 2026-12-06 |
| M2 | Zeitpunkt | Nur, solange die Tastatur offen ist; ohne Tastatur bleibt das Layout aus L25 unverändert | bestätigt (Nutzer: "Nur bei Tastatur") | 2026-12-06 |
| M3 | Erkennung der Tastatur | Über die sichtbare Fläche des Viewports (visualViewport); Umsetzung offen | Annahme | 2026-12-06 |
| M4 | Höhe der angehefteten Ausgabe | Hochformat: feste Höhe von etwa 60 % der sichtbaren Höhe (`visualViewport.height`), mindestens etwa 4,5 rem, höchstens 18 rem. Die Ausgabe hat diese Höhe auch bei kurzem Text, der Inhalt scrollt im Feld. Querformat: feste Höhe von etwa 35 %, Kopfzeile der Ausgabe eingeklappt. Markdown-Vorschau: wie die Ausgabe, scrollt innen (offen, #524 Frage 2). Umsetzung mit `clamp()` als `height`, nicht als `max-height`. Werte sind eine Schätzung aus den Screenshots IMG_5470, IMG_5471 und IMG_5472 und auf dem iPhone zu prüfen (offener Punkt 1 und 3). Zuvor Höchsthöhe etwa 60 % (#521), davor etwa 45 % (#519), davor etwa 30 %; die Höchsthöhe griff auf dem iPhone nicht (IMG_5472, #524) | Entwurf (Nutzer: "feste höhe") | 2026-12-12 |
| M5 | Umsetzung des Anheftens | Weg A, fester Rahmen: Bei offener Tastatur ist `.card.desk` eine Spalte in der Höhe der sichtbaren Fläche (`position: fixed`, `top: var(--vv-top)`, `height: var(--vv-h)`). Oben die Ausgabe (Höhe nach M4), darunter die Eingabe, die den Rest füllt. Die Seitenspalte `.zone-side` (Eingabeschema und Hinweise) ist ausgeblendet. Die Seite scrollt nicht. Ersetzt `position: sticky` aus #304; M1 und M2 gelten im Verhalten weiter | bestätigt (Nutzer: "Nimm Weg A") | 2026-12-07 |
| M6 | Steuerzeile bei offener Tastatur | Ausgeblendet (`.zone-ctl`): Markdown-Schalter, Beispiel, Leeren und Text kopieren sind erst nach dem Schließen der Tastatur erreichbar | bestätigt (Nutzer: "nichts") | 2026-12-07 |
| M7 | Hinweis zu nicht umgewandelten Wörtern (`#liveHint`) bei offener Tastatur | Ausgeblendet, wie die Steuerzeile | Annahme | 2026-12-07 |
| M8 | Beispiele (`.zone-in .examples`) bei offener Tastatur | Ausgeblendet, wie die Steuerzeile | Annahme | 2026-12-12 |
| M9 | Verankerung des Rahmens (Versuch) | Statt `position: fixed` mit `top: var(--vv-top)` aus M5 sitzt der Rahmen mit `position: absolute` und `top: var(--vv-doc-top)`. `--vv-doc-top` ist `window.pageYOffset` plus `visualViewport.offsetTop` und wird bei `resize` und `scroll` von `visualViewport` sowie bei `scroll` am Fenster neu gesetzt. Höhe weiter `--vv-h`, der Body scrollt nicht. Aufbau und Inhalt des Rahmens bleiben wie in M5. Gilt als Versuch, bis der iPhone-Test das Gegenteil zeigt | Annahme (Nutzer: "Lass uns Weg 2 mit position absolute ausprobieren") | 2026-12-12 |
| M10 | Kopfzeile der Ausgabe im Hochformat bei offener Tastatur | Wie im Querformat (M4) eingeklappt: `.zone-out .panel-head` (Zielschrift-Knopf, Zeichenzahl, Schriftgrößenleiste) ist ausgeblendet, die Ausgabe zeigt nur den Text (Höhe nach M4). Zielschrift-Wechsel, Schriftgröße und Zeichenzahl sind erst nach dem Schließen der Tastatur erreichbar. Erwartung, nicht geprüft: Die Überlagerung aus #517 entfällt damit | bestätigt (Nutzer: "Einklappen wie im Querformat wählen") | 2026-12-12 |

## Offene Punkte

1. Höchsthöhe des angehefteten Bereichs (Anteil der sichtbaren Höhe), auch bei mehrzeiliger Eingabe und im Markdown-Modus.
2. Verhalten der Schriftgrößenleiste und der Kopfzeile der Ausgabe im angehefteten Zustand.
3. Test auf dem iPhone (Safari und als PWA, Hoch- und Querformat); Android und andere Browser nicht getestet.
4. Wirkung von `autofocus` auf iOS (öffnet sich die Tastatur beim Laden?).
5. `index.html` ab `#allNotes` nicht gelesen; `script.js` und `style.css` sind gelesen.
6. Tests: `tests/ui-smoke.test.js` gelesen. Der Test-Kontext hat kein `visualViewport`, der neue Block bricht dort vor jedem Zugriff ab (aus dem Quelltext abgeleitet, nicht ausgeführt). Neuer Test: `tests/mobil-ausgabe.test.js`. Nicht-ASCII-Regel für neuen Code in `.js` und `.css` beachten.
7. Sprachmenü unter 641 px (`position: fixed`) bei offener Tastatur und angehefteter Ausgabe prüfen.
8. Reicht die Höhe im Querformat im festen Rahmen (M4: Kopfzeile der Ausgabe eingeklappt)?
9. Scrollt iOS trotz festem Rahmen den Layout-Viewport, und stimmt dann `top: var(--vv-top)`? Nur auf dem iPhone prüfbar.
10. Überlagerung im Ausgabeblock: Ursache klären (Regeln von `.zone-out`, `.panel-head` und `#out` vollständig lesen, Media-Queries prüfen).
11. Ohne Steuerzeile ist "Text kopieren" bei offener Tastatur nicht erreichbar (Folge von M6).
12. Messwerte bei offener Tastatur: `innerHeight`, `visualViewport.height`, `visualViewport.offsetTop` und `top` des Rahmens (Issue #515).
13. Hat ein Vorfahre von `.card.desk` eine `position`, die `absolute` verfälscht? `index.html` nur teilweise gelesen.
14. Kopfzeile der Ausgabe im Hochformat bei offener Tastatur: entschieden, siehe M10 (#517).
15. Freier Streifen von etwa 240 px zwischen Rahmen und Tastatur: Messfehler bei `--vv-h` oder Safari-Leiste? Ursache nicht belegt (#517).
16. Ohne Kopfzeile ist der Wechsel der Zielschrift bei offener Tastatur nicht erreichbar (Folge von M10, wie Punkt 11).
17. Reicht die Eingabe bei einer festen Ausgabehöhe von 60 % (Eingabe etwa 40 %) auf kleinen iPhones? (#524)
