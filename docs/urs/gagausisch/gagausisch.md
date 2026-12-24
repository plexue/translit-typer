# Gagausisch (Version 1.8.5)

Issue: #322 (Gagausisch (Kyrillisch) überarbeiten), Label bestandssystem, Meilenstein 1.8.5. Zeichenliste: gagausisch-zeichenliste.md. Fragen: gagausisch-fragen.md.

Stand: 2026-12-11. Status: Entwurf (Zeichenliste Kyrillisch bestätigt, F6 entschieden; Code, Tests und Build auf code-schema-gagausisch, Merge offen).

## Entscheidungen

| Datum | Entscheidung | Status |
|---|---|---|
| 2026-12-07 | Version 1.8.5 | bestätigt |
| 2026-12-07 | Branch docs-urs-gagausisch | bestätigt |
| 2026-12-07 | `j` ergibt ж (Antwort B auf F1) | bestätigt |
| 2026-12-07 | `ı` ergibt immer ы. `y` ergibt й, außer ohne Vokalbuchstaben davor und danach (dann ы). Beleg: Lehrbuch 6. Klasse (y' ist Konsonant, ı ist Vokal), Sprachführer 2016 (Y y = й, I ı = ы), alle gelesenen Texte | bestätigt (2026-12-08; Regel für `yy` und `yyy` in der Zeichenliste, Abschnitt B) |
| 2026-12-07 | `ya`, `yu`, `yo` ergeben йа, йу, йо; я, ю, ё über `ya_`, `yu_`, `yo_` (F2) | bestätigt (2026-12-08) |
| 2026-12-08 | `ye` ergibt е (F3, Option B). `je`, `ja`, `ju`, `jo` entfallen als Eingaben für е, я, ю, ё (Folge von F1) | bestätigt |
| 2026-12-08 | `c` ergibt ӂ (F5); ц über `ţ`, `ț` und `tz`; `ts` entfällt; `dj` und `dzh` bleiben für ӂ | bestätigt |
| 2026-12-08 | Ţ ţ (U+0162, U+0163) und Ț ț (U+021A, U+021B) gelten beide, ebenso Ş ş (U+015E, U+015F) und Ș ș (U+0218, U+0219) | bestätigt |
| 2026-12-08 | х nur über `h`; `x` und `kh` entfallen. `w` ergibt в (zusätzlich zu `v`). `qu` ergibt кв, `q` allein ergibt к, `x` ergibt кс; Großschreibung nach M13, angepasst an `q` = к (Zeichenliste, Abschnitt C) | bestätigt |
| 2026-12-08 | щ über `shch`, `şç`, `șç` (`sch` entfällt; ш plus ч über `ş\ç`). э über `ê` und `e_` (`eh` entfällt). `"` ergibt ъ und `'` ergibt ь | bestätigt |
| 2026-12-08 | `I` und `İ` ergeben И; `ı` nur als Kleinbuchstabe. Ы groß nur über `Y` oder Escape; Wörter in Großbuchstaben (`AKIL`) ergeben АКИЛ (bekannte Einschränkung) | bestätigt |
| 2026-12-08 | `ae`, `oe`, `ue`, `ch`, `sh`, `zh`, `tz` und `şç` bleiben Digraphe; der Trenner `\` verhindert sie | bestätigt |
| 2026-12-08 | Zeichenliste Kyrillisch, Zeilen 1 bis 37 (Eingabe, IPA, Beispiel), in sieben Gruppen durchgegangen | bestätigt |
| 2026-12-11 | Kein eigenes Schema für Gagausisch-Latein (Antwort A auf F6); die Latein-Tabelle bleibt in der Zeichenliste als Referenz | bestätigt |

## Ist-Stand

Gelesen am 2026-12-07 auf main (Commit ecb6666).

- Schema `gag`, Label „Gagausisch (Kyrillisch)“, in `src/33a-cyrillic-v65.js` (Blob 63ee41d0), 52 Zuordnungen.
- Eintrag in `REGIONS` (Osteuropa, `src/34-regions.js`) und `SCRIPTGROUPS` (Kyrillisch, `src/35-scriptgroups.js`).
- Beispiel in `src/40a-examples-v65.js`: `ä ö ü dj dzh ç ş zh y j`. Eintrag `gag` in `tests/golden.json` (nicht vollständig gelesen).
- Kein Schema für die lateinische Schrift (bewusst, F6).
- Es fehlen Eingaben für `ı`, `ê` und `ţ`.
- Abweichend von den Quellen: `j` ergibt й (Quellen: ж), `y` ergibt ы (Quellen: й), `c` ergibt ц (Quellen: ӂ), `ya`, `yu`, `yo` ergeben я, ю, ё (einheimische Wörter: й plus Vokal).
- Umsetzung (Stand 2026-12-11, Branch code-schema-gagausisch): `src/42b-gagausisch.js`, `src/48d-gagausisch.js` und der Hook in `src/49-generic.js`; die Aufzählung darüber beschreibt den Stand vor der Umsetzung.

## Schriftsystem

Kyrillisch (1957 bis 1993, 37 Buchstaben) und Latein (seit 1993, 31 Buchstaben, am Türkischen ausgerichtet). Die Grundsätze G1 bis G4 aus `docs/urs-allgemein/schema-grundsaetze.md` gelten.

## Quellen

| Quelle | Lesestand |
|---|---|
| Omniglot https://www.omniglot.com/writing/gagauz.htm | vollständig (Text); Buchstabentabellen als Text nicht lesbar |
| Wikipedia en, Gagauz alphabet | vollständig |
| Wikipedia en, Gagauz language | Ausschnitt (Phonologie) |
| Wikipedia de, Gagausische Sprache | vollständig |
| Wikipedia ru, Гагаузский язык | vollständig |
| Wikipedia ru, Гагаузская письменность https://ru.wikipedia.org/wiki/Гагаузская_письменность | vollständig |
| eurphon.info https://eurphon.info/languages/html?lang_id=272 | vollständig |
| languages.fandom.com | nicht gelesen (keine passende Seite gefunden) |
| Russisch-gagausischer Sprachführer 2016 (glk.md) | Ausschnitt (Seiten 1 bis 30 von 185) |
| Lehrbuch 6. Klasse 2024 (mec.gov.md) | Ausschnitt (ca. Seiten 1 bis 25) |
| Antem, Gagauz dilini üüreneriz 2020 | Ausschnitt (Seiten 1 bis 44 von 52) |
| Kuşoğlu, Oglan hem Mari Kız 2024 (Dergipark) | Ausschnitt |
| Wikisource, Gagauz büülü masal | vollständig |
| Özkan 2013 (Turkish Studies 8/9) | vollständig |
| Studfile, Бытовая лексика гагаузского языка https://studfile.net/preview/5051808/page:7/ | Ausschnitt (Seite 7 von 10) |
| gag.wikipedia.org (Gagauz dili, Gagauz Yeri, Komrat) | vollständig |
| gagauz.online (Startseite) | Ausschnitt |
| znayshov.com, laf.md, ACL-Anthology L18-1411, DBS-Bibel, KDU-PDF, dokumen.pub (Regeln der Orthographie 2014) | nicht gelesen (Abruf fehlgeschlagen) |

## Regeln

### Regeltyp 15 (Kontextfunktion)

Stand: 2026-12-24. Status: Entwurf (aus `src/42b-gagausisch.js` und `src/48d-gagausisch.js` gelesen, nicht ausgeführt). Aufbau nach HS-W19 (`docs/urs-allgemein/hilfe-und-schema.md`). Regel: F4 und Abschnitt B der Zeichenliste.

Mengen (`sets`): keine benannte Menge. `vowelBefore` ohne Menge gilt für die globale Vokalmenge (`VOWELS` in `src/41-context.js`). Menge für `vowelAfter` (Eingabezeichen): a e i o u ı İ ä ö ü ê (Annahme, nicht in der URS genannt).

| Eingabe | Nr. | Bedingung (ODER) | Ausgabe |
|---|---|---|---|
| `y` | 1 | `vowelBefore`; `vowelAfter` | й |
| `y` | 2 | (immer) | ы |
| `yy` | 1 | `wordStart`; `vowelBefore` | йы |
| `yy` | 2 | (immer) | ый |

Hinweise: `vowelAfter` prüft nur das Zeichen unmittelbar nach `y`; Groß- und Kleinschreibung zählt gleich. Das große İ wandelt der Konverter vor der Umwandlung zu I (`src/48d-gagausisch.js`), es erreicht Regeltyp 15 nicht. Die Nachbearbeitung für Kc und Kv (XEROX, QATAR) bleibt im Code.

## Offene Punkte

Siehe gagausisch-fragen.md.
