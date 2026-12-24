# Gotisch (got)

Stand: 2026-12-24 (Kopf, Ist-Stand, Zeichenliste und Quellen aus dem Code ergänzt, Annahme). Status: Entwurf. Issue: #666. Meilenstein: keiner.

## Kopf

- Schema-Id: `got`
- Bezeichnung: Gotisch
- Region: Historisches Europa
- Schriftgruppe: Antike und frühe Alphabete
- Richtung: offen (Quellen nicht gelesen)
- Code: Schema in `src/30-historic-europe.js` (Blob `499a402640a28677c097fc316834247cf6aa952b`), Region in `src/34-regions.js`, Schriftgruppe in `src/35-scriptgroups.js` (Region und Schriftgruppe: Annahme, aus der Schemaliste, `docs/urs/schemaliste/schemaliste.md` Nr. 35).
- Ordner: `docs/urs/gotisch/`. Hilfeseite: nicht gelesen.
- Zeichenliste: `gotisch-zeichenliste.md`. Fragen: `gotisch-fragen.md`.
- Verwandte Themen: `docs/urs/griechisch/`.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Das Schema `got` ist vorhanden: 27 Eingabefolgen für 25 Zeichen. Die Zeichen liegen von U+10330 bis U+10349 (ohne U+10341), also außerhalb der Grundebene. Die Codepunkte sind mit einem Skript aus dem Quelltext berechnet.
- `noCase:true`: keine Groß- und Kleinschreibung. Das Schema hat kein Feld `type`; ob es über `convertGeneric` läuft, ist nicht ausgeführt geprüft.
- Doppelbelegungen: `th` und `þ` ergeben 𐌸, `hw` und `ƕ` ergeben 𐍈.
- Laut der Notiz zu den Beispieltexten (`docs/beispieltexte/historisches-europa/quellen.md`, Ausschnitt) kennt das Schema keine Akzente (á, í, ú); die Länge steht ohne Zeichen, zum Beispiel `swe` für swē und `brothrjus` für broþrjus (Auffälligkeit #365).
- Der Hilfetext in `index.html` (Ausschnitt) nennt Gotisch unter den historischen Schriften mit der in der Forschung üblichen lateinischen Umschrift.
- Die frühere Aussage "Kein Schema vorhanden" in diesem Dokument war falsch und ist ersetzt. Die Annahme zur Lage des Unicode-Blocks ist durch die Codepunkte erledigt.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| GO-E1 | Wird die Schrift aufgenommen? | Ja, als neue Schrift. | Annahme (Vorschlag von Perplexity, Auftrag des Nutzers) | 2026-12-19 |
| GO-E2 | Doppelbelegungen | `th` und `þ` ergeben 𐌸 (U+10338), `hw` und `ƕ` ergeben 𐍈 (U+10348). | Annahme (aus dem Code, 2026-12-24) | 2026-12-24 |
| GO-E3 | Umschrift ohne Akzente und Längenzeichen | Die Eingabe kennt keine Akzente und keine Längenzeichen (Ist-Stand). Beantwortet GO-F1 im Ist-Stand; die Entscheidung steht aus. | Annahme (aus dem Code und einer Notiz, 2026-12-24) | 2026-12-24 |
| GO-E4 | Lücke im Block | U+10341 hat keinen Eintrag in der Zuordnung. Ob das Zeichen zur Schrift gehört, ist nicht belegt. Beantwortet GO-F2 im Ist-Stand; die Entscheidung steht aus. | Annahme (aus dem Code, 2026-12-24) | 2026-12-24 |

## Quellen (Lesestand 2026-12-24)

| Quelle | Stand |
|---|---|
| `src/30-historic-europe.js` (Blob `499a402640a28677c097fc316834247cf6aa952b`) | vollständig |
| `docs/urs/schemaliste/schemaliste.md` (Blob `fcb501f9d08781ca4292ae3ed06c044b6a1384b7`) | vollständig |
| `docs/beispieltexte/historisches-europa/quellen.md` | Ausschnitt (Codesuche) |
| `index.html` (Hilfetext zu den historischen Schriften) | Ausschnitt |
| `src/49-generic.js`, `src/38-examples-b.js`, Hilfeseite, Tests | nicht gelesen |
| Wikipedia, Omniglot, Unicode-Block, Noto-Schriftart (ZL-B12) | nicht gelesen |

## Hinweise

- Codepunkte der Zeichenliste sind am 2026-12-24 mit einem Skript aus dem Quelltext berechnet, nicht aus den Unicode-Quellen gelesen.

## Beispiele

Keine erhoben (Beispieltexte und Tests nicht gelesen).

## Offene Punkte

- Quellen nach ZL-B12 (Wikipedia, Omniglot, Unicode-Block, Noto-Schriftart) nicht gelesen; IPA und Schreibrichtung sind offen.
- Hilfetexte, Hilfeseite, Beispiele und Tests nicht gelesen.
- Fragen: `gotisch-fragen.md`.
