# Krimtatarisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #451 (Teil von #386). Branch: `docs-urs-gruppe-13`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `crh` in `src/32-cyrillic-kartvelian.js` (Blob `293a839`), Russisch-Basis mit `jo`/`ju`/`ja`/`je` → й+Vokal ersetzt durch die Basis der Funktion `cyrj`.
- Zusatztasten: `c` → ц, `gh`/`ğ` → гъ, `q` → къ, `ng`/`ñ` → нъ, `dj` → дж, `ç` → ч, `ş` → ш, `ı` → ы, `x` → х, `y` → ы, `j` → й.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 37 Zellen der Kyrillisch-Tabelle in Wikipedia (en), Crimean Tatar alphabet (von Hand gezählt; Гъ, Къ, Нъ, Дж zählen als eigene Zellen). Zeichenliste siehe `krimtatarisch-kyrillisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `krimtatarisch-kyrillisch` (Hilfeseite nicht gelesen; Abgrenzung zur lateinischen und arabischen Schrift) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Crimean Tatar alphabet (Abschnitte Cyrillic script, Correspondence table) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/32-cyrillic-kartvelian.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Spalte Latein folgt der Korrespondenztabelle der Quelle (heutige Latein-Fassung von 1992); bei Ё, Е, О, У, Ю, Я hängt sie von der Stellung im Wort ab.
- Die Quelle gibt für das Kyrillische keine IPA-Werte an; IPA bleibt "-".
- Das Kyrillische wurde 1938 eingeführt (laut Quelle); das Schema heißt "Kyrillisch" ohne Jahresangabe.
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `krimtatarisch-kyrillisch-fragen.md`.
