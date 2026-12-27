# Belarussisch (Kyrillisch), Entscheidungen

Stand: 2026-12-27 (E17 und E18 neu). Status: Entwurf. Issue: #463 (Teil von #386). Branch: `docs-belarussisch-norm`.
Bestätigt (Nutzer, 2026-12-27): E5 bis E12 und E14 bis E16. E13 ist Entwurf (Nutzer, Option A, zum Test, 2026-12-27). E17 und E18 sind Entwurf (Nutzer, Option A, 2026-12-27). Die übrigen Einträge sind Entwurf oder Annahme.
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
| E12 | j, ь | `j` ergibt ь, wenn unmittelbar davor з, л, н, с oder ц steht (§ 18.1), sonst й. ь vor я, ю, е, ё entsteht über `j` plus `ya`, `yo`, `yu`, `ye` oder `j` plus `ja`, `jo`, `ju`, `je`. Die Schlüssel `ja`, `jo`, `ju`, `je` bleiben eigene Schlüssel. Beispiele: dzienj = дзень, kanjyon = каньён, razjyanski = разьянскі. | bestätigt (Nutzer, Option A, 2026-12-27) | 2026-12-27 |
| E13 | Apostroph-Automatik | ’ steht vor я, ю, ё, е, wenn davor ein Auslöser (E15) im Kontext von E14 und E16 steht. Betroffen sind nur die Formen `ya`, `ja`, `yu`, `ju`, `yo`, `jo`, `ye`, `je`. `ia`, `iu`, `io`, `ie` ergeben immer я, ю, ё, е ohne ’ (Weichheit des Konsonanten). Beispiele: miasa = мяса, dzieviac' = дзевяць, Bietkhovien = Бетховен. і löst nichts aus; vor і steht ’ nur über `''`. Ein Trenner (`+` oder `\`) zwischen Konsonant und Vokalbuchstabe verhindert die Automatik. ў ist kein Auslöser. Grund der Einschränkung: Der Apostroph steht nur bei getrennter Aussprache (§ 19.4); das ergibt sich nicht aus den Buchstaben (Сям’я gegen мяса). | Entwurf (Nutzer, Option A, zum Test, 2026-12-27); ersetzt die bestätigte Fassung (Option B) mit allen Formen | 2026-12-27 |
| E14 | Kontext davor | Vor dem Auslöser steht ein Vokalbuchstabe (а е ё і о у ы э ю я), р oder der Wortanfang. E16 schränkt den Wortanfang ein. | bestätigt (Nutzer, Option A, 2026-12-27) | 2026-12-27 |
| E15 | Auslöser | б в м п ф р г к х д т (§ 19.4). | bestätigt (Nutzer, Option B, 2026-12-27) | 2026-12-27 |
| E16 | Wortanfang | Am Wortanfang lösen nur б в м п ф р aus. г к х д т brauchen davor einen Vokalbuchstaben oder р. Д’еп und Х’юстан brauchen am Wortanfang `''`. | bestätigt (Nutzer, Option A, 2026-12-27) | 2026-12-27 |
| E17 | ў statt ъ bei ye, je | In der Bedingung der Zeile `ye`/`je` Nr. 3 entfällt `charBefore` = ъ, weil die Zeichenliste kein ъ führt. Neu steht `charBefore` = ў. Nach ў steht kein ’ (§ 19.5); `ye` und `je` ergeben dort е. Beispiel: abawjecca = абаўецца. | Entwurf (Nutzer, Option A, 2026-12-27) | 2026-12-27 |
| E18 | ж, ш, ч als Auslöser | ж, ш und ч gehören zu den Auslösern und ergänzen E15 (Beleg: Аж’е, Буш’е, Ч’япа in § 19.4). Kontext wie bei г к х д т (E16): Vokalbuchstabe oder р davor, nicht am Wortanfang. Folge: `dzh` löst ebenfalls aus, weil die Ausgabe auf ж endet (kein Beleg für дж plus Jotvokal). Beispiele: Azhje = Аж’е, Bushje = Буш’е. Ч’япа braucht am Wortanfang `''`. | Entwurf (Nutzer, Option A, 2026-12-27) | 2026-12-27 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Belarusian alphabet (Abschnitt Letters) | Ausschnitt |
| Правілы беларускай арфаграфіі і пунктуацыі (2008), Zusammenfassungen (be.wikipedia.org, pravilna.by) | Ausschnitt |
| Правілы 2008 (pravilna.by), § 2 und § 3, § 18 und § 19, § 20 und § 21 | vollständig |
| Правілы 2008 (pravilna.by), § 1, § 4 bis § 17, § 22 ff. | nicht gelesen |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/00-cyrillic-basis.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Quelle führt Belarussisch seit 1918 mit 32 Buchstaben und nennt zusätzlich ein lateinisches und ein arabisches Alphabet; beide sind nicht übernommen.
- Beispiele: siehe Abschnitt Beispiele. Die Ausgaben der Zeilen vom 2026-12-27 sind aus den Entwurfsregeln abgeleitet und nicht mit der Engine berechnet.
- Nicht geregelt: Akzentformen (`yá`, `ya´`, `yé`, `yo´` und weitere) lösen die Apostroph-Automatik nicht aus.
- Zurückgestellt: ь gegen ’ nach н und з (каньён gegen ін’екцыя); Präfixfälle brauchen `''`. Der Rückfall auf ье nach л, с, ц, дз, н, з folgt § 19.1 und § 19.2.

## Regeln

### Regeltyp 15 (Kontextfunktion)

Stand: 2026-12-24. Status: Entwurf (aus `src/41-context.js`, `src/42-slawisch-akzent.js` und `src/49-generic.js` gelesen, nicht ausgeführt). Aufbau nach HS-W19 (`docs/urs-allgemein/hilfe-und-schema.md`). Regeln: E22 und E30 in `docs/urs/akzent-slawisch/akzent-slawisch.md`.
Änderung 2026-12-27 (Entwurf): Die Zeilen `j` folgen E12. Die Zeilen für `ya`, `ja`, `yu`, `ju`, `yo`, `jo`, `ye` und `je` folgen E13 bis E18 und nutzen `charsBefore` (HS-W19). Die Zeilen `ia`, `iu`, `io` und `ie` sind Zeilen ohne Bedingung (E13, Option A). Die Bedingungen der Zeilen `ye`, `je` sind mit " oder " getrennt (E18 in `docs/urs/ukrainisch/ukrainisch.md`). Die Zeile `ye`, `je` Nr. 3 folgt E17 (ў statt ъ); `ausloeser2` folgt E18 (mit ж ш ч).

Mengen (`sets`): `weich` = з л н с ц; `ausloeser1` = б в м п ф р; `ausloeser2` = г к х д т ж ш ч; `davor1` = а е ё і о у ы э ю я р ^ (`^` = Wortanfang); `davor2` = а е ё і о у ы э ю я р.

Tabelle (`table`): Die Fälle gelten in der Reihenfolge der Zeilen, der erste zutreffende gewinnt. Trifft kein Fall zu, gilt die kürzere Eingabe.

| Eingabe | Nr. | Bedingung (ODER) | Ausgabe |
|---|---|---|---|
| `e` | 1 | (immer) | э |
| `j` | 1 | `charBefore` = `weich` | ь |
| `j` | 2 | (immer) | й |
| `ya`, `ja` | 1 | `charsBefore` = `ausloeser1`; `davor1` | ’я |
| `ya`, `ja` | 2 | `charsBefore` = `ausloeser2`; `davor2` | ’я |
| `ya`, `ja` | 3 | (immer) | я |
| `ia` | 1 | (immer) | я |
| `yu`, `ju` | 1 | `charsBefore` = `ausloeser1`; `davor1` | ’ю |
| `yu`, `ju` | 2 | `charsBefore` = `ausloeser2`; `davor2` | ’ю |
| `yu`, `ju` | 3 | (immer) | ю |
| `iu` | 1 | (immer) | ю |
| `yo`, `jo` | 1 | `charsBefore` = `ausloeser1`; `davor1` | ’ё |
| `yo`, `jo` | 2 | `charsBefore` = `ausloeser2`; `davor2` | ’ё |
| `yo`, `jo` | 3 | (immer) | ё |
| `io` | 1 | (immer) | ё |
| `ie` | 1 | (immer) | е |
| `ye`, `je` | 1 | `charsBefore` = `ausloeser1`; `davor1` | ’е |
| `ye`, `je` | 2 | `charsBefore` = `ausloeser2`; `davor2` | ’е |
| `ye`, `je` | 3 | `wordStart` oder `vowelBefore` oder `charBefore` = ь oder `charBefore` = ў | е |
| `ye`, `je` | 4 | (immer) | ье |

Hinweise: `vowelBefore` ohne Menge gilt für die globale Vokalmenge (`VOWELS` in `src/41-context.js`). Ob ў zur globalen Vokalmenge gehört, ist nicht gelesen; die Bedingung nennt ў deshalb ausdrücklich (E17). `ia`, `iu`, `io` und `ie` ergeben immer я, ю, ё, е und lösen die Automatik nicht aus (E13). `ié`, `jé`, `yé`, `iá` bis `yó` sind direkte Zuordnungen der Tabelle, keine Kontextfunktion; sie ergeben е, я, ю, ё plus U+0301 ohne Bedingung (E22). ь wird ohne Umwandlung in Kleinbuchstaben geprüft (Code, nicht ausgeführt). Nach U+0301 gilt `wordStart` (E30: `y´e` ergibt hier ы + U+0301 + э, weil `e` immer э ergibt). Die Automatik für ’ (E13 bis E18) steht in den Zeilen mit `charsBefore`: Das Zeichen direkt davor ist ein Auslöser, davor steht ein Vokalbuchstabe, р oder (nur bei `ausloeser1`) der Wortanfang. Ein Trenner hebt die Bedingung auf. Alternativen stehen mit " oder " getrennt; das Semikolon steht nur zwischen den zwei Mengen von `charsBefore` (E18 in `docs/urs/ukrainisch/ukrainisch.md`).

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
| `siamja`, `siamya` | `сям’я` | E13 bis E15, Stand 2026-12-27 | Entwurf (Ausgabe nicht berechnet) |
| `Vjetnam`, `Vyetnam` | `В’етнам` | E13, E16, Stand 2026-12-27 | Entwurf (Ausgabe nicht berechnet) |
| `barjer`, `baryer` | `бар’ер` | E13, E14, Stand 2026-12-27 | Entwurf (Ausgabe nicht berechnet) |
| `kupyo` | `куп’ё` | E13, Stand 2026-12-27 | Entwurf (Ausgabe nicht berechnet) |
| `intervyu` | `інтэрв’ю` | E13, E14, Stand 2026-12-27 | Entwurf (Ausgabe nicht berechnet) |
| `abyom` | `аб’ём` | E13, Stand 2026-12-27 | Entwurf (Ausgabe nicht berechnet) |
| `adyezd` | `ад’езд` | E15, Stand 2026-12-27 | Entwurf (Ausgabe nicht berechnet) |
| `nadvorje` | `надвор’е` | E13, E14, Stand 2026-12-27 | Entwurf (Ausgabe nicht berechnet) |
| `Dzyamyan` | `Дзям’ян` | E13, Stand 2026-12-27 | Entwurf (Ausgabe nicht berechnet) |
| `Kamp''ien` | `Камп’ен` | E11, E13, Stand 2026-12-27 | Entwurf (Ausgabe nicht berechnet) |
| `D''iep` | `Д’еп` | E16, Stand 2026-12-27 | Entwurf (Ausgabe nicht berechnet) |
| `verab''i` | `вераб’і` | E13, Stand 2026-12-27 | Entwurf (Ausgabe nicht berechnet) |
| `sawyucj` | `саўюць` | E12, E13, Stand 2026-12-27 | Entwurf (Ausgabe nicht berechnet) |
| `tyazhka` | `тяжка` | E16, Stand 2026-12-27 | Annahme (Wort nicht aus einer Quelle; Ausgabe nicht berechnet) |
| `kup+yo` | `купё` | E13, Stand 2026-12-27 | Annahme (Wort nicht aus einer Quelle; Ausgabe nicht berechnet) |
| `kanjyon`, `kanjjon` | `каньён` | E12, Stand 2026-12-27 | Entwurf (Ausgabe nicht berechnet) |
| `razjyanski` | `разьянскі` | E12, Stand 2026-12-27 | Entwurf (Ausgabe nicht berechnet) |
| `raz''yushycca` | `раз’юшыцца` | E11, E13, Stand 2026-12-27 | Entwurf (Ausgabe nicht berechnet) |
| `dzienj`, `solj`, `moj` | `дзень`, `соль`, `мой` | E12, Stand 2026-12-27 | Entwurf (Ausgabe nicht berechnet) |
| `miasa` | `мяса` | E13, Stand 2026-12-27; Wort: Наша Ніва, Überschrift (nashaniva.com/150562) | Entwurf (Ausgabe nicht berechnet) |
| `dzieviac'` | `дзевяць` | E13, Stand 2026-12-27; Wort: Правілы 2008, § 6 (libelli.narod.ru/misc/rules.htm) | Entwurf (Ausgabe nicht berechnet) |
| `Bietkhovien` | `Бетховен` | E13, Stand 2026-12-27; Wort: profil.adu.by, § 9 | Entwurf (Ausgabe nicht berechnet) |
| `mielodyja` | `мелодыя` | E13, Stand 2026-12-27; Wort: profil.adu.by, § 9 | Entwurf (Ausgabe nicht berechnet) |
| `kliient` | `кліент` | E13, Stand 2026-12-27; Wort: pedskarbonka.by, § 10 (Ausschnitt) | Entwurf (Ausgabe nicht berechnet) |
| `abawjecca` | `абаўецца` | E17, Stand 2026-12-27; Wort: Правілы 2008, § 19.5 (pravilna.by) | Entwurf (Ausgabe nicht berechnet) |
| `Azhje` | `Аж’е` | E18, Stand 2026-12-27; Wort: Правілы 2008, § 19.4 (pravilna.by) | Entwurf (Ausgabe nicht berechnet) |
| `Bushje` | `Буш’е` | E18, Stand 2026-12-27; Wort: Правілы 2008, § 19.4 (pravilna.by) | Entwurf (Ausgabe nicht berechnet) |
| `Ch''japa` | `Ч’япа` | E16, E18, Stand 2026-12-27; Wort: Правілы 2008, § 19.4 (pravilna.by) | Entwurf (Ausgabe nicht berechnet) |

## Offene Punkte

Siehe `belarussisch-fragen.md`.
