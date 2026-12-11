# Itelmenisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #443 (Teil von #386). Branch: `docs-urs-gruppe-11`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `itl` in `src/33a-cyrillic-v65.js` (Blob `63ee41d`), Russisch-Basis mit `jo`/`ju`/`ja`/`je` → ё/ю/я/е.
- Zusatztasten: `ă` → ӑ, `ŏ` → о̆, `w` → ў, `q` → ӄ, `ng`/`ñ` → ӈ, `lh` → ԓ, `lj` → љ, `nj` → њ, `ə` → ә, `h` → ҳ, `` ` `` → ʼ.
- Für Ӽ gibt es im Schema keine Taste. Die Zeichen mit Apostroph (Кʼ, Ӄʼ, Пʼ, Тʼ, Чʼ) entstehen nur als Folge Buchstabe + `` ` ``; das ist nicht mit der Engine geprüft.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 48 Zellen der Alphabettabelle in Wikipedia (en), Itelmen language (von Hand gezählt, Apostroph-Formen als eigene Zellen). Zeichenliste siehe `itelmenisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `itelmenisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Itelmen language (Abschnitte Phonology, Orthography) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/33a-cyrillic-v65.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Widerspruch in der Quelle: Der Text nennt für das Alphabet von 1986 32 Buchstaben, die Tabelle zeigt 48 Zellen (mit den Apostroph-Formen und Sonderzeichen).
- IPA stammt aus der Konsonantentabelle (Volodin 1997) der Quelle; für Vokale nennt die Quelle nur fünf Phoneme (/a e i o u/), keine Buchstabenzuordnung.
- Das Schema hat ҳ auf `h`; die Quelle nennt ҳ nicht im Alphabet. Siehe F2.
- Die Quelle zeigt auch ein lateinisches Alphabet; es ist nicht übernommen.
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `itelmenisch-fragen.md`.
