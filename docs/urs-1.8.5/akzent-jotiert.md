# Akzent auf jotierten Vokalen bei Russisch und Ukrainisch (1.8.5)

Stand: 2026-12-07. Status: J1 bis J4 bestätigt, offene Punkte siehe unten. Issue: #306 (Meilenstein 1.8.5).
Auftrag des Nutzers (2026-12-07): „Es geht um Akzente auf Russischen und Ukrainischen jotierten Vokalen (ja, ju, ji, je)“. Titel des Issues vor der Korrektur: „já ja´ ji´ jí  werden nicht richtung umgewandelt“.
Antworten des Nutzers (2026-12-07): Richtung Lateinisch nach Kyrillisch: „Ja“. Ergebnis: „Ein я mit combining acute accent.“ Schreibweisen: „Beide Schreibweisen.“ Gleiche Behandlung in beiden Sprachen: „ja.“ Zu `ji` bei Russisch: „Nein, ji gilt nur für ukrainisch.“ Zu `je` bei Ukrainisch: „є mit combining acute accent“. Zu `y` und `i` als Vorsilbe: „ja“. Zu J1: „Ja“. Zu J2 (`ru`): „Bleibt so“. Zu J2 (`uk`): „Je ist auch ohne Akzent є“. Zu J3: „Ja“. Zu J4: „Nein. Anpassen“, dann „J4 2“ (neue Schlüssel) und „1“ (die neuen Schlüssel gelten immer, auch ohne Akzent, wie bei `be`). Zum Text dieser Datei: „Ja, der Text passt so“.

Gelesen am 2026-12-07 (vollständig): `src/42-slawisch-akzent.js` (Blob `e3a30b2b`), `tests/akzent-slawisch.test.js` (Blob `863d256b`), `src/00-cyrillic-basis.js` (Blob `aeba6ef3`), `src/41-context.js` (Blob `540b656f`), `docs/urs-1.8.4/akzent-slawisch.md` (Blob `e59a4f7a`), `docs/urs-1.8.4/akzent-slawisch-zeichenliste.md`. Nicht gelesen: Engine, `docs/urs-1.8.5/` außer der Dateiliste. Stand `main`: `1a2c16d8`.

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
| J4 | Neue Schlüssel wie bei `be`, sie gelten immer, auch ohne Akzent. `ru`: `ia` zu `я`, `iu` zu `ю`, `io` zu `ё`, `ie` wie `je` (`ruYe`). `uk`: `ia` zu `я`, `iu` zu `ю`. Mit Akzent gilt jeweils U+0301 dahinter, in beiden Schreibweisen (`ia´` und `iá`). Dazu kommen die vorkomponierten Formen der vorhandenen Schlüssel (`yá`, `yú`, `yé` bei `ru` und `uk`, `yí` und `ié` bei `uk`) | bestätigt | 2026-12-07 |

## Offene Punkte

- Folge von J4, nicht geprüft: Wörter mit getrenntem `i` plus Vokal (zum Beispiel „Maria“) ergeben mit `ia` ein `я`. Ob `\` davor dies nach E7 verhindert, ist eine Annahme und nicht getestet.
- Die neuen Schlüssel ändern das Verhalten ohne Akzent. Ob dafür ein eigenes Issue nötig ist, hat der Nutzer nicht entschieden.
- Verhalten von `jí` und `já` im Zusammenspiel mit der Trennregel E24 und mit `be` (E22) ist nicht geprüft.
- Die Engine ist nicht gelesen. Ob `ja´` und `ji´` schon funktionieren, ist offen.
- Die Zahl der neuen Testfälle wird beim Bauen festgelegt (eine Zeile der Zeichenliste, ein Fall; E29).
