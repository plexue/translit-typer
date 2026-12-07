# Akzent auf jotierten Vokalen bei Russisch und Ukrainisch (1.8.5)

Stand: 2026-12-07. Status: J1 bis J10 bestätigt (J4 durch J5 teilweise ersetzt), offene Punkte siehe unten. Issues: #306 und #313 (Meilenstein 1.8.5).
Auftrag des Nutzers (2026-12-07): „Es geht um Akzente auf Russischen und Ukrainischen jotierten Vokalen (ja, ju, ji, je)“. Titel des Issues vor der Korrektur: „já ja´ ji´ jí  werden nicht richtung umgewandelt“.
Antworten des Nutzers (2026-12-07): Richtung Lateinisch nach Kyrillisch: „Ja“. Ergebnis: „Ein я mit combining acute accent.“ Schreibweisen: „Beide Schreibweisen.“ Gleiche Behandlung in beiden Sprachen: „ja.“ Zu `ji` bei Russisch: „Nein, ji gilt nur für ukrainisch.“ Zu `je` bei Ukrainisch: „є mit combining acute accent“. Zu `y` und `i` als Vorsilbe: „ja“. Zu J1: „Ja“. Zu J2 (`ru`): „Bleibt so“. Zu J2 (`uk`): „Je ist auch ohne Akzent є“. Zu J3: „Ja“. Zu J4: „Nein. Anpassen“, dann „J4 2“ (neue Schlüssel) und „1“ (die neuen Schlüssel gelten immer, auch ohne Akzent, wie bei `be`). Zum Text dieser Datei: „Ja, der Text passt so“.
Auftrag des Nutzers (2026-12-07, später, Issue #313): „In Russian and Ukrainian, I want ia iu io to be treated as ja/ya and yu/ju. ё shall be jo/yo (also the accented version) in Russian and je/ye shall be Є in Ukrainian.“ Danach: „nur ja/ya ergeben я“, „Nur Ju/ya ergeben ю“ (gelesen als `ju`/`yu`, bestätigt), „ia und iu werden separat gelassen“, „Im ukrainischen gilt: nur je/ye ergeben є“, „Im russischen ergeben nur noch jo/yo ё. Für йо muss escapet werden“, „im ukrainischen soll ii am Wortende automatisch zu ії konvertiert werden“. Antworten (2026-12-07): `io` bleibt getrennt, „Russisch und Belarussisch“ für den Akzent bei ё, Escape: „Das vorhandene \ mit Alias + zwischen Buchstaben“, „ie wird zu іе in uk“, „miljon = мільон, mil'on = мільон, mil'jon = мільон. Analog mit y anstatt j.“, „Ii wird zu Ії. Auch am Wortanfang. Streich Wortende.“, „In allen Varianten (jó/yó/yo´/jo´) wird das о akzentuiert. Das gilt unabhängig davon, ob das j/y zu й oder ь wird.“, „ergänze akzent-jotiert. Meilenstein 1.8.5“.

Gelesen am 2026-12-07 (vollständig): `src/42-slawisch-akzent.js` (Blob `e3a30b2b`), `tests/akzent-slawisch.test.js` (Blob `863d256b`), `src/00-cyrillic-basis.js` (Blob `aeba6ef3`), `src/41-context.js` (Blob `540b656f`), `docs/urs-1.8.4/akzent-slawisch.md` (Blob `e59a4f7a`), `docs/urs-1.8.4/akzent-slawisch-zeichenliste.md`. Nicht gelesen: Engine, `docs/urs-1.8.5/` außer der Dateiliste. Stand `main`: `1a2c16d8`.
Für J5 bis J10 gelesen (2026-12-07, vollständig): diese Datei (Blob `5107522e`), `docs/urs-1.8.4/akzent-slawisch.md` (Blob `e59a4f7a`), `docs/urs-allgemein/trenner-plus.md` (Blob `594b1e1c`), Issue #306. Nicht gelesen: Code, Tests, die Branches `code-akzent-jotiert-306` und `changes-jotiert-306`, `akzent-slawisch-zeichenliste.md`.

## Ist-Stand

- Bei `ru` kennt die Tabelle `ja`, `ju`, `ya`, `yu`, `ye`, `je`, `yo`, `jo`. Dazu `ye` und `je` über die Kontextregel `ruYe` (`е` am Wortanfang, nach Vokal, `ь`, `ъ`; sonst `ье`). Die Schlüssel `ji`, `ie`, `ia`, `iu`, `io` fehlen.
- Bei `uk` kennt die Tabelle `ja`, `ju`, `ya`, `yu`, `ye`, `ie`, `yi`, `ji`. Die Schlüssel `je`, `ia`, `iu` fehlen; `je` ergibt heute `й` + `е`.
- Bei `uk` legt die Zeichenliste `ya´`, `ja´`, `yu´`, `ju´`, `yi´`, `ji´`, `ye´` und `ie´` fest (E21). Nach dem Code sollten `ja´`, `ju´` und `ji´` schon funktionieren (nicht ausgeführt).
- Bei `be` gelten `ia`, `io`, `iu`, `ie` und die vorkomponierten Formen `já`, `jú`, `jé`, `jó` (E22). Das ist das Vorbild.
- `src/42-slawisch-akzent.js` kennt bei `ru` und `uk` nur die Einzelbuchstaben `á é í ó ú ý`. Vermutung, nicht ausgeführt: `já` wird als `й` plus `а` plus U+0301 gelesen.
- Die Tests enthalten bei `ru` und `uk` keine Eingabe mit `j`.

## Entscheidungen

Zeichenfolge immer Buchstabe plus U+0301, kein NFC (E6). Tasten wie in E10 und E15: `´` (U+00B4) hinter dem Schlüssel; vorkomponierte Zeichen werden nach E16 zerlegt.

| Nr. | Regel | Status | Datum |
|-----|-------|--------|-------|
| J1 | `ja´` und `ju´` gelten bei `ru` und `uk` schon. Neu festgelegt: `já` und `jú` ergeben `я` und `ю` + U+0301 | bestätigt | 2026-12-07 |
| J2 | `ru`: `je´` und `jé` folgen der Kontextregel `ruYe` (`е` + U+0301 am Wortanfang, nach Vokal, `ь`, `ъ`; sonst `ье`, Akut auf `е`). `uk`: `je` ergibt immer `є`, auch ohne Akzent (neuer Schlüssel); `je´` und `jé` ergeben `є` + U+0301 | bestätigt | 2026-12-07 |
| J3 | `uk`: `ji´` bleibt wie bestätigt; neu ist `jí` als `ї` + U+0301. `ru`: keine Regel, `ji` bleibt `й` + `и` | bestätigt | 2026-12-07 |
| J4 | Neue Schlüssel wie bei `be`, sie gelten immer, auch ohne Akzent. `ru`: `ia` zu `я`, `iu` zu `ю`, `io` zu `ё`, `ie` wie `je` (`ruYe`). `uk`: `ia` zu `я`, `iu` zu `ю`. Mit Akzent gilt jeweils U+0301 dahinter, in beiden Schreibweisen (`ia´` und `iá`). Dazu kommen die vorkomponierten Formen der vorhandenen Schlüssel (`yá`, `yú`, `yé` bei `ru` und `uk`, `yí` und `ié` bei `uk`) | bestätigt, durch J5 teilweise ersetzt | 2026-12-07 |
| J5 | Ersetzt J4 teilweise. `ia`, `iu`, `io` und die Akzentformen (`ia´`, `iá`, `ié`) sind keine Schlüssel mehr. `ru`: `ia`, `iu`, `io`, `ie` ergeben `иа`, `иу`, `ио`, `ие`. `uk`: `ia`, `iu`, `io`, `ie` ergeben `іа`, `іу`, `іо`, `іе`. J4 bleibt als Text stehen. Die vorkomponierten Formen der vorhandenen Schlüssel (`yá`, `yú`, `yé`, `yí`) aus J4 bleiben | bestätigt | 2026-12-07 |
| J6 | `ru`: nur `ja`/`ya` ergeben `я`, nur `ju`/`yu` ergeben `ю`, nur `jo`/`yo` ergeben `ё`. `йо` nur mit Trenner (`j+o`, `j\o`; `trenner-plus.md`, T2). `y+o` ergibt bei `ru` `ыо`, weil `y` dort `ы` ergibt. Der Akzent bei `ё` gilt bei `ru` und `be` | bestätigt | 2026-12-07 |
| J7 | `uk`: nur `ja`/`ya` ergeben `я`, nur `ju`/`yu` ergeben `ю`, nur `je`/`ye` ergeben `є`. `io` ergibt `іо`. `j+o` ergibt `йо` | bestätigt | 2026-12-07 |
| J8 | `uk`: `jo`/`yo` ergeben `йо` am Wortanfang und nach Vokal, `ьо` nach Konsonant. Nach dem Apostroph (`ь`) ergibt `jo`/`yo` nur `о`, der Apostroph bleibt `ь`. `miljon`, `mil'on` und `mil'jon` ergeben `мільон`; ebenso mit `y` statt `j` | bestätigt | 2026-12-07 |
| J9 | `uk`: `ii` ergibt `ії`, überall im Wort (nicht nur am Wortende), sofort beim Tippen. `Ii` ergibt `Ії`, `II` ergibt `ІЇ`. `іі` erreicht man mit Trenner (`i+i`, `i\i`; Annahme) | bestätigt, Trenner Annahme | 2026-12-07 |
| J10 | Akzent bei `jo`/`yo` (`jó`, `yó`, `jo´`, `yo´`): U+0301 steht immer auf dem `о`, unabhängig davon, ob `й`, `ь` oder bei `ru` `ё` entsteht | bestätigt | 2026-12-07 |

## Offene Punkte

- Folge von J4, nicht geprüft: Wörter mit getrenntem `i` plus Vokal (zum Beispiel „Maria“) ergeben mit `ia` ein `я`. Ob `\` davor dies nach E7 verhindert, ist eine Annahme und nicht getestet. Mit J5 gegenstandslos.
- Die neuen Schlüssel ändern das Verhalten ohne Akzent. Ob dafür ein eigenes Issue nötig ist, hat der Nutzer nicht entschieden. Für J5 bis J10 gilt das Issue #313.
- Verhalten von `jí` und `já` im Zusammenspiel mit der Trennregel E24 und mit `be` (E22) ist nicht geprüft.
- Die Engine ist nicht gelesen. Ob `ja´` und `ji´` schon funktionieren, ist offen.
- Die Zahl der neuen Testfälle wird beim Bauen festgelegt (eine Zeile der Zeichenliste, ein Fall; E29).
- J5 bis J10: Code und Tests sind nicht gelesen. Ob die Branches `code-akzent-jotiert-306` und `changes-jotiert-306` Code für J4 enthalten, ist offen.
- J9: Verhalten von `iii` und von `ii` neben dem Trenner ist nicht entschieden.
- J8: Verhalten von `jo`/`yo` nach `й`, `ъ` und anderen Zeichen außer Vokal, Konsonant und `ь` ist nicht entschieden.
