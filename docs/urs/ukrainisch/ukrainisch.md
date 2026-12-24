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

## Regeln

### Regeltyp 15 (Kontextfunktion)

Stand: 2026-12-24. Status: Entwurf (aus `src/42-slawisch-akzent.js` und `src/49-generic.js` gelesen, nicht ausgeführt). Aufbau nach HS-W19 (`docs/urs-allgemein/hilfe-und-schema.md`). Regeln: E15, E16, E21, J8 und J10 in `docs/urs/akzent-slawisch/akzent-slawisch.md`.

Mengen (`sets`): `vokale` = а е є и і ї о у ю я.

Tabelle (`table`): Die Fälle gelten in der Reihenfolge der Zeilen, der erste zutreffende gewinnt. Trifft kein Fall zu, gilt die kürzere Eingabe.

| Eingabe | Nr. | Bedingung (ODER) | Ausgabe |
|---|---|---|---|
| `´` (U+00B4) | 1 | `vowelBefore` = `vokale` | U+0301 |
| `jo`, `yo` | 1 | `wordStart`; `vowelBefore` = `vokale` | йо |
| `jo`, `yo` | 2 | `charBefore` = ь | о |
| `jo`, `yo` | 3 | `letterBeforeExcept` = й ъ | ьо |
| `jo`, `yo` | 4 | (immer) | йо |
| `jó`, `yó` (U+00F3) | 1 | `wordStart`; `vowelBefore` = `vokale` | йо + U+0301 |
| `jó`, `yó` (U+00F3) | 2 | `charBefore` = ь | о + U+0301 |
| `jó`, `yó` (U+00F3) | 3 | `letterBeforeExcept` = й ъ | ьо + U+0301 |
| `jó`, `yó` (U+00F3) | 4 | (immer) | йо + U+0301 |

Hinweise: Bei `jo´` und `yo´` setzt die Zeile `´` den Akzent hinter das о (J10). Ein Buchstabe davor, der kein Vokal, kein ь, й und ъ ist, ergibt ьо (J8). Vor allem Übrigen, auch nach Nichtbuchstaben, ergibt Fall 4 йо; J8 nennt dieses Verhalten als offen, der Code liefert es. Groß- und Kleinschreibung beim Zeichen davor ist gleich.

## Offene Punkte

Siehe `ukrainisch-fragen.md`.
