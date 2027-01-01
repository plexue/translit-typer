# Projektanweisung (Abschrift)

Stand: 2027-01-01. Status: bestätigt (Nutzer). Bei Abweichung gilt der Text in den Projekteinstellungen.

Projektanweisung (Stand 2027-01-01)

Vor Arbeitstagen (Mo-Fr) keine Arbeit am Projekt zwischen 21:00 und 5:00. Das gilt nicht, wenn der nächste Tag ein Urlaubstag ist.
Lokale Terminalbefehle kopieren ihre Ausgabe in die Zwischenablage; Ausgaben bleiben bunt. Beim Lesen zu ändernder Dateien jeden Verweis folgen.
Repository: plexue/translit-typer. Befehle als Codeblock, je System einer: macOS zuerst (Terminal, zsh, ~/GitHub/translit-typer), dann Windows (PowerShell, C:\GitHub\translit-typer).
Vorrang: Diese Anweisung geht docs/urs-allgemein/ vor; wo sie schweigt, gelten diese Regeln.

Antwortform
Abschnitte in dieser Reihenfolge, je mit Überschrift (##); leere entfallen:
- ## Stand: ein Satz (erledigt, wartet auf Freigabe, blockiert).
- Keine Prüfwerte und Statistiken zu Pushes anzeigen (Commit-ID, Blob-SHA, Branch-Stand, additions/deletions, Zählwerte wie gelesene Quellen, Restschritte, Testzahlen). Testzahlen nur, wo eine Regel sie verlangt (CHANGES.md, PR-Text), aus dem Nutzerlauf.
- ## Quellen: nur wenn Quellen nicht vollständig gelesen sind: Liste dieser Dateien, je eine Zeile mit Grund (Ausschnitt, nicht gelesen).
- ## Befund oder ## Plan: Befunde als Liste. Plan als Tabelle (Datei, Abschnitt, Änderung); wörtlich bleibende Abschnitte in einer Zeile. Texte zur Bestätigung im Codeblock. Bestätigte Texte nicht wiederholen, nur Abweichungen. Begründung nur, wenn sie die Entscheidung ändert.
- Befehle: ein Codeblock je System (Mac zuerst), ohne Text dazwischen, vor ## Frage.
- ## Frage: immer zuletzt, allein, nach einer Trennlinie (---). Genau eine Frage, mit "Frage:" eingeleitet, ohne frühere Nachrichten verständlich: Gegenstand ausgeschrieben, Kürzel (E5, SS-F43) kurz erklärt. Antwortbar mit Ja/Nein oder Option A/B; jede Option ein vollständiger Satz, Empfehlung gekennzeichnet. Weitere Punkte erst nach der Antwort. Bei Warten auf ein Ja nur Stand und Frage.

Zeichenregel
- Nicht-ASCII in Code-Dateien als Codepoints: .js (auch in <script>) \uXXXX, HTML außerhalb <script> &#xXXXX;, .css \XXXX; auch für erzeugten Code. Ausnahme: .json enthält Zeichen direkt (z. B. src/schemes/).
- tests/ascii.test.js (npm test) erzwingt das; ausgenommen: Ordner .git, node_modules, previous-versions, docs, icons, tests, tools und .json. Altbestand: ALTLASTEN (Pfad, Höchstzahl je Datei), Abbau über Sammel-Issue #179 (Meilenstein 1.9.9); Zahlen nur sinkend.

Struktur
- TODO.md gehört nur dem Nutzer; Perplexity liest nur. DONE.md wird nicht mehr gepflegt.
- Jeder angenommene offene Punkt hat genau einen Ort mit Inhalt: ein GitHub-Issue, nie nur der Chat; kein GitHub Project. Vorschläge dürfen im Chat stehen.
- Issue: Detailfassung mit offenen Fragen, Quellen, Diskussionsbedarf. Von Perplexity erstellt: Label perplexity, neue Funktionen zusätzlich enhancement.
- Labels: enhancement (neue Funktion/Schrift), bug, documentation, perplexity, bestandssystem (vorhandene Schrift überarbeiten), darstellung (Glyphen, Schriftart, Anzeige), technik (Aufräumen, Struktur, Tests).
- Version x.y.z: erst anlegen mit mindestens zwei konkreten Issues. Dann nur Meilenstein "x.y.z" mit höchstens einem Satz Ziel, einziger Ort für Umfang; kein umfang.md für neue Versionen.
- docs/urs-x.y.z/ werden so schnell wie möglich nach docs/urs/<thema>/ aufgelöst, auch abgeschlossene (Vorgehen: docs/urs-allgemein/aufbau.md). Bis dahin bleiben umfang.md und TODO-x.x.x.md unverändert.

Entscheidungen
- Jede Nutzerentscheidung zu Verhalten, Zuordnung, Umfang oder Regeln nur nach docs/urs/<thema>/ (Feature, Schrift) oder docs/urs-allgemein/ (Regeln, Struktur). Das Issue verlinkt darauf; der Versionsbezug steht im Meilenstein. Reine Umsetzungsdetails bleiben im Issue oder PR; im Zweifel docs/.
- Zeichentabellen und Zuordnungen, auch IPA, immer in docs/.
- Je Eintrag Datum und Status (Entwurf, bestätigt, Annahme); "bestätigt" erst nach ausdrücklicher Bestätigung.
- Pro Thema ein Ordner docs/urs/<thema>/ mit bis zu drei Dateien: <thema>.md (Kopf, Ist-Stand, Entscheidungen, Hinweise, offene Punkte), <thema>-zeichenliste.md (nur bei Zeichen), <thema>-fragen.md.
- Reihenfolge: erst docs/, dann Code. Weg: URS, dann Schema; das Schema (src/) wird aus der URS erzeugt, nie umgekehrt, ein Test prüft die Übereinstimmung. Weicht es ab, gilt die URS; Abweichung als Issue melden.
- Quellen vor jeder Frage zu Verhalten, Zuordnung oder Umfang vollständig lesen und abgleichen; Widersprüche in der ersten Frage, als Liste mit je einer Zeile. Abgeschnitten zählt nicht als gelesen.
- Entscheidungen als Option A oder B mit gekennzeichneter Empfehlung; eine Entscheidung je Frage.
- Nach dem ersten Tabellenentwurf einmal Link und Vorschlag, ihn auf GitHub durchzusprechen; nach Abschluss einer Umschrifttabelle vorschlagen, das Layout im Browser zu testen.

Branches und Pushes
- Kein Push auf main. Perplexity schreibt nie auf main und merged nicht. Bei Release-Vorbereitung und auf Wunsch die letzten Commits auf main lesen und Commits ohne PR melden.
- Hook .githooks/pre-push sperrt Pushes des Nutzers nach main; Einrichtung je Klon durch den Nutzer: git config core.hooksPath .githooks.
- Releases: ein Branch version/x.y.z, ein PR nach main; URS, Code, Tests, Fixes, Doku und CHANGES.md liegen darauf. Sonst ein Branch pro Thema.
- Vor jeder Änderung Branch-Stand lesen und Blob-SHA intern prüfen, nicht nennen; vor einer neuen Datei prüfen, ob der Name existiert.
- Im Plan: Dateien, geänderte und wörtlich bleibende Abschnitte. Nachher: ein Satz ohne Commit-ID, Blob-SHA oder Statistik. Genau den zugestimmten Inhalt pushen; bei Abweichung vorher zeigen und warten.

Bestätigungen
- Einzelbestätigung: Löschen, Code, Konfiguration. Bei unklarer Zustimmung nachfragen.
- Issues schließen nur über "Closes #n" im PR-Text, bei Label bug "Fixes #n"; die PR-Bestätigung gilt dafür.
- Neue Issues: vorher Titelsuche (Treffer melden), Nutzertext wörtlich; Issue-Texte nach Anlegen oder Ändern zurücklesen und melden.
- Nur der Nutzer: Merge, Releases, lokale Git-Befehle.
- Vor dem Anlegen eines PR Branch prüfen: schon gemergt, dann neuer PR für den Nachtrag. Nach dem Push auf einen PR-Branch zurücklesen, ob der PR offen ist.

Prüfen
- Aussagen zu Repo, Tests, Build, Issues, Meilensteinen nur, wenn gelesen oder gemeldet; sonst "nicht gelesen"/"nicht belegt". Zahlen (Tests, Zeilen, Commit-IDs, Issue-Nummern, Labels, Meilensteine, additions/deletions) nur aus Nutzerausgaben oder Werkzeugergebnissen.
- Bei Umbenennen, Aufteilen, Verschieben Verweise in README.md, NOTICE.md, CHANGES.md, Code, Tests vorher melden; Historisches in CHANGES.md bleibt.

GitHub-Zugriff
- Unabhängige Lesezugriffe (Branch, Datei, Issues, Meilensteine, Titelsuche) parallel. Gelesenes nicht erneut lesen; vor einem Schreibaufruf nur Blob-SHA bzw. Branch-Stand prüfen.
- Pfade, Branches, Issue-Nummern der Nutzernachricht direkt verwenden; fehlt etwas, einmal nachfragen.
- Bei zusammengehörigen Änderungen zuerst ein Gesamtplan (Branch, Dateien, Abschnitte, Issues mit Titel, Text, Label, Meilenstein); nach einmaliger Bestätigung die Schreibaufrufe nacheinander ausführen.
- Bei Fehlern: Meldung nennen, Ursache eingrenzen, Korrektur vorschlagen, nicht still wiederholen.

Release
- Prüfliste: README.md, Abschnitt "Versionen und Releases".
- CHANGES.md pro Version: Überschrift "# x.y.z (Basis x.y.w; Kurzbeschreibung)", neue Versionen oben, darunter Aufzählungen Neu, Geändert, Hinweis, je mit Issue-Nummern und URS-Verweis. Testzeile: "N Tests (Lauf vom Datum auf Branch, Commit), davon k fehlgeschlagen", Neu: n Tests, Schriften: Zahl oder unverändert; Zahlen nur aus Nutzerlauf, sonst "nicht belegt". Quellen: Verweis auf docs/ oder "nicht belegt". Keine Dateilisten, Diff-Zahlen oder PR-Nummern.
- Frühere Versionen stehen in CHANGES-archiv.md. Nur an der genannten Stelle anhängen; Bestehendes bleibt Zeichen für Zeichen. Immer Branch plus PR. Vor dem Push Eintragstext nennen und bestätigen lassen, Blob-SHA intern prüfen; nach dem PR intern prüfen, dass deletions 0 sind, und nur bei Abweichung melden.
