# Bosnisch, Serbisch, Kroatisch (bsc): q, w, x, y und Digraph-Großschreibung

Stand: 06.12.2026. Meilenstein 1.8.5. Die Entscheidungen B1 bis B3 sind am 06.12.2026 bestätigt; sie folgen aus M15 und M16 in `docs/urs-1.8.4/montenegrinisch.md` (Fragen F10). Status je Zeile: Entwurf, bestätigt oder Annahme. „Bestätigt“ gilt nur nach ausdrücklicher Bestätigung durch den Nutzer. Issue: #274.

Zusammenhänge: `docs/urs-1.8.5/varianten.md` D8 (`bsc` ersetzt `sr` und `bs`), `docs/urs-1.8.4/montenegrinisch.md` und `montenegrinisch-zeichenliste.md` (Abschnitte C und E).

## Quellen und Lesestand

| Quelle | Lesestand |
|---|---|
| `docs/urs-1.8.5/varianten.md` (D2, D3, D8) | vollständig (Stand `main`, 06.12.2026) |
| `docs/urs-1.8.4/montenegrinisch.md` (M9, M11 bis M13, M15, M16) | vollständig (Branch `docs-urs-beispiele-montenegrinisch`) |
| `src/00-cyrillic-basis.js` (Karte `sr`) | vollständig |
| `src/49-generic.js`, `src/41-context.js` | vollständig |
| `tests/golden.json`, Golden-Erzeuger | nicht gelesen |
| Hinweise zu `sr` und `bs` (`src/37-notes-a.js`) | nicht gelesen |

## Ist-Stand

- Vor #282 (Stand `main`): `sr` und `bs` haben dieselbe Karte (`varianten.md`, Tabelle 1). Sie bildet `q`, `w`, `x`, `y` nicht ab; diese Buchstaben bleiben in der Ausgabe lateinisch. Seit #282 bilden `sr` und `bs` `q w x y`, `tj` und `cj` ab (siehe `docs/urs-1.8.4/serbisch.md`).
- `varianten.md` D8 (bestätigt am 29.11.2026): `sr` und `bs` werden in 1.8.5 durch `bsc` ersetzt (Beschriftung „Bosnisch, Serbisch, Kroatisch“, Karte von `sr`). `cnr` bleibt getrennt und baut auf `SCHEMES.bsc.map` auf.
- `convertGeneric` (`src/49-generic.js`) kann die Großschreibung von `lJ`, `nJ`, `dŽ` und von `Q`, `X` in Wörtern aus Großbuchstaben nicht abbilden (siehe `montenegrinisch-fragen.md` F10).

## Entscheidungen

| Nr. | Entscheidung | Status | Datum |
|---|---|---|---|
| B1 | `bsc` bildet `q`, `w`, `x`, `y` nach M11 und M12 ab: `qu` → кв (das `u` entfällt), `q` → кв, `w` → в, `x` → кс, `y` → ј direkt vor `a e i o u`, sonst и. | bestätigt | 06.12.2026 |
| B2 | Der Schalter aus M15 ist für `bsc` eingeschaltet: Digraphe in jeder Großschreibung, auch `lJ`, `nJ`, `dŽ` (M9, F9), und `Q`, `X` in Wörtern aus Großbuchstaben (M13). | bestätigt; ein Schalter in `convertGeneric` ist nicht gebaut (siehe M15 in `docs/urs-1.8.4/montenegrinisch.md`); das Verhalten nach M9 und M13 gilt für `bsc` in 1.8.5 wie für `sr` und `bs` in 1.8.4 über Vor- und Nachbearbeitung (`src/48b-slavic-q.js`) | 06.12.2026 |
| B3 | Zeitpunkt: mit dem Ersatz von `sr` und `bs` durch `bsc` in 1.8.5 (M16, Option 2). `cnr` wechselt dann auf `SCHEMES.bsc.map` und lässt die eigene `q w x y`-Ergänzung aus 1.8.4 fallen. | bestätigt; der Teil „mit dem Ersatz von `sr` und `bs` durch `bsc` in 1.8.5“ ist für `q w x y` überholt durch S3 in `docs/urs-1.8.4/serbisch.md`: `sr` und `bs` bilden `q w x y`, `tj`, `cj` und die Großschreibung schon in 1.8.4 ab (PR #282); `bsc` übernimmt diese Karte und Nachbearbeitung in 1.8.5 | 06.12.2026 |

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
| `X` in Wort aus Großbuchstaben | КС | Schalter B2 | `XEROX` → КСЕРОКС; `TAXI` → ТАКСИ |
| `Q` in Wort aus Großbuchstaben | КВ | Schalter B2 | `QATAR` → КВАТАР; `FAQ` → ФАКВ |
| `lJ`, `nJ`, `dŽ` | Љ, Њ, Џ | Schalter B2 | `lJudi` → Људи; `nJiva` → Њива; `dŽep` → Џеп |

## Offene Punkte

- `tests/golden.json`: Die Zeilen von `bsc` ersetzen die von `sr` und `bs` (D3). Welche Eingaben `q w x y` oder Großbuchstaben-Digraphe enthalten und sich ändern, ist nicht gelesen.
- Hinweistext für `bsc` (D5, D8): Er soll `q w x y` und den Trenner `\` nennen; nicht entschieden.
- Kroatisch und Bosnisch teilen die Karte; ob Nutzer dort andere Zuordnungen von `q w x y` erwarten, ist nicht geprüft.
- Reihenfolge beim Bau: Schalter in `convertGeneric` zuerst (1.8.4, `cnr`), `bsc` in 1.8.5.
