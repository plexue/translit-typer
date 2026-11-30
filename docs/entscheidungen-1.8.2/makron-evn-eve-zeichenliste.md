# Makron bei Evenki und Ewenisch, Zeichenliste und Testfälle (Version 1.8.2)

Stand: 2026-11-30. Status: Entwurf (die Eingaben sind bestätigt, die Testfälle sind eine Annahme). Die Entscheidungen L1 bis L17 stehen in `docs/entscheidungen-1.8.2/makron-evn-eve.md`. In dieser Datei steht `+ U+0304` für das kombinierende Makron nach dem Zeichen davor.

## Evenki (`evn`): Verdoppelung (L7, L9)

| Eingabe | Ausgabe |
|---|---|
| `aa` | `а` + U+0304 |
| `ee` | `э` + U+0304 |
| `ii` | `и` + U+0304 |
| `oo` | `о` + U+0304 |
| `uu` | `у` + U+0304 |
| `yy` | `ы` + U+0304 |
| `yaa`, `jaa` | `я` + U+0304 |
| `yee`, `jee` | `е` + U+0304 |
| `yuu`, `juu` | `ю` + U+0304 |
| `yoo`, `joo` | `ё` + U+0304 |

Variante 1 gilt zusätzlich: jedes Zeichen aus der Tabelle plus U+0304, zum Beispiel `a` + U+0304, `eh` + U+0304, `ye` + U+0304.

## Ewenisch (`eve`): gleiche Tabelle plus langes `ө` (L12, L13)

Alle Zeilen von `evn` gelten auch bei `eve`. Dazu kommt:

| Eingabe | Ausgabe |
|---|---|
| `öö`, `oeoe` | `ө` + U+0304 |
| `ö` + U+0304, `oe` + U+0304 | `ө` + U+0304 |
| `ō` | `о` + U+0304 (L11) |

## Testfälle (Entwurf, Annahme)

| Schema | Eingabe | Erwartung |
|---|---|---|
| `evn` | `a` + U+0304 | `а` + U+0304 |
| `evn` | `eh` + U+0304 | `э` + U+0304 |
| `evn` | `e` + U+0304 | `э` + U+0304 |
| `evn` | `ye` + U+0304 | `е` + U+0304 |
| `evn` | `y` + U+0304 | `ы` + U+0304 |
| `evn` | `i` + U+0304 | `и` + U+0304 |
| `evn` | `aa` | `а` + U+0304 |
| `evn` | `ee` | `э` + U+0304 |
| `evn` | `yee` | `е` + U+0304 |
| `evn` | `jee` | `е` + U+0304 |
| `evn` | `yy` | `ы` + U+0304 |
| `evn` | `y` | `ы` |
| `evn` | `ja` | `я` |
| `evn` | `je` | `е` |
| `evn` | `e` mitten im Wort | `э` |
| `evn` | `a\a` | `аа` |
| `evn` | `Aa` | `А` + U+0304 |
| `eve` | `e` | `э` |
| `eve` | `ee` | `э` + U+0304 |
| `eve` | `ye` | `е` |
| `eve` | `yee` | `е` + U+0304 |
| `eve` | `aa` | `а` + U+0304 |
| `eve` | `ō` | `о` + U+0304 |
| `eve` | `o` + U+0304 | `о` + U+0304 |
| `eve` | `öö` | `ө` + U+0304 |
| `eve` | `oeoe` | `ө` + U+0304 |
| `eve` | `ö` + U+0304 | `ө` + U+0304 |
| `eve` | `oe` + U+0304 | `ө` + U+0304 |

Dazu `npm run golden` und `git diff --numstat`. Annahme (nicht bestätigt, Stand 2026-11-30): In `tests/golden.json` dürfen nur geänderte `evn`- und `eve`-Zeilen gelöscht werden, jede einzeln im Diff begründet durch L3, L8, L11 oder L12; Zeilen anderer Schriften bleiben unverändert. Die Prüfung in `tests/property.test.js` (jeder Schlüssel allein getippt ergibt seinen Eintrag) gilt für die neuen Schlüssel mit.
