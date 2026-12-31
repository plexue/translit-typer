# Schema-Grundsaetze, Entscheidungen

Stand: 2026-12-31 (SG-G5 neu; zuvor 2026-12-12). Gilt für jedes Schriftsystem. Auftrag des Nutzers (2026-12-05): „Vollständig und pragmatisch gilt für jedes Schrift System. Dieses schema ist auch vorzuschlagen, wenn bestehende Schriften angepasst werden.“ Dazu (2026-12-05): „Vollständigkeit und Pragmatische Schemata sollen standardweg sein. Verfeinerungen sollst du trotzdem vorschlagen. Auch offensichtlich falsche outcomes bei Eingabe triggern nähere Betrachtung.“

## Entscheidungen

| Nr. | Grundsatz | Status | Datum |
|---|---|---|---|
| SG-G1 | Jedes Schema ist standardmäßig vollständig: Jedes Zeichen der Schrift, das in den Quellen belegt ist (auch Zusatz- und Lehnwortzeichen), hat eine Eingabe. | bestätigt | 2026-12-05 |
| SG-G2 | Jedes Schema ist standardmäßig pragmatisch: Es folgt der gebräuchlichen Tipp- und Schreibpraxis der Nutzer. Mehrere Eingaben für dasselbe Zeichen sind zulässig; Verluste beim Rückweg werden dokumentiert. | bestätigt | 2026-12-05 |
| SG-G3 | SG-G1 und SG-G2 gelten auch, wenn bestehende Schriften angepasst werden (Label bestandssystem). Perplexity schlägt dann Ergänzungen und Verfeinerungen vor. | bestätigt | 2026-12-05 |
| SG-G4 | Verfeinerungen schlägt Perplexity auch dann vor, wenn der Standard schon gilt. Offensichtlich falsche Ergebnisse bei einer Eingabe lösen eine nähere Betrachtung aus (Beleg suchen, Frage an den Nutzer, Test). | bestätigt | 2026-12-05 |
| SG-G5 | Jedes neue oder bearbeitete Schema entsteht nach der Schema-Architektur: als Schemadatei `src/schemes/<id>.json` (SS-S1 in `schema-struktur.md`), erzeugt aus der URS. Am alten Schema (`SCHEMES` in `src/*.js`) wird nichts mehr geändert. Ein vorhandenes Schema, das bearbeitet werden soll, wird zuerst auf die neue Architektur migriert. Das gilt im gesamten Projekt ohne Ausnahme. Fehlt dafür ein Regeltyp, ein Feld oder ein Datenformat, ist das eine Voraussetzung (eigenes Issue) und kein Grund, am alten Schema zu ändern. Noch nicht migrierte Schemata bleiben unverändert im Code (`builtin: true`, SS-F17). Ersetzt SS-S6 in `schema-struktur.md` (Umstellung der Bestandsschriften schrittweise bis 1.9.9). | bestätigt (Nutzer, 2026-12-31: „Alle Schemata, die wir ab jetzt bearbeiten oder hinzufügen, sollen nach der neuen Schema-Architektur mit einer .json unter /src/schemas entstehen oder auf diese Architektur migriert werden. Das gilt im gesamten Projekt und ohne Ausnahme.“); Ordner `src/schemes/`: bestätigt (Nutzer, Option A, 2026-12-31) | 2026-12-31 |

## Auslegung (Entwurf)

- „Vollständig“: Kein Buchstabe der Eingabequelle wird verworfen (zum Beispiel Buchstaben nur für Lehnwörter). Fehlt eine belegte Zuordnung, steht die Eingabe als offene Frage im Thema und nicht als Auslassung.
- „Pragmatisch“: Aliasse für verbreitete Eingaben sind erlaubt (Beispiel: Rohingya `sh` als Alias für `c`). Die Hauptform bleibt die belegte Schreibung.
- „Offensichtlich falsch“: Ergebnisse, die für einen Kenner der Schrift erkennbar falsch sind (Beispiel: `sh` ergibt S plus H, wo `sh` ein Laut ist).
- Die Grundsätze gelten für neue und überarbeitete Schemata. Eine Prüfung der vorhandenen Schemata auf SG-G1 bis SG-G3 ist nicht erfolgt.
