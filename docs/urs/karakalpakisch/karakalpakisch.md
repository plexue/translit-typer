# Karakalpakisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #430 (Teil von #386). Branch: `docs-urs-turksprachen-9`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `kaa` in `src/04-cyrillic-more.js` (Blob `7a61148`), gebaut mit `cyrx("ж", ...)`: Russisch-Basis, dazu `je`, `ja`, `ju`, `jo` als ж+Vokal.
- Zusatztasten: `j` → ж, `ae`/`ä` → ә, `gh` → ғ, `q` → қ, `ng`/`ñ` → ң, `oe`/`ö` → ө, `ue`/`ü` → ү, `w` → ў, `h` → ҳ, `x` → х, `y` → й, `ı` → ы.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 41 Buchstaben nach der Tabelle der Quelle (von Hand gezählt). Zeichenliste siehe `karakalpakisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `karakalpakisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Karakalpak language (Abschnitt Orthographie) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/04-cyrillic-more.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Quelle nennt für 1940 ein Alphabet mit 35 Buchstaben und zeigt danach eine erweiterte Tabelle; die Zeichenliste folgt der erweiterten Tabelle.
- Latein = Fassung seit 2016.
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `karakalpakisch-fragen.md`.
