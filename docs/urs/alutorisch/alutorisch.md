# Alutorisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #446 (Teil von #386). Branch: `docs-urs-gruppe-12`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `alr` in `src/33a-cyrillic-v65.js` (Blob `63ee41d`), Russisch-Basis mit `jo`/`ju`/`ja`/`je` → ё/ю/я/е.
- Zusatztasten: `c` → ц, `ə` → ә, `gh` → ғ, `q` → ӄ, `ng`/`ñ` → ӈ, `` ` `` → ʼ.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 38 Zeilen: die 33 russischen Buchstaben und die fünf Zeichen Ә, Ғ, Ӄ, Ӈ, ʼ aus dem Schema. Die Quelle nennt keinen Standard (siehe Hinweise). Zeichenliste siehe `alutorisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `alutorisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Alyutor language (Abschnitte Phonology, Orthography) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/33a-cyrillic-v65.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Quelle sagt, das Alutorische habe keine Standardorthographie. Eine Alphabettabelle fehlt dort; die Liste folgt deshalb dem Schema.
- Die Quelle nennt 18 Konsonanten und sechs Vokale (/i e ə o u a/, fünf davon lang oder kurz), ordnet sie aber keinen Buchstaben zu. IPA bleibt "-".
- Latein bleibt "-", Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `alutorisch-fragen.md`.
