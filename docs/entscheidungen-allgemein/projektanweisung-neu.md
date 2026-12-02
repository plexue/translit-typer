# Projektanweisung neu, Ablösung älterer Regeln

Datum: 2026-12-01. Status: Entwurf.

Auftrag des Nutzers (2026-12-01): Die Projektanweisung wurde neu gefasst und im Projekt „Web-Projekte“ hinterlegt. Diese Datei hält fest, welche älteren Regeln in `docs/entscheidungen-allgemein/` dadurch abgelöst werden. Die älteren Dateien bleiben unverändert; ihr Kopf verweist auf diese Datei.

Gelesen am 2026-12-01 (Blob-SHA auf `main`): `todo-struktur.md` (df934f43), `issues-fuer-grosse-punkte.md` (af6d83cc), `entscheidungsdateien.md` (cf340b11), `entscheidungspushes.md` (af21836b).

## Entscheidungen

| Nr. | Alte Regel (Datei) | Neue Regel | Status |
|-----|--------------------|------------|--------|
| P1 | `TODO.md`: Perplexity pflegt Verweiszeilen und Tabelle „Versionen“ (`todo-struktur.md`, T2, T8, T9, T11) | `TODO.md` gehört nur dem Nutzer; Perplexity liest, schreibt nie hinein | Entwurf |
| P2 | `TODO-x.x.x.md` als Plan-Datei je Version (`todo-struktur.md`, T2, T3, T6) | Umfang und Reihenfolge stehen in `docs/entscheidungen-x.y.z/umfang.md`; `TODO-x.x.x.md` wird nicht mehr gepflegt und aufgelöst | Entwurf |
| P3 | `DONE.md` als Erledigt-Liste (`todo-struktur.md`, T1, T7) | `DONE.md` wird nicht mehr gepflegt und aufgelöst; Release-Einträge stehen in `CHANGES.md` | Entwurf |
| P4 | Jedes Issue bekommt einen Meilenstein (`issues-fuer-grosse-punkte.md`, Abschnitt „Ablage“) | Eine Version mit Meilenstein wird erst angelegt, wenn sie mindestens zwei konkrete Issues hat | Entwurf |
| P5 | Schwelle „größer“ für Issues (`issues-fuer-grosse-punkte.md`, Annahme) | Ein Issue ist die Detailfassung eines Punkts mit offenen Fragen, Quellen oder Diskussionsbedarf | Entwurf |
| P6 | Issues anlegen nur nach Bestätigung im Einzelfall (`issues-fuer-grosse-punkte.md`) | Neue Issues darf Perplexity nach Vorabmeldung (Titel, Text, Label, Meilenstein) anlegen; Ändern, Schließen und Zuordnen brauchen eine eigene Bestätigung | Entwurf |
| P7 | Labels `enhancement` und `bug` (`issues-fuer-grosse-punkte.md`) | Von Perplexity angelegte Issues tragen `perplexity`, bei neuen Funktionen zusätzlich `enhancement`. `bug` wird in der neuen Anweisung nicht genannt (offen) | Entwurf |
| P8 | PRs mit „Fixes #n“ (`issues-fuer-grosse-punkte.md`) | „Closes #n“ nur, wenn das Issue ganz im PR erledigt ist, und nur mit Bestätigung | Entwurf |
| P9 | Verweiszeile und Haken in `TODO-x.x.x.md`, Eintrag in `DONE.md` beim Abschluss (`issues-fuer-grosse-punkte.md`) | Entfällt mit P2 und P3; Abschluss: Issue und Meilenstein schließen (je eigene Bestätigung), Eintrag in `CHANGES.md` | Entwurf |
| P10 | Entscheidungspushes ohne Rückfrage auch für `TODO.md`, `DONE.md`, `TODO-x.x.x.md` (`entscheidungspushes.md`) | Gilt weiter für `docs/entscheidungen-*/`; für `TODO.md` entfällt es (P1), für `DONE.md` und `TODO-x.x.x.md` mit P2 und P3 | Entwurf |
| P11 | `CHANGES.md`-Text braucht Bestätigung (`entscheidungspushes.md`) | Gilt weiter; zusätzlich immer Branch plus PR, nie `main` | Entwurf |
| P12 | G5: offene Punkte nur in Hauptdatei und Plan-Datei (`entscheidungsdateien.md`) | „Plan-Datei“ wird zu `umfang.md` bzw. Issue; Regel „genau ein Ort mit Inhalt“ gilt für angenommene offene Punkte | Entwurf |
| P13 | Ablage von Entscheidungen: jede Nutzerentscheidung kommt nach `docs/` (Abschnitt „Entscheidungen“ der Projektanweisung bis 2026-12-02) | Nur Entscheidungen zu Verhalten, Zuordnung, Umfang und Regeln kommen dauerhaft nach `docs/`; reine Umsetzungsdetails dürfen im Issue oder PR bleiben; im Zweifel `docs/`; Zeichentabellen immer in `docs/` (`entscheidungen-ablage.md`, A1 bis A4, bestätigt 2026-12-02) | bestätigt |

## Gilt unverändert weiter

- Aufbau der Entscheidungsdateien G1 (Hauptdatei, Zeichenliste, Fragen), soweit nicht P12 betroffen ist.
- Die Umsetzungsprotokolle in `todo-struktur.md` (PR #22 bis #45) als Historie.

## Offene Punkte

- Ob das Label `bug` weiter genutzt wird (P7).
- G2, G4, G5 in `entscheidungsdateien.md` sind seit 2026-11-29 unbestätigt.
- Name und Ort des Archivs von `CHANGES.md` (Release 1.8.2).
- Ob `DONE.md` vor der Auflösung nach `CHANGES.md` oder ins Archiv übernommen wird.
