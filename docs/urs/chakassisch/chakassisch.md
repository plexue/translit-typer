# Chakassisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #437 (Teil von #386). Branch: `docs-urs-gruppe-10`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `kjh` in `src/04-cyrillic-more.js` (Blob `7a61148`), gebaut mit `cyrj(...)`: Russisch-Basis, dazu `je`, `ja`, `ju`, `jo` als й+Vokal.
- Zusatztasten: `gh` → ғ, `ç` → ӌ, `ng`/`ñ` → ӈ, `oe`/`ö` → ӧ, `ue`/`ü` → ӱ, `ï`/`i:` → і, `y` → ы, `j` → й.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 39 Buchstaben nach der Tabelle der Quelle (kyrillisches Alphabet seit 1939, von Hand gezählt). Zeichenliste siehe `chakassisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `chakassisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Khakas language (Abschnitt Orthographie) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/04-cyrillic-more.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Quelle schreibt das Zeichen für /ŋ/ als Ң, das Schema erzeugt ӈ; siehe F1.
- IPA stammt aus den Vokal- und Konsonantentabellen der Quelle (nur für die dort genannten Buchstaben).
- Latein bleibt "-": Die Quelle zeigt nur die historische Fassung 1929 bis 1939.
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `chakassisch-fragen.md`.
