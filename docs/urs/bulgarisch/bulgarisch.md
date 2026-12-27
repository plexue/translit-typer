# Bulgarisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #464 (Teil von #386). Branch: `docs-urs-gruppe-15`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.
Beispiele (Stand 2026-12-26, Entwurf): Die Einzelfälle stammen aus `docs/urs/akzent-slawisch/akzent-slawisch-zeichenliste.md` (Stand 2026-12-06); die Platzhalter-Regel steht dort und in HP-L10 (`docs/urs/hilfeseite/hilfeseite.md`).

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `bg` in `src/00-cyrillic-basis.js` (Blob `fca4251`), Basis `mk` (Grundtabelle `CORE`).
- Tasten: `c` → ц, `g` → г, `h` → х, `i` → и, `j` → й, `y` → ъ, `zh` → ж, `kh` → х, `ch` → ч, `sh` → ш, `sht`/`shch` → щ, `yu`/`ju` → ю, `ya`/`ja` → я, `'` → ь.
- Die Tasten `x`, `yo`, `eh` und `ts` kommen in der Tabelle nicht vor.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 30 Buchstaben laut Wikipedia (en), Bulgarian alphabet. Zeichenliste siehe `bulgarisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `bulgarisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Latein | Spalte Latein = offizielle Umschrift (Streamlined System) laut Quelle | Annahme | 2026-12-11 |
| E4 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Bulgarian alphabet (Abschnitt Detailed table) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/00-cyrillic-basis.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die IPA-Werte nennen laut Quelle auch Allophone (zum Beispiel б als /b/ oder /p/); die Liste führt alle.
- Die Quelle nennt abweichende Schreibvarianten bulgarischer Kleinbuchstaben (Б, Д, Г, И, П, Т, Ш); sie sind Thema von #272.
- Die Quelle nennt weitere Umschriftsysteme (ISO 9 und andere); sie sind nicht übernommen.
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Regeln

### Regeltyp 15 (Kontextfunktion)

Stand: 2026-12-24. Status: Entwurf (aus `src/42a-bulgarisch-jo.js` und `src/42-slawisch-akzent.js` gelesen, nicht ausgeführt). Aufbau nach HS-W19 (`docs/urs-allgemein/hilfe-und-schema.md`). Regeln: E33 in `docs/urs/akzent-vor-vokal/akzent-vor-vokal.md`; E15 und E17 in `docs/urs/akzent-slawisch/akzent-slawisch.md`.

Mengen (`sets`): `vokale` = а е и о у ъ ю я.

| Eingabe | Nr. | Bedingung (ODER) | Ausgabe |
|---|---|---|---|
| `jo`, `yo` | 1 | `letterBeforeExcept` = `vokale` | ьо |

Trifft kein Fall zu (Wortanfang, Vokal oder Nichtbuchstabe davor), gilt die kürzere Eingabe: `jo` ergibt й plus о, `yo` ergibt ъ plus о (E33). Ь und Й davor zählen als Konsonanten (Ist-Stand, in E33 offen). Steht kein Vokal der Menge vor `´` oder dem Backtick, bleibt das Zeichen lose.

Der Akzent vor dem Vokal (E32) entfällt (E34 in `docs/urs/akzent-vor-vokal/akzent-vor-vokal.md`, Entwurf, 2026-12-27): `´` und der Backtick vor einem Vokal bleiben lose Zeichen.

Akzentfälle (`´` und Akzentformen mit U+0301 oder U+0300): `docs/urs/akzent-slawisch/akzent-slawisch.md`, Abschnitt Regeln, `#### <Schema-Id>` (E35). Gleiche Schlüssel oder Mengennamen in beiden Dateien sind ein Fehler (E36).

## Beispiele

| Eingabe | Ausgabe | Quelle | Status |
|---|---|---|---|
| `ì` U+00EC, `Ì` U+00CC | `и`/`И` + U+0300 (getrennt, E6) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `ỳ` U+1EF3, `ý` U+00FD | `ъ` + U+0300 | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `yu` + `` ` `` oder `´` | `ю` + U+0300 (E26) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `ya` + `` ` `` oder `´` | `я` + U+0300 (E26) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `'` (`ь`) + `` ` `` oder `´` | Zeichen bleibt loses Zeichen (E26) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |

## Offene Punkte

Siehe `bulgarisch-fragen.md`.
