# Zuschnitt von Version 1.8.2, Entscheidungen

Stand: 2026-11-30. Status: Entwurf (alle Zeilen bestätigt, Auslegung einzelner Zeilen Annahme). Ergänzt `docs/urs/version-1-8-2/pruefung-bestandsschriften.md`, die dort stehenden Zeilen bleiben unverändert (bei Widerspruch gilt diese Datei). Nummern: `Z1` bis `Z8`. Offene Punkte stehen nur in `TODO-1.8.2.md`.
Auftrag des Nutzers (2026-11-30), Antwort auf zwölf Fragen: „1. Nein, cu gehört hier mit rein. 2. ok 3. ja 4. angenommen 5 ja 6 ja, zurückstellen - spätere korrekturrunde nach version 2.0.0 7. ja, machen wir in 1.9.0 8. zurückstellen 9. B1 änern nach deinen vorschlägen 10 ok 11. ok, runde 3 12. noch nicht“. Die Fragen 3 bis 6 betreffen das Makron und stehen in `docs/urs/evenki-ewenisch/evenki-ewenisch.md` (L14 bis L17).

## Entscheidungen

| Nr. | Frage | Antwort | Status | Datum |
|-----|-------|---------|--------|-------|
| Z1 | Was gehört in Version 1.8.2? | Die Akzente von `cu` (Runde 1) bleiben in 1.8.2. Dazu kommen Griechisch (E11, E12) und Evenki/Ewenisch (Makron). Der Vorschlag, `cu` in eine eigene Version zu verschieben, ist abgelehnt | bestätigt | 2026-11-30 |
| Z2 | Branch für das Makron neu aufsetzen? | Ja: neuer Branch `docs/makron-evn-eve` von `main`; der alte Branch `doku-makron-evn-eve` wird nicht weiter genutzt (nicht gelöscht) | bestätigt | 2026-11-30 |
| Z3 | Spannung zu B1 („jede weitere Runde eine Patch-Version“) | B1 wird geändert (nach dem Vorschlag): Version 1.8.2 umfasst Runde 1 (`cu`) und Runde 2 (Griechisch, Evenki/Ewenisch); ab Runde 3 gilt je Runde eine Patch-Version. Lesart (Annahme): Der Vorschlag lautete „eine Runde pro Version, Ausnahme Griechisch bei 1.8.2 (E12)“; die Ausnahme umfasst jetzt auch Evenki/Ewenisch | bestätigt, Lesart Annahme | 2026-11-30 |
| Z4 | Weitere Diphthonge bei Griechisch (ωυ und andere) | Nicht in 1.8.2; sie kommen in Version 1.9.0 (`TODO-1.9.0.md`) | bestätigt | 2026-11-30 |
| Z5 | Alte `el`-Einträge in `src/36-examples-a.js` und `src/37-notes-a.js` aufräumen | Zurückgestellt. Annahme: gleiche Korrekturrunde wie L17 (nach Version 2.0.0, `TODO-2.0.0.md`); der Nutzer sagte nur „zurückstellen“ | bestätigt (zurückgestellt), Ort Annahme | 2026-11-30 |
| Z6 | B7: Verhältnis zu Version 2.0.0 | Bleibt offen, bis Runde 1 abgeschlossen ist | bestätigt | 2026-11-30 |
| Z7 | Region der Runde 2 und der Folgerunden | Runde 2 sind Griechisch und Evenki/Ewenisch; die erste Region nach `src/34-regions.js` ist Runde 3 (ersetzt den Satz „die erste Region folgt in Runde 2“ in R1) | bestätigt | 2026-11-30 |
| Z8 | E32 (Schema der Reihenfolge der Kombinationszeichen bei `cu`) | Bleibt Annahme, noch nicht bestätigt | bestätigt (bleibt Annahme) | 2026-11-30 |

## Offene Punkte

Offene Punkte stehen nur in `TODO-1.8.2.md`.
