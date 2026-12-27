# Akzent vor dem Vokal bei Bulgarisch und Makedonisch, jo/yo bei Bulgarisch, Entscheidungen Version 1.8.4

Stand: 2026-12-06 (E32 ersetzt durch E34, 2026-12-27). Status: bestätigt (E32, E33). Issue: #299.
Ergänzt `akzent-slawisch.md` (E1 bis E31) und `akzent-slawisch-zeichenliste.md`; beide Dateien bleiben unverändert (Blobs `e59a4f7a` und `20e62987`). Wo diese Datei abweicht, gilt sie: E32 ändert E15, E17 und E18 für `bg` und `mk`.
Auftrag des Nutzers (2026-12-06): „korrektur für akzente bei bulkgarisch / miljon mil'on / ´yg`yl y`gy`l / wird / милйон мильон / ´ъг`ъл ъ̀гъ̀л / jeweils die zweite version sollte in beiden fällen entstehen“. Antworten: „1 ja“ (beide Eingaben sollen zum zweiten Ergebnis führen), „Frage 2: Nein, nur bg und mk“, „gewollt ist jo/yo nach konsonanten > ьо“, „wir machen einen kleinen korrektur branch mit kurzer doku und code. 20 minuten“, „Technik-PR“.
Gelesen am 2026-12-06 (Stand `main` 0d389973): `src/42-slawisch-akzent.js` (Blob `e3a30b2b`), `src/41-context.js` (Blob `540b656f`), `src/49-generic.js` (Blob `4e9eb7d5`), `src/00-cyrillic-basis.js` (Blob `aeba6ef3`), `tests/akzent-slawisch.test.js` (Blob `863d256b`), `akzent-slawisch.md` und `akzent-slawisch-zeichenliste.md`, jeweils vollständig. Nicht gelesen: `src/48b-slavic-q.js` (nur Suchauszug), `tests/property.test.js`, `tools/build-engine.js`. Die Ergebnisse unten sind aus dem Code abgeleitet, nicht gelaufen.

## Entscheidungen

| Nr. | Frage | Antwort | Status | Datum |
|-----|-------|---------|--------|-------|
| E32 | Akzent vor dem Vokal (`bg`, `mk`) | Ein loses `´` (U+00B4) oder der Backtick (U+0060) direkt vor einem Vokal der Ausgabe ergibt diesen Vokal plus U+0300. Die Vokale sind die aus E17 und E18 (`bg`: `а е и о у ъ ю я`; `mk`: `а е и о у`, dazu `р` und `л`). Das gilt am Wortanfang und hinter einem Nichtvokal. Steht das Zeichen hinter einem Vokal, gilt E15 unverändert. Die Aussagen in E18 und in der Zeichenliste, dass das Zeichen hinter einem Nichtvokal ein loses Zeichen bleibt, gelten nur noch, wenn kein Vokal folgt. `ru`, `be` und `uk` sind nicht betroffen. Aussage des Nutzers: „Frage 2: Nein, nur bg und mk“ | bestätigt; ersetzt durch E34 (Nutzer, 2026-12-27) | 2026-12-06 |
| E33 | `jo` und `yo` bei Bulgarisch (`bg`) | Nach einem Konsonanten ergeben `jo` und `yo` `ьо` (`miljon` ergibt `мильон`). Am Wortanfang und nach einem Vokal bleibt alles wie heute (`jo` ergibt `йо`, `yo` ergibt `ъо`). Die `bg`-Tabelle hat bisher kein `jo` und kein `yo` (gelesen). Aussage des Nutzers: „gewollt ist jo/yo nach konsonanten > ьо“ | bestätigt | 2026-12-06 |
| E34 | Akzent vor dem Vokal bei `bg` und `mk` entfällt | E32 entfällt ersatzlos. Bei `bg` und `mk` steht der Akzent nur hinter dem Vokal (E15, E17 und E18 in `akzent-slawisch.md`). Ein loses `´` (U+00B4) oder Backtick (U+0060) vor einem Vokal bleibt ein loses Zeichen. Die Nachbearbeitung in `src/48c-slawisch-akzent-vor.js` entfällt. E33 bleibt. `ru`, `be` und `uk` sind nicht betroffen. Beispiele (aus E15 und E18 abgeleitet, nicht berechnet): ``y`gy`l`` ergibt `ъ̀гъ̀л`; ``´yg`yl`` ergibt `´ъг`ъл`. | Entwurf (Nutzer, 2026-12-27) | 2026-12-27 |

## Zeichenliste

Gilt für Groß- und Kleinbuchstaben, wo nichts anderes steht. Das Beispiel zeigt die Ausgabe nach der Regel (aus dem Code abgeleitet, nicht gelaufen).

| Schrift | Eingabe | Ergebnis | Beispiel | Status |
|---|---|---|---|---|
| `bg` | `´` oder `` ` `` vor einem Vokal der Ausgabe | Vokal plus U+0300 | ``´yg`yl`` ergibt `ъ̀гъ̀л` (wie ``y`gy`l``) | ersetzt durch E34 (Nutzer, 2026-12-27) |
| `bg` | `jo` nach einem Konsonanten | `ьо` | `miljon` ergibt `мильон` | bestätigt |
| `bg` | `yo` nach einem Konsonanten | `ьо` | `kyo` ergibt `кьо` | bestätigt (Beispiel Annahme) |
| `bg` | `jo` und `yo` am Wortanfang oder nach einem Vokal | wie bisher | `jo` ergibt `йо`, `yo` ergibt `ъо` | unverändert |
| `mk` | `´` oder `` ` `` vor einem Vokal, `р` oder `л` der Ausgabe | Buchstabe plus U+0300 | `m´ama` ergibt `ма̀ма` | ersetzt durch E34 (Nutzer, 2026-12-27) |

## Offene Punkte

- Hinweistext E31 (`index.html`) nennt nur „hinter einem Vokal“; ob er angepasst wird, ist nicht entschieden.
- Zählen `ь` und `й` als Konsonanten für E33 (Annahme: ja, alles, was kein Vokal ist)? Wie verhält sich `Jo` nach einem Konsonanten (Annahme: `Ьо`, nach dem Großschreibungsmuster der Engine)? Nicht geprüft.
- `tests/property.test.js` (Eingabeschlüssel allein getippt) und `jo`/`yo`: nicht gelesen.
