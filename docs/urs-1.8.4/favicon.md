# Favicon (1.8.4)

Issue: #204 (Favicon bearbeiten)

## Entscheidungen

- SVG-Favicon mit Hell/Dunkel-Anpassung über `prefers-color-scheme` innerhalb der SVG. Ein `.ico` bleibt als Rückfall.
  Status: bestätigt (Nutzer, 2026-12-03, "ja zu beidem").
- Das Favicon wird vom App-Icon getrennt und bekommt eine eigene, klein lesbare Version (etwa 32 px). Das App-Icon (`icons/icon-192.png`, `icons/icon-512.png`, `icons/icon-maskable-512.png`) bleibt in `manifest.webmanifest` und `sw.js` unverändert.
  Status: bestätigt (Nutzer, 2026-12-03, "ja zu beidem").
- Farbschema wie die Akzentfarbe der App. Hell: Hintergrund `#14432a`, Zeichen `#faf7f2`. Dunkel: Hintergrund `#6fcf9b`, Zeichen `#15120e`. Die Werte entsprechen `--green` und `--bg` in `style.css`.
  Status: bestätigt (Nutzer, 2026-12-03, "Das Grün passt. es gefällt mir" und "Das Farbschema bleibt").
- Zeichen im Favicon ist das georgische მ (Mari, U+10DB).
  Status: bestätigt (Nutzer, 2026-12-03, "Mari sieht cool aus").

## Annahmen

- Dateinamen `favicon.svg` und `favicon.ico` im Wurzelverzeichnis.
  Status: Annahme (2026-12-03).
- Einbindung in `index.html`: `<link rel="icon" href="favicon.ico" sizes="any">`, danach `<link rel="icon" href="favicon.svg" type="image/svg+xml">` (Reihenfolge wie in der web.dev-Anleitung).
  Status: Annahme (2026-12-03).
- Das `apple-touch-icon` zeigt weiter auf `icons/icon-192.png`.
  Status: Annahme (2026-12-03).
- `sw.js` nimmt die neuen Dateien in `APP_FILES` auf, und `VERSION` steigt, damit der Cache erneuert wird.
  Status: Annahme (2026-12-03).
- Form: abgerundetes Quadrat (viewBox 32, Radius 7), das Zeichen steht als Pfad in der SVG (Kontur des Glyphen aus DejaVu Sans Bold, auf etwa 17 von 32 Einheiten skaliert), nicht als Text.
  Status: Annahme (2026-12-03).
- Die Farben stammen aus `style.css`, nicht aus den Pixeln von `icons/icon-192.png` (nicht gelesen).
  Status: Annahme (2026-12-03).

## Offen

- Zusammenhang mit der Idee "Favicon pro Alphabet" (steht in `TODO.md`).
- Lizenzhinweis zu DejaVu Sans (Herkunft der Zeichenkontur); `NOTICE.md` ist nicht gelesen.
- Lesbarkeit bei 16 px im Browser prüfen; bei Bedarf Zeichen größer ansetzen oder Kontur selbst nachzeichnen.
- Die SVG folgt `prefers-color-scheme` des Systems, nicht dem Theme-Schalter der App (`data-theme`). Bei abweichender Wahl passt das Favicon nicht zur Oberfläche.

## Quelle

- web.dev: Adaptives Favicon erstellen, https://web.dev/articles/building/an-adaptive-favicon?hl=de
