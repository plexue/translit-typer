# Hilfedateien für neue Schriften

Datum: 2026-12-05. Status: siehe Tabelle.

Auftrag des Nutzers (2026-12-05): „Hilfedateien werden aus den urs-dateien erstellt. damit legen wir ab 1.8.4 an. Hilfedateien für bestandsschriften werden auf 2.5.0 verschoben.“ Auf die Rückfrage, ob „ab 1.8.4“ für neu angelegte Schriften weiter gilt: „exakt.“

| Nr. | Frage | Entscheidung | Status | Datum |
|-----|-------|--------------|--------|-------|
| N1 | Woraus entsteht die Hilfedatei? | Aus der URS-Datei der Schrift | bestätigt (Auftrag) | 2026-12-05 |
| N2 | Neue Schriften | Ab 1.8.4 bekommt jede neu angelegte Schrift ihre Hilfedatei in der Version, in der sie angelegt wird | bestätigt (Auftrag) | 2026-12-05 |
| N3 | Bestandsschriften | Ihre Hilfedateien kommen erst in 2.5.0 (#235, `docs/urs-2.5.0/hilfedateien.md`) | bestätigt (Auftrag) | 2026-12-05 |

## Offene Punkte

- Werkzeug: `tools/build-help.js` liegt auf `version/2.5.0` und liest `docs/help/daten/*.json`. Offen ist, wie die Hilfedatei einer neuen Schrift in 1.8.4 bis 2.4.x entsteht (von Hand oder als Teil der URS-Datei).
- Ablageort der Hilfedatei neuer Schriften: offen.
- Was als „neu angelegt“ zählt (neue Schrift oder auch neue Variante): offen.
