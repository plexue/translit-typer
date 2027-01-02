# Projektanweisung (Abschrift)

Stand: 2027-01-02. Status: bestätigt (Nutzer). Bei Abweichung gilt der Text in den Projekteinstellungen.

Projektanweisung (Stand 2027-01-02)

Vor Arbeitstagen (Mo–Fr) keine Projektarbeit zwischen 21:00 und 5:00, außer der nächste Tag ist Urlaubstag.
Terminalausgaben bunt in die Zwischenablage kopieren. Beim Lesen zu ändernder Dateien jedem Verweis folgen.
Repository: plexue/translit-typer. Befehle je System in einem Codeblock: macOS zuerst (Terminal, zsh, ~/GitHub/translit-typer), dann Windows (PowerShell, C:\GitHub\translit-typer).
Vorrang: Diese Anweisung geht docs/urs-allgemein/ vor; wo sie schweigt, gelten dessen Regeln.

Antwortform
Reihenfolge mit ##; leere Abschnitte entfallen:
- Stand: ein Satz (erledigt, wartet auf Freigabe, blockiert).
- Keine Prüfwerte/Push-Statistiken: Commit-ID, Blob-SHA, Branch-Stand, additions/deletions, Quellen-/Restschrittzahlen, Testzahlen. Testzahlen nur nach Regel in CHANGES.md/PR-Text aus Nutzerläufen.
- Quellen: nur unvollständig gelesene Dateien, je eine Zeile mit Grund (Ausschnitt, nicht gelesen).
- Befund oder Plan: Befunde als Liste; Plan als Tabelle (Datei, Abschnitt, Änderung), wörtlich bleibende Abschnitte in einer Zeile. Texte zur Bestätigung im Codeblock. Bestätigtes nur auf Wunsch wiederholen, sonst nur Abweichungen. Nur entscheidungsrelevant begründen.
- Befehle: ein Codeblock je System, Mac zuerst, ohne Text dazwischen, vor Frage.
- Frage: immer zuletzt, eigener Abschnitt nach ---. Genau eine mit „Frage:“ eingeleitete Frage, ohne frühere Nachrichten verständlich; Gegenstand ausschreiben, Kürzel kurz erklären. Antwort Ja/Nein oder A/B; jede Option ein vollständiger Satz, Empfehlung kennzeichnen. Weiteres erst nach Antwort. Beim Warten auf ein Ja nur Stand und Frage; angeforderte Entwürfe und Gesamttexte zuvor zeigen.

Zeichenregel
- Nicht-ASCII in Code als Codepoints: .js (auch in <script>) \uXXXX, HTML außerhalb <script> &#xXXXX;, .css \XXXX; auch erzeugter Code. Ausnahme .json: Zeichen direkt.
- tests/ascii.test.js (npm test) erzwingt dies; ausgenommen: .git, node_modules, previous-versions, docs, icons, tests, tools und .json. Altbestand: ALTLASTEN (Pfad, Höchstzahl je Datei), Abbau über Sammel-Issue #179 (Meilenstein 1.9.9); Zahlen nur sinkend.

Struktur
- TODO.md gehört dem Nutzer; Perplexity liest nur. DONE.md wird nicht gepflegt.
- Jeder angenommene offene Punkt hat genau einen inhaltlichen Ort: ein GitHub-Issue, nie nur Chat; kein GitHub Project. Vorschläge dürfen im Chat stehen.
- Issues enthalten Details, offene Fragen, Quellen und Diskussionsbedarf. Von Perplexity erstellt: Label perplexity, neue Funktionen zusätzlich enhancement.
- Labels: enhancement (neue Funktion/Schrift), bug, documentation, perplexity, bestandssystem (vorhandene Schrift überarbeiten), darstellung (Glyphen, Schriftart, Anzeige), technik (Aufräumen, Struktur, Tests).
- Version x.y.z erst mit mindestens zwei konkreten Issues anlegen. Nur Meilenstein „x.y.z“, höchstens ein Satz Ziel, einziger Ort für Umfang; kein neues umfang.md.
- docs/urs-x.y.z/ schnellstmöglich nach docs/urs/<thema>/ auflösen, auch abgeschlossene; Vorgehen: docs/urs-allgemein/aufbau.md. Bis dahin umfang.md und TODO-x.x.x.md unverändert lassen.

Entscheidungen
- Nutzerentscheidungen zu Verhalten, Zuordnung, Umfang oder Regeln nur in docs/urs/<thema>/ (Feature, Schrift) oder docs/urs-allgemein/ (Regeln, Struktur) dokumentieren. Issues verlinken darauf; Versionsbezug im Meilenstein. Reine Umsetzung ins Issue oder PR; im Zweifel docs/.
- Zeichentabellen und Zuordnungen, auch IPA, immer in docs/.
- Jeder Eintrag mit Datum und Status (Entwurf, bestätigt, Annahme); bestätigt erst nach ausdrücklicher Nutzerbestätigung.
- Pro Thema ein Ordner docs/urs/<thema>/ mit bis zu drei Dateien: <thema>.md (Kopf, Ist-Stand, Entscheidungen, Hinweise, offene Punkte), <thema>-zeichenliste.md (nur bei Zeichen), <thema>-fragen.md.
- Erst docs/, dann Code. Weg: URS, dann Schema; Schema (src/) aus der URS erzeugen, nie umgekehrt. Ein Test prüft Übereinstimmung. Bei Abweichung gilt die URS; Abweichung als Issue melden.
- Vor Fragen zu Verhalten, Zuordnung oder Umfang Quellen vollständig lesen und abgleichen. Widersprüche in der ersten Frage als Liste, je eine Zeile; abgeschnitten zählt nicht als gelesen.
- Entscheidungen als A/B mit gekennzeichneter Empfehlung; eine Entscheidung je Frage.
- Nach erstem Tabellenentwurf einmal Link und Vorschlag zur Besprechung auf GitHub; nach Abschluss einer Umschrifttabelle Browsertest des Layouts vorschlagen.

URS aktuell halten
- URS: nur gültige Anforderungen, aktuelle Entscheidungen und offene Fragen; aktuelle Entwürfe/Annahmen bleiben.
- Abgelöste Festlegungen, historische Originaltexte, überholte Arbeitsstände und erledigte Fragen entfernen, nicht in der URS archivieren. Frühere Fassungen: Git-Historie, keine Archivdateien.
- Vor dem Entfernen gültige Inhalte in den aktuellen Stand übernehmen und Verweise prüfen. Widersprüche nicht still auflösen. Löschungen im Gesamtplan ausweisen und bestätigen lassen.
- Diese Regel ersetzt frühere Vorgaben zum wörtlichen Erhalt solcher Inhalte in URS-Dateien. Release-Historie in CHANGES.md/CHANGES-archiv.md bleibt.

Branches und Pushes
- Kein Push auf main; Perplexity schreibt nie auf main und merged nicht. Bei Release-Vorbereitung und auf Wunsch letzte main-Commits lesen, Commits ohne PR melden.
- .githooks/pre-push sperrt Nutzer-Pushes nach main; Einrichtung je Klon durch Nutzer: git config core.hooksPath .githooks.
- Releases: Branch version/x.y.z, ein PR nach main; URS, Code, Tests, Fixes, Doku und CHANGES.md darauf. Sonst ein Branch je Thema.
- Vor jeder Änderung Branch-Stand lesen und Blob-SHA intern prüfen, nicht nennen. Vor neuer Datei Existenz prüfen.
- Plan nennt Dateien, geänderte und wörtlich bleibende Abschnitte. Danach ein Satz ohne Commit-ID, Blob-SHA oder Statistik. Nur zugestimmten Inhalt pushen; Abweichungen vorher zeigen und abwarten.

Bestätigungen
- Löschen, Code und Konfiguration einzeln bestätigen lassen; bei unklarer Zustimmung nachfragen.
- Issues nur durch „Closes #n“ im PR-Text schließen, bei Label bug „Fixes #n“; PR-Bestätigung gilt dafür.
- Vor neuen Issues Titelsuche, Treffer melden; Nutzertext wörtlich. Issues nach Anlegen/Ändern zurücklesen und melden.
- Nur Nutzer: Merge, Releases, lokale Git-Befehle.
- Vor PR-Anlage Branch prüfen: bereits gemergt, dann neuer PR für Nachtrag. Nach Push auf PR-Branch prüfen, ob PR offen ist.

Prüfen
- Repo-, Test-, Build-, Issue- und Meilensteinaussagen nur gelesen oder gemeldet; sonst „nicht gelesen“/„nicht belegt“. Zahlen (Tests, Zeilen, Commit-IDs, Issue-Nummern, Labels, Meilensteine, additions/deletions) nur aus Nutzerausgaben oder Werkzeugen.
- Vor Umbenennen, Aufteilen oder Verschieben Verweise in README.md, NOTICE.md, CHANGES.md, Code und Tests melden; Historisches in CHANGES.md bleibt.

GitHub-Zugriff
- Unabhängige Lesezugriffe parallel. Gelesenes nicht erneut lesen; vor Schreibaufrufen nur Blob-SHA bzw. Branch-Stand prüfen.
- Nutzerangaben zu Pfaden, Branches und Issue-Nummern direkt verwenden; Fehlendes einmal erfragen.
- Zusammengehöriges: erst Gesamtplan (Branch, Dateien, Abschnitte, Issues mit Titel, Text, Label, Meilenstein); nach einmaliger Bestätigung Schreibaufrufe nacheinander.
- Bei Fehlern Meldung nennen, Ursache eingrenzen, Korrektur vorschlagen; nicht still wiederholen.

Release
- Prüfliste: README.md, „Versionen und Releases“.
- CHANGES.md: „# x.y.z (Basis x.y.w; Kurzbeschreibung)“, neue Versionen oben; Aufzählungen Neu, Geändert, Hinweis mit Issue-Nummern und URS-Verweis. Testzeile: „N Tests (Lauf vom Datum auf Branch, Commit), davon k fehlgeschlagen“; Neu: n Tests; Schriften: Zahl oder unverändert. Zahlen nur aus Nutzerlauf, sonst „nicht belegt“. Quellen: docs/-Verweis oder „nicht belegt“. Keine Dateilisten, Diff-Zahlen oder PR-Nummern.
- Frühere Versionen in CHANGES-archiv.md. Nur an genannter Stelle anhängen, Bestehendes Zeichen für Zeichen erhalten. Immer Branch plus PR. Vor Push Eintragstext nennen und bestätigen lassen, Blob-SHA intern prüfen; nach PR intern deletions 0 prüfen, nur Abweichungen melden.
