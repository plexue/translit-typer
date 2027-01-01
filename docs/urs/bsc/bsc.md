# Bosnisch, Serbisch, Kroatisch (bsc): Schema, Entscheidungen und Ist-Stand

Stand: 2027-01-01. Issues #274 und #479, Meilenstein 1.8.5. Schema-Id `bsc` (ersetzt `sr` und `bs`). Status je Zeile: Entwurf, bestätigt oder Annahme. „Bestätigt“ gilt nur nach ausdrücklicher Bestätigung durch den Nutzer. Zusammengeführt am 2027-01-01 nach S13 aus `docs/urs/serbisch/serbisch.md` (Stand 06.12.2026, Meilenstein 1.8.4) und `docs/urs/bosnisch-serbisch-kroatisch/bsc.md` (Stand 2027-01-01, Meilenstein 1.8.5). Die Texte der Einträge sind wörtlich übernommen; neu sind dieser Kopf und die Vermerke „überholt“ bei S1, S3, S5 und S10. Die Angaben „`sr` und `bs`“ in den übernommenen Abschnitten beschreiben den Stand vor #479.

Zeichentabellen: `bsc-zeichenliste.md`. Fragen und Widersprüche: `bsc-fragen.md`. Zusammenhänge: `docs/urs/montenegrinisch/montenegrinisch.md` (M6, M9, M11 bis M13, M15 bis M17), `docs/urs/varianten/varianten.md` (D8) und `docs/urs-allgemein/urs-beispiele.md`.

## Quellen und Lesestand

### Aus `serbisch.md` (Stand 06.12.2026)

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

### Aus `bsc.md` (Stand 2027-01-01)

| Quelle | Lesestand |
|---|---|
| `docs/urs/varianten/varianten.md` (D2, D3, D8) | vollständig (Stand `main`, 06.12.2026) |
| `docs/urs/montenegrinisch/montenegrinisch.md` (M9, M11 bis M13, M15, M16) | vollständig (Branch `docs-urs-beispiele-montenegrinisch`) |
| `src/00-cyrillic-basis.js` (Karte `sr`) | vollständig |
| `src/49-generic.js`, `src/41-context.js` | vollständig |
| `src/48a-montenegrin.js` (Blob `3d57a4ec`), `src/48b-slavic-q.js` (Blob `bd5598c7`) | vollständig (06.12.2026) |
| `docs/urs/serbisch/serbisch.md` (Blob `82a757fe`), `serbisch-fragen.md` (Blob `35621272`) | vollständig (Branch `serbisch-makedonisch`, 06.12.2026) |
| `tests/golden.json`, Golden-Erzeuger | nicht gelesen |
| Hinweise zu `sr` und `bs` (`src/37-notes-a.js`, Blob `6676c480`) | vollständig (06.12.2026; `sr` hat einen Hinweis, zu `bs` steht in den gelesenen Dateien keiner) |

## Ist-Stand

### Früherer Ist-Stand (aus `serbisch.md`, vor #479)

- Vor #282 (Stand `main`): Die Karte `sr` ist `CORE` (a b v d e z k l m n o p r s t u f) plus `g h i j c č ć š ž đ` und die Aliase `ch sh zh dj dž dzh lj nj` (`src/00-cyrillic-basis.js`). `q`, `w`, `x`, `y`, `tj` und `cj` sind nicht abgebildet.
- Vor #282: `bs` (Label „Bosnisch (Kyrillisch)“) hat in `src/33a-cyrillic-v65.js` dieselben Schlüssel und Werte wie `sr`; `q`, `w`, `x`, `y`, `tj` und `cj` fehlen auch dort.
- `cnr` steht laut Suchtreffer in `src/32-cyrillic-kartvelian.js` als `Object.assign({}, SCHEMES.sr.map, ...)` plus `ś` und `ź` (eine Kopie von `sr`). `src/32b-montenegrin.js` ergänzt `SCHEMES.cnr.map` danach um `sj zj tj cj qu q w x y ya ye yi yo yu` und setzt `SCHEMES.cnr.type = "cnr"`; `src/48a-montenegrin.js` setzt `CONVERTERS.cnr` und `POSTPROCESS.cnr`.
- `varianten.md` D8: `sr` und `bs` werden in 1.8.5 durch `bsc` ersetzt; `bsc.md` (B1 bis B3) liegt nur auf dem Branch `docs-urs-bsc-qwxy`.
- Hinweis zu `sr` (`src/37-notes-a.js`): nennt `c → ц`, die Gajica oder `ch sh zh dj` sowie `lj nj dž/dzh`; nicht genannt sind `q w x y`, `tj`, `cj` und der Trenner `\`. Zu `bs` steht in den gelesenen Dateien kein Hinweis. App-Beispiele: je drei (`sr` in `src/36-examples-a.js`, `bs` in `src/40a-examples-v65.js`), ohne `q w x y`, `tj` und `cj` (beim Lesen geprüft, nicht berechnet); das dritte Beispiel von `sr` benutzt den Trenner (`in\jekcija`). Nicht gelesen: Schriftart zu `sr` und `bs`.
- Seit Commit `ebd49c4` bilden `sr` und `bs` zusätzlich `tj`, `cj`, `q w x y` ab, `mk` `q w x y`, `ǵ` und `ḱ` (S6, S9). Konverter und Nachbearbeitung sind nach Typ und Schema-Id getrennt von `cnr`. Umsetzungsdetails stehen im PR #282. Lokal gemeldet: 332 von 332 Tests bestanden nach dem Merge von `main` (Commit `6853a9b`).

### Ist-Stand (aus `bsc.md`)

- Vor #282 (Stand `main`): `sr` und `bs` haben dieselbe Karte (`varianten.md`, Tabelle 1). Sie bildet `q`, `w`, `x`, `y` nicht ab; diese Buchstaben bleiben in der Ausgabe lateinisch. Seit #282 bilden `sr` und `bs` `q w x y`, `tj` und `cj` ab (siehe `docs/urs/serbisch/serbisch.md`).
- `varianten.md` D8 (bestätigt am 29.11.2026): `sr` und `bs` werden in 1.8.5 durch `bsc` ersetzt (Beschriftung „Bosnisch, Serbisch, Kroatisch“, Karte von `sr`). `cnr` bleibt getrennt und baut auf `SCHEMES.bsc.map` auf.
- `convertGeneric` (`src/49-generic.js`) kann die Großschreibung von `lJ`, `nJ`, `dŽ` und von `Q`, `X` in Wörtern aus Großbuchstaben nicht abbilden (siehe `montenegrinisch-fragen.md` F10). In #282 über Vor- und Nachbearbeitung je Schema umgesetzt (`src/48a-montenegrin.js`, `src/48b-slavic-q.js`); `convertGeneric` bleibt unverändert.

## Entscheidungen

| Nr. | Entscheidung | Status | Datum |
|---|---|---|---|
| S1 | Ablage: `docs/urs-1.8.4/`, Issue #274, Meilenstein 1.8.4. Dateien: `serbisch.md`, `serbisch-zeichenliste.md`, `serbisch-fragen.md`. | bestätigt; Vermerk 2027-01-01: überholt durch S13 (Ablage `docs/urs/bsc/`) | 06.12.2026 |
| S2 | Eine URS für `sr` und `bs` (gleiche Karte). | bestätigt | 06.12.2026 |
| S3 | Zeitpunkt (Variante A): `sr` und `bs` bekommen `q w x y` und die Großschreibung jetzt in 1.8.4, wie `cnr`. `bsc` übernimmt die Karte in 1.8.5 mit dem Ersatz von `sr` und `bs`. Überholt den Teil von M16 („`sr` und `bs` bleiben in 1.8.4 unverändert“) und B3 in `bsc.md`; die Anpassung von `bsc.md` steht aus. | bestätigt; Anpassung von M16 und B3 als Statusvermerke erledigt (06.12.2026); Vermerk 2027-01-01: der Satz „die Anpassung von `bsc.md` steht aus“ ist überholt (B2 und B3 sind angepasst) | 06.12.2026 |
| S4 | IPA: Gaj's Latin alphabet (breite Werte), wie bei Montenegrinisch. Abweichende Werte der Wikipedia-Seite und von mylanguages.org stehen im Kopf der Zeichenliste. | bestätigt | 06.12.2026 |
| S5 | Ein Branch `serbisch-makedonisch` für Doku und Code, ein PR direkt nach `main`. Erst `docs/`, dann Code. | bestätigt; Vermerk 2027-01-01: für #479 gilt der Branch `bsc-479`, die Reihenfolge erst `docs/`, dann Code bleibt | 06.12.2026 |
| S6 | `q w x y` und die Großschreibung nach M11 bis M13 (B1 und B2 in `bsc.md`, bestätigt am 06.12.2026 für `bsc`; Übertragung auf `sr` und `bs` durch S3). | bestätigt | 06.12.2026 |
| S7 | Zeichenliste, Abschnitte A bis E: Eingaben aus der Karte, Beispiele aus Omniglot oder als Annahme. Zeilen 1 bis 30 und Abschnitte B bis E am 06.12.2026 durchgegangen und mit „Passt“ beziehungsweise „Ja“ bestätigt; die Beispiele ohne Quellenangabe bleiben Annahmen. | bestätigt | 06.12.2026 |
| S8 | Die Aliase `dj`, `ch`, `sh`, `zh`, `dzh` bleiben (wie M7 bei Montenegrinisch). `ch`, `sh`, `zh`, `dzh` am 06.12.2026 bestätigt, `dj` (in Gaj's Latin alphabet belegt) am 06.12.2026 ausdrücklich bestätigt. | bestätigt | 06.12.2026 |
| S9 | Zusätzliche Eingaben `tj` und `cj` für ћ, wie M6 bei Montenegrinisch (Option A, für `sr` und `bs`). Folge wie M17: Für zwei einzelne Buchstaben (zum Beispiel `c\jelina` → цјелина) braucht es den Trenner `\`; ohne Trenner ergibt `cjelina` das Wort ћелина. `sj` und `zj` entfallen, weil es kein ś und ź gibt. | bestätigt | 06.12.2026 |
| S10 | Hinweistext: `sr` und `bs` bekommen in 1.8.4 keinen neuen Hinweis zu `q w x y` und zum Trenner `\`. Ein Hinweis kommt mit `bsc` in 1.8.5 (D8). | bestätigt; Vermerk 2027-01-01: für `bsc` überholt durch B6 | 06.12.2026 |
| S11 | Eine abweichende Erwartung von Nutzern des Bosnischen oder Kroatischen an `q w x y` ist nicht bekannt; es gelten B1 und B2 (S6). | bestätigt | 06.12.2026 |
| S12 | `sr` und `bs` werden zu `bsc` zusammengefasst (Bosnisch, Serbisch, Kroatisch). `bs` bekommt keine eigene URS. Bestätigt zugleich D8 in `docs/urs/varianten/varianten.md` (29.11.2026). Umsetzung: Issue #479. | bestätigt | 11.12.2026 |
| S13 | Ist `bsc` umgesetzt, liegt die URS unter `docs/urs/bsc/bsc.md` (mit Zeichenliste und Fragen), nicht mehr unter `docs/urs/serbisch/`. Bis dahin bleibt sie hier. | bestätigt | 11.12.2026 |
| B1 | `bsc` bildet `q`, `w`, `x`, `y` nach M11 und M12 ab: `qu` → кв (das `u` entfällt), `q` → кв, `w` → в, `x` → кс, `y` → ј direkt vor `a e i o u`, sonst и. | bestätigt | 06.12.2026 |
| B2 | Für `bsc` gilt dasselbe Verhalten wie für `sr` und `bs` nach M15: Digraphe in jeder Großschreibung, auch `lJ`, `nJ`, `dŽ` (M9, F9), und `Q`, `X` in Wörtern aus Großbuchstaben (M13), umgesetzt über Vorverarbeitung und Nachbearbeitung (kein Schalter in `convertGeneric`). | bestätigt (Wortlaut neu gefasst 06.12.2026, folgt M15); bisheriger Wortlaut („Der Schalter aus M15 ist für `bsc` eingeschaltet …“) in Commit `b75f528` | 06.12.2026 |
| B3 | Zeitpunkt: `sr` und `bs` bilden `q w x y`, `tj`, `cj` und die Großschreibung schon in 1.8.4 ab (S3 in `docs/urs/serbisch/serbisch.md`, M16). In 1.8.5 ersetzt `bsc` `sr` und `bs` und übernimmt deren Karte und Nachbearbeitung; `cnr` wechselt dann auf `SCHEMES.bsc.map` und lässt die eigene `q w x y`-Ergänzung aus 1.8.4 fallen. | bestätigt (Wortlaut neu gefasst 06.12.2026, folgt M16 und S3); bisheriger Wortlaut in Commit `b75f528` | 06.12.2026 |
| B4 | `bsar` (Bosnisch in Arabischer Schrift, Arebica, `src/29b-arebica.js`) bleibt beim Ersatz von `sr` und `bs` durch `bsc` ein eigener Eintrag der Liste. `bsc` bekommt keine Varianten (`variants`). Die Variante nach D8 und D10 in `docs/urs/varianten/varianten.md` folgt mit dem Mechanismus `variantOf` (Issue #246, Meilenstein 1.8.7). Schränkt D8 bis dahin ein. | bestätigt (Nutzer, Option A) | 2027-01-01 |
| B5 | Zeitpunkt: Der Ersatz von `sr` und `bs` durch `bsc` (Issue #479) erfolgt in Version 1.8.5. Überholt die Angabe in D12 (`docs/urs/varianten/varianten.md`), der Zeitpunkt bleibe offen. | Annahme (Meilenstein von #479 ist 1.8.5; Nutzer 2027-01-01: nur Issues für 1.8.5) | 2027-01-01 |
| B6 | Hinweistext für `bsc` (D5, D8, S10): Der bisherige Hinweis von `sr` bleibt wörtlich unverändert und gilt für `bsc`: „c → ц · Gajica (č ć š ž đ) oder ch, sh, zh, dj · lj, nj, dž/dzh“. `q w x y`, `tj`, `cj` und der Trenner `\` werden im Hinweis nicht genannt. Keine Aussage zur Amtlichkeit der Schrift (D8). | bestätigt (Nutzer, Option B) | 2027-01-01 |
| B7 | Suchbegriffe für `bsc` (`addAlias` in `script.js`): „bosnisch bosnian bosanski bosnien serbokroatisch serbisch serbian srpski kroatisch croatian hrvatski“. Die ersten fünf stammen von `bs`, die übrigen sechs sind ergänzt (Fundstelle in `docs/urs/varianten/varianten.md`, dort als Annahme). In der Liste der kyrillischen Schriften (`kyrillisch kyrillische cyrillic`) steht `bsc` an der Stelle von `sr`, `bs` entfällt. | bestätigt (Nutzer, Option A) | 2027-01-01 |

## Offene Punkte

### Aus `serbisch.md`

- Layout von Zeichenliste und App im Browser am 06.12.2026 geprüft und bestätigt.
- Fragen: `bsc-fragen.md` (offen: keine).
- App-Beispiele zu `sr` und `bs`: bleiben unverändert (K12, Annahme); Hinweise: S10 (kein neuer Hinweis in 1.8.4).
- Anpassung von M15 und M16 in `montenegrinisch.md` und von B2 und B3 in `bsc.md` (Branch `docs-urs-bsc-qwxy`) als Statusvermerke erledigt; `bsc` übernimmt außerdem `tj` und `cj` (S9) in 1.8.5.
- Code und Tests: umgesetzt auf dem Branch (Commits `ebd49c4`, `6120144`); Abschluss mit dem PR.
- Umzug nach `docs/urs/bsc/bsc.md` nach S13, sobald `bsc` umgesetzt ist (Issue #479); dazu `docs/urs/bosnisch-serbisch-kroatisch/bsc.md` einarbeiten. Vermerk 2027-01-01: erledigt mit dieser Datei.

### Aus `bsc.md`

- `tests/golden.json`: Die Zeilen von `bsc` ersetzen die von `sr` und `bs` (D3). In #282 ändern sich bei `sr`, `bs` und `mk` je die 4. und 6. Beispielzeile (`serbisch-fragen.md` F6). Ob der Ersatz durch `bsc` weitere Zeilen ändert, ist nicht gelesen. Vermerk 2027-01-01: Laut `git diff -U0` des Nutzers wird die Zeile `sr` zu `bsc` und der Block `bs` entfällt; weitere Zeilen ändern sich nicht.
- Kroatisch und Bosnisch teilen die Karte; eine abweichende Erwartung von Nutzern an `q w x y` ist nicht bekannt (S11, F7 in `bsc-fragen.md`).
- Reihenfolge beim Bau: `cnr` (`48a`) sowie `sr`, `bs` und `mk` (`48b`) in 1.8.4, danach übernimmt `bsc` in 1.8.5 Karte und Nachbearbeitung.
