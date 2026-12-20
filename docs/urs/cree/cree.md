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

Quellen (alle am 2026-12-19 nur als Ausschnitt gelesen): WP = Wikipedia, Western Cree syllabics; UR = University of Regina, "Cree: Language of the Plains"; ALA = Algonquian Linguistic Atlas, "nēhiýawēwin / Plains Cree"; OG = Omniglot, Cree Syllabics.

- Die Zeichenreihen des Schemas stimmen mit der Tabelle der Western Cree syllabics (WP) überein: Vokale, die neun Konsonantenreihen einschließlich der w-Reihe (ᐍ ᐏ ᐑ ᐓ ᐕ ᐘ ᐚ) und die Endzeichen ᑊ ᐟ ᐠ ᐨ ᒼ ᐣ ᐢ ᐦ ᐤ. WP gilt für Plains, Woods und westliches Swampy Cree.
- Abweichung bei finalem y: Das Schema erzeugt ᐩ, WP führt ᕀ (auch ᐝ). Siehe CR-F4.
- Der Omniglot-Text schreibt wi als ᐎ; dieses Zeichen steht in der WP-Tabelle nicht, das Schema (ᐏ) stimmt mit WP überein. Bei `kw` schreibt Omniglot ᑾ. Der WP-Beispieltext schreibt w nach Konsonant als Teil eines Zeichens (ᒁ in pîkiskwâtikot, ᑘ in itwêyit); das Schema setzt dafür den Punkt (ᑳᐧ, ᑌᐧ). Der Punkt am Satzende ist in WP und OG ᙮, im Schema bleibt `.`. Siehe CR-F1 und CR-F3.
- `sh` kommt in der WP-Tabelle nicht vor; Omniglot schreibt es mit ᔑ (CR-F1).
- IPA nach WP: `i` /ɪ/, `a` /ə/, `o` /o~ʊ/, `ô` /oː~uː/, `c` /t͡s/. Die erste Fassung (`c` als /t͡ʃ/) war eine falsche Annahme und ist ersetzt.
- Omniglot nennt fünf Dialekte (East, Moose, Plains, Swampy, Woods). Welcher Dialekt Grundlage ist, ist nicht geklärt (CR-F2); das Schema folgt der Tabelle der Western Cree syllabics.
- Beispiele: 70 von 81 Zeilen haben ein belegtes Wort (SRO aus WP, UR, ALA oder OG); die Schreibung in Silbenschrift ist die Ausgabe des Schemas (ZL-B4), von Hand berechnet und in der App nicht geprüft. Für 11 Zeichen (Nr. 3, 17, 19, 32, 33, 34, 46, 50, 57, 59, 68) wurde in diesen Quellen kein Wort ohne w-Punkt gefunden; dort steht "-".

## Offene Punkte

- Nicht gelesen: Unicode-Block, Erstquellen nach ZL-B12 (Medien in Cree-Silbenschrift), `hilfe-und-schema.md`, `schema-grundsaetze.md`. WP, UR, ALA und OG nur als Ausschnitt.
- Die Spalte Regel enthält eine Beschreibung; die Regeltypen nach `HS-W6` sind nicht gelesen.
- Zeichenliste: `cree-zeichenliste.md`. Fragen: `cree-fragen.md`.
