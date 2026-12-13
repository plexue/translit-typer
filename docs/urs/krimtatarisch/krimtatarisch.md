# Krimtatarisch, Entscheidungen

Stand: 2026-12-13. Status: Entwurf. Issue: #451 (Teil von #386). Branch: `docs-urs-gruppe-13`.
Alle Einträge sind Entwurf oder Annahme, außer ausdrücklich als bestätigt gekennzeichnet.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `crh` in `src/32-cyrillic-kartvelian.js` (Blob `293a839`, später Blob `11d12b7` in der Codesuche gemeldet), Russisch-Basis mit `jo`/`ju`/`ja`/`je` → й+Vokal ersetzt durch die Basis der Funktion `cyrj`.
- Zusatztasten: `c` → ц, `gh`/`ğ` → гъ, `q` → къ, `ng`/`ñ` → нъ, `dj` → дж, `ç` → ч, `ş` → ш, `ı` → ы, `x` → х, `y` → ы, `j` → й.
- Schema-Label heute: "Krimtatarisch (Kyrillisch)". Die Hilfeseite ist nicht gelesen.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 37 Zellen der Kyrillisch-Tabelle in Wikipedia (en), Crimean Tatar alphabet (von Hand gezählt; Гъ, Къ, Нъ, Дж zählen als eigene Zellen). Zeichenliste siehe `krimtatarisch-zeichenliste.md`, Abschnitt Kyrillisch | Annahme | 2026-12-11 |
| E2 | Ordnername | `krimtatarisch` (Ordner nach der Sprache ohne Schrift, AU-O2). Ersetzt den früheren Namen `krimtatarisch-kyrillisch` (Annahme vom 2026-12-11) | bestätigt (Nutzer) | 2026-12-13 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |
| E4 | Variante Arabisch | Die arabische Schrift kommt später als Variante dazu, als eigener Abschnitt in der Zeichenliste (ZL-B9). Umfang, Quellen und Eingabe sind offen | bestätigt (Nutzer; Umfang offen) | 2026-12-13 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Crimean Tatar alphabet (Abschnitte Cyrillic script, Correspondence table) | Ausschnitt |
| Wikipedia (de), Krimtatarische Sprache (Kyrillisches Alphabet, Lateinisches Alphabet mit IPA) | Ausschnitt |
| Omniglot | nicht gelesen (Abruf fehlgeschlagen) |
| Fandom (languages.fandom.com) | nicht gelesen (Abruf fehlgeschlagen) |
| Eurphon (eurphon.info) | Ausschnitt (Startseite; Sprachseite nicht gelesen) |
| `src/32-cyrillic-kartvelian.js` | vollständig (Stand 2026-12-11, Issue #451) |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Spalte Latein folgt der Korrespondenztabelle der Quelle (heutige Latein-Fassung von 1992); bei Ё, Е, О, У, Ю, Я hängt sie von der Stellung im Wort ab.
- IPA: Die Quellen geben für das Kyrillische keine Werte an. Die Werte der Zeichenliste sind über Kyrillisch, Latein (1992) und die IPA-Angaben der de-Wikipedia für das Lateinische abgeleitet. Das ist eine Annahme; sieben Zeilen bleiben "-".
- Das Kyrillische wurde 1938 eingeführt (laut Quelle); das Schema heißt "Kyrillisch" ohne Jahresangabe.
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `krimtatarisch-fragen.md`.
