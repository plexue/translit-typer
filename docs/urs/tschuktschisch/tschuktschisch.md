# Tschuktschisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #454 (Teil von #386). Branch: `docs-urs-gruppe-13`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `ckt` in `src/32-cyrillic-kartvelian.js` (Blob `293a839`), Basis der Funktion `cyr` (Russisch).
- Zusatztasten: `c` → ц, `q` → ӄ, `ng`/`ñ` → ӈ, `lh`/`ḷ` → ԓ, `` ` `` → ʼ, `x` → х, `y` → ы, `j` → й.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 37 Zellen der Alphabettabelle in Wikipedia (en), Chukchi language (von Hand gezählt; Л und Ԓ stehen beide dort, dazu das Zeichen ʼ). Zeichenliste siehe `tschuktschisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `tschuktschisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Chukchi language (Abschnitte Phonology, Orthography) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/32-cyrillic-kartvelian.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Quelle nennt Konsonanten und Vokale als Phoneme, nicht je Buchstabe. Die IPA-Werte der Liste sind eine Zuordnung nach dem Schriftbild (Annahme) und nur für eindeutige Fälle angegeben.
- Die Quelle nennt für die Entwicklung: 1937 das Russische Alphabet mit Кʼ und Нʼ, in den 1950er Jahren Ӄ und Ӈ, Ende der 1980er Jahre Ԓ statt Л.
- Die Quelle nennt auch ein lateinisches Alphabet (1931, obsolet) und die Schrift von Tenevil; beide sind nicht übernommen.
- Latein bleibt "-", Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `tschuktschisch-fragen.md`.
