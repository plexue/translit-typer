# Russisch (Kyrillisch), Entscheidungen

Stand: 2026-12-26 (Ist-Stand nach Code, PR #839; Einträge unverändert). Status: Entwurf. Issue: #461 (Teil von #386). Branch: `code-russisch-jotierung` (PR #839).
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Code auf code-russisch-jotierung, Commit eae2b7b)

- Schema `ru` in `src/00-cyrillic-basis.js` (Blob `a5deb37`), Basis `mk` (Grundtabelle `CORE`).
- Tasten: `c` → ц, `g` → г, `h` → х, `i` → и, `j` → й, `y` → ы, `x` → кс, `w` → в, `zh` → ж, `kh` → х, `ch` → ч, `sh` → ш, `shch` → щ, `yy` → ый, `yo`/`jo` → ё, `yu`/`ju` → ю, `ya`/`ja` → я, `eh` → э, `'` → ь, `"` → ъ, `ye`/`je` → е am Wortanfang, nach Vokal, ь oder ъ, sonst ье (J2), `e` → э am Wortanfang und nach Vokal, sonst е, `yje`/`yye` → ые, `ia`/`io`/`iu`/`ie` → я/ё/ю/е am Wortanfang, nach Vokal, ь oder ъ, sonst иа/ио/иу/ие (J11), `j` → ь nach Konsonant, sonst й (E8); U+201C und U+201D werden zu `"` (E10).
- Eine Taste `ts` kommt in der Tabelle nicht vor; ц entsteht nur über `c`.
- Die Jotierungs- und Akzentregeln (#313, #306, `docs/urs/akzent-slawisch/akzent-slawisch.md`) und der Code dazu (`src/41-context.js` Blob `540b656`, `src/42-slawisch-akzent.js` Blob `7ed62e2`, `src/49-generic.js` Blob `f002dd4`) sind gelesen. Sie gelten über diese Liste hinaus. Tests: 6 neue Tests in `tests/russisch.test.js` bestanden (Lauf des Nutzers vom 2026-12-26 auf `code-russisch-jotierung`); Volllauf vor dem letzten Commit: 546 Tests, 543 bestanden, 3 fehlgeschlagen (ALTLASTEN `engine.js`, danach behoben; Hilfeseiten und `thaa`, beide nicht aus #461).

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 33 Buchstaben laut Wikipedia (en), Russian alphabet. Zeichenliste siehe `russisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `russisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Latein | Spalte Latein = "Common transliteration" der Quelle | Annahme | 2026-12-11 |
| E4 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |
| E5 | i als Jotierungsersatz | `ia`, `io`, `iu` ergeben я, ё, ю am Wortanfang, nach Vokal, nach ь und nach ъ, wie `ya`/`yo`/`yu` und `ja`/`jo`/`ju`. Sonst bleiben sie getrennt: иа, ио, иу. Beispiele: iolka = ёлка, iug = юг, moia = моя, soiuz = союз, sem'ia = семья, ob"iom = объём. | Entwurf (Nutzer, Option A) | 2026-12-26 |
| E6 | ie | `ie` ergibt е am Wortanfang, nach Vokal, nach ь und nach ъ, sonst ие. ье entsteht weiter über `ye`/`je` (J2). Beispiele: iest' = есть, uchenie = учение, ob"javlenie = объявление. | Entwurf (Nutzer, Option A) | 2026-12-26 |
| E7 | и + Vokal | Soll am Wortanfang oder nach Vokal и vor а, о, у, е stehen, trennt der Trenner nach ER-T2: `i+a` ergibt иа (keine neue Regel). | Entwurf (Nutzer, Option A) | 2026-12-26 |
| E8 | j nach Konsonant | `j` ergibt ь, wenn unmittelbar davor ein Konsonantbuchstabe steht (б в г д ж з к л м н п р с т ф х ц ч ш щ). Sonst, also am Wortanfang, nach Vokal, nach ь oder nach ъ, ergibt `j` й. Die Schlüssel `ja`, `jo`, `ju`, `je` bleiben unberührt, und `ji` nach Konsonant ergibt ьи. Beispiele: denj = день, rublj = рубль, vorobji = воробьи, semjja = семья (erstes `j` = ь, dann `ja` = я), moj = мой. | Entwurf (Nutzer, Option A) | 2026-12-26 |
| E9 | Apostroph-Normalisierung | Die Normalisierung von U+2019 (’), U+2018 (‘), U+02BB und U+02BC zu `'` liegt in `convertGeneric` (`src/49-generic.js`) und gilt schon heute für alle generischen Schemata, nicht nur für `ru`. `'` ergibt bei `ru` ь. Beispiele: pal’to = пальто, pis‘mo = письмо. | Entwurf (Nutzer, Option B; Ist-Stand aus dem Code gelesen) | 2026-12-26 |
| E10 | Anführungszeichen-Normalisierung | U+201D (”) und U+201C (“) werden bei der Eingabe zu `"` normalisiert, global für alle generischen Schemata in `convertGeneric` (`src/49-generic.js`), wie bei E9. `"` ergibt bei `ru` ъ. Beispiele: s”yezd = съезд, pod”ezd = подъезд. Folge: Typografische Anführungszeichen werden in allen generischen Schemata zu `"`. Die Wirkung auf andere Schemata ist nicht geprüft. | Entwurf (Nutzer, Option B) | 2026-12-26 |
| E11 | yy | `yy` ergibt ый (direkte Zuordnung). Beispiele: solov'inyy = соловьиный, krasnyy = красный. Die vorhandenen Schlüssel `yje`/`yye` (ые) bleiben unberührt; ы + й entsteht über `yj`. Ob `yy` vor einem Vokal oder bei Großschreibung (`YY`, `Yy`) einen Konflikt mit anderen Schlüsseln hat, ist nicht geprüft. `myv` und `mdf` kopieren die Tabelle von `ru` (`src/32-cyrillic-kartvelian.js`) und übernehmen `yy` (Option B). | Entwurf (Nutzer, Option A) | 2026-12-26 |
| E12 | щ | `щ` entsteht nur über `shch`. Der Schlüssel `sch` entfällt. Beispiele: schast'e = счастье (`s` = с, `ch` = ч), shchuka = щука. Das Schema `ru` hat `sch` noch (Ist-Stand). `myv` und `mdf` kopieren die Tabelle von `ru` und verlieren `sch` ebenfalls (Option B). | Entwurf (Nutzer) | 2026-12-26 |
| E13 | Akzentierte Vokale | Akzentierte Vokale stehen nicht einzeln in der Zeichenliste und nicht einzeln in der Tabelle der Seite, sondern als eine Sammelregel mit drei Beispielen: `´` (U+00B4) nach einem Vokal ergibt U+0301 (kombinierender Akut). Beispiele: `a´` = а́, `o´` = о́, `ja´` = я́. Die Regel steht in `akzent-slawisch.md` (E19, E30, J2, J10), nicht gelesen. Wo die Sammelregel auf der Hilfeseite steht, ist nicht gelesen. | Entwurf (Nutzer) | 2026-12-26 |
| E14 | x | `x` ergibt кс und bleibt so. Х entsteht nur über `kh` und `h`. Beispiel: maxsim = максим. | Entwurf (Nutzer, Option A) | 2026-12-26 |
| E15 | ts | `ts` bekommt keine Taste. ц entsteht nur über `c`. | Entwurf (Nutzer, Option B) | 2026-12-26 |
| E16 | e | `e` bleibt: э am Wortanfang und nach Vokal, sonst е. э sonst nur über `eh`. | Entwurf (Nutzer, Option A) | 2026-12-26 |
| E17 | Jotierung und Akzent | Die Regeln bleiben in `docs/urs/akzent-slawisch/akzent-slawisch.md`; `russisch.md` verlinkt nur darauf. | Entwurf (Nutzer, Option A) | 2026-12-26 |
| E18 | yje, yye | `yje` und `yye` ergeben ые. Die Schlüssel stehen nicht in der Quelle, sondern nur im Ist-Stand des Schemas. Sie bleiben und werden im Abschnitt Hinweise beschrieben. | Entwurf (Nutzer, Option A) | 2026-12-26 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Russian alphabet (Abschnitt Letters) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/00-cyrillic-basis.js` (Blob `a5deb37`) | vollständig |
| `src/41-context.js` (Blob `540b656`) | vollständig |
| `src/42-slawisch-akzent.js` (Blob `7ed62e2`) | vollständig |
| `src/49-generic.js` (Blob `f002dd4`) | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Quelle nennt für viele Konsonanten harte und weiche Werte (zum Beispiel [b] oder [bʲ]); die Liste führt beide.
- Beispiele fehlen, bis Quellen dafür gelesen sind.
- `yje` und `yye` ergeben ые (E18). Ein Beispiel fehlt, bis eine Quelle dafür gelesen ist.

## Regeln

### Regeltyp 15 (Kontextfunktion)

Stand: 2026-12-24. Status: Entwurf (aus `src/41-context.js`, `src/42-slawisch-akzent.js` und `src/49-generic.js` gelesen, nicht ausgeführt). Aufbau nach HS-W19 (`docs/urs-allgemein/hilfe-und-schema.md`). Regeln: E19, E30, J2 und J10 in `docs/urs/akzent-slawisch/akzent-slawisch.md`.

Mengen (`sets`): `vokale` = а е ё и о у ы э ю я.

Mengen (`sets`), Ergänzung E8 (Entwurf): `konsonanten` = б в г д ж з к л м н п р с т ф х ц ч ш щ.

Tabelle (`table`): Die Fälle gelten in der Reihenfolge der Zeilen, der erste zutreffende gewinnt. Trifft kein Fall zu, gilt die kürzere Eingabe.

| Eingabe | Nr. | Bedingung (ODER) | Ausgabe |
|---|---|---|---|
| `e` | 1 | `wordStart`; `vowelBefore` | э |
| `e` | 2 | (immer) | е |
| `ye`, `je` | 1 | `wordStart`; `vowelBefore`; `charBefore` = ь; `charBefore` = ъ | е |
| `ye`, `je` | 2 | (immer) | ье |
| `ie` | 1 | `wordStart`; `vowelBefore`; `charBefore` = ь; `charBefore` = ъ | е |
| `ie` | 2 | (immer) | ие |
| `ia` | 1 | `wordStart`; `vowelBefore`; `charBefore` = ь; `charBefore` = ъ | я |
| `ia` | 2 | (immer) | иа |
| `io` | 1 | `wordStart`; `vowelBefore`; `charBefore` = ь; `charBefore` = ъ | ё |
| `io` | 2 | (immer) | ио |
| `iu` | 1 | `wordStart`; `vowelBefore`; `charBefore` = ь; `charBefore` = ъ | ю |
| `iu` | 2 | (immer) | иу |
| `j` | 1 | `charBefore` = `konsonanten` | ь |
| `j` | 2 | (immer) | й |
| `´` (U+00B4) | 1 | `vowelBefore` = `vokale` | U+0301 |
| `jé`, `yé` (U+00E9) | 1 | `wordStart`; `vowelBefore`; `charBefore` = ь; `charBefore` = ъ | е + U+0301 |
| `jé`, `yé` (U+00E9) | 2 | (immer) | ье + U+0301 |

Hinweise: `vowelBefore` ohne Menge gilt für die globale Vokalmenge (`VOWELS` in `src/41-context.js`). Nach U+0301 gilt `wordStart`, darum ergibt `y´e` ы + U+0301 + э (E30). ь und ъ werden ohne Umwandlung in Kleinbuchstaben geprüft (Code, nicht ausgeführt). `tt`, `myv` und `mdf` erben `e`, `ye` und `je` von der alten Funktion, aber weder `´` noch `jé` und `yé`. Nicht Teil von Regeltyp 15: die direkten Zuordnungen `á`, `é`, `í`, `ó`, `ú`, `ý`, `eh` sowie `ja´`, `ju´`, `jo´` (Tabelle).

## Beispiele

Stand: 2026-12-26 (Entwurf). Die Einzelfälle stammen aus `docs/urs/akzent-slawisch/akzent-slawisch-zeichenliste.md` (Stand 2026-12-06); die Platzhalter-Regel steht dort und in HP-L10 (`docs/urs/hilfeseite/hilfeseite.md`). Nicht übernommen, weil überholt durch E5, E6 und E8: `ia`, `iu`, `io`, `ie` getrennt (J5) und `ji´`, `jí` (J3).

| Eingabe | Ausgabe | Quelle | Status |
|---|---|---|---|
| `eh´` | `э` + U+0301 | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `y´e` | `ы` + U+0301, dann `э` (E30) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `ja´`, `já` | `я` + U+0301 (J1) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `ju´`, `jú` | `ю` + U+0301 (J1) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `je´`, `jé` | `е` + U+0301 am Wortanfang, nach Vokal, `ь`, `ъ`; sonst `ье` mit U+0301 auf `е` (J2) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `ya´`, `yu´`, `ye´`, `yá`, `yú`, `yé` | wie `ja`, `ju`, `je` (J4) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `jó`, `yó`, `jo´`, `yo´` | `ё` + U+0301 (J10) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `j+o`, `j\o` | `й` + `о` (J6) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| Nichtvokal + `´` | `´` bleibt loses Zeichen | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |

## Offene Punkte

Siehe `russisch-fragen.md`.
