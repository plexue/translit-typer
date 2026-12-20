# Favicon (1.8.4)

Issue: #204 (Favicon bearbeiten)

## Entscheidungen

- SVG-Favicon mit Hell/Dunkel-Anpassung über `prefers-color-scheme` innerhalb der SVG. Ein `.ico` bleibt als Rückfall.
  Status: bestätigt (Nutzer, 2026-12-03, "ja zu beidem").
- Das Favicon wird vom App-Icon getrennt und bekommt eine eigene, klein lesbare Version (etwa 32 px). Das App-Icon (`icons/icon-192.png`, `icons/icon-512.png`, `icons/icon-maskable-512.png`) bleibt in `manifest.webmanifest` und `sw.js` unverändert.
  Status: ersetzt am 2026-12-03 durch die Entscheidung "Icon ersetzt alle Icons" weiter unten (vorher: bestätigt, Nutzer, 2026-12-03, "ja zu beidem").
- Farbschema wie die Akzentfarbe der App. Hell: Hintergrund `#14432a`, Zeichen `#faf7f2`. Dunkel: Hintergrund `#6fcf9b`, Zeichen `#15120e`. Die Werte entsprechen `--green` und `--bg` in `style.css`.
  Status: ersetzt am 2026-12-20 durch den folgenden Eintrag (vorher: bestätigt, Nutzer, 2026-12-03, "Das Grün passt. es gefällt mir" und "Das Farbschema bleibt").
- Farbschema nach E74 (`docs/urs/editor/editor.md`): Hell: Hintergrund `#b5532a`, Zeichen `#faf7f2`. Dunkel: Hintergrund `#e08a5f`, Zeichen `#15120e`. Die Werte entsprechen `--green` in `style.css` nach E73. Die App-Icons tragen die helle Variante; das ersetzt auch den Hintergrund `#14432a` im Eintrag „Icon ersetzt alle Icons“.
  Status: Entwurf (Nutzer, 2026-12-20, "Option B"; Werte Annahme).
- Zeichen im Favicon ist das georgische მ (Mari, U+10DB).
  Status: bestätigt (Nutzer, 2026-12-03, "Mari sieht cool aus").
- Icon ersetzt alle Icons: Das Mari-Icon ersetzt auch `icons/icon-192.png`, `icons/icon-512.png` und `icons/icon-maskable-512.png`. Die App-Icons tragen nur die helle Variante (Hintergrund `#14432a`, Zeichen `#faf7f2`), da ein App-Icon keine Dunkelvariante hat.
  Status: bestätigt (Nutzer, 2026-12-03, "Das Icon soll alle icons ersetzen").
- Die `.jpg`-Dateien in `icons/` (`icon-192.jpg`, `icon-512.jpg`, `icon-maskable-512.jpg`) werden entfernt.
  Status: bestätigt (Nutzer, 2026-12-03, "2 entfernen").
- Es kommt ein eigenes `apple-touch-icon` ohne transparente Ecken (180 x 180 px, Datei `icons/apple-touch-icon.png`); `index.html` zeigt darauf statt auf `icons/icon-192.png`.
  Status: bestätigt (Nutzer, 2026-12-03, "3 ja").

## Annahmen

- Dateinamen `favicon.svg` und `favicon.ico` im Wurzelverzeichnis.
  Status: Annahme (2026-12-03).
- Einbindung in `index.html`: `<link rel="icon" href="favicon.ico" sizes="any">`, danach `<link rel="icon" href="favicon.svg" type="image/svg+xml">` (Reihenfolge wie in der web.dev-Anleitung).
  Status: Annahme (2026-12-03).
- Das `apple-touch-icon` zeigt weiter auf `icons/icon-192.png`.
  Status: ersetzt am 2026-12-03 durch die Entscheidung zu `icons/apple-touch-icon.png` (vorher: Annahme, 2026-12-03).
- `sw.js` nimmt die neuen Dateien in `APP_FILES` auf, und `VERSION` steigt, damit der Cache erneuert wird.
  Status: Annahme (2026-12-03).
- Form: abgerundetes Quadrat (viewBox 32, Radius 7), das Zeichen steht als Pfad in der SVG (Kontur des Glyphen aus DejaVu Sans Bold, auf etwa 17 von 32 Einheiten skaliert), nicht als Text.
  Status: Annahme (2026-12-03).
- Die Farben stammen aus `style.css`, nicht aus den Pixeln von `icons/icon-192.png` (nicht gelesen).
  Status: Annahme (2026-12-03).
- `icon-192.png` und `icon-512.png` behalten das abgerundete Quadrat mit transparenten Ecken. `icon-maskable-512.png` und `icons/apple-touch-icon.png` haben den Hintergrund bis zum Rand; das Zeichen steht dort auf 72 % (maskable) bzw. 86 % (apple-touch-icon) der Größe. Die Werte sind Schätzungen für die sichere Zone.
  Status: Annahme (2026-12-03).

## Offen

- Zusammenhang mit der Idee "Favicon pro Alphabet" (steht in `TODO.md`).
- Lizenzhinweis zu DejaVu Sans (Herkunft der Zeichenkontur): Die Lizenz verlangt den Hinweis in Kopien der Schriftdateien; für die einzelne Kontur in einer SVG nicht geprüft. Die SVG trägt einen Herkunftskommentar.
- Lesbarkeit bei 16 px im Browser prüfen; bei Bedarf Zeichen größer ansetzen oder Kontur selbst nachzeichnen.
- Die SVG folgt `prefers-color-scheme` des Systems, nicht dem Theme-Schalter der App (`data-theme`). Bei abweichender Wahl passt das Favicon nicht zur Oberfläche.
- Verweise auf die `.jpg`-Dateien: Die Codesuche nach `.jpg` im Repository liefert 0 Treffer; `README.md`, `NOTICE.md`, `CHANGES.md` und Tests sind darauf nicht einzeln geprüft. `CHANGES-archiv.md` nennt nur die `.png`-Dateien.

## Quelle

- web.dev: Adaptives Favicon erstellen, https://web.dev/articles/building/an-adaptive-favicon?hl=de
