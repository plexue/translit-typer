# Umbenennung Entscheidungen in URS

Datum: 2026-12-02. Status: Entwurf.

Auftrag des Nutzers (2026-12-02): „Ich würde gern alles, was Entscheidung…md heisst zu Urs (user requirement specification) umbenennen. Das soll auch die Bezeichnung in der projektanweisung und sonst auch überall sein.“ Danach: „Nimm meinen Namensvorschlag und mach das lokal mit git mv“.

Umgesetzt mit PR #153 (gemergt 2026-12-02). Gelesen vor der Umsetzung: Verzeichnisse von `main` und die Trefferliste von `git grep` auf dem Rechner des Nutzers.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| U1 | Wie heißen die Dateien? | `entscheidungen-ablage.md` wird `urs-ablage.md`, `entscheidungsdateien.md` wird `urs-dateien.md`, `entscheidungspushes.md` wird `urs-pushes.md`, `arbeitsreihenfolge-entscheidung-code.md` wird `arbeitsreihenfolge-urs-code.md` | bestätigt (Auftrag) |
| U2 | Gilt das auch für die Ordner? | `docs/entscheidungen-<version>/` und `docs/entscheidungen-allgemein/` heißen `docs/urs-<version>/` und `docs/urs-allgemein/` | Annahme, umgesetzt (PR #153) |
| U3 | Pfadverweise im Repository | Der Pfadanteil `docs/entscheidungen-` wird zu `docs/urs-`, ebenso die vier Dateinamen, in `docs/`, in Kommentaren von `engine.js` und `src/` und in `.github/pull_request_template.md` | bestätigt (Befehle ausgeführt) |
| U4 | Wort im Fließtext | Das Wort „Entscheidung“ im Fließtext, in Überschriften und Kennungen bleibt vorerst unverändert | Annahme, nicht bestätigt |
| U5 | Historische und aufzulösende Dateien | `CHANGES.md`, `DONE.md` und `TODO-x.x.x.md` bleiben unverändert; Verweise dort zeigen auf die alten Namen | Annahme, nicht bestätigt |
| U6 | Projektanweisung und `TODO.md` | Der Nutzer passt die Projektanweisung (Projekteinstellungen) und `TODO.md` selbst an | offen |

## Offene Punkte

- U4 und U5 warten auf die Antwort des Nutzers.
- Projektanweisung und `TODO.md` sind noch nicht angepasst (U6).
- Ob `engine.js` aus `src/` gebaut wird, ist nicht gelesen.
- Konflikte offener Branches mit Dateien unter `docs/entscheidungen-*` sind nicht geprüft.
