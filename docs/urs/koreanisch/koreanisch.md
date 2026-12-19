# Koreanisch

Stand: 2026-12-19. Status: Entwurf. Issue: #671. Meilenstein: keiner.

Schema-Id: `ko` (Datei `src/06-hangul.js`, Blob `bf0e2298`).
Verwandte Themen: keine.

## Ist-Stand

Gelesen am 2026-12-19: `src/06-hangul.js` (vollständig), `src/35-scriptgroups.js` (vollständig). Nicht gelesen: Hilfetexte, Beispiele, Tests.

- `ko` ist eine Umschrift-Eingabe nach Art der Revidierten Romanisierung (zum Beispiel `kk`, `eo`, `eu`, `ng`); ob sie mit der amtlichen Norm übereinstimmt, ist nicht geprüft.
- Die Silbenblöcke baut die Umwandlung bei der Ausgabe automatisch aus Anlaut, Vokal und Auslaut. `'` oder `\` trennt Silben.
- Auslaut-Cluster wie ㄳ, ㄵ und ㄺ sind angelegt.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| KO-E1 | Wird die URS für das Bestandssystem angelegt? | Ja (Hangul). | Annahme (Vorschlag von Perplexity, Auftrag des Nutzers) | 2026-12-19 |

## Hinweise

- Die Silbenblöcke entstehen aus Jamo; das verlangt eine Zusammensetzungsregel (Annahme, nicht belegt).
- Eine Zeichenliste (`koreanisch-zeichenliste.md`) entsteht erst, wenn die Quellen gelesen sind.
- Das Schema besteht bereits; die URS wird nach dem Bestand angelegt. Weicht der Code später von der URS ab, gilt die URS.

## Offene Punkte

- Quellen nach ZL-B12 (Wikipedia, Omniglot, Unicode-Block, Noto-Schriftart) nicht gelesen.
- Fragen: `koreanisch-fragen.md`.
- Abweichungen zwischen Code und URS werden erst nach der Zeichenliste bestimmt.
