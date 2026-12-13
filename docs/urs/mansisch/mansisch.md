# Mansisch (mns)

Datum: 2026-12-11. Status: Entwurf. Issue: #407 (Teil von #386). Vorbild: `docs/urs/awarisch/awarisch.md` (Branch docs-urs-dagestan-1, Issue #396).

Zeichenliste: mansisch-zeichenliste.md. Fragen: mansisch-fragen.md.

Grundlage: Wikipedia (en), Mansi alphabets (Modern alphabet, Correspondence chart); Omniglot als Ausschnitt (siehe Quellen). Die eingegebenen langen Vokale sind seit 2026-12-13 bestätigt (MNS1, F1); die übrige Eingabe folgt dem bestehenden Muster des Codes und ist Annahme.

Gelesen am 2026-12-11: `mns` in `src/33a-cyrillic-v65.js` (Blob-SHA 63ee41d056505217b0e46e081dfe369af1455508) hat Tasten für `ng`/`ñ` (Ӈ), die Längenformen mit Unterstrich (`a_`, `e_`, `i_`, `o_`, `u_`, `y_`, `eh_`, `yu_`, `ya_`, `yo_`) und mit Makron-Zeichen (ā, ē, ī, ō, ū) sowie die Buchstaben des russischen Alphabets. Die Basis steht in `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9). Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-13: Entwurf. MNS1 und die zehn Zeilen der langen Vokale in der Zeichenliste sind bestätigt (2026-12-13). Alle anderen Einträge sind Annahme oder Entwurf. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| MNS1 | Welche Eingabe gilt? | Lange Vokale nur durch Doppelschreibung: `aa`, `ee`, `yoo`, `ii`, `oo`, `uu`, `yy`, `eeh`, `yuu`, `yaa` (Tabelle in mansisch-zeichenliste.md). Unterstrich und Makron-Zeichen entfallen. Ӈ: `ng` und `ñ`; sonst die Eingabe des russischen Alphabets. Der Code (`mns`) ist noch nicht angepasst. | bestätigt (2026-12-13) für die langen Vokale; übrige Eingabe Annahme (2026-12-11) |
| MNS2 | Welche Zeichen stehen in der Zeichenliste? | Die 44 Buchstaben der Wikipedia-Tabelle (von Hand gezählt) | Annahme (2026-12-11) |
| MNS3 | Trenner | `\` trennt, wo ein Kürzel mit zwei Einzelbuchstaben kollidiert, zum Beispiel `n\g` für н+г statt Ӈ (nach 1937 galt Нг als Buchstabe, Muster Tschetschenisch T7 und T8), `a\a` für а+а statt А̄ und `e\eh` für е+э statt Э̄ (`eeh`) | Annahme (2026-12-11, ergänzt 2026-12-13) |
| MNS4 | Welche Schriften? | Nur Kyrillisch (seit 1937). Die Lateinschrift von 1931 bis 1937 ist nicht Teil dieser URS | Annahme (2026-12-11) |

## Hinweise

- In der Entsprechungstabelle der Wikipedia stehen Ль, Нь und Ть in Klammern als Entsprechung der lateinischen ļ, Ņ und Ţ. Sie sind nicht Teil der 44 Buchstaben und stehen nicht in der Zeichenliste.
- Die Tabelle gibt IPA für Buchstabenpaare in einer Zelle (zum Beispiel Е е und Е̄ е̄: /e/ und /je/). Die Zeichenliste übernimmt die Angaben der Quelle je Zeile.
- Die Spalte "Latein" der Zeichenliste entfällt (Abweichung von Z1): Es wurde keine Latein-Quelle für die Eingabe festgelegt.
- Laut Omniglot (Ausschnitt, gelesen 2026-12-13) stehen б, д, ж, з, ф, ч und щ nur in Namen und Lehnwörtern. Die Zeichenliste führt sie weiter.

## Offene Punkte

- Code anpassen: Unterstrich und Makron aus `mns` entfernen, Doppelschreibung ergänzen (eigener Schritt, Einzelbestätigung; Tests und Hilfeseite nicht gelesen).
- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Beispiele fehlen. Omniglot bietet einen Beispieltext mit Umschrift; Übernahme offen.
- Frage F2 in `mansisch-fragen.md` (F1 beantwortet).
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "mansisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #407: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Mansi alphabets: https://en.wikipedia.org/wiki/Mansi_alphabet | vollständig (mit Auslassungen der Seite) |
| Omniglot: https://www.omniglot.com/writing/mansi.htm | Ausschnitt (Text, Hinweise, Beispieltext; Buchstabentabelle nicht abgerufen), 2026-12-13 |
| Fandom: https://languages.fandom.com/wiki/Mansi | nicht gelesen (Abruf am 2026-12-13 ohne Mansi-Inhalt) |
| KNAB/ISO 9 | nicht gelesen |
| EURPhon: https://eurphon.info/ | nicht gelesen (Abruf am 2026-12-13 nur Startseite) |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
