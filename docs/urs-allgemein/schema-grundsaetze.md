# Schema-Grundsaetze, Entscheidungen

Stand: 2026-12-05. Gilt für jedes Schriftsystem. Auftrag des Nutzers (2026-12-05): „Vollständig und pragmatisch gilt für jedes Schrift System. Dieses schema ist auch vorzuschlagen, wenn bestehende Schriften angepasst werden.“ Dazu (2026-12-05): „Vollständigkeit und Pragmatische Schemata sollen standardweg sein. Verfeinerungen sollst du trotzdem vorschlagen. Auch offensichtlich falsche outcomes bei Eingabe triggern nähere Betrachtung.“

## Entscheidungen

| Nr. | Grundsatz | Status | Datum |
|---|---|---|---|
| G1 | Jedes Schema ist standardmäßig vollständig: Jedes Zeichen der Schrift, das in den Quellen belegt ist (auch Zusatz- und Lehnwortzeichen), hat eine Eingabe. | bestätigt | 2026-12-05 |
| G2 | Jedes Schema ist standardmäßig pragmatisch: Es folgt der gebräuchlichen Tipp- und Schreibpraxis der Nutzer. Mehrere Eingaben für dasselbe Zeichen sind zulässig; Verluste beim Rückweg werden dokumentiert. | bestätigt | 2026-12-05 |
| G3 | G1 und G2 gelten auch, wenn bestehende Schriften angepasst werden (Label bestandssystem). Perplexity schlägt dann Ergänzungen und Verfeinerungen vor. | bestätigt | 2026-12-05 |
| G4 | Verfeinerungen schlägt Perplexity auch dann vor, wenn der Standard schon gilt. Offensichtlich falsche Ergebnisse bei einer Eingabe lösen eine nähere Betrachtung aus (Beleg suchen, Frage an den Nutzer, Test). | bestätigt | 2026-12-05 |

## Auslegung (Entwurf)

- „Vollständig“: Kein Buchstabe der Eingabequelle wird verworfen (zum Beispiel Buchstaben nur für Lehnwörter). Fehlt eine belegte Zuordnung, steht die Eingabe als offene Frage im Thema und nicht als Auslassung.
- „Pragmatisch“: Aliasse für verbreitete Eingaben sind erlaubt (Beispiel: Rohingya `sh` als Alias für `c`). Die Hauptform bleibt die belegte Schreibung.
- „Offensichtlich falsch“: Ergebnisse, die für einen Kenner der Schrift erkennbar falsch sind (Beispiel: `sh` ergibt S plus H, wo `sh` ein Laut ist).
- Die Grundsätze gelten für Schemata ab Version 1.9.0. Eine Prüfung der vorhandenen Schemata auf G1 bis G3 ist nicht erfolgt.
