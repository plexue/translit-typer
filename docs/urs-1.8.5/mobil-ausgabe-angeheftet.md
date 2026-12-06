# Mobil-Layout: Ausgabe bei offener Tastatur angeheftet (#302)

Stand: 2026-12-06. Status: siehe Tabelle.

Bezug: Issue #302 "Mobil-Layout: Ausgabefeld bei geöffneter iPhone-Tastatur nicht sichtbar" (Meilenstein 1.8.5). Verwandt: docs/urs-1.8.4/layout-desktop.md, L25 und L23.

Auftrag des Nutzers (2026-12-06): Auf dem iPhone ist das Ausgabefeld bei offener Tastatur nicht zu sehen. Ohne Tastatur ist es sichtbar. Die Ausgabe soll oben angeheftet bleiben, und zwar nur, solange die Tastatur offen ist.

## Ist-Stand

- Gelesen (2026-12-06): `script.js` (c920b42) und `style.css` (c158e23) vollständig, je aus mehreren Teilen (Lesewerkzeug und vom Nutzer eingefügte Auszüge, nicht gegen die Blobs abgeglichen); `tests/ui-smoke.test.js` (15d406c) und `docs/urs-1.8.4/layout-desktop.md` (402cfe4) vollständig. Als Ausschnitt gelesen: `index.html` (c871fcc), bis `#allNotes`. Nicht gelesen: `engine.js`, `worker.js`, übrige Tests.
- Mobil (bis 760 px) ist `.card.desk` ein einspaltiges Grid mit den Bereichen out, live, ctl, in, side (`style.css`, Abschnitt "Desktop-Layout (#281)"). Die Ausgabe steht oben, die Eingabe darunter. Die Zeile "out" ist nur so hoch wie die Ausgabe; ein `position: sticky` am Grid-Item hätte darin keinen Raum zum Wandern.
- Mobile Mindesthöhen (`style.css`, v68): Ausgabe `clamp(9rem, 32vh, 22rem)`, Eingabe `clamp(5rem, 14vh, 9rem)`.
- Das Eingabefeld `#in` hat `autofocus`.
- Das Sprachmenü (`.lang-menu`) liegt im Kopf der Ausgabe und ist unter 641 px `position: fixed`.
- In `script.js` und `style.css` gibt es keinen Code für `visualViewport` und keinen Fokus- oder `resize`-Handler im Zusammenhang mit der Tastatur. `position: sticky` kommt nur bei `.sl-title` und `.info-notes` vor, nicht bei der Ausgabe.
- Vermutung, nicht geprüft: iOS scrollt beim Fokus zum Eingabefeld, und die Ausgabe wandert aus dem sichtbaren Bereich.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|-----|-------|--------------|--------|-------|
| M1 | Verhalten der Ausgabe mobil | Die Ausgabe bleibt oben angeheftet | bestätigt (Nutzer: "Ausgabe bleibt oben angeheftet") | 2026-12-06 |
| M2 | Zeitpunkt | Nur, solange die Tastatur offen ist; ohne Tastatur bleibt das Layout aus L25 unverändert | bestätigt (Nutzer: "Nur bei Tastatur") | 2026-12-06 |
| M3 | Erkennung der Tastatur | Über die sichtbare Fläche des Viewports (visualViewport); Umsetzung offen | Annahme | 2026-12-06 |
| M4 | Höchsthöhe der angehefteten Ausgabe | Hochformat: etwa 30 % der sichtbaren Höhe (`visualViewport.height`), mindestens etwa 4,5 rem, Inhalt scrollt im Feld. Querformat: etwa 35 %, Kopfzeile der Ausgabe eingeklappt. Markdown-Vorschau: gleiche Grenze, scrollt innen. Umsetzung mit `clamp()`. Werte sind eine Schätzung aus einem Screenshot und auf dem iPhone zu prüfen (offener Punkt 1 und 3) | Entwurf | 2026-12-06 |

## Offene Punkte

1. Höchsthöhe des angehefteten Bereichs (Anteil der sichtbaren Höhe), auch bei mehrzeiliger Eingabe und im Markdown-Modus.
2. Verhalten der Schriftgrößenleiste und der Kopfzeile der Ausgabe im angehefteten Zustand.
3. Test auf dem iPhone (Safari und als PWA, Hoch- und Querformat); Android und andere Browser nicht getestet.
4. Wirkung von `autofocus` auf iOS (öffnet sich die Tastatur beim Laden?).
5. `index.html` ab `#allNotes` nicht gelesen; `script.js` und `style.css` sind gelesen.
6. Tests: `tests/ui-smoke.test.js` gelesen. Der Test-Kontext hat kein `visualViewport`, der neue Block bricht dort vor jedem Zugriff ab (aus dem Quelltext abgeleitet, nicht ausgeführt). Neuer Test: `tests/mobil-ausgabe.test.js`. Nicht-ASCII-Regel für neuen Code in `.js` und `.css` beachten.
7. Sprachmenü unter 641 px (`position: fixed`) bei offener Tastatur und angehefteter Ausgabe prüfen.
