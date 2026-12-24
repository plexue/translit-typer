# Ukrainisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #462 (Teil von #386). Branch: `docs-urs-gruppe-15`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `uk` in `src/00-cyrillic-basis.js` (Blob `fca4251`), Basis `mk` (Grundtabelle `CORE`).
- Tasten: `c` → ц, `h` → г, `g` → ґ, `i` → і, `y` → и, `j` → й, `x` → кс, `w` → в, `zh` → ж, `kh` → х, `ch` → ч, `sh` → ш, `shch`/`sch` → щ, `ye`/`ie` → є, `yi`/`ji` → ї, `yu`/`ju` → ю, `ya`/`ja` → я, `'` → ь, `''` → ’ (U+2019).
- `yo`/`jo` und `eh` kommen nicht vor; eine Taste `ts` ebenfalls nicht.
- Die Jotierungs- und Akzentregeln (#313, #306, `docs/urs/akzent-slawisch/akzent-slawisch.md`) und der Code dazu sind nicht gelesen. Sie gelten über diese Liste hinaus.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 33 Buchstaben laut Wikipedia (en), Ukrainian alphabet. Zeichenliste siehe `ukrainisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `ukrainisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Latein | Spalte Latein = "Most common transliteration" der Quelle | Annahme | 2026-12-11 |
| E4 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Ukrainian alphabet (Abschnitte Alphabet, Letter names) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/00-cyrillic-basis.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Für Ж, З, Ш, Щ und Ь stehen in der gelesenen Quelle keine Werte (Ausschnitt abgeschnitten); IPA und Latein bleiben "-".
- Der Apostroph ist in der Quelle nicht als Buchstabe gezählt; die Eingabe `''` ergibt ’.
- Die IPA-Werte sind die Hauptwerte der Quelle; Nebenwerte (zum Beispiel für д, с, т) sind nicht übernommen.

## Offene Punkte

Siehe `ukrainisch-fragen.md`.
