# Belarussisch (Kyrillisch), Entscheidungen

Stand: 2026-12-27 (E5 bis E11 neu). Status: Entwurf. Issue: #463 (Teil von #386). Branch: `docs-belarussisch-norm`.
Bestätigt (Nutzer, 2026-12-27): E5 bis E11. Die übrigen Einträge sind Entwurf oder Annahme.
Beispiele (Stand 2026-12-26, Entwurf): Die Einzelfälle stammen aus `docs/urs/akzent-slawisch/akzent-slawisch-zeichenliste.md` (Stand 2026-12-06); die Platzhalter-Regel steht dort und in HP-L10 (`docs/urs/hilfeseite/hilfeseite.md`).

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `be` in `src/00-cyrillic-basis.js` (Blob `fca4251`), Basis `mk` (Grundtabelle `CORE`).
- Tasten: `c` → ц, `h` → г, `g` → ґ, `i` → і, `j` → й, `y` → ы, `w`/`ŭ` → ў, `zh` → ж, `kh` → х, `ch` → ч, `sh` → ш, `dz` → дз, `dzh` → дж, `yo`/`jo`/`io` → ё, `yu`/`ju`/`iu` → ю, `ya`/`ja`/`ia` → я, `eh` → э, `ie` → е, `ye`/`je` → е am Wortanfang, nach Vokal, ь oder ъ, sonst ье, `e` → э, `yje`/`yye` → ые, `'` → ь, `''` → ’ (U+2019).
- Die Tasten `shch`, `sch` und `ts` kommen in der Tabelle nicht vor.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 32 Buchstaben laut Wikipedia (en), Belarusian alphabet, dazu der Apostroph ’. Zeichenliste siehe `belarussisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `belarussisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Latein | Die Quelle nennt in der gelesenen Tabelle keine Umschrift; Latein bleibt "-" | Annahme | 2026-12-11 |
| E4 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |
| E5 | Norm | Maßgeblich ist die amtliche Orthographie nach dem Gesetz "Über die Regeln der belarussischen Orthographie und Zeichensetzung" vom 23.07.2008 (in Kraft seit 01.09.2010). Die Taraškievica ist nicht Teil dieses Schemas. | bestätigt (Nutzer, Option A, 2026-12-27) | 2026-12-27 |
| E6 | ґ | `g` ergibt weiter ґ. ґ gehört nicht zu den 32 Buchstaben der amtlichen Orthographie und bleibt als Zusatzzeichen im Schema, wie der Apostroph ’ (E1). | bestätigt (Nutzer, 2026-12-27) | 2026-12-27 |
| E7 | x | `x` ergibt кс. х entsteht nur über `kh`. Vergleich: ru E14, uk E13. | bestätigt (Nutzer, Option A, 2026-12-27) | 2026-12-27 |
| E8 | shch, sch | `shch` und `sch` bekommen keine Taste, weil щ nicht zu den 32 Buchstaben der Quelle gehört. | bestätigt (Nutzer, Option A, 2026-12-27) | 2026-12-27 |
| E9 | ts | `ts` bekommt keine Taste. ц entsteht nur über `c`. Vergleich: ru E15, uk E14. | bestätigt (Nutzer, Option A, 2026-12-27) | 2026-12-27 |
| E10 | dz, dzh | `dz` ergibt дз und `dzh` ergibt дж als eigene Tasten (Digraphen, keine Buchstaben). | bestätigt (Nutzer, Option A, 2026-12-27) | 2026-12-27 |
| E11 | Apostroph | `''` ergibt ’ (U+2019). Ein getipptes ’ wird nach ru E9 zu `'` normalisiert und ergibt ь (Code gelesen, nicht ausgeführt). Die Taste `"` ist nicht belegt. | bestätigt (Nutzer, Option A, 2026-12-27) | 2026-12-27 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Belarusian alphabet (Abschnitt Letters) | Ausschnitt |
| Правілы беларускай арфаграфіі і пунктуацыі (2008), Zusammenfassungen (be.wikipedia.org, pravilna.by) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/00-cyrillic-basis.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Quelle führt Belarussisch seit 1918 mit 32 Buchstaben und nennt zusätzlich ein lateinisches und ein arabisches Alphabet; beide sind nicht übernommen.
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Regeln

### Regeltyp 15 (Kontextfunktion)

Stand: 2026-12-24. Status: Entwurf (aus `src/41-context.js`, `src/42-slawisch-akzent.js` und `src/49-generic.js` gelesen, nicht ausgeführt). Aufbau nach HS-W19 (`docs/urs-allgemein/hilfe-und-schema.md`). Regeln: E22 und E30 in `docs/urs/akzent-slawisch/akzent-slawisch.md`.

Tabelle (`table`): Die Fälle gelten in der Reihenfolge der Zeilen, der erste zutreffende gewinnt. Trifft kein Fall zu, gilt die kürzere Eingabe.

| Eingabe | Nr. | Bedingung (ODER) | Ausgabe |
|---|---|---|---|
| `e` | 1 | (immer) | э |
| `ye`, `je` | 1 | `wordStart`; `vowelBefore`; `charBefore` = ь; `charBefore` = ъ | е |
| `ye`, `je` | 2 | (immer) | ье |

Hinweise: `vowelBefore` ohne Menge gilt für die globale Vokalmenge (`VOWELS` in `src/41-context.js`). `ie` ist keine Kontextfunktion und ergibt immer е (Tabelle). `ié`, `jé`, `yé`, `iá` bis `yó` sind direkte Zuordnungen der Tabelle, keine Kontextfunktion; sie ergeben е, я, ю, ё plus U+0301 ohne Bedingung (E22). ь und ъ werden ohne Umwandlung in Kleinbuchstaben geprüft (Code, nicht ausgeführt). Nach U+0301 gilt `wordStart` (E30: `y´e` ergibt hier ы + U+0301 + э, weil `e` immer э ergibt).

Akzentfälle (`´` und Akzentformen mit U+0301 oder U+0300): `docs/urs/akzent-slawisch/akzent-slawisch.md`, Abschnitt Regeln, `#### <Schema-Id>` (E35). Gleiche Schlüssel oder Mengennamen in beiden Dateien sind ein Fehler (E36).

## Beispiele

| Eingabe | Ausgabe | Quelle | Status |
|---|---|---|---|
| `é` | `э` + U+0301 (anders als `ru`) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `ié`, `jé`, `yé` | `е` + U+0301, ohne Bedingung | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `iá`, `já`, `yá`, `ia´`, `ja´`, `ya´` | `я` + U+0301 | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `iú`, `jú`, `yú`, `iu´`, `ju´`, `yu´` | `ю` + U+0301 | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `ió`, `jó`, `yó`, `io´`, `jo´`, `yo´` | `ё` + U+0301 | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `ie´` | `е` + U+0301 | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `ye´`, `je´` | `е` + U+0301 am Wortanfang, nach Vokal, `ь`, `ъ`; sonst `ье`, U+0301 auf `е` (ruYe) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt (Nutzer, Option A, 2026-12-24) |
| `eh´` | `э` + U+0301 | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `yje´`, `yye´` | `ые`, Akut auf `е` (E24) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `y´je`, `ýje` | `ы` + U+0301, dann `е` (E24) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `y´e` | `ы` + U+0301, dann `э` (E30) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `i´o` | `і` + U+0301, dann `о` (E24) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `ў` (`w`, `ŭ`) + `´`; Nichtvokal (auch `ь`, `’`) + `´` | `´` bleibt loses Zeichen | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |

## Offene Punkte

Siehe `belarussisch-fragen.md`.
