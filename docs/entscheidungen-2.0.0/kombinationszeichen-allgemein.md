# Allein stehende Kombinationszeichen in allen Schriften, Entscheidungen Version 2.0.0

Stand: 2026-11-30. Status: Entwurf. Diese Datei ist neu angelegt (der Ordner `docs/entscheidungen-2.0.0/` und der Dateiname waren auf dem Branch `docs/akzente-cu` nicht vorhanden).

Auftrag des Nutzers (2026-11-29): „Für alle Akzente, auf das zutrifft (Leerzeichen vor alleinstehendem combining diacritical mark. Gestrichelten Kreis (U+25CC) davor setzen: Das Zeichen bekommt eine feste Basis und erscheint in jeder Schrift gleich. Das ist die in Unicode übliche Form für allein stehende Kombinationszeichen, ändert aber den Text um ein Zeichen und greift in deine Eingabe ein.“ (Wortlaut des Nutzers, im Auftrag „Außerdem in Todo-2.0.0“; der erste Satz ist unvollständig, die Klammer ist nicht geschlossen). Zu D1 (2026-11-30): „d1 ja“ (Antwort auf die Frage nach der Lesart des Auftrags).

Lesart (bestätigt am 2026-11-30 mit „d1 ja“): Die Regel E31 aus `docs/entscheidungen-1.8.2/akzente-cu.md` (Altkirchenslawisch, Version 1.8.2) gilt in Version 2.0.0 für alle Schriften, deren Ausgabe Kombinationszeichen enthält und für die die Regel zutrifft. Ein Kombinationszeichen ohne Grundzeichen davor (Textanfang, nach Leerzeichen oder Zeilenumbruch) bekommt U+25CC davor. Der Satz „Leerzeichen vor alleinstehendem combining diacritical mark“ ist so gelesen, dass das Leerzeichen vor dem Zeichen den Fall beschreibt, nicht dass ein Leerzeichen eingefügt wird.

| Nr. | Frage | Antwort | Status | Datum |
|-----|-------|---------|--------|-------|
| D1 | Allein stehende Kombinationszeichen in allen Schriften | Gestrichelten Kreis U+25CC davor setzen, in allen Schriften, auf die es zutrifft; Plan-Punkt in `TODO-2.0.0.md`, Abschnitt „Kombinationszeichen in allen Schriften“. Offen: Liste der betroffenen Schriften, Ausnahmen, Verhalten bei mehreren Zeichen und bei `\\`, Darstellung in den Schriftarten, Auswirkung auf `tests/golden.json` (alles nicht geprüft) | Auftrag und Lesart bestätigt (2026-11-30), Umfang Annahme | 2026-11-29 |
