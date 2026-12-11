# Uigurisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #431 (Teil von #386). Branch: `docs-urs-turksprachen-9`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `ug` in `src/04-cyrillic-more.js` (Blob `7a61148`), gebaut mit `cyrx("ж", ...)`: Russisch-Basis, dazu `je`, `ja`, `ju`, `jo` als ж+Vokal.
- Zusatztasten: `j` → ж, `ae`/`ä` → ә, `gh` → ғ, `q` → қ, `ng`/`ñ` → ң, `oe`/`ö` → ө, `ue`/`ü` → ү, `h` → һ, `x` → х, `y` → й, `ı` → ы.
- Für Җ gibt es im Schema keine Taste.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 36 Buchstaben nach der Tabelle der Quelle (von Hand gezählt). Zeichenliste siehe `uigurisch-kyrillisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `uigurisch-kyrillisch` (Hilfeseite nicht gelesen; Abgrenzung zur arabischen Schrift) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Uyghur Cyrillic alphabet | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/04-cyrillic-more.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Quelle nennt mehrere IPA-Werte je Buchstabe (zum Beispiel für А, И, О, У); sie stehen unverändert in der Zeichenliste.
- Die Spalte Latein bleibt "-", weil die Quelle keine lateinische Fassung für diese Schrift nennt.
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `uigurisch-kyrillisch-fragen.md`.
