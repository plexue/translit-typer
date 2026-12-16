# Wiesenmari (mhr)

Datum: 2026-12-11, geändert 2026-12-15. Status: Entwurf. Issue: #412 (Teil von #386). Vorbild: `docs/urs/awarisch/awarisch.md` (Branch docs-urs-dagestan-1, Issue #396).

Zeichenliste: wiesenmari-zeichenliste.md. Fragen: wiesenmari-fragen.md.

Grundlage: Zorina, Krylova, Jakimova (Alphabet), Wikipedia (en, ru) und Omniglot (Ausschnitt); Quellen siehe unten. Die Entscheidungen MHR2, MHR3 und MHR5 bis MHR10 hat der Nutzer am 2026-12-13 in den Blöcken A bis C bestätigt. MHR11 hat der Nutzer am 2026-12-15 bestätigt (Regeltyp offen, F7).

Gelesen am 2026-12-13: `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9) und `mhr` in `src/04-cyrillic-more.js` (Blob-SHA 7a61148b715cbd9b6c502715c5ed101adc4d0d23). `mhr` ist `cyrj(...)` mit `ae`/`ä` (ӓ), `oe`/`ö` (ӧ), `ue`/`ü` (ӱ), `ng`/`ñ` (ҥ), `y` und `j`. `cyrj` setzt `je`, `ja`, `ju`, `jo` auf й+Vokal; die Basis liefert `yo` und `jo` als ё, `ye` als е, `ya`, `yu`, `eh`, `ts`, `sch`, `shch`, `x` und `h`, und `e` ohne Kontext als е; `c` ist nicht belegt. Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-15: Entwurf. Die Zeichenliste (36 Zeilen) ist in den Blöcken A bis C durchgesprochen; der Status je Zeile steht dort. MHR1 und MHR4 sind Annahme, alle übrigen Entscheidungen bestätigt. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung. Die Jotierung (MHR11) kam am 2026-12-15 hinzu.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| MHR1 | Welche Eingabe gilt? | Die Eingabe je Zeichen steht in der Spalte Eingabe der Zeichenliste; Grundlage ist das bestehende Muster des Codes. `ae` und `ä` für Ӓ entfallen, weil Ӓ nicht im Alphabet steht (Zeichenliste ohne Ӓ). `h` bleibt für Х. Offen: F1 | Annahme (2026-12-11); `h` bleibt: bestätigt (2026-12-13) |
| MHR2 | Welche Zeichen stehen in der Zeichenliste? | Die 36 Buchstaben (Zorina, Wikipedia ru), ohne die Sonderformen У', А.. und И.. der Wikipedia (en) (36 Zeilen, von Hand gezählt) | bestätigt (2026-12-13) |
| MHR3 | Trenner | `\` und `+` trennen mit derselben Rolle (ER-T2), wo ein Kürzel mit zwei Einzelbuchstaben kollidiert: `n\g` (н+г statt ҥ), `s\h` (с+х), `c\h` (ц+х statt ч), `z\h` (з+х statt ж), `k\h` (к+х statt х), `o\e` (о+е statt ӧ), `u\e` (у+е statt ӱ), `y\e`, `y\u`, `y\a`, `y\o` (ы plus Vokal statt `ye`, `yu`, `ya`, `yo`). Muster Tschetschenisch T7 und T8 | bestätigt (2026-12-13) |
| MHR4 | Welche Schriften? | Nur Kyrillisch | Annahme (2026-12-11) |
| MHR5 | Wie werden е und э eingegeben? | Orthografie-Regel: `e` am Wortanfang und nach einem Vokal ergibt э, nach einem Konsonanten е. `ye` ergibt е (/je/). `eh` ergibt э. Beispiele (Annahme): `er` → эр, `yesh` → еш, `shuem` → шуэм, `rveze` → рвезе. Belege: Zorina, Krylova und Jakimova (е = /je/ am Wortanfang, nach Vokal, ъ und ь, sonst /e/; э = /e/); Spoken Corpus of Meadow Mari. Offen: F4 | bestätigt (2026-12-13) |
| MHR6 | Wie wird Ц eingegeben? | `c` statt `ts` | bestätigt (2026-12-13) |
| MHR7 | Wie wird Щ eingegeben? | `shch`; `sch` entfällt (#562) | bestätigt (2026-12-13) |
| MHR8 | Wie werden Ъ und Ь eingegeben? | Ъ über `''` und ``` `` ```, Ь über `'` und `` ` `` (wie bei Mansisch) | bestätigt (2026-12-13) |
| MHR9 | Wie werden Ё, `yo` und `jo` eingegeben? | Ё über `jo_` und `yo_`. `yo` und `jo` ergeben й+о (zum Beispiel йошкар), denn /jo/ schreibt das Marische йо; Ё steht nur in Lehnwörtern (Zorina) | bestätigt (2026-12-13) |
| MHR10 | Welche IPA-Werte gelten? | Quelle Zorina, Krylova, Jakimova: Vokale in IPA, Konsonanten aus der finno-ugrischen Transkription von Hand umgesetzt (Annahme). Ӧ [ø], Щ [ɕ]; Л [l], [lʲ]; Н [n], [ɲ]; Е, Ю, Я mit palatalisierter Form; Г [ɡ], [ɣ]; Д [d], [ð] | bestätigt (2026-12-13); Umsetzung der Konsonanten: Annahme |
| MHR11 | Wie werden Jotierung, `j` und `y` eingegeben? | `je`, `ja`, `ju` ergeben е, я, ю, ebenso `ye`, `ya`, `yu`. `jo` bleibt й+о (MHR9); `jö`, `jü`, `jy` ergeben й+ӧ, й+ӱ, й+ы. `y` ergibt й neben einem Vokalbuchstaben, sonst ы; die längeren Folgen `ya`, `yu`, `ye` haben Vorrang. Й+е, й+а, й+у brauchen einen Trenner (`j\e`, `j+a`; MHR3). Der Regeltyp der y-Regel ist offen: F7 | bestätigt (2026-12-15); Regeltyp: offen |

## Hinweise

- IPA: Für Ӧ nennt Zorina [ø], Wikipedia (en) /œ/ und der Spoken Corpus [ɵ]; für Щ nennt Zorina /š́/, der Corpus [t͡ɕ]. Die Liste folgt Zorina (MHR10).
- Die Sonderformen У', А.. und И.. stehen nur in Wikipedia (en), ohne Erläuterung; Zorina nennt 36 Buchstaben ohne sie, Wikipedia (ru) führt sie nicht. Sie sind nicht in der Zeichenliste (MHR2).
- Die Spalte "Latein" der Zeichenliste nennt die Grundeingabe (ZL-Z10). Die frühere Abweichung von Z1 entfällt.
- `yo` und `jo` ergeben heute verschieden: `jo` → й+о (durch `cyrj`), `yo` → ё (Basis). Neu ergeben beide й+о; Ё braucht `jo_` oder `yo_` (MHR9). Die Taste `_` hat in `mhr` und in der Basis keine Rolle.
- `je`, `ja`, `ju` ergeben heute й+Vokal (durch `cyrj`); neu ergeben sie е, я, ю wie `ye`, `ya`, `yu` (MHR11). Die Eingabe `y` ist heute nur für Ы belegt (Zeichenliste, Zeilen 11 und 32); neu ergibt sie neben einem Vokalbuchstaben й.
- Beispiele: echte Wörter nach ZL-B11. In den Zeilen З, Ф, Х, Ц und Щ ist die kyrillische Schreibung der Beispiele Annahme (die Quellen nennen nur Transkription oder nichts). Б hat nur Lehnwörter als Beispiele.
- Beispiele mit Wortanfang oder Vokal vor `e` (zum Beispiel `eryk`, `elyshte`, `poet`) setzen MHR5 voraus; der Code kennt für `mhr` keine Kontextregel für `e` (Basis: `e` → е).

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen), insbesondere die E-Regel (MHR5, F4) und die y-Regel (MHR11, F7).
- Neuer Regeltyp für die E-Regel nach HS-W6: erst Entscheidung in `docs/urs-allgemein/`, dann Code (F4).
- Regeltyp für die y-Regel nach HS-W6: erst Entscheidung in `docs/urs-allgemein/`, dann Code (F7).
- Beispiele: Annahme in fünf Zeilen (З, Ф, Х, Ц, Щ), Б ist Entwurf (F6).
- Fragen F1, F3, F4, F6 und F7 in `wiesenmari-fragen.md`.
- Änderungen am Schema `mhr` nach MHR1 bis MHR11 (Code): offen, erst nach der URS.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "wiesenmari" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #412: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Zorina, Krylova, Jakimova: Mari Language, A Comprehensive Introduction (Kapitel Introduction): https://mari-language.univie.ac.at/book/chapters/00B.pdf | Ausschnitt (Alphabet, е, э, ъ, ь, Laute) |
| Wikipedia (en), Meadow Mari language: https://en.wikipedia.org/wiki/Meadow_Mari_language | Ausschnitt (Alphabet, Vokale) |
| Wikipedia (ru), Марийская письменность: https://ru.wikipedia.org/wiki/Марийская_письменность | vollständig |
| Omniglot, Mari: https://www.omniglot.com/writing/mari.htm | Ausschnitt (Beispieltext Wiesenmari; Buchstabentabelle nicht abgerufen) |
| Fandom: https://languages.fandom.com/wiki/Mari | Kopfdaten, kein Alphabet |
| Meadow Mari Spoken Corpus: https://lingconlab.ru/spoken_meadow_mari/ | Ausschnitt (Tabelle 1, einzelne Zeilen) |
| Marij muter: https://pirogovlab.ru/marij-muter/slovar/ | Ausschnitt (Б-Wörter) |
| LangMap: https://langmaps.com/ru/wordmap/mhr | Ausschnitt (кагаз) |
| Wiktionary, Eastern Mari adjectives und nouns | Ausschnitt (Б-Wörter) |
| KNAB/ISO 9, EURPhon | nicht gelesen |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
