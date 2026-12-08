# Aufteilung von TODO.md, Entscheidungen

Hinweis (2026-12-01): Teile dieser Regeln sind durch die neue Projektanweisung abgelöst, siehe projektanweisung-neu.md in diesem Ordner.

Stand: 2026-12-01. Status: bestätigt (Nr. T1 bis T13, vom Nutzer am 2026-11-29, T8 am 2026-11-30, T9 bis T13 am 2026-12-01). Bei T7 ist nur die Leerung von `DONE.md` bestätigt; das Ziel `CHANGES.md` ist eine Annahme. Umgesetzt am 2026-11-29 auf dem Branch `docs/todo-aufteilung` (PR #22, am 2026-11-29 gemergt; siehe Abschnitt „Umsetzung“).
Auftrag des Nutzers (2026-11-29): Die erledigten Versionen gehören nicht in `TODO.md`, sondern in `DONE.md`. Offene Punkte einer Version werden nur in `TODO-x.x.x.md` gepflegt; `TODO.md` verweist nur darauf.
Gelesen am 2026-11-29: `TODO.md` auf `main` (Merge-Commit 060585d von PR #21), `TODO-1.8.1.md`, `TODO-1.8.2.md`. Suche nach „TODO“ in `README.md`, `NOTICE.md`, `CHANGES.md`, `package.json`, `index.html`, `script.js`, `sw.js`, `tools/`, `tests/`, `src/` (Ausgabe des Nutzers, 2026-11-29).

## Entscheidungen

| Nr. | Frage | Antwort | Status | Datum |
|-----|-------|---------|--------|-------|
| T1 | Wohin kommt die Erledigt-Liste? | In `DONE.md` (Dateiname so bestätigt), neueste Version oben, Text unverändert | bestätigt | 2026-11-29 |
| T2 | Wo stehen offene Punkte einer Version? | Nur in `TODO-x.x.x.md`; `TODO.md` zeigt nur den Verweis (gilt ab sofort) | bestätigt | 2026-11-29 |
| T3 | Wohin kommen die Abschnitte „Offen aus Version 1.1.1 bis 1.8.0“? | In `TODO-1.8.5.md` (Antwort des Nutzers; Empfehlung war `TODO-1.8.2.md`) | bestätigt | 2026-11-29 |
| T4 | Release-Verwaltung (Tags v1.x, Titel und Beschreibung von GitHub-Releases) | Eigener Abschnitt „Verwaltung (Tags und Releases)“ in `TODO-2.0.0.md` | bestätigt | 2026-11-29 |
| T5 | Ausblick 2.0.0 bis 2.3.0 (Themefarben, Schriftart-Auswahl) | Wandert nach `TODO-2.0.0.md` (folgt aus T2); Ort bestätigt, Inhalt der Punkte bleibt offen | bestätigt | 2026-11-29 |
| T6 | Offene Punkte aus 1.8.0: Kurz- oder Langfassung? | Die ausführliche Fassung aus `TODO-1.8.1.md` wandert in `TODO-1.8.5.md` und ersetzt dort die Kurzfassung aus `TODO.md`; `TODO-1.8.1.md` verweist darauf | bestätigt | 2026-11-29 |
| T7 | Was passiert mit DONE.md nach dem Release? | `DONE.md` wird nach dem Release geleert und neu begonnen; die Details der Version stehen in `CHANGES.md` (Annahme: `CHANGES.md` enthält sie vollständig, nicht geprüft). T1 gilt bis zur ersten Leerung | Leerung bestätigt, Ziel `CHANGES.md` Annahme | 2026-11-29 |
| T8 | Wie ausführlich stehen die Einträge der `TODO-x.x.x.md` in `TODO.md`? | Nicht wörtlich: In `TODO.md` genügt je Version ein Stichwort und der Verweis auf die `TODO-x.x.x.md` (Auftrag des Nutzers im Chat). Die Kürzung der bestehenden Zeilen ist mit T9 umgesetzt | bestätigt | 2026-11-30 |
| T9 | Wie ist die Tabelle „Versionen“ in `TODO.md` aufgebaut, und wie lang ist die Stand-Zeile? | Vier Spalten: Version, Stand, Stichwort, Plan-Datei. Die Zeilen enthalten nur Status, ein kurzes Stichwort und den Verweis. Die Stand-Zeile nennt die aktuelle Version (Beleg `package.json`), die nächste Version und den Stand von Tag und Release; PR-Nummern und Merge-Commits stehen dort nicht. Zeile 1.8.6 ist ergänzt. | bestätigt (Auftrag des Nutzers im Chat) | 2026-12-01 |
| T10 | Wo steht der Punkt „Lepcha: Nukta (U+1C37)“, der in `TODO.md` (Ideen und Wünsche) und in `TODO-1.8.5.md` (Eintrag Lepcha) doppelt stand? | Nur in `TODO-1.8.5.md` (Antwort des Nutzers im Chat); die Zeile in `TODO.md` entfällt | bestätigt | 2026-12-01 |
| T11 | Welche Werte hat die Spalte „Stand“ in der Tabelle „Versionen“ in `TODO.md`? | Nur „Entwurf“, „umgesetzt (PR #…)“ und „erledigt“; kein Zwischenstatus wie „in Arbeit“, der nur aufhält (Auftrag des Nutzers im Chat). Fortschritt und Reste stehen nur in der `TODO-x.x.x.md`. Zeile 1.8.1: „, Reste offen“ entfällt (Vorschlag von Perplexity, vom Nutzer mit „Ja“ bestätigt) | bestätigt | 2026-12-01 |
| T12 | Gilt die Annahme in `TODO-1.8.2.md`, dass es nach Version 1.8.1 keine neuen Schriften mehr gibt? | Nein, die Annahme entfällt. Neue Schriften sind nicht ausgeschlossen. Klingonisch bleibt in `TODO-1.9.0.md` (Wahl b des Nutzers im Chat). | bestätigt | 2026-12-01 |
| T13 | Was passiert mit `TODO-1.8.1.md`, nachdem Version 1.8.1 umgesetzt ist? | Die Datei wird aufgelöst (gelöscht; Auftrag des Nutzers im Chat). Die fünf offenen Punkte stehen als Issues #75 bis #79 (Meilenstein 1.8.2, Verweiszeilen in `TODO-1.8.2.md`); die Zeile 1.8.1 in `TODO.md` verweist auf `DONE.md`. Quellen und Entscheidungen zu Imperial Aramaic und Kyprischer Silbenschrift stehen in `docs/urs-1.8.1/armi.md` und `cprt.md`. Ohne neuen Ort entfallen: die Begründung der Auswahl (Lisu, Ol Chiki und Adlam waren schon vorhanden), der Branchname `feature/aramaeisch-zypern-1-8-1` und der Teststand (acht Tests, 20 Zeilen in `tests/golden.json`, 248 Tests bestanden, Meldung des Nutzers). Die Datei steht in der Git-Historie (Blob `18e7635b58f10f11179e0286d40aef5d2b6d2d74`, zuletzt auf `main` vor diesem PR). Allgemeine Regel, dass Plan-Dateien erledigter Versionen aufgelöst werden dürfen, wenn alle offenen Punkte Issues sind: Annahme, nur für 1.8.1 bestätigt. | bestätigt für `TODO-1.8.1.md`; allgemeine Regel Annahme | 2026-12-01 |

## Zielstruktur

| Datei | Inhalt | Herkunft |
|-------|--------|----------|
| `DONE.md` (neu) | Erledigte Versionen 1.0.0 bis 1.8.1, neueste oben (wird nach dem Release geleert, T7) | Abschnitt „Erledigt“ in `TODO.md` |
| `TODO.md` | Stand-Zeile, je Version ein Stichwort und der Verweis auf ihre Plan-Datei (T8), Abschnitte ohne Versionsbezug (Zurückgestellt, Ideen und Wünsche, Vorschläge von Perplexity, Neue Schriften) | bleibt |
| `TODO-1.8.1.md` | Stand „umgesetzt“ und Abschnitt „Offene Punkte aus Version 1.8.1“ | bestehende Datei, gelesen am 2026-11-29 |
| `TODO-1.8.2.md` | Prüfung der Bestandssysteme und Akzente im Altkirchenslavischen; der Abschnitt „Übernommene offene Punkte“ verweist auf `TODO-1.8.5.md` | bestehende Datei |
| `TODO-1.8.5.md` (neu) | Varianten-Schalter (Stand aus `docs/urs-1.8.5/varianten.md`) und alle Abschnitte „Offen aus Version 1.1.1 bis 1.8.0“ | Abschnitte in `TODO.md` und `TODO-1.8.1.md` |
| `TODO-2.0.0.md` (neu) | Ende der Release-Pause, Ausblick 2.0.0 bis 2.3.0 und Verwaltung (Tags und Releases) | Abschnitte in `TODO.md` |

## Ablauf beim Release (neu)

1. Die Pläne einer Version stehen in `TODO-x.x.x.md`.
2. Beim Release kommt der Eintrag nach `DONE.md`; offene Reste der Version bleiben in `TODO-x.x.x.md` oder wandern in die Datei der nächsten Version. Danach wird `DONE.md` geleert (T7).
3. `TODO.md` zeigt nur den Verweis und die Abschnitte ohne Versionsbezug.

## Prüfung der Verweise (2026-11-29)

- `README.md` Zeilen 80 und 157 verlinken `TODO.md` (Link bleibt gültig).
- `NOTICE.md` Zeile 11 verweist für das Selbsthosten der Google-Fonts-Schriften auf `TODO.md`; der zugehörige Punkt steht in „Vorschläge von Perplexity“ und bleibt in `TODO.md`.
- `CHANGES.md` Zeilen 17 und 86 sind historische Texte und bleiben unverändert. Zeile 17 nennt für 1.8.0 die Datei `TODO-1.9.0.md`; laut Kopf von `TODO-1.8.1.md` wurde sie durch diese Datei ersetzt (kein Fehler im Repo).
- Code, Tests und `tools/` verweisen nicht auf `TODO.md` (die übrigen Treffer sind das Wort „Todo“ als Schrift).

## Umsetzung (2026-11-29, Branch `docs/todo-aufteilung`, PR #22)

| Commit | Inhalt |
|--------|--------|
| `ccc4733` | Diese Datei (Entwurf) |
| `cadf5c2` | `DONE.md`, `TODO-2.0.0.md` |
| `c221c8c` | `TODO-1.8.5.md`, Teil 1 |
| `f245a98` | `TODO-1.8.5.md`, Teil 2 |
| `338f210` | `TODO-1.8.1.md` (Stand umgesetzt), `TODO-2.0.0.md` (Tag-Punkt 1.8.1), diese Datei (T6) |
| `53df350` | `TODO-1.8.5.md` (Langfassung der offenen Punkte aus 1.8.0) |
| `ff06c7d` | `TODO-1.8.2.md` (Verweis auf `TODO-1.8.5.md` und `TODO-1.8.1.md`) |
| `27bc8c3` | `TODO.md` (Verweise statt Abschnitte, Satz in „Neue Schriften“ angepasst) |
| `d722a5b` | `TODO.md`: zwei arabische Zeichen (U+0763) auf den Stand von `main` zurückgesetzt |
| `4800cde` | Diese Datei (Status bestätigt, Umsetzung, offene Punkte); Head von PR #22 |

PR #22 wurde am 2026-11-29 gemergt (Merge-Commit `345e6cd`, von GitHub gelesen). Ob `npm run check` und `npm test` vor dem Merge liefen, ist nicht belegt.

Spätere Nachträge (2026-11-29, Branch `docs/todo-nachtrag`): PR #23 (Merge-Commit `7d3315e`) enthält nur den Commit `90f32f7` (T7 und Vormerkung in `TODO-1.8.2.md`). PR #24 (Merge-Commit `51b9e91`) enthält die Commits `d0aa8f1`, `74563b6`, `5a37199`, `b246b4b` und `046eaee` (T5 bestätigt, `TODO-1.9.0.md`, Zeile 1.9.0 in `TODO.md`, T2-Hinweis gestrichen). Ob `npm run check` und `npm test` liefen, ist für beide nicht belegt.

Branches (2026-11-29): Auf GitHub besteht nur noch `main` (von GitHub gelesen). Lokal meldete `git branch -d`, dass `docs/todo-aufteilung` nicht existiert, und löschte `docs/todo-nachtrag` (war `90f32f7`); der lokale `main` wurde auf `d8622fe` vorgezogen (Ausgabe des Nutzers).

Vergleich `TODO.md` auf `main` (Blob f2fb04a) mit dem Branch (2026-11-29): Außer den beschlossenen Änderungen gab es nur die zwei Abweichungen, die mit `d722a5b` behoben sind. Der Satz in „Neue Schriften“ (Plan 1.8.1 → Verweis auf `DONE.md` und „Zurückgestellt“) wurde auf Wunsch des Nutzers angepasst.

T9 (2026-12-01): umgesetzt über PR #43 (gemergt, von GitHub gelesen); Tabelle „Versionen“ mit Spalte „Stichwort“ und Zeile 1.8.6, gekürzte Stand-Zeile in `TODO.md`.

T10 (2026-12-01): umgesetzt über PR #45 (gemergt, von GitHub gelesen); die Zeile „Lepcha: Nukta (U+1C37) ergänzen“ entfiel in `TODO.md`, `TODO-1.8.5.md` blieb unverändert.

T11 (2026-12-01): umgesetzt auf dem Branch `doku/todo-stand`; Stichwort der Zeile 1.8.2 um Selkupisch und Chantisch ergänzt (Stand bleibt „Entwurf“), bei Zeile 1.8.1 entfällt „, Reste offen“.

T12 (2026-12-01): umgesetzt auf dem Branch `doku/todo-neue-schriften`; die Annahme im Kopf von `TODO-1.8.2.md` entfällt.

T13 (2026-12-01): umgesetzt auf dem Branch `doku/todo-1-8-1-aufloesen`; `TODO-1.8.1.md` gelöscht, Zeile 1.8.1 in `TODO.md` verweist auf `DONE.md`, `TODO-1.8.2.md` verweist auf die Issues #75 bis #79.

T13, Nachtrag (2026-12-01, Branch `doku/todo-1-8-1-verweise`): Die Verweise auf `TODO-1.8.1.md` in `TODO-1.8.5.md`, `TODO-1.9.0.md` und `docs/urs-1.8.1/cprt.md` sind durch „die frühere Plan-Datei von Version 1.8.1“ ersetzt (Auftrag des Nutzers im Chat). In diesem Protokoll bleibt der Dateiname als Bezeichnung der damaligen Datei stehen (T6, Zielstruktur, Tabelle von PR #22, T13).

T13, Nachtrag (2026-12-08, Branch `doku-urs-umzug-1-8-1`, Issue #352): `docs/urs-1.8.1/armi.md` und `docs/urs-1.8.1/cprt.md` liegen jetzt in `docs/urs/imperial-aramaic/imperial-aramaic.md` und `docs/urs/kyprisch/kyprisch.md` (Inhalt wörtlich übernommen, Auftrag des Nutzers im Chat). In diesem Protokoll bleiben die alten Pfade als Bezeichnung der damaligen Dateien stehen (T13).

## Offene Punkte

- Verweise auf `TODO-1.8.1.md`: Die Fundstellen in `TODO-1.8.5.md`, `TODO-1.9.0.md` und `docs/urs-1.8.1/cprt.md` sind ersetzt (Nachtrag zu T13). In `TODO-2.0.0.md` entfällt der Verweis mit PR #81 (Stand beim Schreiben: offen).
- Nicht gelesen für T13: `README.md`, `NOTICE.md`, `CHANGES.md`, Code und Tests (Suche des Nutzers vom 2026-11-29 siehe oben, nicht gezielt auf `TODO-1.8.1.md`).
