# Akzent auf jotierten Vokalen bei Russisch und Ukrainisch (1.8.5)

Stand: 2026-12-07. Status: Entwurf. Alle Einträge sind Annahmen, bis der Nutzer sie ausdrücklich bestätigt. Issue: #306 (Meilenstein 1.8.5).
Auftrag des Nutzers (2026-12-07): „Es geht um Akzente auf Russischen und Ukrainischen jotierten Vokalen (ja, ju, ji, je)“. Titel des Issues vor der Korrektur: „já ja´ ji´ jí  werden nicht richtung umgewandelt“.
Antworten des Nutzers (2026-12-07): Richtung Lateinisch nach Kyrillisch: „Ja“. Ergebnis: „Ein я mit combining acute accent.“ Schreibweisen: „Beide Schreibweisen.“ Gleiche Behandlung in beiden Sprachen: „ja.“ Zu `ji` bei Russisch: „Nein, ji gilt nur für ukrainisch.“ Zu `je` bei Ukrainisch: „є mit combining acute accent“. Zu `y` und `i` als Vorsilbe: „ja“.

Gelesen am 2026-12-07 (vollständig): `src/42-slawisch-akzent.js` (Blob `e3a30b2b`), `tests/akzent-slawisch.test.js` (Blob `863d256b`), `docs/urs-1.8.4/akzent-slawisch.md` (Blob `e59a4f7a`), `docs/urs-1.8.4/akzent-slawisch-zeichenliste.md` (Blob `20e62987`). Nur Ausschnitt: `src/00-cyrillic-basis.js` (Suchauszug). Nicht gelesen: Engine, `src/41-context.js`, `docs/urs-1.8.5/` außer der Dateiliste. Stand `main`: `1a2c16d8`.

## Ist-Stand

- Bei `uk` legt die Zeichenliste `ya´`, `ja´`, `yu´`, `ju´`, `yi´`, `ji´`, `ye´` und `ie´` fest (Akut hinter dem ganzen Ergebnis, E21). `je´` fehlt. Vorkomponiertes `já`, `jú`, `jé`, `jí` ist nicht festgelegt.
- Bei `ru` gibt es keine Zeile für `ja´`, `ju´`, `je´`. Nur `yo´` und `jo´` stehen im Text von E19. Vorkomponiertes `já`, `jú`, `jé` ist nicht festgelegt.
- Bei `be` sind `já`, `jú`, `jé`, `jó` festgelegt (E22). Das ist das Vorbild.
- `src/42-slawisch-akzent.js` kennt bei `ru` und `uk` nur die Einzelbuchstaben `á é í ó ú ý`. Vermutung, nicht ausgeführt: `já` wird als `й` plus `а` plus U+0301 gelesen.
- Die Tests enthalten bei `ru` und `uk` keine Eingabe mit `j`.

## Entscheidungen

Zeichenfolge immer Buchstabe plus U+0301, kein NFC (E6). Tasten wie in E10 und E15: `´` (U+00B4) hinter dem Schlüssel; vorkomponierte Zeichen werden nach E16 zerlegt.

| Nr. | Regel | Status | Datum |
|-----|-------|--------|-------|
| J1 | Bei `ru` und `uk` ergeben `ja´` und `já` die Folge `я` + U+0301, `ju´` und `jú` die Folge `ю` + U+0301. Beide Schreibweisen gelten | Annahme | 2026-12-07 |
| J2 | `je´` und `jé` ergeben bei `ru` `е` + U+0301 und bei `uk` `є` + U+0301 (Nutzer: „є mit combining acute accent“) | Annahme | 2026-12-07 |
| J3 | `ji´` und `jí` ergeben nur bei `uk` `ї` + U+0301. Bei `ru` gibt es keine Regel (Nutzer: „ji gilt nur für ukrainisch“), `ji` bleibt dort `й` + `и` | Annahme | 2026-12-07 |
| J4 | `y` und `i` als Vorsilbe gelten wie `j`, aber nur dort, wo die Tabelle den Schlüssel schon kennt (Nutzer: „ja“; Lesart des Einschränkungsteils ist eine Annahme). `ru`: `ya`, `yu`, `ye`. `uk`: `ya`, `yu`, `ye`, `ie`, `yi` | Annahme | 2026-12-07 |

## Offene Punkte

- Die Lesart von J4 (nur vorhandene Schlüssel) braucht die ausdrückliche Bestätigung des Nutzers.
- Prüfung der Tabellen von `ru` und `uk` in `src/00-cyrillic-basis.js`: Welche Schlüssel mit `j` und `y` sind belegt (nur Ausschnitt gelesen)? Besonders `je` bei `uk`.
- Verhalten von `jí` und `já` im Zusammenspiel mit der Trennregel E24 und mit `be` (E22) ist nicht geprüft.
- Die Zahl der neuen Testfälle wird beim Bauen festgelegt (eine Zeile der Zeichenliste, ein Fall; E29).
