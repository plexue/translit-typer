# Editor: Fragen

Stand: 2027-01-02. Status: Entwurf der redaktionellen Bereinigung.

Diese Datei enthält offene Fragen und noch relevante Prüfvorbehalte zum Editor. Bereits beantwortete Fragen bleiben nur dann als kurzer Verweis erhalten, wenn ihre Kennung an anderer Stelle benötigt wird. Maßgeblich sind die jeweils genannten Entscheidungen in `editor.md`.

## Fragen und Prüfvorbehalte

Der Status „bestätigt“ bezieht sich auf die genannte Entscheidung, nicht auf die Erledigung der Prüfvorbehalte.

| Nr. | Entscheidung | Offene Punkte und Prüfvorbehalte | Status | Datum |
|---|---|---|---|---|
| F1 | Laufzeitladen der aus der URS erzeugten Schemadateien: E11 bis E13. | Zuordnung der schrittweisen Umstellung der Bestandsschriften zu einem Issue oder Meilenstein sowie Abgrenzung des Generatorumfangs prüfen (#580). Die JSON-Ausnahme richtet sich nach der Projektanweisung. | Entscheidung bestätigt; Zuordnung offen | 2026-12-19 |
| F2 | Das Ziel des Meilensteins 1.9.9 bleibt unverändert: E14. | Keine offene Entscheidung aus dieser Frage. | bestätigt | 2026-12-19 |
| F3 | Der Editor ersetzt den Zwei-Felder-Modus: E15. | Keine offene Entscheidung aus dieser Frage. | bestätigt | 2026-12-19 |
| F4 | Puffereinheit und Festschreiben: maßgeblich sind E16 und E26 in `editor.md`; Prototypergebnisse: E29. ER-P1 und ER-P2 in `docs/urs-allgemein/eingabe-regeln.md` bleiben als Verweisstellen erhalten. | Erledigung der Trefferwahl bei Thai (#557) ist hier nicht belegt. Composition-Verhalten: F6. | Entscheidungen bestätigt; Prüfvorbehalte offen | 2026-12-19 |
| F5 | Markdown, Escape-Zeichen und belegte Eingabezeichen: E17 bis E20. Escape-Blöcke (#645) bleiben ein getrenntes Thema. | Prüfung der Vollständigkeit von `map` durch den Generator für die Schemata außerhalb der in E18 genannten Anfangsliste. | Entscheidungen bestätigt; Generatorprüfung offen | 2026-12-19 |
| F6 | Editorwerkzeug, Bundle und Build-Prüfung: E10. | Composition-Verhalten des Puffers auf Android- und iOS-Tastaturen, insbesondere mit Devanagari, Arabisch und Hangul. Der dokumentierte iPhone-Test in E29 enthält keine vollständigen Angaben zu Gerät, Software, Tastatur und Schemata. | Entscheidungen bestätigt; Geräteprüfungen offen | 2026-12-19 |
| F7 | Schriftwechsel, Richtung je Zeile und waagerechte Darstellung im Editor: E21. | Keine offene Verhaltensentscheidung aus dieser Frage. Eine mögliche technische Unterstützung senkrechten Textes ist keine Anforderung an das bestätigte waagerechte Editorverhalten. | bestätigt | 2026-12-19 |
| F8 | Öffnen, Speichern und Browser-Zwischenspeicher: E22. | Download-Verhalten auf iOS; Prüfung beider Dateizugriffswege; Speichergrenzen und Fehlerverhalten von `localStorage`. | Entscheidungen bestätigt; Prüfvorbehalte offen | 2026-12-19 |
| F9 | Lokaler Betrieb, Schriftarten und Laden bei aktiver Wahl: E23. | Verhalten ohne Internet und Verfügbarkeit bereits geladener Schriftarten; Datenschutz bei öffentlichem Betrieb. Eine rechtliche Prüfung ist nicht dokumentiert. | Entscheidungen bestätigt; Prüfvorbehalte offen | 2026-12-19 |
| F10 | Bedienumfang und Anordnung: E24 sowie die späteren Entscheidungen zu Taste „Latein“, Kopieren und mobiler Leiste, insbesondere E39, E42, E48, E49 und E76. | Verhalten der mobilen Leiste bei eingeblendeter Bildschirmtastatur nur im jeweils dokumentierten Prüfumfang als geprüft behandeln. | Entscheidungen bestätigt; Geräteprüfungen nur im dokumentierten Umfang | 2026-12-19 |
| F11 | Satzzeichen im Puffer: E25. Rückgängig: E27. | Weitere Regeln über Wortgrenzen sind nicht vollständig erhoben. Zusammenspiel von Strg+Z mit dem CodeMirror-Verlauf und Wiederholen mit Strg+Y ist nicht geprüft. Mobile Tastaturen: F6. | Entscheidungen bestätigt; Prüfvorbehalte offen | 2026-12-19 |
| F12 | Mehrfach-Leerzeichen bei Tibetisch: E28 (3). | Android, iOS und die übrigen Schemata mit Puffereinheit `silbe` sind durch die hier dokumentierten Prüfungen nicht abgedeckt. | Entscheidung bestätigt; Geräteprüfungen offen | 2026-12-20 |
| F13 | Dokumente: E40, E56, E57 und E61 bis E68. Lokale Schemata: E41 und E58 bis E60. Öffnen und Speichern: E48, E49 und E61. Markdown-Darstellung: E45. Pufferanzeige: E44. Mobile Schublade: E48 und E49. Beschriftung und Elemente: E39, E42 und E46. | Das zugrunde liegende Entwurfsbild liegt nicht im Repository. Ob es für eine verbleibende offene Frage noch benötigt wird, ist nicht geklärt. | Entscheidungen bestätigt; Quellenbedarf offen | 2026-12-20 |
| F14 | Piktogramme und mobile Leiste: E76. | Die Breite ist nicht gemessen. Die iPhone-Prüfung gilt nur im in E76 dokumentierten Umfang. Eine spätere Umstellung der Desktop-Leiste ist keine angenommene Anforderung. | Entscheidungen bestätigt; Messung offen | 2026-12-25 |

## Offene Prüfungen

Mobilprüfung – Stand 2027-01-02, Status: offen.
Auf dem iPhone prüfen, ob beim Laden des Editors die Bildschirmtastatur automatisch geöffnet wird. Der frühere Prüfvorbehalt zur Wirkung von `autofocus` bleibt offen; ein aktuelles Prüfergebnis ist nicht belegt.
