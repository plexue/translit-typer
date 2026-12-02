# Projektanweisung, Entwurf v2 (Vereinfachung)

Datum: 2026-12-02. Status: Entwurf. Bestätigt sind V1 bis V5 (2026-12-02); alle anderen Punkte sind Entwurf.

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

## V3: Kein Push auf main (bestätigt 2026-12-02)

- Alles läuft über Branch und Pull Request, auch kleine Nachträge in einer Datei. Die bisherige Ausnahme "auf main nur reine Nachträge in einer Datei, nur mit Zustimmung" entfällt. Kein Push auf `main`.
- Pushes von Entscheidungsdateien auf Branches ohne Rückfrage (`urs-pushes.md`) bleiben unberührt.
- Branch-Schutz für `main` (Pull Request vor dem Merge, kein direkter Push): Der Nutzer richtet ihn in den Repository-Einstellungen ein. Ob er aktiviert wird, ist offen und nicht Teil der Bestätigung. Perplexity kann ihn weder lesen noch einrichten. Aus der Branch-Liste ist der Schutzstatus von `main` nicht belegt.

## V4: Branches und Pushes (bestätigt 2026-12-02)

- Releases: Es gilt `branch-pro-version.md` unverändert (ein Branch `version/x.y.z`, ein PR nach `main`).
- Alles andere: ein Branch pro Thema, mehrere Commits erlaubt. Der PR-Diff ersetzt die Vergleiche nach dem Push (bestehende Dateien gegen `main`, neue gegen die Quelle). Issue-Texte werden weiter nach dem Anlegen oder Ändern zurückgelesen und verglichen, weil sie nicht im PR-Diff stehen.
- Mehrere Dateien in einem Push sind auf einem Branch erlaubt, wenn sie zum selben Thema gehören. Die Grenze von 420 Zeichen je Datei (`push-mehrere-dateien.md`) und die Regel "ein Push pro Datei" entfallen.
- Vor jeder Änderung den Stand des Branches lesen und den Blob-SHA nennen. Vor einer neuen Datei prüfen, ob der Name existiert.
- Vor dem Push nennen: Dateien, geänderte Abschnitte, wörtlich bleibende Abschnitte. Nach dem Push: Dateien, Branch, Commit-ID.
- Genau den zugestimmten Inhalt pushen; bei Abweichung vorher zeigen.
- Merge, Tags, Releases und lokale Git-Befehle macht der Nutzer.

## V5: Vorlagen statt Textregeln (bestätigt 2026-12-02)

- PR-Vorlage `.github/pull_request_template.md` (gelesen, Blob-SHA `14714e0e`): Die zwei Zeilen der Prüfliste zu `TODO-x.x.x.md` und zur Tabellenzeile in `TODO.md` entfallen. Neuer Abschnitt "Issues" mit "Closes #n" (nur wenn das Issue ganz erledigt ist). Die Zeilen zu Entscheidungen in `docs/`, zu `CHANGES.md` (nur angehängt, deletions = 0) und zu den Verweisen bleiben.
- Issue-Formular `.github/ISSUE_TEMPLATE/` (Datei existiert nicht): ein Formular "Detailfassung" mit den Labels `perplexity` und, bei neuen Funktionen, `enhancement`; Felder: offene Fragen, Quellen, Entscheidungen in `docs/`. Das Label `bug` ist offen (P7 in `projektanweisung-neu.md`).
- Die Release-Checkliste bleibt in `README.md`, Abschnitt "Versionen und Releases", und wird nicht als Issue-Vorlage dupliziert. Dort kommt ein Schritt dazu: Entwurf der Release Notes prüfen (V2).
- `.github/release.yml` (Datei existiert nicht) gruppiert die Release Notes nach Labels. Welche Labels es im Repo gibt, ist nicht gelesen.
- PR-Titel: "Version x.y.z: Kurzbeschreibung" oder "Doku: Kurzbeschreibung".
- Die Dateien sind noch nicht angelegt. Jede Änderung braucht Branch und PR (V3, V4).

## Issues schließen

- Standard-Schlüsselwörter ("Closes #n") im PR, wenn das Issue ganz erledigt ist. Der Merge durch den Nutzer schließt es. Eine eigene Bestätigung entfällt dafür.

## Bestätigungen (V7)

- Eine Bestätigung deckt einen genannten Plan ab (zum Beispiel Branch, Datei, PR).
- Einzeln bestätigt werden: Issue ändern oder schließen, Meilenstein oder Label anlegen, Löschen, Release.
- Neue Issues: vorab Titel, Text, Label, Meilenstein nennen; vorher Titelsuche (Treffer melden). Nutzertext kommt wörtlich ins Issue. Nachher zurücklesen und melden.

## V2: CHANGES.md und Release Notes (bestätigt 2026-12-02, Option B)

- Die GitHub-Release-Notes werden aus PR-Titeln und Labels erzeugt (`.github/release.yml`, nach Labels gruppiert). Sie tragen die vollständige Liste der Issues und PRs.
- `CHANGES.md` behält pro Version nur: eine Kurzbeschreibung (Neu, Geändert) mit Issue-Nummern, die Zählwerte (Schriften, Tests) und redaktionelle Hinweise.
- Nicht mehr in `CHANGES.md`: Dateilisten, Diff-Zahlen (zum Beispiel Zeilen in `tests/golden.json`) und PR-Nummern. Sie stehen im Release oder im PR.
- Issue-Nummern bleiben in `CHANGES.md`, damit die Datei ohne GitHub lesbar ist.
- Regeln für `CHANGES.md` bleiben: nur an der vom Nutzer genannten Stelle anhängen, Bestehendes Zeichen für Zeichen, neue Versionen oben, immer Branch plus PR, nie `main`, vor dem Push Eintragstext und Blob-SHA nennen, Text braucht Bestätigung.
- Prüfung nach dem Push: deletions 0. Die Prüfung "additions passt zum Eintrag" bleibt, nur ohne Diff-Zahlen im Text.
- Meilenstein und Issues der Version schließen. Offene Reste einmal in die nächste Version verschieben, nicht kopieren.
- Vor dem Build: Meilenstein und Issues der Version stimmen überein.
- Die bisherige `CHANGES.md` wurde mit Release 1.8.2 archiviert (`CHANGES-archiv.md`).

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
- V2: Name und Ort des Archivs sind in `CHANGES.md` mit `CHANGES-archiv.md` genannt; ob die Datei im Wurzelverzeichnis liegt, ist nicht gelesen.
- V3: Ob der Nutzer den Branch-Schutz für `main` aktiviert.
- V4: `push-mehrere-dateien.md` (Blob-SHA `0e63b2b4`) bleibt unverändert; ihr Kopf soll auf die neue Regel verweisen, sobald der Entwurf in Kraft tritt.
- V5: Anlegen von PR-Vorlage (Änderung), Issue-Formular, `.github/release.yml` und `README.md`-Schritt; Label-Liste für `release.yml`; Label `bug`.
