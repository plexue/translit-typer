# DONE.md auflösen, Entscheidung

Datum: 2026-12-02. Status: bestätigt (Auftrag des Nutzers im Chat, 2026-12-02: „Ja, schmal, jetzt“; zu den PR-Nummern: „Option 3 ohne Nachtrag“).

Gelesen am 2026-12-02: `DONE.md` (Blob 61ec66b), `CHANGES.md` (Blob 9eb7aac), `projektanweisung-neu.md` (99b4def, Stand nach PR #153), `todo-struktur.md` (043c886). Suche „DONE.md“ (Ausgabe des Nutzers, vor der Umbenennung in URS): 18 Treffer in 6 Dateien, keine in Code, Tests, `README.md`, `NOTICE.md` oder `CHANGES.md`.

Der erste Anlauf (PR #152, Branch `doku-done-md-aufloesen`) scheiterte an Konflikten mit der Umbenennung in URS (PR #153) und wurde durch diesen Anlauf ersetzt.

## Entscheidungen

| Nr. | Frage | Antwort | Status |
|-----|-------|---------|--------|
| D1 | Wann wird `DONE.md` aufgelöst? | Jetzt, nicht erst mit dem Release 1.8.2 | bestätigt |
| D2 | Wie weit geht die Bereinigung? | Schmal: `DONE.md` löschen, P3 und den offenen Punkt in `projektanweisung-neu.md` anpassen; die übrigen Fundstellen bleiben als Historie | bestätigt |
| D3 | Wohin kommen PR-Nummern und Tag-Stand aus `DONE.md`? | Nirgendwohin: kein Nachtrag in `CHANGES.md`; sie bleiben in der Git-Historie (`DONE.md`, Blob 61ec66b) | bestätigt (Nutzer: Option 3 ohne Nachtrag) |
| D4 | Was wird aus T7 (Leerung von `DONE.md`)? | Abgelöst durch D1; T7 bleibt als Historie in `todo-struktur.md` stehen | Annahme |

## Unverändert bleibende Fundstellen

`todo-struktur.md` (10 Treffer), `issues-fuer-grosse-punkte.md`, `urs-pushes.md` (früher `entscheidungspushes.md`), `projektanweisung-neu.md` (P9 und P10), `TODO-1.8.3.md` und `docs/urs-1.8.3/umfang.md` (Nachtrag aufgeschoben).

## Offene Punkte

- Ob die Köpfe von `issues-fuer-grosse-punkte.md` und `urs-pushes.md` auf die Ablösung verweisen: nicht gelesen.
- Name und Ort des Archivs von `CHANGES.md` (Release 1.8.2).
