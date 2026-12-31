# Ukrainisch (Kyrillisch), Entscheidungen

Stand: 2026-12-31 (E27 neu; E7, E15 und E17 geändert, #370; E20 bis E23 neu; Zeichenliste Łatynka; Regeltabelle Łatynka; Kopf: Zeilen Variante (Entwurf); E24 neu; E5, E7, E16 geändert, #920; E25 neu, #927; E26 neu, E5 und E6 ergänzt, Beispiele iak, piat', piu, cvyakh bestätigt, #927). Status: Entwurf. Issue: #462 (Teil von #386), #894, #919, #920. Branch: `docs-ukrainisch-latynka-schema-vorbereitung`.
Bestätigt (Nutzer, Option A, 2026-12-26): E6, E8, E9, E10, E12, E13, E14, E15, E17, E18. E5 ist am 2026-12-28 geändert und bestätigt (Nutzer, Option B und A, 2026-12-28; ausdrücklich bestätigt, Nutzer, Option A, 2026-12-28). E16 ist am 2026-12-28 geändert und bestätigt (Nutzer, Option A, 2026-12-28). E11 ist am 2026-12-27 neu gefasst und Entwurf (Nutzer, Option A, 2026-12-27). Die übrigen Einträge sind Entwurf oder Annahme (E7 ist am 2026-12-28 bestätigt, siehe E7). E20 bis E23 sind bestätigt (Nutzer, Option A, 2026-12-28); die abgeleiteten Beispiele sind Entwurf.

## Kopf

- Schema-Id: `uk`
- Bezeichnung: Ukrainisch
- Region: Osteuropa
- Schriftgruppe: Kyrillisch
- Richtung: links-nach-rechts
- Anführungszeichen: `«` `»`
- Variante: `kyrillisch` (Kyrillisch)
- Variante: `latynka` (Łatynka)
- Code: Schema in `src/00-cyrillic-basis.js` (Blob `a5deb376`), Kontextregeln in `src/41-context.js` (Blob `540b656f`) und `src/42-slawisch-akzent.js` (Blob `7ed62e20`), Stand `main` 2026-12-26.
- Ordner: `docs/urs/ukrainisch/` (AU-O2). Zeichenliste: `ukrainisch-zeichenliste.md`. Fragen: `ukrainisch-fragen.md`.
- Region und Schriftgruppe nach `docs/urs/schemaliste/schemaliste.md` (SL3). Richtung: Annahme, wie bei `lisu`.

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
| E5 | i + a, u, o | `ia` ergibt я und `iu` ergibt ю (wie `ya`/`ja` und `yu`/`ju`, mit der ’-Automatik nach E7). `io` bleibt іо (J7). Beispiele: iak = як, piat' = п’ять, piu = п’ю, radio = радіо. Nach einem Vokalbuchstaben gilt E26. Ersetzt die Fassung vom 2026-12-26 (`ia`, `io`, `iu` bleiben іа, іо, іу; bestätigt, Nutzer, Option A, 2026-12-26), die entfällt. | bestätigt (Nutzer, Option B und A, 2026-12-28) | 2026-12-28 |
| E6 | ie | `ie` ergibt є und löst die Apostroph-Automatik aus (E7). Nach einem Vokalbuchstaben gilt E26. Ersetzt J5 für `ie` (іе). Beispiel: piesa = п’єса. | bestätigt (Nutzer, Option B, 2026-12-26) | 2026-12-26 |
| E7 | Apostroph | `'` ergibt ь. `''` ergibt ’ (U+2019); `"` ergibt kein ’ mehr (E27). Automatik: ’ steht zwischen б, п, в, м, ф und `ya`/`ja`/`ia`, `yu`/`ju`/`iu`, `ye`/`je`, `ie`, `yi`/`ji`, auch mit Akzent (`ya´`, `yá`, `yu´`, `ye´`, `yi´` und die `j`-Formen), wenn der Labial am Wortanfang, nach einem Vokal oder nach р steht. р selbst löst nichts aus (bur''yan = бур’ян, burya = буря). Nach einem anderen Konsonanten steht kein automatisches ’, auch nicht nach einem Präfix-Konsonanten (zv''yazok = зв’язок, cvyakh = цвях). Ein Trenner (`+` oder `\`) zwischen Labial und Vokalbuchstabe verhindert die Automatik (b+yuro = бюро, barb+yus = Барбюс). Beispiele: myaso = м’ясо, pyat' = п’ять, zdorovya = здоров’я, solovyi = солов’ї, torfyanyy = торф’яний, verbya = верб’я, mya´so = м’я́со. Quelle: Правопис 2019, § 7 und § 138 (Ausschnitt). | bestätigt (Nutzer, Option A, 2026-12-26): `ю` als Auslöser, Labial nach р, Akzentformen; bestätigt (Nutzer, 2026-12-28): übrige Teile, `ia` und `iu` als Auslöser (E5), Beispiel cvyakh (#919); `"` entfällt als Eingabe für ’: bestätigt (Nutzer, Option B, 2026-12-31) | 2026-12-26 |
| E8 | jo, yo | `jo` und `yo` nach Konsonant: ьо nach д, т, з, с, ц, л, н (auch дз), sonst йо; am Wortanfang und nach Vokal йо; nach ь (`'`) йо. Das Verhalten ist an Vorkommen in Правопис 2019, § 8 (Ausschnitt) und § 139 angelehnt. Ersetzt J8. Beispiele: lyon = льон, syohodni = сьогодні, serjoznyy = серйозний, vorobjov = воробйов, mil'yon = мільйон. Nicht automatisch: ь nach р vor о (tr'okh = трьох). | bestätigt (Nutzer, Option A, 2026-12-26) | 2026-12-26 |
| E9 | j | `j` ergibt ь, wenn unmittelbar davor ein Konsonantbuchstabe steht (б в г ґ д ж з к л м н п р с т ф х ц ч ш щ), sonst й. Die Schlüssel `ja`, `ju`, `je`, `ji`, `jo` bleiben eigene Schlüssel. Beispiele: denj = день, vijna = війна. | bestätigt (Nutzer, Option B, 2026-12-26) | 2026-12-26 |
| E10 | Apostroph-Normalisierung | E9 in `russisch.md` gilt: ’, ‘, U+02BB und U+02BC werden bei der Eingabe zu `'` und ergeben ь. Das ’ der Ausgabe entsteht nur über `"`, `''` oder die Automatik (E7). Beispiel: zv’yazok = звьязок. | bestätigt (Nutzer, Option B, 2026-12-26) | 2026-12-26 |
| E11 | yy | `yy` ergibt ий. Vor я, ю, є, ї gilt die längere Eingabe: `yya` ergibt ия, `yyu` ergibt ию, `yye` ergibt иє, `yyi` ergibt иї, ebenso `yyá`, `yyú`, `yyé`, `yyí` mit U+0301 (J13 in `docs/urs/akzent-slawisch/akzent-slawisch.md`). Beispiele: harnyy = гарний, vyyty = вийти, vyyavyty = виявити, vyyizd = виїзд, Kyyiv = Київ. Ersetzt die Fassung mit `wordEnd`; die Bedingung bleibt in HS-W19 definiert, `uk` braucht sie nicht. | Entwurf (Nutzer, Option A, 2026-12-27); die Fassung mit `wordEnd` war bestätigt (Nutzer, Option A, 2026-12-27) und entfällt. | 2026-12-27 |
| E12 | sch | `щ` entsteht nur über `shch`; `sch` entfällt. Beispiele: shchastya = щастя, schastya = счастя. `rue` und `rsk` kopieren die Tabelle von `uk`; die Folge ist nicht geprüft. | bestätigt (Nutzer, Option A, 2026-12-26) | 2026-12-26 |
| E13 | x | `x` ergibt кс. х entsteht nur über `kh`. Beispiel: Maxym = Максим. | bestätigt (Nutzer, Option A, 2026-12-26) | 2026-12-26 |
| E14 | ts | `ts` bekommt keine Taste. ц entsteht nur über `c`. Beispiel: cybulya = цибуля. | bestätigt (Nutzer, Option A, 2026-12-26) | 2026-12-26 |
| E15 | Anführungszeichen | U+201D (”) und U+201C (“) werden zu `"` normalisiert (E10 in `russisch.md`) und gelten dann als Anführungszeichen nach AZ3 bis AZ5 (E27). Sie ergeben kein ’ mehr. Beispiel: ”hovoryty” = «говорити». | bestätigt (Nutzer, Option B, 2026-12-26); geändert (Nutzer, Option B, 2026-12-31, E27) | 2026-12-26 |
| E16 | Jotierung und Akzent | Die Regeln bleiben in `docs/urs/akzent-slawisch/akzent-slawisch.md`; `ukrainisch.md` verlinkt nur darauf. E5 (`io`), E6 und E8 ändern J5 (für `ie`) und J8; der Eintrag dazu ist J12 in `akzent-slawisch.md`. E5 (`ia`, `iu`) ändert J5, J7 und J12; der Eintrag dazu ist J14. | bestätigt (Nutzer, Option A, 2026-12-26); Änderung 2026-12-28 bestätigt (Nutzer, Option A, 2026-12-28): Verweis auf E5 neu gefasst (#920), J14 ergänzt | 2026-12-26 |
| E17 | Zeichenliste und Generator | Die Zeilen für `'` (31) und `''` (34) haben die Regel "-", weil die Tabelle des Regeltyps 15 keinen Schlüssel dafür hat (HS-W5 (1)); das ’ der Automatik steht in den Zeilen 8, 13, 32 und 33. `x` → кс steht als eigene Zeile 35 (E13). Beispiel: Maxym = Максим. | bestätigt (Nutzer, Option A, 2026-12-26) | 2026-12-26 |
| E18 | Bedingungen in der Tabelle des Regeltyps 15 | In der Spalte "Bedingung (ODER)" trennt " oder " die Alternativen; das Semikolon steht nur noch zwischen den zwei Mengen von `charsBefore`. Beispiele: `wordStart` oder `vowelBefore` = `vokale` (zwei Alternativen); `charsBefore` = `labiale`; `davor` (eine Bedingung mit zwei Mengen). Betrifft die Zeilen `jo`/`yo` Nr. 1 und `jó`/`yó` Nr. 1. | bestätigt (Nutzer, Option A, 2026-12-26) | 2026-12-26 |
| E19 | Übergang im Code | Die Handänderung aus PR #887 (E11: `yy`, `yya`, `yyu`, `yye`, `yyi` und die Akzentformen; E12: `sch` entfällt) in `src/00-cyrillic-basis.js` und `src/42-slawisch-akzent.js` bleibt bestehen, bis der Lader der Schemadateien (#653) `uk` aus `src/schemes/uk.json` lädt. PR B legt `uk.json`, den Manifest-Eintrag und die Tests an; `uk` bleibt bis zum Lader im Code (SS-F41). Mit dem Lader entfällt die Handänderung. Vermerke: #863, #462. Bezug: #841. | Entwurf (Nutzer, Option A, 2026-12-27) | 2026-12-27 |
| E20 | Łatynka-Eingabe | Die Łatynka ist eine zusätzliche Eingabeform (Variante nach ZL-B9); die Ausgabe bleibt Kyrillisch. Beispiel: `ukrajinśka łatynka` ergibt українська латинка. Issue: #894. | bestätigt (Nutzer, Option A, 2026-12-28) | 2026-12-28 |
| E21 | Łatynka, Grundlage | Luchuk 2000 (Korotkyj Pravopys): č š ž ć ń ś ź ť ď ľ ŕ, `x` für х, `šč` für щ. Es gibt keine amtliche Łatynka (DSTU 9112:2021 und Resolution 55 sind Umschriften). Die Variante läuft getrennt vom Bestand, weil `x` = кс (E13) und `'` = ь (E7) widersprechen. | bestätigt (Nutzer, Option A, 2026-12-28) | 2026-12-28 |
| E22 | Łatynka, Auflösung | (1) ď ź ľ ń ŕ ś ť ć + `a`, `u`, `e` = Konsonant + я, ю, є. (2) + `o` = Konsonant + ьо (`ćoho` = цього). (3) Vor Konsonant und am Wortende = Konsonant + ь (`xovajeťśa` = ховається). (4) Vor `i` = harter Konsonant + і (`ti` = ті). (5) Harter Konsonant + `ja`, `ju`, `je`, `ji` = Konsonant + ’ + я, ю, є, ї ohne eigene Taste (`mjaso` = м’ясо). (6) Konsonant + `ia`, `iu`, `ie` = я, ю, є nach jedem Konsonanten (`sviata` = свята, `tia` = тя; Abweichung von Luchuk, der `ia` nur nach Konsonanten ohne weiches Gegenstück nennt). (7) Wortanfang oder Vokal + `ja`, `ju`, `je`, `ji` = я, ю, є, ї. (8) `šč` = щ, `x` = х. Getipptes `'` oder ’ bleibt unverändert. `jo` = йо, auch nach Konsonant und ohne ’ (Правопис 2019, § 8; `serjoznyj` = серйозний). Beispiele mit "abgeleitet" sind nicht mit der Engine berechnet. | bestätigt (Nutzer, Option A, 2026-12-28) | 2026-12-28 |
| E23 | Łatynka, `ł` | Die Eingabe `ł` ergibt л (hart, wie `l`) und steht als zweite Eingabe in Zeile 16 der Zeichenliste (Abschnitt Łatynka). Sie ist in E21 nicht genannt, steht aber im Beispiel von E20 (`łatynka`). Beleg für `ł` bei Luchuk 2000: nicht belegt. Die Regeltabelle der Łatynka ändert sich nicht (direkte Zuordnung). | bestätigt (Nutzer, Option A, 2026-12-28) | 2026-12-28 |
| E24 | Łatynka, Zeile 34 | `'` und ’ bleiben in der Łatynka unverändert (E22): Zeile 34 der Zeichenliste hat keine Eingabe ("-"), also keinen Schlüssel in `map`. Das ’ entsteht nur über die Automatik (Zeilen 8, 13, 32 und 33). Beispiel: `mjaso` = м’ясо. | bestätigt (Nutzer, Option A, 2026-12-28) | 2026-12-28 |
| E25 | ié | `ié` ergibt є plus U+0301, wie `yé` und `jé`, mit ’-Automatik (E7); ergänzt E6 und J12. Beispiel: piésa = п’є́са. Regel: J15 in `docs/urs/akzent-slawisch/akzent-slawisch.md`. | bestätigt (Nutzer, Option A, 2026-12-28) | 2026-12-28 |
| E26 | ia, iu, ie nach Vokal | Steht unmittelbar vor `ia`, `iu` oder `ie` ein Vokalbuchstabe, gilt die Zeile nicht ("nicht anwenden"): `i` ergibt і, `a`, `u`, `e` ergeben а, у, е. Gleiches gilt für `iá`, `iú`, `ié` (J16 in `docs/urs/akzent-slawisch/akzent-slawisch.md`). Nach Konsonant, ь, ’, р und am Wortanfang bleiben E5, E6 und E7; `radiator` ergibt weiter радятор, `radi+ator` ergibt радіатор. Beispiele: aia = аіа, aie = аіе (Annahme, kein belegtes Wort). Ergänzt E5, E6 und E25. | bestätigt (Nutzer, Option B, 2026-12-28; gilt auch für ie und alle Akzentformen) | 2026-12-28 |
| E27 | Anführungszeichen in `uk` | `uk` hat das Paar « » (Kopfzeile "Anführungszeichen", AZ12). Das Zeichen `"` ist in `uk` ein Anführungszeichen nach AZ3 bis AZ5 und ergibt kein ’ mehr; ’ entsteht nur über `''` und die Automatik (E7). `<<` und `>>` gelten nach AZ9. Quelle: Правопис 2019, § 164 (« » als äußere Lapki; Ausschnitt). ändert E7, E15 und E17. Beispiel: `"hovoryty"` = «говорити». | bestätigt (Nutzer, Option B, 2026-12-31); Quelle: Ausschnitt | 2026-12-31 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Ukrainian alphabet (Abschnitte Alphabet, Letter names) | Ausschnitt (alle 33 Buchstaben und der Apostroph, abgerufen 2026-12-26) |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| Правопис 2019, § 7 (2019.pravopys.net), § 8 (webpen.com.ua), § 138, § 139 und § 164 (slovnyk.ua; § 164 auch nus.org.ua) | Ausschnitt |
| Luchuk, zaxid.net (Українська латинка), lingvoportal, Almanach Sofia | Ausschnitt |
| Правопис 2019, § 8 (mon.gov.ua) | Ausschnitt |
| Wikipedia (en), Ukrainian Latin alphabet; Wikipedia (uk), Українська латинка; latynka.org | vollständig (Fußnoten der uk-Seite abgeschnitten) |
| Luchuk, "Korotkyj Pravopys" (Primärquelle) | nicht gelesen |
| `src/00-cyrillic-basis.js` | vollständig |
| `src/41-context.js` | vollständig |
| Hilfeseite | nicht gelesen |

Beispiele (Stand 2026-12-26, Entwurf): Die Einzelfälle stammen aus `docs/urs/akzent-slawisch/akzent-slawisch-zeichenliste.md` (Stand 2026-12-06); die Platzhalter-Regel steht dort und in HP-L10 (`docs/urs/hilfeseite/hilfeseite.md`). Nicht übernommen, weil überholt durch E5, E6 und E8: `ia`, `iu`, `io`, `ie` getrennt (J5), `ie´` (J5) und die Zeilen `jo`, `yo`, `jó`, `yó`, `jo´`, `yo´` (J8, J10). Die Ausgaben der Zeilen vom 2026-12-26 sind nicht mit der Engine berechnet (nicht belegt).

## Hinweise

- Für Ж, З, Ш, Щ und Ь stammen IPA und Latein aus Wikipedia (en), Ukrainian alphabet (abgerufen 2026-12-26, Ausschnitt).
- Der Apostroph ist in der Quelle nicht als Buchstabe gezählt; die Eingabe `''` ergibt ’.
- Die IPA-Werte sind die Hauptwerte der Quelle; Nebenwerte (zum Beispiel für д, с, т) sind nicht übernommen.
- Nach einem Nichtvokal (auch `ь` und `’`) bleibt `´` ein loses Zeichen (Zeichenliste Akzente, Stand 2026-12-06, bestätigt). Die Beispiele `m´`, `'´` und `''´` zeigen das (Entwurf, Ausgabe nicht berechnet).
- Die Zeichenliste der Łatynka-Variante steht als Abschnitt in `ukrainisch-zeichenliste.md` (ZL-B9, Entwurf, 2026-12-28); die Regeltabelle (Regeltyp 15) der Łatynka steht im Abschnitt Regeln, Unterabschnitt "Variante `latynka`" (Entwurf, 2026-12-28).

## Regeln

### Regeltyp 15 (Kontextfunktion)

Stand: 2026-12-24. Status: Entwurf (aus `src/42-slawisch-akzent.js` und `src/49-generic.js` gelesen, nicht ausgeführt). Aufbau nach HS-W19 (`docs/urs-allgemein/hilfe-und-schema.md`). Regeln: E15, E16, E21, J10, J12 und J14 in `docs/urs/akzent-slawisch/akzent-slawisch.md`.
Änderung 2026-12-26 (Entwurf): Die Zeilen `jo`/`yo` und `jó`/`yó` folgen E8 (ersetzt J8), `j` folgt E9, `yy` folgt E11. `wordEnd` ist in HS-W19 definiert (bestätigt, 2026-12-26). Die Zeilen für `ya`, `ja`, `yu`, `ju`, `ye`, `je`, `ie`, `yi`, `ji` und ihre Akzentformen folgen E7 und nutzen `charsBefore` (HS-W19).
Änderung 2026-12-27 (Entwurf): Die Zeile `yy` entfällt; `yy` ist eine direkte Zuordnung (E11).
Änderung 2026-12-28 (Entwurf, #920): Die Zeilen `ya`/`ja` und `yu`/`ju` nehmen `ia` und `iu` auf (E5, E7).
Änderung 2026-12-28 (Entwurf, #927): `ia`, `iu` und `ie` bekommen eine eigene Zeile "nicht anwenden" nach einem Vokalbuchstaben (E26).

Mengen (`sets`): `vokale` = а е є и і ї о у ю я.

Mengen (`sets`), Ergänzung 2026-12-26: `konsonanten` = б в г ґ д ж з к л м н п р с т ф х ц ч ш щ; `weich` = д т з с ц л н.

Mengen (`sets`), Ergänzung 2026-12-26 (E7): `labiale` = б п в м ф; `davor` = а е є и і ї о у ю я р ^ (`^` = Wortanfang).

Tabelle (`table`): Die Fälle gelten in der Reihenfolge der Zeilen, der erste zutreffende gewinnt. Trifft kein Fall zu, gilt die kürzere Eingabe.

| Eingabe | Nr. | Bedingung (ODER) | Ausgabe |
|---|---|---|---|
| `jo`, `yo` | 1 | `wordStart` oder `vowelBefore` = `vokale` | йо |
| `jo`, `yo` | 2 | `charBefore` = ь | йо |
| `jo`, `yo` | 3 | `charBefore` = `weich` | ьо |
| `jo`, `yo` | 4 | (immer) | йо |
| `j` | 1 | `charBefore` = `konsonanten` | ь |
| `j` | 2 | (immer) | й |
| `ya`, `ja` | 1 | `charsBefore` = `labiale`; `davor` | ’я |
| `ya`, `ja` | 2 | (immer) | я |
| `ia` | 1 | `vowelBefore` = `vokale` | nicht anwenden |
| `ia` | 2 | `charsBefore` = `labiale`; `davor` | ’я |
| `ia` | 3 | (immer) | я |
| `yu`, `ju` | 1 | `charsBefore` = `labiale`; `davor` | ’ю |
| `yu`, `ju` | 2 | (immer) | ю |
| `iu` | 1 | `vowelBefore` = `vokale` | nicht anwenden |
| `iu` | 2 | `charsBefore` = `labiale`; `davor` | ’ю |
| `iu` | 3 | (immer) | ю |
| `ye`, `je` | 1 | `charsBefore` = `labiale`; `davor` | ’є |
| `ye`, `je` | 2 | (immer) | є |
| `ie` | 1 | `vowelBefore` = `vokale` | nicht anwenden |
| `ie` | 2 | `charsBefore` = `labiale`; `davor` | ’є |
| `ie` | 3 | (immer) | є |
| `yi`, `ji` | 1 | `charsBefore` = `labiale`; `davor` | ’ї |
| `yi`, `ji` | 2 | (immer) | ї |

Hinweise: Bei `jo´` und `yo´` setzt die Zeile `´` den Akzent hinter das о (J10). Die Automatik für ’ (E7) steht in den Zeilen mit `charsBefore`: Das Zeichen direkt davor ist ein Labial, davor steht ein Vokalbuchstabe, р oder der Wortanfang. Ein Trenner hebt die Bedingung auf. Groß- und Kleinschreibung beim Zeichen davor ist gleich. Alternativen stehen mit " oder " getrennt; das Semikolon steht nur zwischen den zwei Mengen von `charsBefore` (E18).

Akzentfälle (`´` und Akzentformen mit U+0301 oder U+0300): `docs/urs/akzent-slawisch/akzent-slawisch.md`, Abschnitt Regeln, `#### <Schema-Id>` (E35). Gleiche Schlüssel oder Mengennamen in beiden Dateien sind ein Fehler (E36).

#### Variante `latynka`

Stand: 2026-12-28. Status: Entwurf. Grundlage: E20 bis E22, HS-W19, SS-F40 und SS-F42 (Entwurf). Platzierung: Nutzer, Option A, 2026-12-28. Die Tabelle gilt nur für die Variante `latynka` (Abschnitt Łatynka der Zeichenliste); `j` und `jo` sind direkte Zuordnungen (Zeile 14) und stehen nicht hier.

Mengen (`sets`): `vokale` = а е є и і ї о у ю я; `konsonanten` = б в г ґ д ж з к л м н п р с т ф х ц ч ш щ

Tabelle (`table`): Die Fälle gelten in der Reihenfolge der Zeilen, der erste zutreffende gewinnt. "nicht anwenden" ergibt die kürzere Eingabe.

| Eingabe | Nr. | Bedingung (ODER) | Ausgabe |
|---|---|---|---|
| `ďa` | 1 | (immer) | дя |
| `ďu` | 1 | (immer) | дю |
| `ďe` | 1 | (immer) | дє |
| `ďo` | 1 | (immer) | дьо |
| `ď` | 1 | (immer) | дь |
| `źa` | 1 | (immer) | зя |
| `źu` | 1 | (immer) | зю |
| `źe` | 1 | (immer) | зє |
| `źo` | 1 | (immer) | зьо |
| `ź` | 1 | (immer) | зь |
| `ľa` | 1 | (immer) | ля |
| `ľu` | 1 | (immer) | лю |
| `ľe` | 1 | (immer) | лє |
| `ľo` | 1 | (immer) | льо |
| `ľ` | 1 | (immer) | ль |
| `ńa` | 1 | (immer) | ня |
| `ńu` | 1 | (immer) | ню |
| `ńe` | 1 | (immer) | нє |
| `ńo` | 1 | (immer) | ньо |
| `ń` | 1 | (immer) | нь |
| `ŕa` | 1 | (immer) | ря |
| `ŕu` | 1 | (immer) | рю |
| `ŕe` | 1 | (immer) | рє |
| `ŕo` | 1 | (immer) | рьо |
| `ŕ` | 1 | (immer) | рь |
| `śa` | 1 | (immer) | ся |
| `śu` | 1 | (immer) | сю |
| `śe` | 1 | (immer) | сє |
| `śo` | 1 | (immer) | сьо |
| `ś` | 1 | (immer) | сь |
| `ťa` | 1 | (immer) | тя |
| `ťu` | 1 | (immer) | тю |
| `ťe` | 1 | (immer) | тє |
| `ťo` | 1 | (immer) | тьо |
| `ť` | 1 | (immer) | ть |
| `ća` | 1 | (immer) | ця |
| `ću` | 1 | (immer) | цю |
| `će` | 1 | (immer) | цє |
| `ćo` | 1 | (immer) | цьо |
| `ć` | 1 | (immer) | ць |
| `ja` | 1 | `wordStart` oder `vowelBefore` = `vokale` | я |
| `ja` | 2 | `charBefore` = `konsonanten` | ’я |
| `ja` | 3 | (immer) | я |
| `ju` | 1 | `wordStart` oder `vowelBefore` = `vokale` | ю |
| `ju` | 2 | `charBefore` = `konsonanten` | ’ю |
| `ju` | 3 | (immer) | ю |
| `je` | 1 | `wordStart` oder `vowelBefore` = `vokale` | є |
| `je` | 2 | `charBefore` = `konsonanten` | ’є |
| `je` | 3 | (immer) | є |
| `ji` | 1 | `wordStart` oder `vowelBefore` = `vokale` | ї |
| `ji` | 2 | `charBefore` = `konsonanten` | ’ї |
| `ji` | 3 | (immer) | ї |
| `ia` | 1 | `charBefore` = `konsonanten` | я |
| `ia` | 2 | (immer) | nicht anwenden |
| `iu` | 1 | `charBefore` = `konsonanten` | ю |
| `iu` | 2 | (immer) | nicht anwenden |
| `ie` | 1 | `charBefore` = `konsonanten` | є |
| `ie` | 2 | (immer) | nicht anwenden |

Hinweise: Jeder weiche Konsonant steht mit `a`, `u`, `e` und `o` als eigene Eingabe aus zwei Zeichen (E22 (1), (2)); allein ergibt er Konsonant plus ь (E22 (3)). Nach `ь` und `’` ergeben `ja`, `ju`, `je` und `ji` die Vokalbuchstaben ohne ’ (Annahme, Fall 3). `ia`, `iu` und `ie` nach einem anderen Zeichen als einem Konsonanten ergeben іа, іу, іе (Annahme, Fall 2). Beispiele (Entwurf, nicht mit der Engine berechnet): `mjaso` = м’ясо, `sviata` = свята, `tia` = тя, `ćoho` = цього, `xovajeťśa` = ховається, `krajina` = країна.

## Beispiele

| Eingabe | Ausgabe | Quelle | Status |
|---|---|---|---|
| `é` | `е` + U+0301 (nicht `є`) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `ye´` | `є` + U+0301 | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `yi´` | `ї` + U+0301 | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `ji´` | `ї` + U+0301 | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `yu´` | `ю` + U+0301 | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `ju´` | `ю` + U+0301 | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `ya´` | `я` + U+0301 | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `ja´` | `я` + U+0301 | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `je` | `є` (auch ohne Akzent) (J2) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `je´` | `є` + U+0301 (J2) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `jé` | `є` + U+0301 (J2) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `já` | `я` + U+0301 (J1) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `jú` | `ю` + U+0301 (J1) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `jí` | `ї` + U+0301 (J3) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `ii` | `ії` (J9) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `Ii` | `Ії` (J9) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `II` | `ІЇ` (J9) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `i+i` | `і` + `і` (J9) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt, Trenner Annahme |
| `i\i` | `і` + `і` (J9) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt, Trenner Annahme |
| `j+o` | `й` + `о` (J7) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `yá` | wie `ya´` (J4) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `yú` | wie `yu´` (J4) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `yé` | wie `ye´` (J4) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `yí` | wie `yi´` (J4) | Zeichenliste Akzente, Stand 2026-12-06 | bestätigt |
| `m´` | `м´` (`´` bleibt loses Zeichen) | Zeichenliste Akzente, Stand 2026-12-06 (Regel in Hinweise) | Entwurf |
| `'´` | `ь´` (`´` bleibt loses Zeichen) | Zeichenliste Akzente, Stand 2026-12-06 (Regel in Hinweise) | Entwurf |
| `''´` | `’´` (`´` bleibt loses Zeichen) | Zeichenliste Akzente, Stand 2026-12-06 (Regel in Hinweise) | Entwurf |
| `myaso` | `м’ясо` | E7, Stand 2026-12-26 | Entwurf |
| `pyat'` | `п’ять` | E7, Stand 2026-12-26 | Entwurf |
| `zdorovya` | `здоров’я` | E7, Stand 2026-12-26 | Entwurf |
| `solovyi` | `солов’ї` | E7, Stand 2026-12-26 | Entwurf |
| `pyu` | `п’ю` | E7, Stand 2026-12-26 | bestätigt (Nutzer, Option A, 2026-12-26) |
| `torfyanyy` | `торф’яний` | E7, Stand 2026-12-26 | bestätigt (Nutzer, Option A, 2026-12-26) |
| `verbya` | `верб’я` | E7, Stand 2026-12-26 | bestätigt (Nutzer, Option A, 2026-12-26) |
| `mya´so` | `м’я́со` | E7, Stand 2026-12-26 | bestätigt (Nutzer, Option A, 2026-12-26) |
| `b+yuro` | `бюро` | E7, Stand 2026-12-26 | Entwurf |
| `cvyakh` | `цвях` | E7, Stand 2026-12-26; Eingabe geändert 2026-12-28 (#919) | bestätigt (Nutzer, Option A, 2026-12-28; Ausgabe über uk.json im Test geprüft) |
| `bur''yan` | `бур’ян` | E7, Stand 2026-12-26 | Entwurf |
| `iak` | `як` | E5, Stand 2026-12-28 | bestätigt (Nutzer, Option A, 2026-12-28; Ausgabe über uk.json im Test geprüft) |
| `piat'` | `п’ять` | E5 und E7, Stand 2026-12-28 | bestätigt (Nutzer, Option A, 2026-12-28; Ausgabe über uk.json im Test geprüft) |
| `piu` | `п’ю` | E5 und E7, Stand 2026-12-28 | bestätigt (Nutzer, Option A, 2026-12-28; Ausgabe über uk.json im Test geprüft) |
| `radio` | `радіо` | E5, Stand 2026-12-26 | bestätigt (Nutzer, Option A, 2026-12-26) |
| `aia` | `аіа` | E26, Stand 2026-12-28 | Entwurf (Nutzer, Option B, 2026-12-28; Annahme, Ausgabe nicht berechnet) |
| `aie` | `аіе` | E26, Stand 2026-12-28 | Entwurf (Nutzer, Option B, 2026-12-28; Annahme, Ausgabe nicht berechnet) |
| `piesa` | `п’єса` | E6, Stand 2026-12-26 | bestätigt (Nutzer, Option B, 2026-12-26) |
| `piésa` | `п’є́са` | E25, Stand 2026-12-28 | Entwurf (Nutzer, Option A, 2026-12-28; Ausgabe nicht berechnet) |
| `lyon` | `льон` | E8, Stand 2026-12-26 | bestätigt (Nutzer, Option A, 2026-12-26) |
| `syohodni` | `сьогодні` | E8, Stand 2026-12-26 | bestätigt (Nutzer, Option A, 2026-12-26) |
| `vorobjov` | `воробйов` | E8, Stand 2026-12-26 | bestätigt (Nutzer, Option A, 2026-12-26) |
| `mil'yon` | `мільйон` | E8, Stand 2026-12-26 | bestätigt (Nutzer, Option A, 2026-12-26) |
| `tr'okh` | `трьох` | E8, Stand 2026-12-26 | bestätigt (Nutzer, Option A, 2026-12-26) |
| `serjoznyy` | `серйозний` | E8 und E11, Stand 2026-12-26 | bestätigt (Nutzer, Option A, 2026-12-27; Ausgabe nicht berechnet) |
| `denj` | `день` | E9, Stand 2026-12-26 | bestätigt (Nutzer, Option B, 2026-12-26) |
| `vijna` | `війна` | E9, Stand 2026-12-26 | bestätigt (Nutzer, Option B, 2026-12-26) |
| `zv’yazok` | `звьязок` | E10, Stand 2026-12-26 | bestätigt (Nutzer, Option B, 2026-12-26) |
| `harnyy` | `гарний` | E11, Stand 2026-12-26 | bestätigt (Nutzer, Option A, 2026-12-27; Ausgabe nicht berechnet) |
| `Kyyiv` | `Київ` | E11, Stand 2026-12-26 | bestätigt (Nutzer, Option A, 2026-12-27; Ausgabe nicht berechnet) |
| `vyyty` | `вийти` | E11, Stand 2026-12-27 | Entwurf (Ausgabe nicht berechnet) |
| `vyyavyty` | `виявити` | E11, Stand 2026-12-27 | Entwurf (Ausgabe nicht berechnet) |
| `vyyizd` | `виїзд` | E11, Stand 2026-12-27 | Entwurf (Ausgabe nicht berechnet) |
| `shchastya` | `щастя` | E12, Stand 2026-12-26 | bestätigt (Nutzer, Option A, 2026-12-26) |
| `schastya` | `счастя` | E12, Stand 2026-12-26 | bestätigt (Nutzer, Option A, 2026-12-26) |
| `Maxym` | `Максим` | E13, Stand 2026-12-26 | bestätigt (Nutzer, Option A, 2026-12-26) |
| `cybulya` | `цибуля` | E14, Stand 2026-12-26 | bestätigt (Nutzer, Option A, 2026-12-26) |
| `”hovoryty”` | `«говорити»` | E15, E27, Stand 2026-12-31 | Entwurf (Ausgabe nicht berechnet) |
| `"hovoryty"` | `«говорити»` | E27, Stand 2026-12-31 | Entwurf (Ausgabe nicht berechnet) |

## Offene Punkte

Siehe `ukrainisch-fragen.md`.
