# Arbeitsstand Version 1.9.0 (Entwurf)

Diese Datei ist die Detailfassung des Plans für Version 1.9.0. Offene Punkte dieser Version stehen nur hier. `TODO.md` verweist nur auf diese Datei (sobald die Zeile in der Tabelle „Versionen“ eingetragen ist; das steht noch aus).

Stand: 29.11.2026. Status: Entwurf, nichts entschieden (außer der Wahl zu B3, siehe unten). Angelegt auf Wunsch des Nutzers (29.11.2026) für den Punkt „Abgleich der arabischen Zeichen in `TODO-1.8.5.md`“, der vorher in `docs/entscheidungen-allgemein/todo-struktur.md` stand. Am 29.11.2026 kamen auf Wunsch des Nutzers drei Punkte aus `TODO-1.8.2.md` hinzu (B3, B5 und B6 der Prüfung der Bestandsschriften). Umfang und Inhalt von Version 1.9.0 sind nicht festgelegt. Hinweis: Der Dateiname `TODO-1.9.0.md` kommt in `CHANGES.md` (Zeile 17, historischer Text) für eine frühere Planung vor; laut Kopf von `TODO-1.8.1.md` wurde sie damals ersetzt. Diese Datei ist neu und hat damit nichts zu tun (Annahme).

## Offene Punkte

- [ ] Arabische Zeichen in `TODO-1.8.5.md` abgleichen: Die Abschnitte aus `TODO-1.8.1.md` (übernommen bei der Aufteilung von `TODO.md`, PR #22) wurden nicht Zeichen für Zeichen gegen `main` verglichen. Annahme: unverändert (nicht belegt). Vorgehen: die arabischen Zeichen in `TODO-1.8.5.md` mit dem Stand der Quelle auf `main` vergleichen (die Quelle ist `TODO-1.8.1.md` beziehungsweise `TODO.md` vor der Aufteilung); nicht beschlossene Abweichungen zurücksetzen. Der Nutzer kann den Abgleich auch bewusst überspringen; dann hier vermerken.
- [ ] B3 Prüfbericht (aus `TODO-1.8.2.md` verschoben am 29.11.2026): Die Wahl c ist am 29.11.2026 bestätigt (nur bei einem Befund entsteht eine Datei, Schriften ohne Befund bekommen nur eine Zeile), siehe `docs/entscheidungen-1.8.2/pruefung-bestandsschriften.md`. Annahme (nicht bestätigt): Der Pfad ist der Vorschlag des Plans, `docs/pruefung-1.8.2/<id>.md`; ob der Ordnername zu Version 1.9.0 passt, ist offen. Offen: Ort und Format der Zeile je Schrift ohne Befund (zum Beispiel Schrift-ID, Datum, Quelle, „kein Befund“).
- [ ] B5 Tests (aus `TODO-1.8.2.md` verschoben am 29.11.2026): Rundlauf- oder Beispieltest je Schrift und Prüfung der Zeichentabellen gegen die Schemaübersicht (siehe Ideen in `TODO.md`, „Tests für alle Schriften“; nicht gelesen).
- [ ] B6 Muttersprachler (aus `TODO-1.8.2.md` verschoben am 29.11.2026): Wie lassen sich Zuordnungen prüfen lassen (zum Beispiel Aufruf im Repository, Issue-Vorlage)? Offen.
- Umfang von Version 1.9.0 festlegen.
- Zeile für 1.9.0 in der Tabelle „Versionen“ in `TODO.md` eintragen (dort Stand, Verweis auf diese Datei).
