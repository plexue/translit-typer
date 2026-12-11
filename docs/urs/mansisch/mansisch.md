# Mansisch (mns)

Datum: 2026-12-11. Status: Entwurf. Issue: #407 (Teil von #386). Vorbild: `docs/urs/awarisch/awarisch.md` (Branch docs-urs-dagestan-1, Issue #396).

Zeichenliste: mansisch-zeichenliste.md. Fragen: mansisch-fragen.md.

Grundlage: Wikipedia (en), Mansi alphabets (Modern alphabet, Correspondence chart). Omniglot wurde nicht gelesen. Die Eingabe folgt dem bestehenden Muster des Codes. Das ist ein Vorschlag, der Nutzer hat ihn noch nicht ausdrücklich bestätigt (siehe MNS1 und F1).

Gelesen am 2026-12-11: `mns` in `src/33a-cyrillic-v65.js` (Blob-SHA 63ee41d056505217b0e46e081dfe369af1455508) hat Tasten für `ng`/`ñ` (Ӈ), die Längenformen mit Unterstrich (`a_`, `e_`, `i_`, `o_`, `u_`, `y_`, `eh_`, `yu_`, `ya_`, `yo_`) und mit Makron-Zeichen (ā, ē, ī, ō, ū) sowie die Buchstaben des russischen Alphabets. Die Basis steht in `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9). Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-11: Entwurf. Alle Einträge sind Annahme oder Entwurf, nichts ist ausdrücklich bestätigt. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| MNS1 | Welche Eingabe gilt? | Bestehendes Muster: `ng` und `ñ` für Ӈ, Unterstrich nach dem Vokal (`a_`, `e_`, `i_`, `o_`, `u_`, `y_`, `eh_`, `yu_`, `ya_`, `yo_`) oder das Makron-Zeichen für die langen Vokale, sonst die Eingabe des russischen Alphabets. Offen: F1 | Annahme (2026-12-11) |
| MNS2 | Welche Zeichen stehen in der Zeichenliste? | Die 44 Buchstaben der Wikipedia-Tabelle (von Hand gezählt) | Annahme (2026-12-11) |
| MNS3 | Trenner | `\` trennt, wo ein Kürzel mit zwei Einzelbuchstaben kollidiert, zum Beispiel `n\g` für н+г statt Ӈ (nach 1937 galt Нг als Buchstabe, Muster Tschetschenisch T7 und T8) | Annahme (2026-12-11) |
| MNS4 | Welche Schriften? | Nur Kyrillisch (seit 1937). Die Lateinschrift von 1931 bis 1937 ist nicht Teil dieser URS | Annahme (2026-12-11) |

## Hinweise

- In der Entsprechungstabelle der Wikipedia stehen Ль, Нь und Ть in Klammern als Entsprechung der lateinischen ļ, Ņ und Ţ. Sie sind nicht Teil der 44 Buchstaben und stehen nicht in der Zeichenliste.
- Die Tabelle gibt IPA für Buchstabenpaare in einer Zelle (zum Beispiel Е е und Е̄ е̄: /e/ und /je/). Die Zeichenliste übernimmt die Angaben der Quelle je Zeile.
- Die Spalte "Latein" der Zeichenliste entfällt (Abweichung von Z1): Es wurde keine Latein-Quelle für die Eingabe festgelegt.

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Beispiele fehlen, weil kein Text gelesen wurde; aus einem gelesenen Text nachtragen.
- Fragen F1 und F2 in `mansisch-fragen.md`.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "mansisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #407: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Mansi alphabets: https://en.wikipedia.org/wiki/Mansi_alphabet | vollständig (mit Auslassungen der Seite) |
| Omniglot | nicht gelesen |
| Fandom: https://languages.fandom.com/wiki/Mansi | nicht abgerufen |
| KNAB/ISO 9, EURPhon | nicht gelesen |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
