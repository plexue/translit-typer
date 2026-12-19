# Cree

Stand: 2026-12-19. Status: Entwurf. Issue: #676 (Sammel-Issue #674). Meilenstein: keiner.

Schema-Id: `cr` (Gruppe "Silbenschriften Nordamerikas" in `src/35-scriptgroups.js`).
Verwandte Themen: Ojibwe (`oj`), Inuktitut (`iu`), Cherokee (`chr`); für sie gibt es noch keine Ordner unter `docs/urs/`.

## Ist-Stand

Belegt aus `src/05-syllabic.js` (SHA 7f8ddb6e, vollständig gelesen):

- Konsonant plus Vokal ergibt eine Silbe. Konsonanten: `p`, `t`, `k`, `c` und `ch`, `m`, `n`, `s`, `y`, `w`. Vokale: `e`, `i`, `ii`, `o`, `oo`, `a`, `aa`.
- Lange Vokale auch als `â`, `î`, `ô`, `ê` und `ā`, `ī`, `ō`, `ē`; `ee` gilt als `e`.
- Ein einzelner Konsonant ergibt das Endzeichen. `h` gibt es nur als Endzeichen.
- `w` zwischen Konsonant und Vokal ergibt die Silbe des Konsonanten plus den w-Punkt (zum Beispiel `kwa` zu ᑲᐧ), kein Einzelzeichen.
- Großbuchstaben werden wie Kleinbuchstaben gelesen. `\` verhindert eine Verbindung und wird nicht ausgegeben.
- Alle anderen Zeichen bleiben unverändert, auch der Punkt am Satzende. Das Schema `cr` kennt kein `sh`.
- Ziffern bleiben unverändert (`docs/urs-allgemein/eingabe-regeln.md`, nur als Ausschnitt gelesen).

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| CR-E1 | Wird die Schrift als Bestandsschrift geführt? | Ja, Schema `cr`. | Annahme (Auftrag des Nutzers, 2026-12-19) | 2026-12-19 |
| CR-E2 | Was zeigt die Zeichenliste? | Den Ist-Stand des Schemas, keine Soll-Werte. | Annahme | 2026-12-19 |

## Hinweise

- Der Omniglot-Beispieltext (Ausschnitt gelesen) weicht vom Schema ab: w-Silben (Schema ᐏ, Omniglot ᐎ), `kw` (Schema ᑲᐧ, Omniglot ᑾ), `sh` (Schema nicht erzeugbar, Omniglot ᔑ) und der Punkt am Satzende (Omniglot ᙮). Siehe CR-F1 und CR-F3.
- Omniglot nennt fünf Dialekte (East, Moose, Plains, Swampy, Woods). Welcher Dialekt Grundlage ist, ist nicht geklärt (CR-F2).

## Offene Punkte

- Nicht gelesen: Wikipedia, Unicode-Block, Erstquellen nach ZL-B12, `hilfe-und-schema.md`, `schema-grundsaetze.md`. Omniglot nur als Ausschnitt.
- IPA in der Zeichenliste ist Annahme.
- Die Spalte Regel enthält eine Beschreibung; die Regeltypen nach `HS-W6` sind nicht gelesen.
- Beispiele stehen nur dort, wo der Omniglot-Text sie belegt; sonst "-" (Abweichung von ZL-B6).
- Zeichenliste: `cree-zeichenliste.md`. Fragen: `cree-fragen.md`.
