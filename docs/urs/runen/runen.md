# Runen (run, run2, fuh)

Stand: 2026-12-24 (Kopf, Ist-Stand, Zeichenliste und Quellen aus dem Code ergänzt, Annahme). Status: Entwurf. Issue: #667. Meilenstein: keiner.

## Kopf

- Schema-Ids: `run` (Älteres Futhark), `run2` (Jüngeres Futhark), `fuh` (Angelsächsisches Futhorc)
- Bezeichnungen: Runen (Älteres Futhark), Runen (Jüngeres Futhark), Runen (Angelsächsisches Futhorc)
- Region: Historisches Europa
- Schriftgruppe: Runen und Ogham
- Richtung: offen (Quellen nicht gelesen)
- Code: Schemata in `src/30-historic-europe.js` (Blob `499a402640a28677c097fc316834247cf6aa952b`), Region in `src/34-regions.js`, Schriftgruppe in `src/35-scriptgroups.js` (Region und Schriftgruppe: Annahme, aus der Schemaliste, `docs/urs/schemaliste/schemaliste.md` Nr. 31 bis 33).
- Ordner: `docs/urs/runen/`. Hilfeseite: nicht gelesen.
- Zeichenliste: `runen-zeichenliste.md`. Fragen: `runen-fragen.md`.
- Verwandte Themen: keine.

## Ist-Stand (Schemata, nur gelesen, nicht mit der Engine berechnet)

- Es gibt drei getrennte Schemata: `run` mit 32 Eingabefolgen und 27 verschiedenen Ausgaben, `run2` mit 38 Folgen und 20 Ausgaben, `fuh` mit 38 Folgen und 34 Ausgaben. Einen Varianten-Schalter gibt es nicht.
- `noCase:true`: keine Groß- und Kleinschreibung. Die Schemata haben kein Feld `type`; ob sie über `convertGeneric` laufen, ist nicht ausgeführt geprüft.
- Mehrbuchstabige Folgen: `th`, `ng` und weitere. Sie werden als ein Zeichen gelesen; ein vorangestelltes `\` verhindert das bei `fuh` (Beispieltexte, `docs/beispieltexte/historisches-europa/quellen.md`, Ausschnitt; `src/49-generic.js` nicht gelesen).
- Der Hilfetext in `index.html` (Ausschnitt) nennt, dass das Jüngere Futhark mehrere Laute in einer Rune zusammenfasst und `ʀ` die Rune Yr ergibt.
- Die frühere Aussage "Kein Schema vorhanden" in diesem Dokument war falsch und ist ersetzt.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| RU-E1 | Wird die Schrift aufgenommen? | Ja, als neue Schrift. | Annahme (Vorschlag von Perplexity, Auftrag des Nutzers) | 2026-12-19 |
| RU-E2 | Mehrfachbelegungen | `run`: `k`, `c`, `q` ergeben ᚲ; `w`, `v` ᚹ; `j`, `y` ᛃ; `th`, `þ` ᚦ. `run2`: `u`, `v`, `w`, `y` ᚢ; `th`, `þ`, `ð` ᚦ; `o`, `ǫ`, `ą` ᚬ; `ʀ`, `ŕ` ᛦ; `k`, `g`, `c`, `q` ᚴ; `i`, `e`, `j` ᛁ; `a`, `æ`, `ä` ᛅ; `s`, `z` ᛋ; `t`, `d` ᛏ; `b`, `p` ᛒ. `fuh`: `th`, `þ`, `ð` ᚦ; `oe`, `œ` ᛟ; `æ`, `ae` ᚫ. | Annahme (aus dem Code, 2026-12-24) | 2026-12-24 |
| RU-E3 | Folgen aus zwei Runen | `x` ergibt in `run` ᚲᛊ und in `run2` ᚴᛋ; `ng` ergibt in `run2` ᚾᚴ. Alle übrigen Eingaben ergeben eine Rune. | Annahme (aus dem Code, 2026-12-24) | 2026-12-24 |
| RU-E4 | Wortzeichen | In allen drei Schemata ergibt `.` das Zeichen ᛫ (U+16EB) und `:` das Zeichen ᛬ (U+16EC). Ein Wortzeichen wird nicht automatisch gesetzt, das Leerzeichen bleibt. Beantwortet RU-F2 im Ist-Stand; die Entscheidung steht aus. | Annahme (aus dem Code, 2026-12-24) | 2026-12-24 |
| RU-E5 | Digraphen im Futhorc | `eo` ᛇ, `oe` ᛟ, `ae` ᚫ, `ea` ᛠ, `io` ᛡ, `st` ᛥ, `ng` ᛝ. | Annahme (aus dem Code, 2026-12-24) | 2026-12-24 |

## Quellen (Lesestand 2026-12-24)

| Quelle | Stand |
|---|---|
| `src/30-historic-europe.js` (Blob `499a402640a28677c097fc316834247cf6aa952b`) | vollständig |
| `docs/urs/schemaliste/schemaliste.md` (Blob `fcb501f9d08781ca4292ae3ed06c044b6a1384b7`) | vollständig |
| `docs/beispieltexte/historisches-europa/quellen.md` | Ausschnitt (Codesuche) |
| `index.html` (Hilfetext zu den Runen) | Ausschnitt |
| `src/49-generic.js`, `src/38-examples-b.js`, Hilfeseite, Tests | nicht gelesen |
| Wikipedia, Omniglot, Unicode-Block, Noto-Schriftart (ZL-B12) | nicht gelesen |

## Hinweise

- Die drei Schemata sind Varianten im Sinn von ZL-B9 (nicht gelesen) und stehen als Abschnitte in `runen-zeichenliste.md`.
- Codepunkte der Zeichenliste sind am 2026-12-24 mit einem Skript aus dem Quelltext berechnet, nicht aus den Unicode-Quellen gelesen.

## Beispiele

Keine erhoben (Beispieltexte und Tests nicht gelesen).

## Offene Punkte

- Quellen nach ZL-B12 (Wikipedia, Omniglot, Unicode-Block, Noto-Schriftart) nicht gelesen; IPA und Schreibrichtung sind offen.
- Hilfetexte, Hilfeseite, Beispiele und Tests nicht gelesen.
- Fragen: `runen-fragen.md`.
