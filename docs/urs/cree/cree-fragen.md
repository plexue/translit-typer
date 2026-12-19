# Cree: Fragen

Stand: 2026-12-19. Status: Entwurf. Issue: #676. Thema: `docs/urs/cree/cree.md`.

Quelle der Beispiele: Omniglot, Cree Syllabics (https://omniglot.com/writing/cree.htm, abgerufen 2026-12-19, Ausschnitt; Seite zuletzt geändert 2024-10-17); Wikipedia, Western Cree syllabics (https://en.wikipedia.org/wiki/Western_Cree_syllabics, abgerufen 2026-12-19, Ausschnitt). Die Ausgaben des Schemas sind nach `src/05-syllabic.js` von Hand berechnet (Annahme), in der App nicht geprüft.

| Nr. | Frage | Optionen | Status | Datum |
|---|---|---|---|---|
| CR-F1 | Welche Zeichen erzeugt das Schema für w-Silben, `kw` und `sh`? | A: wie heute. B: nach Omniglot (Einzelzeichen ᐎ, ᑾ, ᔑ). C: nur `sh` ergänzen. | offen | 2026-12-19 |
| CR-F2 | Welcher Dialekt ist die Grundlage? | Plains (Standardschreibung mit `e`, `ê`); Swampy; eine andere Form; Varianten-Schalter nach ZL-B9. | offen | 2026-12-19 |
| CR-F3 | Wird der Punkt am Satzende zu ᙮? | A: bleibt `.`. B: Punkt vor Leerzeichen oder am Ende wird ᙮ (wie bei Ge'ez). | offen | 2026-12-19 |
| CR-F4 | Welches Zeichen steht für finales y? | A: ᐩ wie heute. B: ᕀ (WP-Tabelle, Maskwacis-Tabelle). C: ᐝ (WP nennt es als Variante). | offen | 2026-12-19 |

## Beispiele zu CR-F1 (Eingabe, Ergebnis)

| Fall | Eingabe | A (heute) | B (Omniglot) | C |
|---|---|---|---|---|
| w-Silbe, echtes Wort (Omniglot) | `tipēnimitisowinik` | ᑎᐯᓂᒥᑎᓱᐏᓂᐠ | ᑎᐯᓂᒥᑎᓱᐎᓂᐠ | wie A |
| `kw`, echtes Wort (Omniglot) | `pēyakwan` | ᐯᔭᑲᐧᐣ | ᐯᔭᑾᐣ | wie A |
| `sh`, echtes Wort (Omniglot) | `ishi` | ᐃᐢᐦᐃ | ᐃᔑ | ᐃᔑ |

Belege (WP, 2026-12-19): Die Tabelle der Western Cree syllabics hat für wi das Zeichen ᐏ (A), nicht ᐎ. Dieselbe Quelle nennt Einzelzeichen für w nach Konsonant (zum Beispiel ᐽ für pwi), und ihr Beispieltext schreibt kwâ und twê mit je einem Zeichen (ᒁ in pîkiskwâtikot, ᑘ in itwêyit); das spricht beim `kw` für B.

## Beispiele zu CR-F3

| Eingabe | A (heute) | B |
|---|---|---|
| `minikowisiwina.` (Omniglot, Artikel 1) | ᒥᓂᑯᐏᓯᐏᓇ. | ᒥᓂᑯᐏᓯᐏᓇ᙮ |

Beleg (WP, 2026-12-19): Western-Cree-Schreiber nutzen ᙮ am Satzende, damit es nicht mit dem w-Punkt verwechselt wird.

## Beispiele zu CR-F4

| Eingabe | A (heute) | B | C |
|---|---|---|---|
| `nipiy` (Wasser; ALA) | ᓂᐱᐩ | ᓂᐱᕀ | ᓂᐱᐝ |
