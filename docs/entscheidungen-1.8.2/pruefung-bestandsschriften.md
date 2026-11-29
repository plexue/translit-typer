# Prüfung der Bestandsschriften, Entscheidungen Version 1.8.2

Stand: 2026-11-29. Status: Entwurf. Neu angelegt am 2026-11-29 (der Dateiname war im Ordner `docs/entscheidungen-1.8.2/` nicht vorhanden). Die Fragen B1 bis B7 stehen in `TODO-1.8.2.md`; hier stehen die Antworten. B4 und B7 sind noch offen; B3, B5 und B6 sind am 2026-11-29 nach Version 1.9.0 verschoben (siehe unten). Die Entscheidungen zu den Akzenten von `cu` stehen in `akzente-cu-e01-e10.md`, `akzente-cu-e11-e32.md` und `akzente-cu.md`.
Auftrag des Nutzers (2026-11-29): „B1: a, b2: (a), b3: c“ (Antwort auf die Fragen B1, B2 und B3 mit je einer Wahl, siehe B1 bis B3). Zur Verschiebung (2026-11-29): „B3, B5 und B6 verschieben wir in Version 1.9.0“.

## Entscheidungen B1 bis B3

| Nr. | Frage | Antwort | Status | Datum |
|-----|-------|---------|--------|-------|
| B1 | Umfang: Wie wird die Prüfung aller Schriften aufgeteilt? | Wahl a: Die Prüfung läuft in Runden nach Region (`src/34-regions.js`, nicht gelesen). Version 1.8.2 ist Runde 1, jede weitere Runde eine Patch-Version. Zur Wahl standen a (Runden nach Region), b (Runden nach Art der Engine) und c (alles in einer Version). Die Zahl von 210 Schriften nach 1.8.1 ist eine Annahme (nicht belegt). Offen: welche Region und welche Schriften außer `cu` zu Runde 1 gehören (nicht festgelegt), und die Anzahl der Schriften je Region (nicht belegt) | bestätigt, Inhalt von Runde 1 offen | 2026-11-29 |
| B2 | Reihenfolge der Runden | Wahl a: Zuerst die Akzente von `cu` (E2, bestätigt), dann die Schriften mit offenen Punkten oder Annahmen aus `TODO-1.8.5.md` und `TODO-1.8.1.md`, dann die übrigen nach Region. Zur Wahl standen a (so), b (alles nach Region, offene Punkte in der Runde ihrer Region) und c (der Nutzer nennt die Reihenfolge). Die Listen der offenen Punkte in diesen beiden Dateien sind in dieser Runde nicht gelesen | bestätigt | 2026-11-29 |
| B3 | Prüfbericht: Wo und wann? | Wahl c: Nur bei einem Befund entsteht eine Datei. Schriften ohne Befund bekommen nur eine Zeile in `TODO-1.8.2.md`. Zur Wahl standen a (je Schrift eine Datei, bis zu 210 Dateien), b (je Runde eine Datei) und c (nur bei Befund). Annahme (nicht bestätigt): Der Pfad bleibt der Vorschlag des Plans, `docs/pruefung-1.8.2/<id>.md` (der Ordner existiert noch nicht), mit Quellen, Befund, Änderungen und offenen Punkten. Folge: Aus den Zeilen in `TODO-1.8.2.md` allein ist nicht sichtbar, was geprüft wurde, außer der Nutzer hält die Zeile aktuell. Offen: Format der Zeile (zum Beispiel Schrift-ID, Datum, Quelle, „kein Befund“). Der Punkt ist nach Version 1.9.0 verschoben (siehe unten) | bestätigt (Wahl), Pfad und Format Annahme, nach 1.9.0 verschoben | 2026-11-29 |

## Nach Version 1.9.0 verschoben

B3, B5 und B6 stehen seit dem 2026-11-29 nur noch in `TODO-1.9.0.md` (Wunsch des Nutzers). Lesart (Annahme, nicht bestätigt): Die bereits gegebene Wahl c zu B3 bleibt als Wahl bestehen; ihre Umsetzung (Pfad, Format der Zeile) ist Teil von 1.9.0. B5 (Tests) und B6 (Muttersprachler) sind nicht beantwortet; ihre Wortlaute stehen in `TODO-1.9.0.md`.
