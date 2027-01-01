# Abasinisch (abq)

Datum: 2026-12-11. Status: Entwurf. Issue: #392 (Teil von #386). Vorbild: `docs/urs/kabardinisch/kabardinisch.md` (Issue #172).

Zeichenliste: abasinisch-zeichenliste.md. Fragen: abasinisch-fragen.md.

Grundlage: Wikipedia (en), Abaza language (Cyrillic script, 1938 bis heute). Omniglot und Fandom wurden nicht gelesen. Die Eingabe ist ein Entwurf nach der Kabardinisch-URS (K5 bis K18) und gilt als Annahme; der Nutzer hat sie nicht ausdrücklich bestätigt.

Gelesen am 2026-12-11: `abq` in `src/32-cyrillic-kartvelian.js` (Blob-SHA 293a83917b192a7e7a69c96680494bc3cb4fc4e7, nur ein Ausschnitt) ist `cyrj(...)` mit `c` (ц), `|` (ӏ), `w` (в), `x` (х), `dz` (дз), `dzh` (дж), `y` (ы), `j` (й), `"` (ъ) und `'` (ь). Die Basis `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9) liefert die übrigen Tasten. Vollständig gelesen: `docs/urs-1.8.8/kabardinisch.md` (Blob-SHA 1f5eb017d64b036c492c9dc253e399265c93a819), `docs/urs-1.8.8/abchasisch.md` (Blob-SHA 17f5d99ff115040e52dbd456dd6304575e6fce6c), `docs/urs-1.8.8/palochka.md` (Blob-SHA e73ba28be1b4b24a90e2abe37bd2f3c9c9f8bd79). Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-11: Entwurf. Alle Einträge sind Annahme oder Entwurf, nichts ist ausdrücklich bestätigt. Die Eingaben sind nicht mit der Engine geprüft.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| ABQ1 | Welche Zeichen stehen in der Zeichenliste? | Die 72 Einträge der Wikipedia-Tabelle (von Hand gezählt). ЛӀ und ФӀ sind dialektal und stehen mit Vermerk in der Liste. Offen: F3 | Annahme (2026-12-11) |
| ABQ2 | Welche Eingabe gilt? | Nach Kabardinisch: `'` für die Palochka (K9), Backtick für ь (K13), `\` als Trenner (K10), ъ-Buchstaben über `"` (K11). Labialisierung mit `w` (в, wie im Code). Vokale wie die Basis (А `a`, Е `e`, Э `eh`), nicht wie Kabardinisch (dort А `aa`, Э `a`). Offen: F1 | Annahme (2026-12-11) |
| ABQ3 | Digraph-Buchstaben | Die meisten (Гв, Жв, Кв, Хв, Чв, Шв, Тл, Ль) ergeben sich als Folge der Einzelbuchstaben (`g`+`w`, `t`+`l`) und brauchen keine eigene Taste. Die ь-Formen entstehen mit dem Backtick, ъ-Formen mit `"` | Annahme (2026-12-11) |
| ABQ4 | Welche Schriften? | Nur das heutige Kyrillisch. Das lateinische Alphabet von 1932 bis 1938 ist nicht Teil dieser URS | Annahme (2026-12-11) |
| ABQ5 | `e` bei Regeltyp 15 (HS-W20) | `e` ergibt е ohne Kontext (wie `kbd` K17 und ABQ2); `abq` gehört nicht zum Standardfall der `e`-Regel. Der Code (`src/41-context.js`) gibt `e` am Wortanfang als э; Abweichung, Issue #745 | bestätigt (Nutzer, Option A, 2026-12-24) |

## Hinweise

- Heute ergibt `'` im Schema ь und `|` die Palochka (ӏ). Der Vorschlag ABQ2 ändert `'` zur Palochka (wie Kabardinisch K9) und verlegt ь auf den Backtick; das ist eine Verhaltensänderung (F4).
- Die Quelle schreibt die Palochka in Großbuchstaben (Ӏ U+04C0) auch in Kleinformen. Der Standardwert gilt nach #170 und `palochka.md` (B2, B3, Entwurf); K15 der Kabardinisch-URS ist dort bestätigt.
- Die Spalte "Latein" und Beispiele fehlen: kein Latein-Vorschlag, kein Beispieltext gelesen.
- Tippkonflikte durch Folgen wie `t`+`sh` (Тш) löst der Trenner: `t\sh`.

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Fragen F1 bis F6 in `abasinisch-fragen.md`.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "abasinisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #392: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Abaza language: https://en.wikipedia.org/wiki/Abaza_language | Ausschnitt (Orthography: Latin und Cyrillic alphabet) |
| Omniglot | nicht gelesen |
| Fandom: https://languages.fandom.com/wiki/Abaza | nicht abgerufen |
| Wikipedia (de), EURPhon | nicht gelesen |
