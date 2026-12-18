# Swanisch (Mchedruli)

Stand: 2026-12-18. Status: Entwurf. Issue: #198. Meilenstein: 1.8.8.

Schema-Id: `sva` (Datei `src/32a-kartvelian.js`, Blob `81835fe2`).
Verwandte Themen: `docs/urs/georgisch/georgisch.md` (`ka`), `docs/urs/mingrelisch/mingrelisch.md` (`xmf`).

## Ist-Stand

Gelesen am 2026-12-18: `src/32a-kartvelian.js`, `src/00b-kartvelian-armenian.js`.

- `sva` ist die Zuordnung von `xmf` (also `ka` plus `y` → ჲ, `ə` → ჷ, `ʔ` oder `ɔ` → ჸ, gleiche `upper`-Tabelle) plus:
  - `f` → ჶ, `qh` → ჴ, `ē` → ჱ, `w` → უ mit U+0302.
  - Umlaut- und Längenzeichen: ä, ö, ü, ā, ī, ō, ū, ǟ, ȫ, ǖ.
  - ASCII-Ersatz: `_` steht für Länge, `~` für Umlaut (zum Beispiel `a_`, `o~`).

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| S1 | Welche Sprachen gehören zum Thema Georgisch? | Siehe G1 in `docs/urs/georgisch/georgisch.md`: Swanisch gehört dazu. | bestätigt (Nutzer) | 2026-12-18 |
| S2 | Aufbau? | Siehe G2 in `docs/urs/georgisch/georgisch.md`: eigenes Thema mit eigener Zeichenliste und Hilfeseite (Option A). | bestätigt (Nutzer, Option A) | 2026-12-18 |

## Hinweise

- `sva` erbt die `upper`-Tabelle von `ka`. Folgt die URS G3 (keine Großbuchstaben für Ejektive), gilt das auch hier. Das ist eine Annahme und noch nicht entschieden.

## Offene Punkte

- Zeichenliste mit neun Spalten (ZL-Z10).
- Quellen nach ZL-B12 (Wikipedia, Omniglot, Erstquellen, eurphon.info, languages.fandom.com) nicht gelesen.
- Beispiele nach ZL-B11 (echte Swanisch-Wörter) fehlen.
