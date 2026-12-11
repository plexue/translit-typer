# Korjakisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #444 (Teil von #386). Branch: `docs-urs-gruppe-11`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `kpy` in `src/33a-cyrillic-v65.js` (Blob `63ee41d`), Russisch-Basis mit `jo`/`ju`/`ja`/`je` → ё/ю/я/е.
- Zusatztasten: `c` → ц, `q` → ӄ, `ng`/`ñ` → ӈ, `` ` `` → ʼ.
- Für Вʼ und Гʼ gibt es keine eigenen Tasten; sie entstehen nur als Folge Buchstabe + `` ` ``; das ist nicht mit der Engine geprüft.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 37 Zellen der Alphabettabelle in Wikipedia (en), Koryak language (von Hand gezählt, Вʼ und Гʼ als eigene Zellen). Zeichenliste siehe `korjakisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `korjakisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Koryak language (Abschnitte Phonology, Orthography) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/33a-cyrillic-v65.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Quelle nennt Konsonanten und Vokale nur als Phoneme, nicht je Buchstabe. IPA steht nur für Buchstaben, die sich eindeutig zuordnen lassen (Annahme).
- Latein bleibt "-", Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `korjakisch-fragen.md`.
