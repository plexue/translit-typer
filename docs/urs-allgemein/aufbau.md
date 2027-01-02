# Aufbau der URS

Stand: 2026-12-13. Status: je Eintrag. Es gilt die Projektanweisung; wo sie schweigt, gilt diese Datei. Ersetzt `urs-dateien.md` (G1), `urs-ordner.md` (O1 bis O9), `urs-ablage.md` (A1 bis A4) und `urs-benennung.md` (U4, U5). Kennungen: siehe `README.md`.

## Regeln

| Nr. | Frage | Regel | Status | Datum |
|---|---|---|---|---|
| AU-G1 | Wie ist ein Thema aufgebaut? | Pro Thema bis zu drei Dateien: `<thema>.md` (Kopf, Ist-Stand, Entscheidungen, Hinweise, offene Punkte), `<thema>-zeichenliste.md` (nur bei Zeichen), `<thema>-fragen.md`. Kleine Themen eine Datei. | bestätigt (Auftrag; Projektanweisung 2026-12-09) | 2026-11-29 |
| AU-O1 | Wo liegt die URS? | `docs/urs/<thema>/`, kein Versionsordner. | bestätigt (Auftrag) | 2026-12-08 |
| AU-O2 | Wie heißt der Ordner einer Sprache? | Der Ordner heißt nach der Sprache, ohne Schrift, zum Beispiel `uigurisch`, und ist nicht an die Hilfeseite gebunden. Varianten (ZL-B9) liegen als Abschnitte in der Zeichenliste derselben Sprache. Hilfeseite und Schema-Ids (zum Beispiel `ug` und `ugar`) stehen im Kopf von `<thema>.md`. Bestehende Ordner mit Schrift im Namen (zum Beispiel `krimtatarisch-kyrillisch`) werden beim Zusammenführen umbenannt (AU-O9). | bestätigt (Nutzer, Option A, 2026-12-13); Zuordnung der Ids: Annahme; Beispiel angepasst: Nutzerauftrag, 2026-12-13 | 2026-12-13 |
| AU-O3 | Wo steht der Versionsbezug? | In der Issue-Nummer im Kopf, im Meilenstein sowie in Datum und Status je Eintrag. Nicht im Pfad. | Annahme | 2026-12-08 |
| AU-O4 | Was geschieht mit versionsgebundenen Dateien (`umfang.md`, `release.md`, `TODO-x.x.x.md`, Zuschnitte, Runden, Zuordnungen, Fälligkeit)? | Umfang und Fälligkeit stehen im Meilenstein, Zuordnungen im Issue, der Rest wandert nach Thema. Jede Datei wird einzeln entschieden. | Annahme | 2026-12-08 |
| AU-O5 | Reihenfolge des Umzugs? | So schnell wie möglich, alle Versionsordner `docs/urs-x.y.z/`, nach Version aufsteigend. Ein Branch und PR je Versionsordner. | Annahme (Zahl und Anfang gestrichen: Nutzerauftrag, 2026-12-13) | 2026-12-13 |
| AU-O6 | Wie läuft ein Umzug ab? | Vorher werden Verweise gesucht und gemeldet (README, NOTICE, CHANGES, Code, Tests, `.github/pull_request_template.md`, Kommentare in `engine.js` und `src/`). Für die Bereinigung gilt die Projektanweisung, Abschnitt „URS aktuell halten“. Vor dem Entfernen eines Abschnitts werden seine weiterhin gültigen Anforderungen an den aktuellen Regelort übernommen und betroffene Verweise geprüft. Überholte Arbeitsstände, erledigte Fragen und abgelöste Festlegungen werden entfernt, nicht archiviert. Die alte Datei wird einzeln bestätigt gelöscht. `CHANGES.md` bleibt unverändert (AU-U5); seine Pfadverweise auf `docs/urs-x.y.z/` zeigen danach auf Alt-Pfade. | Annahme | 2026-12-08 |
| AU-O7 | Gilt der Umzug auch für abgeschlossene Versionen (1.8.1 bis 1.8.3)? | Ja. | bestätigt (Nutzer) | 2026-12-08 |
| AU-O9 | Gleiche Dateinamen und ein Thema in mehreren Versionen? | Gleiche Namen (`entscheidungen.md` in 1.8.4, 2.3.0, 2.5.0) werden beim Umzug nach Thema getrennt. Liegt ein Thema in mehreren Versionen (Griechisch, Akzente, Armi), wird es beim Umzug der jeweils ersten Version zusammengeführt; die Zusammenführung ist eine eigene Entscheidung und wird vorher gezeigt. | Annahme | 2026-12-08 |
| AU-A | Was kommt nach `docs/`, was darf im Issue oder PR bleiben? | Siehe Projektanweisung, Abschnitt "Entscheidungen" (früher A1 bis A4, bestätigt 2026-12-02). | bestätigt (Projektanweisung) | 2026-12-12 |
| AU-U4 | Das Wort "Entscheidung" im Fließtext? | Bleibt in Fließtext, Überschriften und Kennungen vorerst unverändert. | bestätigt (Nutzer: Option a) | 2026-12-02 |
| AU-U5 | Historische Dateien? | `CHANGES.md`, `DONE.md` und `TODO-x.x.x.md` bleiben unverändert; Verweise dort zeigen auf alte Namen. | bestätigt (Nutzer: Option a) | 2026-12-02 |

Die Nummer AU-O8 wird nicht vergeben; die Nummern bleiben unverändert.

## Offene Punkte

- AU-O9: Reihenfolge und Zusammenführung der Mehrfach-Themen je Thema bestätigen.
- Ob `engine.js` und `src/` Pfade auf `docs/urs-x.y.z/` in Kommentaren tragen: nach dem Umbenennen der Dateien ja; nicht erneut geprüft.

## Entwurf: vollständig abrufbare URS-Dateien

Stand: 2027-01-02.
Status: Entwurf; vom Nutzer als inhaltliche Grundlage bestätigt.

Dieser Abschnitt dokumentiert die bestätigte Grundlage für eine
spätere Regeländerung. Er setzt die neuen Regeln noch nicht in Kraft
und erteilt keine Freigabe für konkrete Dateiaufteilungen oder
Löschungen.

Die Projekteinstellungen bleiben auf ausdrücklichen Nutzerwunsch
unverändert. Bis zur gesondert bestätigten Inkraftsetzung gelten
weiterhin die bisherige Dateibegrenzung und AU-G1.

Stand: 2027-01-02. Status: Entwurf.

## Vollständig abrufbare URS-Dateien

### Ziel und Lesestatus

Jede URS-Datei muss Perplexity selbstständig über den verfügbaren
GitHub-Zugriff vollständig abrufen und lesen können. Der Nutzer
muss dafür keine Dateien, Terminalausgaben oder Textkopien liefern.

Eine erfolgreiche Downloadmeldung allein genügt nicht. Enthält
die Werkzeugausgabe eine Abschneidemarkierung oder fehlt ein Teil
des Dateiinhalts, gilt die Datei als unvollständig gelesen.
Aus Ausschnitten darf keine vollständige Prüfung abgeleitet werden.

### Aufbau und Aufteilung

Pro Thema gibt es einen Ordner docs/urs/<thema>/.
Die Hauptdatei <thema>.md ist der kurze Einstieg und enthält
den Themenkopf, einen knappen Ist-Stand und eine Übersicht
mit Links zu sämtlichen zugehörigen Teil-Dateien.

Kleine Themen bleiben in einer Datei. Umfangreiche Themen werden
nach fachlichen Zusammenhängen aufgeteilt, beispielsweise in
Eingabe, Darstellung, Speicherung oder einzelne Zeichengruppen.
Eine feste Höchstzahl von Dateien je Thema gilt nicht.

Dateinamen benennen den Inhalt. Fortlaufende Namen wie teil-1.md
und teil-2.md sowie versionsgebundene Namen werden vermieden.
Zusammengehörige Anforderungen werden nicht allein zur Erreichung
einer bestimmten Dateigröße auseinandergerissen.

Jede Anforderung und Entscheidung hat genau einen maßgeblichen
Regelort. Andere Dateien verweisen darauf, statt den Inhalt
zu wiederholen. Entscheidungskennungen, Datum und Status bleiben
bei einer Aufteilung erhalten.

### Größe und Wachstum

Maßgeblich ist die vollständige Abrufbarkeit der einzelnen Datei,
nicht ihre Zeilenzahl oder ihre Darstellung im Editor.

Dateien werden mit Reserve zum beobachteten Abschneidebereich
zugeschnitten. Eine allgemeingültige technische Abrufgrenze wird
ohne Nachweis nicht behauptet.

Vor umfangreichen Ergänzungen wird geprüft, ob die Datei weiterhin
geeignet ist oder eine fachliche Aufteilung geplant werden muss.
Auch Einstiegs- und Übersichtsdateien müssen klein bleiben.

### Inhaltliche Bereinigung

Vor einer Aufteilung werden Wiederholungen und überholte Inhalte
als Bereinigungskandidaten erfasst. Es gilt „URS aktuell halten“.

Gültige Anforderungen, aktuelle Entscheidungen, aktuelle Entwürfe
und Annahmen sowie tatsächlich offene Fragen bleiben erhalten.
Ihr Status wird durch Kürzen oder Verschieben nicht verändert.

Änderungschroniken und erledigte Arbeitsberichte gehören nicht
in die aktuelle URS. Frühere Fassungen bleiben über die Git-Historie
nachvollziehbar; zusätzliche Archivdateien werden nicht angelegt.

Widersprüche werden ausgewiesen und nicht redaktionell aufgelöst.
Vorgesehene Entfernungen werden im Gesamtplan ausdrücklich benannt.

### Sichere Umstellung

Vor Änderungen wird der vollständige Ausgangsinhalt erschlossen.
Ausschnitte dürfen zur Bestandsaufnahme dienen, reichen aber nicht
als Grundlage für die Neufassung einer ganzen Datei.

Ist der vollständige Ausgangsinhalt über die verfügbaren Zugriffe
nicht zugänglich, wird die betroffene Änderung als blockiert
gemeldet. Fehlender Inhalt wird weder rekonstruiert noch still
weggelassen; das Nachreichen durch den Nutzer ist keine
Voraussetzung des vorgesehenen Arbeitsablaufs.

Vor Umbenennungen, Aufteilungen oder Verschiebungen werden Verweise
in README.md, NOTICE.md, CHANGES.md, Dokumentation, Code und Tests
geprüft und betroffene Verweise im Gesamtplan genannt.
Historische Einträge in CHANGES.md bleiben unverändert.

Für Dateien, die Generatoren oder Tests lesen, wird vorab geprüft,
welche Pfade, Überschriften und Tabellenformate benötigt werden.
Erforderliche Code- oder Konfigurationsänderungen werden gesondert
vorgelegt und bestätigt. Eine rein redaktionelle Aufteilung darf
den Erzeugungsweg nicht unbemerkt verändern.

### Abschlussprüfung

Nach der Aufteilung wird jede entstandene oder geänderte URS-Datei
einzeln über den GitHub-Zugriff vollständig abgerufen und gelesen.

Zusätzlich wird geprüft:
- Die Hauptdatei verlinkt alle zugehörigen Teil-Dateien.
- Gültige Inhalte sind vollständig übernommen.
- Maßgebliche Regelorte sind eindeutig.
- Entscheidungskennungen, Datum und Status sind erhalten.
- Betroffene Verweise sind angepasst.
- Die Auswirkungen auf Generatoren und Tests sind geklärt.

Bleibt eine Ausgabe abgeschnitten, ist die Aufteilung noch nicht
abgeschlossen. Nicht ausgeführte Funktionsprüfungen werden als
nicht belegt ausgewiesen.
