# Ersjanisch (myv)

Datum: 2026-12-11. Status: Entwurf. Issue: #413 (Teil von #386). Vorbild: `docs/urs/awarisch/awarisch.md` (Branch docs-urs-dagestan-1, Issue #396).

Zeichenliste: ersjanisch-zeichenliste.md. Fragen: ersjanisch-fragen.md.

Grundlage: Wikipedia (en), Erzya language (Writing, Cyrillic alphabet). Omniglot wurde nicht gelesen. Die Eingabe folgt der des Russischen. Das ist ein Vorschlag, der Nutzer hat ihn noch nicht ausdrücklich bestätigt (siehe MYV1 und F1).

Gelesen am 2026-12-11: `myv` in `src/32-cyrillic-kartvelian.js` (Blob-SHA 293a83917b192a7e7a69c96680494bc3cb4fc4e7, nur ein Ausschnitt) ist `Object.assign({}, SCHEMES.ru.map)`, also eine Kopie von `ru` ohne eigene Tasten. Das Russische (`src/00-cyrillic-basis.js`, Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9) hat zusätzlich `c`, `g`, `w`, `x` (кс), `jo`, `ju`, `ja`, `je`, `yje`, `yye`. Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-11: Entwurf. Alle Einträge sind Annahme oder Entwurf, nichts ist ausdrücklich bestätigt. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| MYV1 | Welche Eingabe gilt? | Die Eingabe des Russischen (`myv` bleibt eine Kopie von `ru`). Offen: F1 | Annahme (2026-12-11) |
| MYV2 | Welche Zeichen stehen in der Zeichenliste? | Die 33 Buchstaben des modernen Alphabets (Wikipedia, von Hand gezählt). Ҥ aus der Zeit vor 1929 ist nicht Teil der Zeichenliste | Annahme (2026-12-11) |
| MYV3 | Trenner | `\` trennt, wo ein Kürzel mit zwei Einzelbuchstaben kollidiert, zum Beispiel `s\h` für с+х statt ш (Muster Tschetschenisch T7 und T8) | Annahme (2026-12-11) |
| MYV4 | Welche Schriften? | Nur Kyrillisch. Die lateinischen Vorschläge der Wikipedia sind nicht Teil dieser URS | Annahme (2026-12-11) |

## Hinweise

- Ф, Х, Щ und Ъ kommen laut Wikipedia nur in Lehnwörtern vor. Vor Vokalen kennzeichnet die Wahl der Vokalbuchstaben (а, э, ы, о, у gegenüber я, е, и, ё, ю) Palatalisierung nach Konsonanten, wie im Russischen.
- In der Eingabe des Russischen ergibt `x` die Folge кс, nicht х.
- Die Spalte "Latein" der Zeichenliste entfällt (Abweichung von Z1): Es wurde keine Latein-Quelle für die Eingabe festgelegt.

## Regeln

### Regeltyp 15 (Kontextfunktion)

Wie `ru`: Die Parameter für `e`, `ye` und `je` stehen in `docs/urs/russisch/russisch.md` (Regeln, Regeltyp 15). Der Code setzt `CTX.myv` gleich `CTX.ru` (`src/41-context.js`, gelesen, nicht ausgeführt). Status: Annahme (Nutzer, Option A, 2026-12-24).

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Beispiele: 14 Zeilen ohne Beispiel, die übrigen mit einem Beispiel (B10).
- Fragen F1 und F2 in `ersjanisch-fragen.md`.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "ersjanisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #413: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Erzya language: https://en.wikipedia.org/wiki/Erzya_language | Ausschnitt (Phonology, Writing, Vocabulary) |
| Omniglot | nicht gelesen |
| Fandom: https://languages.fandom.com/wiki/Erzya | nicht abgerufen |
| KNAB/ISO 9, EURPhon | nicht gelesen |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
