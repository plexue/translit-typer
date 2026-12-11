# Kildinsamisch (sjd)

Datum: 2026-12-11. Status: Entwurf. Issue: #408 (Teil von #386). Vorbild: `docs/urs/awarisch/awarisch.md` (Branch docs-urs-dagestan-1, Issue #396).

Zeichenliste: kildinsamisch-zeichenliste.md. Fragen: kildinsamisch-fragen.md.

Grundlage: Wikipedia (en), Kildin Sámi orthography (third and present-day Cyrillic alphabet). Omniglot wurde nicht gelesen. Die Eingabe folgt dem bestehenden Muster des Codes. Das ist ein Vorschlag, der Nutzer hat ihn noch nicht ausdrücklich bestätigt (siehe SJD1 und F1).

Gelesen am 2026-12-11: `sjd` in `src/33a-cyrillic-v65.js` (Blob-SHA 63ee41d056505217b0e46e081dfe369af1455508) hat Tasten für Ӓ (`ä`/`ae`), А̄ (`ā`), Ӓ̄ (`ǟ`), Е̄ (`ē`), Ӣ (`ī`), О̄ (`ō`), Ӯ (`ū`), Ӭ (`ë`), Ӆ (`lh`), Ӎ (`mh`), Ӊ (`nh`), Ӈ (`ng`/`ñ`), Ҏ (`rh`), Ј (`jh`) und Һ (`h`). Es fehlen Tasten für Ҍ, Ҋ, ʼ und die Längenformen Ё̄, Ы̄, Э̄, Ӭ̄, Ю̄ und Я̄. Die Basis steht in `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9). Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-11: Entwurf. Alle Einträge sind Annahme oder Entwurf, nichts ist ausdrücklich bestätigt. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| SJD1 | Welche Eingabe gilt? | Bestehendes Muster: `ä`/`ae` für Ӓ, Makron-Zeichen für die langen Vokale, `lh`, `mh`, `nh`, `rh` für Ӆ, Ӎ, Ӊ, Ҏ, `ng`/`ñ` für Ӈ, `h` für Һ, `jh` für Ј. Neue Tasten (Annahme): Unterstrich nach dem Vokal für alle langen Vokale (`a_`, `ae_`, `e_`, `yo_`, `i_`, `o_`, `u_`, `y_`, `eh_`, `ë_`, `yu_`, `ya_`), wie bei Mansisch. Offen: F1 | Annahme (2026-12-11) |
| SJD2 | Welche Zeichen stehen in der Zeichenliste? | Die 54 Einträge der Wikipedia-Tabelle des heutigen Alphabets (von Hand gezählt) | Annahme (2026-12-11) |
| SJD3 | Varianten | Die Quelle führt Һ (ʼ) und Ј (Ҋ) als Varianten. Die Zeichenliste führt Һ und Ј als Hauptform; ʼ und Ҋ haben keine Eingabe. Offen: F2 | Annahme (2026-12-11) |
| SJD4 | Trenner | `\` trennt, wo ein Kürzel mit zwei Einzelbuchstaben kollidiert, zum Beispiel `l\h` für л+х statt Ӆ (Muster Tschetschenisch T7 und T8) | Annahme (2026-12-11) |
| SJD5 | Welche Schriften? | Nur das heutige kyrillische Alphabet. Die frühere kyrillische Zeit (1878 und 1937), die Lateinschrift (1933 bis 1937) sind nicht Teil dieser URS | Annahme (2026-12-11) |

## Hinweise

- Das Alphabet hatte laut Wikipedia bei seiner Einführung in den 1970er und 1980er Jahren 51 Buchstaben; die Tabelle der Seite hat nach Handzählung 54 Einträge.
- Die Seite nennt in der gelesenen Fassung keine IPA-Werte für das heutige Alphabet; die IPA-Spalte entfällt.
- Die Spalte "Latein" der Zeichenliste entfällt (Abweichung von Z1): Es wurde keine Latein-Quelle für die Eingabe festgelegt.

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Eingabe für Ҍ, Һ-Variante ʼ und Ј-Variante Ҋ klären.
- Beispiele fehlen, weil kein Text gelesen wurde; aus einem gelesenen Text nachtragen.
- Fragen F1 bis F4 in `kildinsamisch-fragen.md`.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "kildinsamisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #408: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Kildin Sámi orthography: https://en.wikipedia.org/wiki/Kildin_Sami_orthography | Ausschnitt (alle Alphabete, Auslassungen der Seite) |
| Omniglot | nicht gelesen |
| Fandom: https://languages.fandom.com/wiki/Kildin_Sami | nicht abgerufen |
| KNAB/ISO 9, EURPhon | nicht gelesen |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
