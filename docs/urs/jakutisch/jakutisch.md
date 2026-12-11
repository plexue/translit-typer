# Jakutisch (Sacha, Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #433 (Teil von #386). Branch: `docs-urs-turksprachen-9`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `sah` in `src/04-cyrillic-more.js` (Blob `7a61148`), gebaut mit `cyrj(...)`: Russisch-Basis, dazu `je`, `ja`, `ju`, `jo` als й+Vokal.
- Zusatztasten: `e` → э, `ye` → е, `gh` → ҕ, `ng`/`ñ` → ҥ, `oe`/`ö` → ө, `ue`/`ü` → ү, `h` → һ, `ı`/`y` → ы, `j` → й.
- Für Дь und Нь gibt es keine eigenen Tasten; sie entstehen als Folge д + ь beziehungsweise н + ь.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 40 Zeilen nach der Tabelle der Quelle: 33 russische Buchstaben (ohne einzelne Buchstaben, die dort anders gezählt sind) und die Zusätze Ҕ, Ҥ, Ө, Һ, Ү sowie die Digraphen Дь und Нь; von Hand gezählt. Zeichenliste siehe `jakutisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `jakutisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Yakut language (Abschnitt Orthographie) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/04-cyrillic-more.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Quelle nennt В, Е, Ё, Ж, З, Ф, Ц, Ш, Щ, Ъ, Ю und Я als Buchstaben nur für russische Lehnwörter.
- Die IPA-Werte der Quelle weichen zwischen den Tabellen leicht ab (zum Beispiel Дь als /d͡ʑ/ und /d͡ʒ/, Ҕ als /ʁ/ und /ɣ/).
- Latein bleibt "-", weil die Quelle keine lateinische Fassung nennt.
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `jakutisch-fragen.md`.
