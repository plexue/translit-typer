# Wachi (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #448 (Teil von #386). Branch: `docs-urs-gruppe-12`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `wbl` in `src/33a-cyrillic-v65.js` (Blob `63ee41d`), Russisch-Basis mit `jo`/`ju`/`ja`/`je` → ё/ю/я/е.
- Zusatztasten: `h` → ҳ, `j` → ҷ, `w` → в̌, `g^` → г̌, `d^` → д̌, `t^` → т̌, `x^` → х̌, `d~` → д̣, `t~` → т̣, `zh~` → ж̣, `ch~` → ч̣, `j~` → ҷ̣, `sh~` → ш̣, `gh` → ғ, `q` → қ, `yj` → й, `dz` → ҙ, `ə` → ә, `c` → ц.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 50 Zellen der Kyrillisch-Tabelle in Wikipedia (en), Wakhi language (von Hand gezählt). Zeichenliste siehe `wachi-kyrillisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `wachi-kyrillisch` (Hilfeseite nicht gelesen; Abgrenzung zu den arabischen und lateinischen Fassungen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Wakhi language (Abschnitt Orthography, Cyrillic script) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/33a-cyrillic-v65.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Quelle nennt für Wachi eine arabische, eine kyrillische und eine lateinische Schrift (Afghanistan, Pakistan, Tadschikistan); diese Datei betrifft nur die kyrillische Tabelle.
- Ъ und Ь haben in der Quelle keinen Lautwert ("Ø").
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `wachi-kyrillisch-fragen.md`.
