# Tibetisch, Entscheidungen

Stand: 2026-12-19. Status: Entwurf. Issue: #648. Branch: `docs-tibetisch-puffereinheit`.
Diese Datei hält nur fest, was der Editor-Prototyp (#648) an Tibetisch betrifft.
Zeichenliste und Zuordnung sind nicht erhoben.

## Ist-Stand (nur aus `docs/urs/editor/editor.md`, Blob bb6e2a42)

- Schema `bo`, Konverter `tibetan`, Code in `src/26-tibetan.js` (für diese Datei nicht gelesen).
- Tibetisch belegt `_` und `#` (editor.md, E17, E18).

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| T1 | Puffereinheit | `silbe` (Leerzeichen als Tsheg, `/` als Shad); Quelle: editor.md E16 | bestätigt (Nutzer, F4 Option B) | 2026-12-19 |
| T2 | Offenes Leerzeichen | Ein Leerzeichen am Puffer-Ende bleibt offen und wird zum Tsheg, wenn ein Buchstabe folgt; sonst bleibt es ein Leerzeichen; Quelle: editor.md E28 (1) | Annahme (Prototyp, Desktop getestet) | 2026-12-19 |
| T3 | Überschrift `# ` | Die Überschrift gewinnt; das Zeichen ༅ tippt man als `@#` (༄༅) oder mit `\#`; Quelle: editor.md E17 | bestätigt (Nutzer, F5 Option A) | 2026-12-19 |

## Hinweise

- Mehrfach-Leerzeichen sind nicht festgelegt (editor.md, E28 (3)).
- Android, iOS und die iOS-Tastatur außer der Standardtastatur sind nicht getestet (#650).

## Offene Punkte

Zeichenliste, Zuordnung und Beispiele sind nicht erhoben.
