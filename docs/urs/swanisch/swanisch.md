# Swanisch (Mchedruli)

Stand: 2026-12-19. Status: Entwurf. Issue: #198. Meilenstein: 1.8.8.

Schema-Id: `sva` (Datei `src/32a-kartvelian.js`, Blob `81835fe2`).
Verwandte Themen: `docs/urs/georgisch/georgisch.md` (`ka`), `docs/urs/mingrelisch/mingrelisch.md` (`xmf`).
Zeichenliste: `docs/urs/swanisch/swanisch-zeichenliste.md`.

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

## Hinweise

- `sva` erbt die `upper`-Tabelle von `ka`. Folgt die URS G3 (keine Großbuchstaben für Ejektive), gilt das auch hier. Das ist eine Annahme und noch nicht entschieden.
- Der Code weicht von S3 bis S14 ab: Er kennt `qh` und `q` für ყ (S4), `ē` → ჱ (S12, S13), `ɔ` → ჸ (S6), `_` und `~` (S14), und er erzeugt `c`, `c'`, `q'`, `'`, `eh`, `we`, `wi`, `ae`, `oe`, `ue` und die Verdopplung nicht. Es gilt die URS; die Abweichungen werden als Issue gemeldet.
- Eingaben, die sich überschneiden: `ae`, `oe`, `ue` (Umlaut) gegenüber den Folgen აე, ოე, უე; Doppelvokale (Länge) gegenüber Folgen wie `ii`; `eh` gegenüber ე plus ჰ; `we` und `wi` gegenüber ვე und ვი mit `v`. Aufgelöst wird das durch den globalen Trenner. Dessen Regel ist hier nicht gelesen.
- `w` ergibt უ mit U+0302 (/w/); in `ka` und `xmf` ergibt `w` noch ვ.
- IPA der Längen (zum Beispiel [ɑː], [eː], [iː]) ist eine Annahme aus der Vokaltafel bei Tuite (Upper Bal) und nicht als eigener Laut in Wikipedia belegt. Längen gibt es nur in Upper Bal, Cholur und Lashkh, nicht in Lower Bal und Lentekh. ჳი und ჳე werden vor allem in Lower Bal und Lentekh benutzt.
- Wikipedia führt ჶ nur als Variante von /w/ im Dialekt Lentekh; die Tabelle führt ჶ als [f]. ყ und ჴ werden oft als Affrikaten [q͡χʼ] und [q͡χ] gesprochen; die Tabelle bleibt bei [qʼ] und [qʰ].
- Wikipedia führt ხ als /χ/ und ღ als /ʁ/; EURPhon (Upper Bal) ebenfalls, nur fr.wikipedia schreibt [x] und [ɣ]. In `ka` steht ღ als [ɣ].

## Offene Punkte

- Beispiele nach ZL-B11 (echte Swanisch-Wörter) fehlen; die Spalte in der Zeichenliste ist leer.
- Quellen nach ZL-B12: Wikipedia (Svan language), Omniglot, Fandom, Tuite, EURPhon und fr.wikipedia nur als Ausschnitt gelesen; die Zeichentabelle von Omniglot nicht gelesen; eurphon.info (Vokale) und Erstquellen nicht gelesen.
- Die Regel des globalen Trenners ist nicht gelesen.
- Zeichenliste: Status Entwurf, Beispiele und Längen-IPA offen.
