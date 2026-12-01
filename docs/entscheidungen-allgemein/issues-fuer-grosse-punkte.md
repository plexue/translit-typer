# Issues für größere Punkte

Hinweis (2026-12-01): Teile dieser Regeln sind durch die neue Projektanweisung abgelöst, siehe projektanweisung-neu.md in diesem Ordner.

- Datum: 2026-12-01
- Status: Entwurf

## Entscheidung

Größere Features und Bugs können als GitHub-Issue geführt werden. Alle anderen Punkte bleiben unverändert in den Markdown-Dateien. Die Regel „Jeder Punkt steht an genau einem Ort“ gilt weiter.

## Was als „größer“ gilt (Annahme, Status: Annahme)

Ein Punkt wird zum Issue, wenn mindestens eines davon zutrifft:
- Er braucht eine eigene Diskussion oder mehrere Teilschritte.
- Er soll über mehrere PRs oder Branches hinweg verfolgt werden.
- Er ist ein Bug mit Reproduktionsschritten.

Alle übrigen Punkte bleiben als Checkbox in `TODO-x.x.x.md` bzw. `TODO.md`.

## Labels (Status: bestätigt, 2026-12-01)

Es werden die vorhandenen Standardlabels des Repos genutzt: `enhancement` für Features und `bug` für Bugs. Eigene Labels wie `typ:feature` und `typ:bug` werden nicht angelegt.

## Ablage

- Der Punkt lebt im Issue und steht nicht zusätzlich als Text in der Plan-Datei.
- In der Plan-Datei steht nur eine Verweiszeile, z. B. `- [ ] #12 Kurztitel`.
- Der Verweis steht in der Plan-Datei der Version, zu der das Issue gehört. Punkte ohne Versionsbezug stehen in `TODO.md`.
- Jedes Issue bekommt einen Meilenstein `x.y.z` und das Label `enhancement` oder `bug`.

## Status und Abschluss

- PRs verweisen mit `Fixes #n` auf das Issue.
- Der Haken in der Plan-Datei wird beim Abschluss gesetzt, zusammen mit dem Eintrag in `DONE.md`.
- Beim Release gilt: Offene Issues werden einmal auf den nächsten Meilenstein verschoben, nicht kopiert. Der Verweis in der Plan-Datei wandert mit.
- Die Prüfung „Tabellenzeile passt zur Plan-Datei“ vor dem Build umfasst auch, dass jeder `#n`-Verweis auf ein existierendes Issue mit passendem Meilenstein zeigt.

## Zusammenarbeit mit Perplexity

- Issues anlegen, ändern, schließen oder verschieben erfolgt nur nach Bestätigung im Einzelfall.
- Perplexity nennt vor dem Anlegen Titel, Text, Label und Meilenstein.

## Offen

- Schwelle für „größer“ (siehe Annahme).
- Meilenstein-Namen (im Repo sind noch keine angelegt).
- Ob Bestandspunkte nachträglich umgewandelt werden oder nur neue.

## Folgeänderungen (nicht Teil dieser Datei)

- Projektregel „Offene Punkte“ um die Ausnahme für Verweiszeilen ergänzen.
- Verweis in `docs/entscheidungen-allgemein/todo-struktur.md`.
