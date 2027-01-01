# Swanisch (Mchedruli)

Stand: 2027-01-01 (Hinweise und Offene Punkte an S16 angepasst, 2027-01-01; zuvor Kopf, Beispiele, S15 und S16 ergänzt, 2027-01-01; zuvor 2026-12-19). Status: Entwurf. Issue: #198. Meilenstein: 1.8.8.

Schema-Id: `sva` (Datei `src/32a-kartvelian.js`, Blob `81835fe2`).
Verwandte Themen: `docs/urs/georgisch/georgisch.md` (`ka`), `docs/urs/mingrelisch/mingrelisch.md` (`xmf`).
Zeichenliste: `docs/urs/swanisch/swanisch-zeichenliste.md`.

## Kopf

- Schema-Id: `sva`
- Bezeichnung: Swanisch (Mchedruli)
- Region: Kaukasus
- Schriftgruppe: Georgisch und Armenisch
- Richtung: links-nach-rechts
- Groß- und Kleinschreibung: keine
- Anführungszeichen: `„` `“`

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
| S3 | Gilt G4 (`c'` als Alternative zu `ts'`)? | Ja: `c'` und `ts'` ergeben წ. | bestätigt (Nutzer) | 2026-12-19 |
| S4 | Wie werden `q` und `q'` behandelt (statt G5)? | G5 gilt für `sva` nicht. `q` ergibt ჴ, `q'` ergibt ყ. `qh` entfällt. `q` allein für ყ entfällt. | bestätigt (Nutzer) | 2026-12-19 |
| S5 | IPA-Grundlage? | Wikipedia (G7, Svan language), ე ist /ɛ/. | bestätigt (Nutzer) | 2026-12-19 |
| S6 | Gelten G8 und M5? | Ja, unverändert: `c` allein ergibt ც; ჸ über `'`, ʔ als Zusatz, `ɔ` entfällt, Trenner nach Ejektiv-Buchstaben. | bestätigt (Nutzer) | 2026-12-19 |
| S7 | Gilt G6 (`’` wie `'`)? | Entfällt für `sva`: `’` wird ohnehin normalisiert, daran ändert sich nichts. Angabe des Nutzers; die Stelle der Normalisierung ist nicht gelesen. | bestätigt (Nutzer) | 2026-12-19 |
| S8 | Digraphen ჳი und ჳე? | Diakritika bleiben. Die Digraphen sind über `wi` und `we` erreichbar. | bestätigt (Nutzer) | 2026-12-19 |
| S9 | Umlaute? | Über `ä`, `ö`, `ü` und über `ae`, `oe`, `ue`. | bestätigt (Nutzer) | 2026-12-19 |
| S10 | Länge? | Durch Verdopplung (`aa`, `ee`, `ii`, `oo`, `uu`, `əə`). Bei Länge plus Umlaut wird der erste Bestandteil verdoppelt (`aae`, `ooe`, `uue`). Trenner: der globale Trenner wie in jedem Schema. | bestätigt (Nutzer) | 2026-12-19 |
| S11 | IPA für ხ und ღ? | ხ ist [χ], ღ ist [ʁ] (Wikipedia, Fandom, Tuite, EURPhon). | bestätigt (Nutzer) | 2026-12-19 |
| S12 | Eingabe von ჱ? | Ausschließlich über `eh`. | bestätigt (Nutzer) | 2026-12-19 |
| S13 | Direkteingaben für Länge? | `ā`, `ē`, `ī`, `ō`, `ū`, `ǟ`, `ȫ`, `ǖ` bleiben. `ē` ergibt ე̄ (nicht mehr ჱ). | bestätigt (Nutzer) | 2026-12-19 |
| S14 | ASCII-Ersatz `_` und `~`? | Entfallen. | bestätigt (Nutzer) | 2026-12-19 |
| S15 | Kopfwerte von `sva`? | Wie bei `ka` (G9, G10) und `xmf` (M6): Region Kaukasus, Schriftgruppe Georgisch und Armenisch, links-nach-rechts, Groß- und Kleinschreibung keine (`noCase: true`), Anführungszeichen „ (U+201E) und “ (U+201C). Gilt, sobald `sva` eine Schemadatei hat (AZ12). | Annahme (Nutzer, 2027-01-01) | 2027-01-01 |
| S16 | Laden von `sva` | `sva` lädt aus `src/schemes/sva.json` (`SCHEMA_AUS_DATEI` in `src/engines/schema-lader.js`). Der Code-Eintrag in `src/32a-kartvelian.js` bleibt wörtlich unverändert als Rückfall bei einem Ladefehler, wie bei `ka`, `xmf`, `uk`, `thaa`, `lisu`, `hy` und `hyw`. Beim Rückfall gilt die alte Eingabe (G3 und S3 bis S14 nicht erfüllt). Die Regelspalte der Zeichenliste steht in allen Zeilen auf `-`; die Verweise auf S3 bis S13 stehen in der Begründung. | Annahme | 2027-01-01 |

## Hinweise

- Die Schemadatei `src/schemes/sva.json` setzt G3 um: Großbuchstaben ergeben dieselben Zeichen wie Kleinbuchstaben (Test `tests/sva-aus-datei.test.js`). Nur der Code-Eintrag in `src/32a-kartvelian.js` erbt die `upper`-Tabelle von `ka`; er ist Rückfall bei einem Ladefehler (S16).
- `sva.json` setzt S3 bis S14 um (Test `tests/sva-aus-datei.test.js`). Der Rückfall im Code weicht davon weiter ab: Er kennt `qh` und `q` für ყ (S4), `ē` → ჱ (S12, S13), `ɔ` → ჸ (S6), `_` und `~` (S14), und er erzeugt `c`, `c'`, `q'`, `'`, `eh`, `we`, `wi`, `ae`, `oe`, `ue` und die Verdopplung nicht. Das ist gewollt (S16).
- Eingaben, die sich überschneiden: `ae`, `oe`, `ue` (Umlaut) gegenüber den Folgen აე, ოე, უე; Doppelvokale (Länge) gegenüber Folgen wie `ii`; `eh` gegenüber ე plus ჰ; `we` und `wi` gegenüber ვე und ვი mit `v`. Aufgelöst wird das durch den Trenner `+` oder `\` (ER-T1 und ER-T2 in `docs/urs-allgemein/eingabe-regeln.md`).
- `w` ergibt უ mit U+0302 (/w/); in `ka` und `xmf` ergibt `w` noch ვ.
- IPA der Längen (zum Beispiel [ɑː], [eː], [iː]) ist eine Annahme aus der Vokaltafel bei Tuite (Upper Bal) und nicht als eigener Laut in Wikipedia belegt. Längen gibt es nur in Upper Bal, Cholur und Lashkh, nicht in Lower Bal und Lentekh. ჳი und ჳე werden vor allem in Lower Bal und Lentekh benutzt.
- Wikipedia führt ჶ nur als Variante von /w/ im Dialekt Lentekh; die Tabelle führt ჶ als [f]. ყ und ჴ werden oft als Affrikaten [q͡χʼ] und [q͡χ] gesprochen; die Tabelle bleibt bei [qʼ] und [qʰ].
- Wikipedia führt ხ als /χ/ und ღ als /ʁ/; EURPhon (Upper Bal) ebenfalls, nur fr.wikipedia schreibt [x] und [ɣ]. In `ka` steht ღ als [ɣ].

## Beispiele

| Eingabe | Ausgabe | Quelle | Status |
|---|---|---|---|
| `lushnu nin` | ლუშნუ ნინ | Wikipedia (Svan language), Wiktionary | Entwurf |
| `lic` | ლიც | Wiktionary, Svan lemmas (S6, G8) | Entwurf |
| `k'almakh` | კალმახ | Wiktionary, Svan lemmas | Entwurf |
| `baaq` | ბა̄ჴ | Wiktionary, Svan lemmas (S4, S10) | Entwurf |
| `ləkaertu nin` | ლჷქა̈რთუ ნინ | Wiktionary, Svan lemmas (S9) | Entwurf |
| `gholyaak` | ღოლჲა̄ქ | Wiktionary, Svan lemmas (S10, S11) | Entwurf |
| `baerq'en` | ბა̈რყენ | Wiktionary, Svan lemmas (S4, S9) | Entwurf |
| `c'ərni` | წჷრნი | Wiktionary, Svan adjectives (S3) | Entwurf |
| `eshkhu` | ეშხუ | Omniglot, Svan numbers (ešxu) | Entwurf |
| `bikw` | ბიქუ̂ | Wiktionary, Svan lemmas | Entwurf |

## Offene Punkte

- Beispiele nach ZL-B11: Die Themendatei hat zehn Beispiele aus Wiktionary-Lemmalisten und Omniglot (Ausschnitt, bei Wiktionary Bedeutungen nicht gelesen). Die Spalte „Beispiel“ der Zeichenliste ist noch offen. Für ჱ, ჸ, ჳი, ჳე und die Längen ა̄̈, ო̄̈, უ̄̈ gibt es kein belegtes Wort.
- Quellen nach ZL-B12: Wikipedia (Svan language), Omniglot, Fandom, Tuite, EURPhon und fr.wikipedia nur als Ausschnitt gelesen; die Zeichentabelle von Omniglot nicht gelesen; eurphon.info (Vokale) und Erstquellen nicht gelesen.
- Zeichenliste: Status Entwurf, Beispiele und Längen-IPA offen.
- Kopfwerte (S15): Annahme, Bestätigung offen.
