# Nenzisch (Tundra, Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #439 (Teil von #386). Branch: `docs-urs-gruppe-11`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `yrk` in `src/33a-cyrillic-v65.js` (Blob `63ee41d`), Russisch-Basis mit `jo`/`ju`/`ja`/`je` → ё/ю/я/е.
- Zusatztasten: `ng`/`ñ` → ӈ, `` ` `` → ʼ, ``` `` ``` → ˮ.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 36 Zeilen: die 33 russischen Buchstaben und die drei Zusätze Ӈ, ʼ, ˮ laut Wikipedia (en), Tundra Nenets. Zeichenliste siehe `nenzisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `nenzisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Tundra Nenets language (Abschnitt Orthography) | Ausschnitt |
| Wikipedia (en), Nenets languages | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/33a-cyrillic-v65.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Quelle unterscheidet plain und palatalisierte Vokale: а, э, о, ы, у stehen für plain, я, е, ё, и, ю für palatalisiert, э̇ steht für /æ/.
- Die Quelle nennt ʼ und ˮ als Zeichen für /ʔ/.
- Das Schema `yrk` steht für Nenzisch allgemein; die Quelle beschreibt nur das Tundra-Nenzische. Die ISO-639-3-Angabe von Tundra Nenets fehlt in der Quelle ("–"), `yrk` gilt für die Nenets-Sprachen insgesamt.
- IPA nur, wo die Quelle den Buchstaben ausdrücklich zuordnet; sonst "-".
- Latein bleibt "-", Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `nenzisch-fragen.md`.
