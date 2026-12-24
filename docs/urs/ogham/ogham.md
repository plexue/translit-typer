# Ogham (ogam)

Stand: 2026-12-24 (Kopf, Ist-Stand, Zeichenliste und Quellen aus dem Code ergänzt, Annahme). Status: Entwurf. Issue: #668. Meilenstein: keiner.

## Kopf

- Schema-Id: `ogam`
- Bezeichnung: Ogham
- Region: Historisches Europa
- Schriftgruppe: Runen und Ogham
- Richtung: offen (Quellen nicht gelesen)
- Code: Schema in `src/30-historic-europe.js` (Blob `499a402640a28677c097fc316834247cf6aa952b`), Region in `src/34-regions.js`, Schriftgruppe in `src/35-scriptgroups.js` (Region und Schriftgruppe: Annahme, aus der Schemaliste, `docs/urs/schemaliste/schemaliste.md` Nr. 34).
- Ordner: `docs/urs/ogham/`. Hilfeseite: nicht gelesen.
- Zeichenliste: `ogham-zeichenliste.md`. Fragen: `ogham-fragen.md`.
- Verwandte Themen: keine.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Das Schema `ogam` ist vorhanden: 33 Eingabefolgen für 28 Zeichen (26 Buchstaben U+1681 bis U+169A und die Federmarken U+169B und U+169C).
- `noCase:true`: keine Groß- und Kleinschreibung. Das Schema hat kein Feld `type`; ob es über `convertGeneric` läuft, ist nicht ausgeführt geprüft.
- Mehrbuchstabige Folgen: `ng`, `ea`, `oi`, `ui`, `ia`, `ae`. Sie werden als ein Zeichen gelesen; ein vorangestelltes `\` verhindert das (Beispieltexte, `docs/beispieltexte/historisches-europa/quellen.md`, Ausschnitt; `src/49-generic.js` nicht gelesen).
- Markdown im Editor: `<` und `>` sind belegt (E18 in `docs/urs/editor/editor.md`); ein Markdown-Escape `\<` oder `\>` ergibt das wörtliche Zeichen (E19), der Trenner `\` vor diesen Zeichen ist dann nicht erreichbar.
- Die frühere Aussage "Kein Schema vorhanden" in diesem Dokument war falsch und ist ersetzt.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| OG-E1 | Wird die Schrift aufgenommen? | Ja, als neue Schrift. | Annahme (Vorschlag von Perplexity, Auftrag des Nutzers) | 2026-12-19 |
| OG-E2 | Doppelbelegungen | `f` und `v` ergeben ᚃ, `c` und `k` ᚉ, `u` und `w` ᚒ, `i`, `y` und `j` ᚔ. | Annahme (aus dem Code, 2026-12-24) | 2026-12-24 |
| OG-E3 | Zusatzbuchstaben | `ea`, `oi`, `ui`, `ia`, `ae` und `p` ergeben die Zeichen U+1695 bis U+169A. Ob diese die Zusatzbuchstaben (Forfeda) sind, ist nicht belegt. Beantwortet OG-F2 im Ist-Stand; die Entscheidung steht aus. | Annahme (aus dem Code, 2026-12-24) | 2026-12-24 |
| OG-E4 | Federmarken | `<` ergibt ᚛ (U+169B), `>` ergibt ᚜ (U+169C). Sie werden nicht automatisch gesetzt. Beantwortet OG-F1 im Ist-Stand; die Entscheidung steht aus. | Annahme (aus dem Code, 2026-12-24) | 2026-12-24 |
| OG-E5 | Leerzeichen | Es gibt keinen Eintrag; ein gewöhnliches Leerzeichen bleibt. Beantwortet OG-F3 im Ist-Stand; die Entscheidung steht aus. | Annahme (aus dem Code, 2026-12-24) | 2026-12-24 |

## Quellen (Lesestand 2026-12-24)

| Quelle | Stand |
|---|---|
| `src/30-historic-europe.js` (Blob `499a402640a28677c097fc316834247cf6aa952b`) | vollständig |
| `docs/urs/schemaliste/schemaliste.md` (Blob `fcb501f9d08781ca4292ae3ed06c044b6a1384b7`) | vollständig |
| `docs/urs/editor/editor.md` (E17 bis E19) | Ausschnitt |
| `docs/beispieltexte/historisches-europa/quellen.md`, `src/38-examples-b.js`, `tests/golden.json` | Ausschnitt (Codesuche) |
| `index.html` (Hilfetext zu Ogham) | Ausschnitt |
| `src/49-generic.js`, Hilfeseite, Tests | nicht gelesen |
| Wikipedia, Omniglot, Unicode-Block, Noto-Schriftart (ZL-B12) | nicht gelesen |

## Hinweise

- Der Hilfetext in `index.html` nennt für Ogham die Eingabe in lateinischer Umschrift und die Federmarken `<` und `>` (Ausschnitt).
- Codepunkte der Zeichenliste sind am 2026-12-24 mit einem Skript aus dem Quelltext berechnet, nicht aus den Unicode-Quellen gelesen.

## Beispiele

| Eingabe | Ausgabe | Quelle | Status |
|---|---|---|---|
| `<maqi mucoi>` | ᚛ᚋᚐᚊᚔ ᚋᚒᚉᚖ᚜ | `src/38-examples-b.js`, `tests/golden.json` (Ausschnitt); nicht ausgeführt | Annahme |
| `<bretan>` | ᚛ᚁᚏᚓᚈᚐᚅ᚜ | `src/38-examples-b.js`, `tests/golden.json` (Ausschnitt); nicht ausgeführt | Annahme |

## Offene Punkte

- Quellen nach ZL-B12 (Wikipedia, Omniglot, Unicode-Block, Noto-Schriftart) nicht gelesen; IPA und Schreibrichtung sind offen.
- Hilfetexte, Hilfeseite und Tests nicht gelesen.
- Fragen: `ogham-fragen.md`.
