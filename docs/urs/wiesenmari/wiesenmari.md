# Wiesenmari (mhr)

Datum: 2026-12-11. Status: Entwurf. Issue: #412 (Teil von #386). Vorbild: `docs/urs/awarisch/awarisch.md` (Branch docs-urs-dagestan-1, Issue #396).

Zeichenliste: wiesenmari-zeichenliste.md. Fragen: wiesenmari-fragen.md.

Grundlage: Wikipedia (en), Meadow Mari language (Alphabet). Omniglot wurde nicht gelesen. Die Eingabe folgt dem bestehenden Muster des Codes. Das ist ein Vorschlag, der Nutzer hat ihn noch nicht ausdrücklich bestätigt (siehe MHR1 und F1).

Gelesen am 2026-12-11: `mhr` in `src/04-cyrillic-more.js` (Blob-SHA 7a61148b715cbd9b6c502715c5ed101adc4d0d23) ist `cyrj(...)` mit `ae`/`ä` (ӓ), `oe`/`ö` (ӧ), `ue`/`ü` (ӱ), `ng`/`ñ` (ҥ), `y` und `j`. Die Basis (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9) liefert die übrigen russischen Buchstaben; `c` ist nicht belegt. Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-11: Entwurf. Alle Einträge sind Annahme oder Entwurf, nichts ist ausdrücklich bestätigt, außer MHR5 (bestätigt 2026-12-13). Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| MHR1 | Welche Eingabe gilt? | Bestehendes Muster: `ng` und `ñ` für Ҥ, `ö` und `oe` für Ӧ, `ü` und `ue` für Ӱ, sonst die Eingabe des russischen Alphabets. `ae` und `ä` für Ӓ entfallen, weil Ӓ nicht im Alphabet steht. Offen: F1 | Annahme (2026-12-11) |
| MHR2 | Welche Zeichen stehen in der Zeichenliste? | Die 36 Buchstaben der Wikipedia-Tabelle und die drei Sonderformen У', А.. und И.. (39 Zeilen, von Hand gezählt) | Annahme (2026-12-11) |
| MHR3 | Trenner | `\` trennt, wo ein Kürzel mit zwei Einzelbuchstaben kollidiert, zum Beispiel `n\g` für н+г statt Ҥ, `s\h` für с+х (Muster Tschetschenisch T7 und T8) | Annahme (2026-12-11) |
| MHR4 | Welche Schriften? | Nur Kyrillisch | Annahme (2026-12-11) |
| MHR5 | Wie werden е und э eingegeben? | Orthografie-Regel: `e` am Wortanfang und nach einem Vokal ergibt э, nach einem Konsonanten е. `ye` ergibt е (/je/). `eh` ergibt э. Beispiele (Annahme): `er` → эр, `yesh` → еш, `shuem` → шуэм, `rveze` → рвезе. Belege: Zorina, Krylova und Jakimova (е = /je/ am Wortanfang, nach Vokal, ъ und ь, sonst /e/; э = /e/); Spoken Corpus of Meadow Mari. Offen: F4 | bestätigt (2026-12-13) |

## Hinweise

- Die Wikipedia-Seite nennt Vokalphoneme, aber keine IPA-Zuordnung je Buchstabe. Die IPA-Spalte entfällt.
- Die Sonderformen У', А.. und И.. stehen in der Quelle ohne Erläuterung in der Alphabetliste; die Eingabe ist offen (F2).
- Die Spalte "Latein" der Zeichenliste entfällt (Abweichung von Z1): Es wurde keine Latein-Quelle für die Eingabe festgelegt.

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Beispiele: 30 Zeilen ohne Beispiel, die übrigen mit einem Beispiel (B10).
- Fragen F1 bis F4 in `wiesenmari-fragen.md`.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "wiesenmari" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #412: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Meadow Mari language: https://en.wikipedia.org/wiki/Meadow_Mari_language | Ausschnitt (Alphabet, Vokale) |
| Zorina, Krylova, Jakimova: Mari Language, A Comprehensive Introduction (Kapitel Alphabet): https://mari-language.univie.ac.at/book/chapters/00B.pdf | Ausschnitt (е, э, ъ, ь) |
| Meadow Mari Spoken Corpus: https://lingconlab.ru/spoken_meadow_mari/ | Ausschnitt (Tabelle 1, Buchstabe zu IPA, nur einzelne Zeilen) |
| Omniglot | nicht gelesen |
| Fandom: https://languages.fandom.com/wiki/Mari | nicht abgerufen |
| KNAB/ISO 9, EURPhon | nicht gelesen |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
