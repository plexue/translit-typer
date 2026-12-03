# Favicon (1.8.4)

Issue: #204 (Favicon bearbeiten)

## Entscheidungen

- SVG-Favicon mit Hell/Dunkel-Anpassung über `prefers-color-scheme` innerhalb der SVG. Ein `.ico` bleibt als Rückfall.
  Status: bestätigt (Nutzer, 2026-12-03, "ja zu beidem").
- Das Favicon wird vom App-Icon getrennt und bekommt eine eigene, klein lesbare Version (etwa 32 px). Das App-Icon (`icons/icon-192.png`, `icons/icon-512.png`, `icons/icon-maskable-512.png`) bleibt in `manifest.webmanifest` und `sw.js` unverändert.
  Status: bestätigt (Nutzer, 2026-12-03, "ja zu beidem").

## Annahmen

- Dateinamen `favicon.svg` und `favicon.ico` im Wurzelverzeichnis.
  Status: Annahme (2026-12-03).
- Einbindung in `index.html`: `<link rel="icon" href="favicon.ico" sizes="any">`, danach `<link rel="icon" href="favicon.svg" type="image/svg+xml">` (Reihenfolge wie in der web.dev-Anleitung).
  Status: Annahme (2026-12-03).
- Das `apple-touch-icon` zeigt weiter auf `icons/icon-192.png`.
  Status: Annahme (2026-12-03).
- `sw.js` nimmt die neuen Dateien in `APP_FILES` auf, und `VERSION` steigt, damit der Cache erneuert wird.
  Status: Annahme (2026-12-03).

## Offen

- Motiv und Farben des Favicons.
- Zusammenhang mit der Idee "Favicon pro Alphabet" (steht in `TODO.md`).

## Quelle

- web.dev: Adaptives Favicon erstellen, https://web.dev/articles/building/an-adaptive-favicon?hl=de
