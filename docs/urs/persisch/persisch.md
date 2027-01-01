# Persisch: Eingabe (Entwurf)

Stand: 2027-01-01. Issue #206, Meilenstein 1.8.5. Status je Eintrag: Entwurf, bestätigt oder Annahme. „Bestätigt“ gilt nur nach ausdrücklicher Bestätigung durch den Nutzer. Es gilt die Projektanweisung.

## Ist-Stand

- Schema `fa` (Persisch): Konverter `convertPersoVowels` in `src/29d-perso-vowels.js` (vollständig gelesen). Ziffern im Wort sind Arabizi-Buchstaben (P2; im Code seit #206 für `fa`, seit #1062 auch für `ur`, `ps` und `ckb`); reine Zahlen ergeben die Ziffern der Schrift.
- Arabizi kennt der Code in `ar` (`src/29e-arabic-b.js`) und seit #206 in `fa` (P1, P2): Innerhalb eines Wortes sind `2 3 3' 5 6 6' 7 8 9 9'` Buchstaben (Arabisch-URS A2, `docs/urs/arabisch/arabisch-schema.md`).
- Die Tabelle `PERSO` (`src/29-perso-arabic.js`, vollständig gelesen) belegt پ چ ژ گ mit `p`, `ch` und `č`, `zh` und `ž`, `g`; `S T D Z H` ergeben ص ط ض ظ ح, der Backtick und `ʿ` ergeben ع, der Apostroph ergibt ء. Der Hilfetext zu Persisch in `index.html` ist nicht gelesen.
- P5 (Bindestrich ergibt ZWNJ in `fa`): im Code seit #1071 in `convertPersoVowels` (`src/29d-perso-vowels.js`) umgesetzt, nachdem -e und -ye als Ezafe (P4) erkannt sind; ein Bindestrich zwischen zwei Buchstaben ergibt U+200C, zwischen Ziffern bleibt er.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| P1 | Gilt Arabizi in Persisch (`fa`)? | Ja, als zusätzliche, immer gültige Eingabe ohne Schalter, wie bei `ar` (Arabisch-URS A2): Ziffern innerhalb eines Wortes sind Buchstaben, reine Zahlen ergeben nach ER-Z1 die Ziffern der Schrift. Die Ziffern regelt P2. | bestätigt (Nutzer, Option A) | 2027-01-01 |
| P2 | Welche Arabizi-Ziffern gelten in Persisch (`fa`) innerhalb eines Wortes? | Die Tabelle der Arabisch-URS (`docs/urs/arabisch/arabisch-schema.md`, Abschnitt B): `2` löst alle Hamza-Regeln aus (`docs/urs/hamza/hamza.md`, HZ-F1), `3` ع, `3'` غ, `5` خ, `6` ط, `6'` ظ, `7` ح, `9` ص, `9'` ض. `8` und `4` gelten nicht. پ چ ژ گ bleiben bei `p`, `ch`, `zh`, `g` wie heute. | bestätigt (Nutzer, Option A; `2` geändert am 2027-01-01: Ja) | 2027-01-01 |
| P3 | Gilt Arabizi in Urdu (`ur`), Paschto (`ps`) und Sorani (`ckb`)? | Ja, zusätzlich und ohne Schalter wie in `fa` (P1, P2): Ziffern im Wort sind Buchstaben nach der Tabelle P2, reine Zahlen bleiben Ziffern. In `ur` und `ps` löst `2` die Hamza-Regeln aus (`docs/urs/hamza/hamza.md`, HZ-U5 und HZ-P2). In `ckb` ergibt `2` ء (nicht ئ wie der Apostroph). Arabizi in `sd` und `pnb`: siehe docs/urs/sindhi-shahmukhi/sindhi-shahmukhi.md (S1); in `bsar` und `bear` gilt Arabizi nicht (docs/urs/sindhi-shahmukhi/sindhi-shahmukhi.md, S2 und S3). | bestätigt (Nutzer, Option A; `2` in `ckb`: Option B; `2` in `ur` und `ps` geändert am 2027-01-01: Ja) | 2027-01-01 |
| P4 | Wie wird das Ezafe in Persisch (`fa`) nach stummem ه geschrieben? | Die Regel gilt nur für Wörter, die mit dem Vokal e enden (zum Beispiel `khane`, `khaale`). `-e` nach einem solchen Wort ergibt ه plus U+0654 (هٔ), zum Beispiel `khaale-e`. `-ye` ergibt ه, ZWNJ (U+200C) und ی, zum Beispiel `khaale-ye`. Beides gilt mit und ohne Vokalzeichen. Eine Variante dazu gibt es nicht. Wörter mit gesprochenem h am Wortende (zum Beispiel `mah`, `rah`, `kuh`) gehören nicht dazu: Sie behandeln die Ezafe wie jedes Wort auf Konsonant (`-e` ohne Vokalzeichen nichts, mit Vokalzeichen ein Kasra; `-ye` ergibt ی). Urdu: siehe docs/urs/urdu/urdu.md (U1). | bestätigt (Nutzer, Option A; Eingabe: Option B; am 2027-01-01 geändert: `-e` ergibt هٔ, `-ye` ergibt ه, ZWNJ und ی, keine Variante; danach: gilt nur nach Wörtern auf e, nicht nach gesprochenem h) | 2027-01-01 |
| P5 | Was ergibt ein Bindestrich zwischen zwei Wortteilen in Persisch (`fa`)? | Ein Bindestrich zwischen zwei Wortteilen ergibt ein ZWNJ (U+200C), zum Beispiel bei `mi-tavân`, `sakhte-am` und `zabân-hâye`. `-e` und `-ye` am Wortende bleiben Ezafe (P4). Die Regel gilt nur für `fa`; für `ur`, `ps`, `ckb`, `sd` und `pnb` ist sie nicht entschieden. Der Code setzt P5 seit #1071 um; ein Bindestrich zwischen zwei Buchstaben ergibt ZWNJ, andere Bindestriche bleiben. | bestätigt (Nutzer, Option A) | 2027-01-01 |
| P6 | Was ergibt das ganze Wort `va` in Persisch (`fa`) und Urdu (`ur`)? | Ein einzelnes و (Konjunktion „und“). Die Regel gilt nur, wenn `va` als ganzes Wort steht, auch in Großbuchstaben; `nava`, `vaqt` und andere Wörter bleiben unverändert. `ps` und `ckb` sind nicht betroffen. Issue #1080. | bestätigt (Nutzer, fa und ur) | 2027-01-01 |

## Offene Punkte

- Widersprüche zwischen Arabisch-URS und Code bei Arabizi `8`, `7'` und `x` (`docs/urs/arabisch/arabisch-schema.md`, Abschnitt B); sie betreffen `ar`, nicht `fa`.
- Code: Arabizi ist in `fa` mit #206 und in `ur`, `ps` und `ckb` mit #1062 umgesetzt. Arabizi `2` als Hamza-Auslöser in `fa`, `ur` und `ps`: noch nicht umgesetzt (siehe `docs/urs/hamza/hamza.md`).
- P5: ZWNJ für `ur`, `ps`, `ckb`, `sd` und `pnb`: nicht entschieden.

## Quellen (Lesestand 2027-01-01)

| Quelle | Lesestand |
|---|---|
| Issue #206 | vollständig |
| Issue #1071 | vollständig (ohne Text, ein Kommentar mit Beispielsätzen) |
| `docs/urs/arabisch/arabisch-schema.md` | vollständig |
| `src/29d-perso-vowels.js`, `src/29e-arabic-b.js` | vollständig |
| `src/29-perso-arabic.js` | vollständig |
| Hilfetext zu Persisch in `index.html`, Persisch-Tests | nicht gelesen |
