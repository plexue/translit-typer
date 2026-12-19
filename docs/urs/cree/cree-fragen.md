# Cree: Fragen

Stand: 2026-12-19. Status: Entwurf. Issue: #676. Thema: `docs/urs/cree/cree.md`.

Quelle der Beispiele: Omniglot, Cree Syllabics (https://omniglot.com/writing/cree.htm, abgerufen 2026-12-19, Ausschnitt; Seite zuletzt geändert 2024-10-17). Die Ausgaben des Schemas sind nach `src/05-syllabic.js` von Hand berechnet (Annahme), in der App nicht geprüft.

| Nr. | Frage | Optionen | Status | Datum |
|---|---|---|---|---|
| CR-F1 | Welche Zeichen erzeugt das Schema für w-Silben, `kw` und `sh`? | A: wie heute. B: nach Omniglot (Einzelzeichen ᐎ, ᑾ, ᔑ). C: nur `sh` ergänzen. | offen | 2026-12-19 |
| CR-F2 | Welcher Dialekt ist die Grundlage? | Plains (Standardschreibung mit `e`, `ê`); Swampy; eine andere Form; Varianten-Schalter nach ZL-B9. | offen | 2026-12-19 |
| CR-F3 | Wird der Punkt am Satzende zu ᙮? | A: bleibt `.`. B: Punkt vor Leerzeichen oder am Ende wird ᙮ (wie bei Ge'ez). | offen | 2026-12-19 |

## Beispiele zu CR-F1 (Eingabe, Ergebnis)

| Fall | Eingabe | A (heute) | B (Omniglot) | C |
|---|---|---|---|---|
| w-Silbe, echtes Wort (Omniglot) | `tipēnimitisowinik` | ᑎᐯᓂᒥᑎᓱᐏᓂᐠ | ᑎᐯᓂᒥᑎᓱᐎᓂᐠ | wie A |
| `kw`, echtes Wort (Omniglot) | `pēyakwan` | ᐯᔭᑲᐧᐣ | ᐯᔭᑾᐣ | wie A |
| `sh`, echtes Wort (Omniglot) | `ishi` | ᐃᐢᐦᐃ | ᐃᔑ | ᐃᔑ |

## Beispiele zu CR-F3

| Eingabe | A (heute) | B |
|---|---|---|
| `minikowisiwina.` (Omniglot, Artikel 1) | ᒥᓂᑯᐏᓯᐏᓇ. | ᒥᓂᑯᐏᓯᐏᓇ᙮ |
