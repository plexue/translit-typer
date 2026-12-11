# Niwchisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #447 (Teil von #386). Branch: `docs-urs-gruppe-12`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `niv` in `src/33a-cyrillic-v65.js` (Blob `63ee41d`), Russisch-Basis mit `jo`/`ju`/`ja`/`je` → ё/ю/я/е.
- Zusatztasten: `c` → ц, `gq` → ӷ, `ghq` → ӻ, `gh` → ғ, `q` → ӄ, `ng`/`ñ` → ӈ, `` ` `` → ʼ, `r^` → р̌, `xh` → ӽ, `xq` → ӿ.
- Die Zeichen mit Apostroph (К‘, Ӄ‘, П‘, Т‘, Ч‘) entstehen nur als Folge Buchstabe + `` ` ``; das ist nicht mit der Engine geprüft.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 41 Zellen der Tabelle "Contemporary Nivkh Alphabet" in Wikipedia (en), Nivkh languages (von Hand gezählt). Zeichenliste siehe `niwchisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `niwchisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Nivkh languages (Abschnitte Phonology, Orthography) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/33a-cyrillic-v65.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Quelle gibt Ш (außer in рш) und Щ nur für russische Lehnwörter an; Ж, Ц und Ч stehen nicht in der Tabelle, das Schema hat sie aber (siehe F2).
- Die Quelle nennt Varianten: Ң, Қ, Қ‘, Ҳ (statt Ӈ, Ӄ, Ӄ‘, Ӽ) in der Zeitung "Нивх диф", und Р̆ oder Рш für Р̌.
- Die Quelle nennt Niwchisch auch in lateinischer Schrift; sie ist nicht übernommen.
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `niwchisch-fragen.md`.
