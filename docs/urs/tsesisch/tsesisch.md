# Tsesisch (Dido), Entscheidungen

Stand: 2026-12-12. Status: Entwurf. Issue: #465 (Teil von #386). Branch: `docs-urs-gruppe-15`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `ddo` (Label "Tsesisch (Dido)") in `src/33a-cyrillic-v65.js` (Blob `63ee41d`), eigene vollständige Tabelle (keine Basisfunktion).
- Tasten für die russischen Buchstaben wie bei `cyr`, aber `h` → гь, `jo` → йо, `ju` → йу, `ja` → йа, `je` → йе, `ye` → е, `yo` → ё, `ya` → я, `yu` → ю, `x` → х, `kh` → х, `c` → ц, `ts` → ц, `'` → ' (ASCII-Apostroph), `"` → ъ.
- Besondere Tasten: `|` → ӏ (Palochka, U+04CF), `gh` → гъ, `q` → къ, `kj` → кь, `xq` → хъ, `xj` → хь, `lq` → лъ, `ā` → а + U+0304.
- Für Лӏ, Кӏ, Пӏ, Тӏ, Хӏ, Цӏ, Чӏ, Гӏ gibt es keine eigenen Tasten; sie entstehen als Folge aus Buchstabe und `|`.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 45 Zellen laut Wikipedia (en), Tsez language (Orthographie von Alekseev 1993: 43 Zellen und Apostroph in der Tabelle, dazu ГӀ laut Text seit 2023). Zeichenliste siehe `tsesisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `tsesisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Latein | Spalte Latein = Latein-Spalte der Phonemtabelle der Quelle | Annahme | 2026-12-11 |
| E4 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |
| E5 | Kürzel | `ddd` → `ddo` (ISO 639-3 für Dido laut SIL Global; `ddd` ist dort Dongotono) | Annahme | 2026-12-12 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Tsez language (Abschnitte Phonology, Orthography) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| SIL Global, ISO 639-3 (ddo) | Ausschnitt |
| `src/33a-cyrillic-v65.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Quelle nennt für Konsonanten zusätzlich pharyngalisierte und labialisierte Formen (in Klammern); sie sind nicht übernommen.
- Die Quelle sagt, dass die Schrift auf der awarischen Kyrillisch aufbaut.
- Die Quelle nennt 33 Konsonanten und 6 Vokale; die Liste folgt der Buchstabentabelle.
- Die Quelle beschreibt den Glottalstopp als nicht phonemisch.
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `tsesisch-fragen.md`.
