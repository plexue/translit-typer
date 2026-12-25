# Serbisch und Bosnisch: Zeichenliste und Schema

Stand: 06.12.2026. Issue #274, Meilenstein 1.8.4. Status je Zeile: Entwurf, bestätigt oder Annahme. „Bestätigt“ gilt nur nach ausdrücklicher Bestätigung durch den Nutzer.

Zeichentabellen: `serbisch-zeichenliste.md`. Fragen und Widersprüche: `serbisch-fragen.md`. Zusammenhänge: `docs/urs/montenegrinisch/montenegrinisch.md` (M6, M9, M11 bis M13, M15 bis M17), `docs/urs/varianten/varianten.md` (D8) und `docs/urs-allgemein/urs-beispiele.md`.

## Quellen und Lesestand

| Quelle | Lesestand |
|---|---|
| [Wikipedia en: Serbian Cyrillic alphabet](https://en.wikipedia.org/wiki/Serbian_Cyrillic_alphabet) | vollständig (Tastaturabschnitt ohne Inhalt) |
| [mylanguages.org: Serbian Alphabet](https://mylanguages.org/serbian_alphabet.php) | vollständig (30 Buchstaben mit IPA) |
| [Omniglot: Serbian](https://www.omniglot.com/writing/serbian.htm) | Ausschnitt (Seitentext mit Beispieltext in Kyrillisch und Latein gelesen; Alphabettabellen und Excel nicht lesbar) |
| [Wikipedia en: Gaj's Latin alphabet](https://en.wikipedia.org/wiki/Gaj%27s_Latin_alphabet) | zuletzt für Montenegrinisch vollständig gelesen, nicht neu gelesen |
| `src/00-cyrillic-basis.js` (Karte `sr`, Stand `main`) | vollständig |
| `src/33a-cyrillic-v65.js` (Karte `bs`, Blob `63ee41d0`, Branch `serbisch-makedonisch`) | vollständig |
| `src/32b-montenegrin.js` (Blob `72a110ec`), `src/48a-montenegrin.js` (Blob `3d57a4ec`) | vollständig |
| `src/32-cyrillic-kartvelian.js` (Eintrag `cnr`) | Ausschnitt (nur Suchtreffer) |
| `docs/urs/varianten/varianten.md`, `docs/urs/bosnisch-serbisch-kroatisch/bsc.md` (Branch `docs-urs-bsc-qwxy`) | vollständig |
| `docs/urs/montenegrinisch/montenegrinisch.md` (Branch `serbisch-makedonisch`, Blob `fa2ffb02`) | vollständig |
| `src/47-interface.js` (Blob `e9f3efbe`), `src/43-keysof.js` (Blob `2470fb3f`), `tools/build-engine.js` (Blob `129278ee`), `tests/montenegrinisch.test.js` (Blob `ea3994aa`) | vollständig |
| `src/49-generic.js` (Funktion `convertScheme`) | Ausschnitt (nur Suchtreffer) |
| `tests/golden.json` (Blob `27932c09`, Stand vor dem Build) | Ausschnitt (Abruf abgeschnitten; Einträge `sr` und `mk` gelesen) plus Änderungen aus dem `git diff -U0` des Nutzers (Zeilen 46, 48, 56, 58, 1826, 1828) |
| `src/33b-slavic-q.js`, `src/48b-slavic-q.js`, `tests/serbisch-makedonisch.test.js` (Branch, Commit `ebd49c4`) | vollständig (selbst geschrieben, aus dem PR-Diff gelesen) |
| `src/36-examples-a.js` (Blob `249316d1`, `sr`), `src/37-notes-a.js` (Blob `6676c480`, `sr`), `src/40a-examples-v65.js` (Blob `bed8c65e`, `bs`), `src/38-examples-b.js`, `src/39-notes-b.js`, `src/39p-notes-short.js`, `src/40-examples-extra.js`, `src/50a-examples-merged.js` (Hinweise und App-Beispiele zu `sr` und `bs`) | vollständig (06.12.2026) |
| weitere Dateien mit Hinweisen oder Beispielen: `src/39a` bis `39o`, `39q` bis `39v`, `40b` bis `40k` | nicht gelesen |
| [eurphon.info](https://eurphon.info/) | Ausschnitt (Startseite gelesen; Einträge „Serbian (Standard Ekavian)“ und „Croatian“ vorhanden, keine Link-Adressen, deshalb kein Link) |

## Ist-Stand

- Vor #282 (Stand `main`): Die Karte `sr` ist `CORE` (a b v d e z k l m n o p r s t u f) plus `g h i j c č ć š ž đ` und die Aliase `ch sh zh dj dž dzh lj nj` (`src/00-cyrillic-basis.js`). `q`, `w`, `x`, `y`, `tj` und `cj` sind nicht abgebildet.
- Vor #282: `bs` (Label „Bosnisch (Kyrillisch)“) hat in `src/33a-cyrillic-v65.js` dieselben Schlüssel und Werte wie `sr`; `q`, `w`, `x`, `y`, `tj` und `cj` fehlen auch dort.
- `cnr` steht laut Suchtreffer in `src/32-cyrillic-kartvelian.js` als `Object.assign({}, SCHEMES.sr.map, ...)` plus `ś` und `ź` (eine Kopie von `sr`). `src/32b-montenegrin.js` ergänzt `SCHEMES.cnr.map` danach um `sj zj tj cj qu q w x y ya ye yi yo yu` und setzt `SCHEMES.cnr.type = "cnr"`; `src/48a-montenegrin.js` setzt `CONVERTERS.cnr` und `POSTPROCESS.cnr`.
- `varianten.md` D8: `sr` und `bs` werden in 1.8.5 durch `bsc` ersetzt; `bsc.md` (B1 bis B3) liegt nur auf dem Branch `docs-urs-bsc-qwxy`.
- Hinweis zu `sr` (`src/37-notes-a.js`): nennt `c → ц`, die Gajica oder `ch sh zh dj` sowie `lj nj dž/dzh`; nicht genannt sind `q w x y`, `tj`, `cj` und der Trenner `\`. Zu `bs` steht in den gelesenen Dateien kein Hinweis. App-Beispiele: je drei (`sr` in `src/36-examples-a.js`, `bs` in `src/40a-examples-v65.js`), ohne `q w x y`, `tj` und `cj` (beim Lesen geprüft, nicht berechnet); das dritte Beispiel von `sr` benutzt den Trenner (`in\jekcija`). Nicht gelesen: Schriftart zu `sr` und `bs`.
- Seit Commit `ebd49c4` bilden `sr` und `bs` zusätzlich `tj`, `cj`, `q w x y` ab, `mk` `q w x y`, `ǵ` und `ḱ` (S6, S9). Konverter und Nachbearbeitung sind nach Typ und Schema-Id getrennt von `cnr`. Umsetzungsdetails stehen im PR #282. Lokal gemeldet: 332 von 332 Tests bestanden nach dem Merge von `main` (Commit `6853a9b`).

## Entscheidungen

| Nr. | Entscheidung | Status | Datum |
|---|---|---|---|
| S1 | Ablage: `docs/urs-1.8.4/`, Issue #274, Meilenstein 1.8.4. Dateien: `serbisch.md`, `serbisch-zeichenliste.md`, `serbisch-fragen.md`. | bestätigt | 06.12.2026 |
| S2 | Eine URS für `sr` und `bs` (gleiche Karte). | bestätigt | 06.12.2026 |
| S3 | Zeitpunkt (Variante A): `sr` und `bs` bekommen `q w x y` und die Großschreibung jetzt in 1.8.4, wie `cnr`. `bsc` übernimmt die Karte in 1.8.5 mit dem Ersatz von `sr` und `bs`. Überholt den Teil von M16 („`sr` und `bs` bleiben in 1.8.4 unverändert“) und B3 in `bsc.md`; die Anpassung von `bsc.md` steht aus. | bestätigt; Anpassung von M16 und B3 als Statusvermerke erledigt (06.12.2026) | 06.12.2026 |
| S4 | IPA: Gaj's Latin alphabet (breite Werte), wie bei Montenegrinisch. Abweichende Werte der Wikipedia-Seite und von mylanguages.org stehen im Kopf der Zeichenliste. | bestätigt | 06.12.2026 |
| S5 | Ein Branch `serbisch-makedonisch` für Doku und Code, ein PR direkt nach `main`. Erst `docs/`, dann Code. | bestätigt | 06.12.2026 |
| S6 | `q w x y` und die Großschreibung nach M11 bis M13 (B1 und B2 in `bsc.md`, bestätigt am 06.12.2026 für `bsc`; Übertragung auf `sr` und `bs` durch S3). | bestätigt | 06.12.2026 |
| S7 | Zeichenliste, Abschnitte A bis E: Eingaben aus der Karte, Beispiele aus Omniglot oder als Annahme. Zeilen 1 bis 30 und Abschnitte B bis E am 06.12.2026 durchgegangen und mit „Passt“ beziehungsweise „Ja“ bestätigt; die Beispiele ohne Quellenangabe bleiben Annahmen. | bestätigt | 06.12.2026 |
| S8 | Die Aliase `dj`, `ch`, `sh`, `zh`, `dzh` bleiben (wie M7 bei Montenegrinisch). `ch`, `sh`, `zh`, `dzh` am 06.12.2026 bestätigt, `dj` (in Gaj's Latin alphabet belegt) am 06.12.2026 ausdrücklich bestätigt. | bestätigt | 06.12.2026 |
| S9 | Zusätzliche Eingaben `tj` und `cj` für ћ, wie M6 bei Montenegrinisch (Option A, für `sr` und `bs`). Folge wie M17: Für zwei einzelne Buchstaben (zum Beispiel `c\jelina` → цјелина) braucht es den Trenner `\`; ohne Trenner ergibt `cjelina` das Wort ћелина. `sj` und `zj` entfallen, weil es kein ś und ź gibt. | bestätigt | 06.12.2026 |
| S10 | Hinweistext: `sr` und `bs` bekommen in 1.8.4 keinen neuen Hinweis zu `q w x y` und zum Trenner `\`. Ein Hinweis kommt mit `bsc` in 1.8.5 (D8). | bestätigt | 06.12.2026 |
| S11 | Eine abweichende Erwartung von Nutzern des Bosnischen oder Kroatischen an `q w x y` ist nicht bekannt; es gelten B1 und B2 aus `bsc.md` (S6). | bestätigt | 06.12.2026 |
| S12 | `sr` und `bs` werden zu `bsc` zusammengefasst (Bosnisch, Serbisch, Kroatisch). `bs` bekommt keine eigene URS. Bestätigt zugleich D8 in `docs/urs/varianten/varianten.md` (29.11.2026). Umsetzung: Issue #479. | bestätigt | 11.12.2026 |
| S13 | Ist `bsc` umgesetzt, liegt die URS unter `docs/urs/bsc/bsc.md` (mit Zeichenliste und Fragen), nicht mehr unter `docs/urs/serbisch/`. Bis dahin bleibt sie hier. | bestätigt | 11.12.2026 |

## Offene Punkte

- Layout von Zeichenliste und App im Browser am 06.12.2026 geprüft und bestätigt.
- Fragen: `serbisch-fragen.md` (offen: keine).
- App-Beispiele zu `sr` und `bs`: bleiben unverändert (K12, Annahme); Hinweise: S10 (kein neuer Hinweis in 1.8.4).
- Anpassung von M15 und M16 in `montenegrinisch.md` und von B2 und B3 in `bsc.md` (Branch `docs-urs-bsc-qwxy`) als Statusvermerke erledigt; `bsc` übernimmt außerdem `tj` und `cj` (S9) in 1.8.5.
- Code und Tests: umgesetzt auf dem Branch (Commits `ebd49c4`, `6120144`); Abschluss mit dem PR.
- Umzug nach `docs/urs/bsc/bsc.md` nach S13, sobald `bsc` umgesetzt ist (Issue #479); dazu `docs/urs/bosnisch-serbisch-kroatisch/bsc.md` einarbeiten.
