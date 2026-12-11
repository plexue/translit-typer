# Russisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #461 (Teil von #386). Branch: `docs-urs-gruppe-15`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `ru` in `src/00-cyrillic-basis.js` (Blob `fca4251`), Basis `mk` (Grundtabelle `CORE`).
- Tasten: `c` → ц, `g` → г, `h` → х, `i` → и, `j` → й, `y` → ы, `x` → кс, `w` → в, `zh` → ж, `kh` → х, `ch` → ч, `sh` → ш, `shch`/`sch` → щ, `yo`/`jo` → ё, `yu`/`ju` → ю, `ya`/`ja` → я, `eh` → э, `'` → ь, `"` → ъ, `ye`/`je` → е, `yje`/`yye` → ые.
- Eine Taste `ts` kommt in der Tabelle nicht vor; ц entsteht nur über `c`.
- Die Jotierungs- und Akzentregeln (#313, #306, `docs/urs-1.8.5/akzent-jotiert.md`, `docs/urs-1.8.4/akzent-slawisch.md`) und der Code dazu (`src/41-context.js`, `src/42-slawisch-akzent.js`) sind nicht gelesen. Sie gelten über diese Liste hinaus.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 33 Buchstaben laut Wikipedia (en), Russian alphabet. Zeichenliste siehe `russisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `russisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Latein | Spalte Latein = "Common transliteration" der Quelle | Annahme | 2026-12-11 |
| E4 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Russian alphabet (Abschnitt Letters) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/00-cyrillic-basis.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Quelle nennt für viele Konsonanten harte und weiche Werte (zum Beispiel [b] oder [bʲ]); die Liste führt beide.
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `russisch-fragen.md`.
