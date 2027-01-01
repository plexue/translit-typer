# Bosnisch, Serbisch, Kroatisch (bsc): q, w, x, y und Digraph-Großschreibung

Stand: 2027-01-01 (B4 bis B7 ergänzt, 2027-01-01; zuvor 06.12.2026). Meilenstein 1.8.5. Die Entscheidungen B1 bis B3 sind am 06.12.2026 bestätigt; B2 und B3 sind am 06.12.2026 neu gefasst und folgen M15 und M16 in `docs/urs/montenegrinisch/montenegrinisch.md` (Fragen F10). Status je Zeile: Entwurf, bestätigt oder Annahme. „Bestätigt“ gilt nur nach ausdrücklicher Bestätigung durch den Nutzer. Issue: #274.

Zusammenhänge: `docs/urs/varianten/varianten.md` D8 (`bsc` ersetzt `sr` und `bs`), `docs/urs/montenegrinisch/montenegrinisch.md` und `montenegrinisch-zeichenliste.md` (Abschnitte C und E).

## Quellen und Lesestand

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

- Vor #282 (Stand `main`): `sr` und `bs` haben dieselbe Karte (`varianten.md`, Tabelle 1). Sie bildet `q`, `w`, `x`, `y` nicht ab; diese Buchstaben bleiben in der Ausgabe lateinisch. Seit #282 bilden `sr` und `bs` `q w x y`, `tj` und `cj` ab (siehe `docs/urs/serbisch/serbisch.md`).
- `varianten.md` D8 (bestätigt am 29.11.2026): `sr` und `bs` werden in 1.8.5 durch `bsc` ersetzt (Beschriftung „Bosnisch, Serbisch, Kroatisch“, Karte von `sr`). `cnr` bleibt getrennt und baut auf `SCHEMES.bsc.map` auf.
- `convertGeneric` (`src/49-generic.js`) kann die Großschreibung von `lJ`, `nJ`, `dŽ` und von `Q`, `X` in Wörtern aus Großbuchstaben nicht abbilden (siehe `montenegrinisch-fragen.md` F10). In #282 über Vor- und Nachbearbeitung je Schema umgesetzt (`src/48a-montenegrin.js`, `src/48b-slavic-q.js`); `convertGeneric` bleibt unverändert.

## Entscheidungen

| Nr. | Entscheidung | Status | Datum |
|---|---|---|---|
| B1 | `bsc` bildet `q`, `w`, `x`, `y` nach M11 und M12 ab: `qu` → кв (das `u` entfällt), `q` → кв, `w` → в, `x` → кс, `y` → ј direkt vor `a e i o u`, sonst и. | bestätigt | 06.12.2026 |
| B2 | Für `bsc` gilt dasselbe Verhalten wie für `sr` und `bs` nach M15: Digraphe in jeder Großschreibung, auch `lJ`, `nJ`, `dŽ` (M9, F9), und `Q`, `X` in Wörtern aus Großbuchstaben (M13), umgesetzt über Vorverarbeitung und Nachbearbeitung (kein Schalter in `convertGeneric`). | bestätigt (Wortlaut neu gefasst 06.12.2026, folgt M15); bisheriger Wortlaut („Der Schalter aus M15 ist für `bsc` eingeschaltet …“) in Commit `b75f528` | 06.12.2026 |
| B3 | Zeitpunkt: `sr` und `bs` bilden `q w x y`, `tj`, `cj` und die Großschreibung schon in 1.8.4 ab (S3 in `docs/urs/serbisch/serbisch.md`, M16). In 1.8.5 ersetzt `bsc` `sr` und `bs` und übernimmt deren Karte und Nachbearbeitung; `cnr` wechselt dann auf `SCHEMES.bsc.map` und lässt die eigene `q w x y`-Ergänzung aus 1.8.4 fallen. | bestätigt (Wortlaut neu gefasst 06.12.2026, folgt M16 und S3); bisheriger Wortlaut in Commit `b75f528` | 06.12.2026 |
| B4 | `bsar` (Bosnisch in Arabischer Schrift, Arebica, `src/29b-arebica.js`) bleibt beim Ersatz von `sr` und `bs` durch `bsc` ein eigener Eintrag der Liste. `bsc` bekommt keine Varianten (`variants`). Die Variante nach D8 und D10 in `docs/urs/varianten/varianten.md` folgt mit dem Mechanismus `variantOf` (Issue #246, Meilenstein 1.8.7). Schränkt D8 bis dahin ein. | bestätigt (Nutzer, Option A) | 2027-01-01 |
| B5 | Zeitpunkt: Der Ersatz von `sr` und `bs` durch `bsc` (Issue #479) erfolgt in Version 1.8.5. Überholt die Angabe in D12 (`docs/urs/varianten/varianten.md`), der Zeitpunkt bleibe offen. | Annahme (Meilenstein von #479 ist 1.8.5; Nutzer 2027-01-01: nur Issues für 1.8.5) | 2027-01-01 |
| B6 | Hinweistext für `bsc` (D5, D8, S10): Der bisherige Hinweis von `sr` bleibt wörtlich unverändert und gilt für `bsc`: „c → ц · Gajica (č ć š ž đ) oder ch, sh, zh, dj · lj, nj, dž/dzh“. `q w x y`, `tj`, `cj` und der Trenner `\` werden im Hinweis nicht genannt. Keine Aussage zur Amtlichkeit der Schrift (D8). | bestätigt (Nutzer, Option B) | 2027-01-01 |
| B7 | Suchbegriffe für `bsc` (`addAlias` in `script.js`): „bosnisch bosnian bosanski bosnien serbokroatisch serbisch serbian srpski kroatisch croatian hrvatski“. Die ersten fünf stammen von `bs`, die übrigen sechs sind ergänzt (Fundstelle in `docs/urs/varianten/varianten.md`, dort als Annahme). In der Liste der kyrillischen Schriften (`kyrillisch kyrillische cyrillic`) steht `bsc` an der Stelle von `sr`, `bs` entfällt. | bestätigt (Nutzer, Option A) | 2027-01-01 |

## Zeichentabelle: geänderte Zeilen

Alle anderen Zeilen bleiben wie in der Karte von `sr`. Die Beispiele sind mit einer Nachbildung der Regeln berechnet, nicht mit der Engine (Annahme).

| Eingabe | Ausgabe | Bedingung | Beispiele (Annahme) |
|---|---|---|---|
| `qu` | кв | das `u` entfällt | `quiz` → квиз; `quota` → квота; `aqua` → аква |
| `q` | кв | ohne folgendes `u` | `qatar` → кватар; `faq` → факв; `qigong` → квигонг |
| `w` | в | immer | `web` → веб; `wifi` → вифи; `kiwi` → киви |
| `x` | кс | immer | `xerox` → ксерокс; `taxi` → такси; `xenon` → ксенон |
| `y` | ј | direkt vor `a e i o u` | `yoga` → јога; `yuan` → јуан; `Yemen` → Јемен |
| `y` | и | sonst | `system` → систем; `hobby` → хобби; `gym` → гим |
| `Qu`, `QU` | Кв, КВ | Großschreibung | `Quiz` → Квиз; `QUIZ` → КВИЗ |
| `X` in Wort aus Großbuchstaben | КС | B2 (Vor- und Nachbearbeitung) | `XEROX` → КСЕРОКС; `TAXI` → ТАКСИ |
| `Q` in Wort aus Großbuchstaben | КВ | B2 (Vor- und Nachbearbeitung) | `QATAR` → КВАТАР; `FAQ` → ФАКВ |
| `lJ`, `nJ`, `dŽ` | Љ, Њ, Џ | B2 (Vor- und Nachbearbeitung) | `lJudi` → Људи; `nJiva` → Њива; `dŽep` → Џеп |
| `tj`, `cj` | ћ | ohne Trenner `\` dazwischen (S9) | `cjelina` → ћелина; `c\jelina` → цјелина |

## Offene Punkte

- `tests/golden.json`: Die Zeilen von `bsc` ersetzen die von `sr` und `bs` (D3). In #282 ändern sich bei `sr`, `bs` und `mk` je die 4. und 6. Beispielzeile (`serbisch-fragen.md` F6). Ob der Ersatz durch `bsc` weitere Zeilen ändert, ist nicht gelesen.
- Kroatisch und Bosnisch teilen die Karte; eine abweichende Erwartung von Nutzern an `q w x y` ist nicht bekannt (S11, F7 in `serbisch-fragen.md`).
- Reihenfolge beim Bau: `cnr` (`48a`) sowie `sr`, `bs` und `mk` (`48b`) in 1.8.4, danach übernimmt `bsc` in 1.8.5 Karte und Nachbearbeitung.
