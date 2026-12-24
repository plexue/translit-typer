# Mokschanisch (mdf)

Datum: 2026-12-11. Status: Entwurf. Issue: #415 (Teil von #386). Vorbild: `docs/urs/awarisch/awarisch.md` (Branch docs-urs-dagestan-1, Issue #396).

Zeichenliste: mokschanisch-zeichenliste.md. Fragen: mokschanisch-fragen.md.

Grundlage: Wikipedia (en), Moksha language (Phonology). Die Alphabetliste der Seite wurde nicht gelesen. Omniglot wurde nicht gelesen. Die Eingabe folgt der des Russischen. Das ist ein Vorschlag, der Nutzer hat ihn noch nicht ausdrücklich bestätigt (siehe MDF1 und F1).

Gelesen am 2026-12-11: `mdf` in `src/32-cyrillic-kartvelian.js` (Blob-SHA 293a83917b192a7e7a69c96680494bc3cb4fc4e7, nur ein Ausschnitt) ist `Object.assign({}, SCHEMES.ru.map)`, also eine Kopie von `ru` ohne eigene Tasten. Die Basis steht in `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9). Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-11: Entwurf. Alle Einträge sind Annahme oder Entwurf, nichts ist ausdrücklich bestätigt. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| MDF1 | Welche Eingabe gilt? | Die Eingabe des Russischen (`mdf` bleibt eine Kopie von `ru`). Offen: F1 | Annahme (2026-12-11) |
| MDF2 | Welche Zeichen stehen in der Zeichenliste? | Die 33 Buchstaben des russischen Alphabets als Annahme. Die Konsonanten- und Vokaltabelle der Wikipedia nennt nur russische Buchstaben. Offen: F2 | Annahme (2026-12-11) |
| MDF3 | Folgen aus der Konsonantentabelle | Die stimmlosen Liquiden und das Zeichen йх stehen in der Quelle als Folgen лх, льх, рх, рьх und йх; sie sind keine eigenen Buchstaben und stehen nicht in der Zeichenliste | Annahme (2026-12-11) |
| MDF4 | Trenner | `\` trennt, wo ein Kürzel mit zwei Einzelbuchstaben kollidiert, zum Beispiel `s\h` für с+х statt ш (Muster Tschetschenisch T7 und T8) | Annahme (2026-12-11) |
| MDF5 | Welche Schriften? | Nur Kyrillisch. Die lateinische Schrift von 1932 und das kyrillische Alphabet von 1924 bis 1927 sind nicht Teil dieser URS | Annahme (2026-12-11) |

## Hinweise

- In der Eingabe des Russischen ergibt `x` die Folge кс, nicht х.
- Die Spalte "Latein" der Zeichenliste entfällt (Abweichung von Z1): Es wurde keine Latein-Quelle für die Eingabe festgelegt.

## Regeln

### Regeltyp 15 (Kontextfunktion)

Wie `ru`: Die Parameter für `e`, `ye` und `je` stehen in `docs/urs/russisch/russisch.md` (Regeln, Regeltyp 15). Der Code setzt `CTX.mdf` gleich `CTX.ru` (`src/41-context.js`, gelesen, nicht ausgeführt). Status: Annahme (Nutzer, Option A, 2026-12-24).

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Alphabetliste aus einer Quelle lesen (F2).
- Beispiele und IPA fehlen.
- Fragen F1 bis F3 in `mokschanisch-fragen.md`.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "mokschanisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #415: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Moksha language: https://en.wikipedia.org/wiki/Moksha_language | Ausschnitt (Phonology, Konsonanten- und Vokaltabelle, Alphabet 1924 bis 1927 nur erwähnt) |
| Omniglot | nicht gelesen |
| Fandom: https://languages.fandom.com/wiki/Moksha | nicht abgerufen |
| KNAB/ISO 9, EURPhon | nicht gelesen |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
