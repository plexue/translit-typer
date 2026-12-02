# Projektanweisung, Entwurf v2 (Vereinfachung)

Datum: 2026-12-02. Status: Entwurf. Bestätigt ist nur V1 (2026-12-02); alle anderen Punkte sind Entwurf.

Ziel: so wenig wie möglich doppelt führen, näher an GitHub-Standards. Ergänzt `projektanweisung-neu.md` (bleibt unverändert). Jeder Abschnitt nennt den Vorschlag (V1 bis V8), der in der Besprechung einzeln bestätigt wird.

## Struktur

- `TODO.md`: gehört nur dem Nutzer, Ideensammlung. Perplexity liest, schreibt nie hinein.
- Angenommener offener Punkt: genau ein Ort mit Inhalt, ein Issue (optional in einem GitHub Project). Nie nur im Chat. (V8)
- Issue: Detailfassung eines Punkts mit offenen Fragen, Quellen oder Diskussionsbedarf. Label `enhancement` für neue Funktionen.
- Version "x.y.z": erst anlegen, wenn sie mindestens zwei konkrete Issues hat. Dann nur der Meilenstein "x.y.z" mit einem Satz Ziel in der Beschreibung. Der Meilenstein ist der einzige Ort für den Umfang; `umfang.md` entfällt. (V1, bestätigt 2026-12-02)
- Entscheidungen zur Version: `docs/urs-<version>/entscheidungen.md`.

## V1: Meilenstein statt umfang.md (bestätigt 2026-12-02)

- Der Meilenstein ist der einzige Ort für Umfang, Zuordnung und Fälligkeitsdatum. Neue Versionen bekommen kein `umfang.md`.
- Die Meilenstein-Beschreibung darf einen Satz Ziel enthalten. Das ersetzt die Regel "nur Name, ohne Beschreibung".
- Bestehende Versionen (Weg B): `umfang.md` offener Versionen wird migriert, `umfang.md` abgeschlossener Versionen bleibt als Historie. Was nicht aus GitHub ableitbar ist (zum Beispiel eine beschlossene Reihenfolge), kommt nach `docs/urs-<version>/entscheidungen.md`.
- Release: Die Anpassung von `umfang.md` beider Versionen im selben PR entfällt. Die Prüfung vor dem Build lautet: Meilenstein und Issues der Version stimmen überein.

## Entscheidungen

- Jede Nutzerentscheidung zu Verhalten, Zuordnung, Umfang oder Regeln steht in `docs/urs-<version>/` oder `docs/urs-allgemein/`, und nur dort. Das Issue verlinkt darauf, ohne den Text zu wiederholen.
- Reine Umsetzungsdetails ohne Verhaltensänderung bleiben im Issue oder PR. Im Zweifel `docs/`.
- Zeichentabellen und Zuordnungen (Zeichen zu Schriftsystem) immer in `docs/`.
- Pro Eintrag Datum und Status (Entwurf, bestätigt, Annahme). "Bestätigt" erst nach ausdrücklicher Bestätigung.
- Schriftsysteme: Wikipedia und Omniglot.com sind die Grundlage, dazu https://languages.fandom.com/.

## Branches, Pushes, Pull Requests (V3, V4)

- Alles läuft über Branch und Pull Request, auch kleine Nachträge. Kein Push auf `main`. Ziel: Branch-Schutz für `main` (Nutzer richtet ein).
- Ein Branch pro Thema, mehrere Commits erlaubt. Der PR-Diff ersetzt die Vergleiche nach dem Push.
- Vor jeder Änderung den Stand des Branches lesen und den Blob-SHA nennen. Vor einer neuen Datei prüfen, ob der Name existiert.
- Genau den zugestimmten Inhalt pushen; bei Abweichung vorher zeigen.
- Merge, Tags, Releases und lokale Git-Befehle macht der Nutzer.

## Vorlagen statt Textregeln (V5)

- `.github/pull_request_template.md`: Neu, Geändert, Tests, Bekannte Einschränkungen, Nicht Teil dieses PR.
- `.github/ISSUE_TEMPLATE/`: Formulare setzen die Labels `perplexity` und `enhancement`.
- Release-Checkliste als Issue-Vorlage (aus README.md, Abschnitt "Versionen und Releases").
- PR-Titel: "Version x.y.z: Kurzbeschreibung" oder "Doku: Kurzbeschreibung".

## Issues schließen

- Standard-Schlüsselwörter ("Closes #n") im PR, wenn das Issue ganz erledigt ist. Der Merge durch den Nutzer schließt es. Eine eigene Bestätigung entfällt dafür.

## Bestätigungen (V7)

- Eine Bestätigung deckt einen genannten Plan ab (zum Beispiel Branch, Datei, PR).
- Einzeln bestätigt werden: Issue ändern oder schließen, Meilenstein oder Label anlegen, Löschen, Release.
- Neue Issues: vorab Titel, Text, Label, Meilenstein nennen; vorher Titelsuche (Treffer melden). Nutzertext kommt wörtlich ins Issue. Nachher zurücklesen und melden.

## Release (V2)

- Release Notes werden aus PR-Titeln und Labels erzeugt (`.github/release.yml`). `CHANGES.md` übernimmt sie; der Entwurf geht per Branch und PR und wird gesichtet.
- Meilenstein und Issues der Version schließen. Offene Reste einmal in die nächste Version verschieben, nicht kopieren.
- Vor dem Build: Meilenstein und Issues der Version stimmen überein.
- Mit Release 1.8.2 wird die bisherige `CHANGES.md` archiviert.

## Zeichenregel (V6)

- In Code-Dateien (.js, .html) stehen nicht-ASCII-Zeichen als Unicode-Codepoints. Eine Prüfung (CI oder Skript) erzwingt das. Bestandsdateien sammelt ein Issue.
- Nicht-lateinische Zeichen besonders prüfen.

## Prüfen

- Aussagen zu Repo, Tests, Build, Issues, Meilensteinen nur, wenn gelesen oder gemeldet; sonst "nicht gelesen" oder "nicht belegt".
- Zahlen (Tests, Zeilen, Commit-IDs, Issue-Nummern, Labels, Meilensteine, additions/deletions) nur aus Nutzerausgaben oder Werkzeugergebnissen.
- Bei Umbenennen, Aufteilen, Verschieben: Verweise in README.md, NOTICE.md, CHANGES.md, Code, Tests suchen und vor der Änderung melden. Historisches in CHANGES.md bleibt.

## Lokales

- Befehle für den Nutzer (Windows, PowerShell, C:\GitHub\translit-typer) als Codeblock.

## Offene Punkte

- V1: Welche Versionen als offen gelten und migriert werden. Gelesen ist bisher nur `docs/urs-2.5.0/umfang.md`.
- Ob `CHANGES.md` aus den Release Notes erzeugt oder von Hand geführt wird (V2).
- Ob der Branch-Schutz für `main` aktiviert wird (V3).
