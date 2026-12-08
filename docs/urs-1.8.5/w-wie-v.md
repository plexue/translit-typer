# W bei Russisch und Ukrainisch wie v (1.8.5)

Stand: 2026-12-07. Status: W1 bis W3 bestätigt. Issue: #317 (Meilenstein 1.8.5).
Auftrag des Nutzers (2026-12-07): Titel des Issues „W in Russisch und Ukrainisch wie v behandeln“.
Antworten des Nutzers (2026-12-07): `w` ergibt `в` wie `v`: „Ja“. Reichweite: „Einzelner Buchstabe“. Akzent: „Nein. Es ist ein Konsonant.“ Eigene Datei für die Entscheidung: „Passt.“
Gelesen am 2026-12-07 (vollständig): `src/00-cyrillic-basis.js` (Blob `aeba6ef3`), `tests/akzent-jotiert.test.js` (Blob `5b717876`), `tests/_helpers.js` (Blob `8dd62097`), `CHANGES.md` (Blob `af96efae`), `docs/urs-1.8.5/akzent-jotiert.md` (Blob `1109dd26`), `docs/urs-1.8.5/varianten.md` (Blob `2c0738ca`). Ausschnitt: `engine.js` (Blob `d16d9a9c`, abgeschnitten). Nicht gelesen: `src/41-context.js`, `tests/golden.json`, die Hinweistexte in `index.html`.

## Ist-Stand

- Bei `ru` und `uk` gibt es keinen Schlüssel `w`. Bei `be` ergibt `w` das `ў`.

## Entscheidungen

| Nr. | Regel | Status | Datum |
|-----|-------|--------|-------|
| W1 | `ru` und `uk`: `w` ergibt `в`, `W` ergibt `В`, wie `v` | bestätigt | 2026-12-07 |
| W2 | Nur der einzelne Buchstabe `w`; es entstehen keine neuen Mehrbuchstaben-Schlüssel | bestätigt | 2026-12-07 |
| W3 | Kein Akzent auf `в`, weil es ein Konsonant ist | bestätigt | 2026-12-07 |

## Offene Punkte

- Wirkung auf `tests/golden.json`, die Kontextregeln in `src/41-context.js` und die Hinweistexte: nicht geprüft; der lokale Lauf von `npm test` zeigt es.
- `engine.js` erzeugt der Nutzer lokal.
