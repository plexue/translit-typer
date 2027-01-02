# URS allgemein: Regeln für die URS-Dateien

Stand: 2026-12-13. Issue: #540. Status: Entwurf.

Dieser Ordner enthält die Regeln für Aufbau und Inhalt der URS. Die Themen selbst (Schriften, Tests, Beispieltexte) liegen in `docs/urs/<thema>/`.

## Vorrang

Die Projektanweisung geht den Regeln in diesem Ordner vor. Wo sie schweigt, gelten die Dateien hier. Weicht eine Datei von der Projektanweisung ab, gilt die Projektanweisung; die Abweichung wird als Issue gemeldet.

## Dateien

| Datei | Inhalt | Kennung |
|---|---|---|
| `aufbau.md` | Aufbau eines URS-Themas, Ordner `docs/urs/<thema>/`, Umzug der Versionsordner | `AU-` |
| `zeichenlisten.md` | Spalten der Zeichenlisten (neun Spalten) und Regeln für Beispiele | `ZL-` |
| `hilfe-und-schema.md` | Weg URS → Hilfeseite und Schema, Lesen der Zeichenliste durch den Generator (Spalten: `zeichenlisten.md`), Regeltypen | `HS-` |
| `eingabe-regeln.md` | Trenner `+` und `\`, Ziffern und `#`, Bestandsaufnahme | `ER-` |
| `schema-grundsaetze.md` | Grundsätze für jedes Schema (vollständig, pragmatisch) | `SG-` |
| `schema-struktur.md` | Aufbau von `src/`: Modul je Schrift, Engines getrennt, Manifest | `SS-` |

## Kennungen

- Jede Entscheidung trägt das Kürzel ihrer Datei vor der alten Nummer, zum Beispiel `ZL-Z10` (Z10 in `zeichenlisten.md`) oder `HS-W5`.
- Verweise auf Einträge anderer Dateien nennen die Kennung mit Kürzel.
- Themendateien in `docs/urs/<thema>/` behalten ihre eigenen Kennungen (E1, F2 und so weiter) und verweisen mit Dateiname.
- Jeder Eintrag trägt Datum und Status: Entwurf, bestätigt oder Annahme. "Bestätigt" gilt erst nach ausdrücklicher Bestätigung des Nutzers.

## Aktuelle Ablage

Allgemeine Anforderungen und Regeln stehen in `docs/urs-allgemein/`. Anforderungen zu einer Funktion oder Schrift stehen im zugehörigen Themenordner unter `docs/urs/`. Die Bereinigung richtet sich nach der Projektanweisung, Abschnitt „URS aktuell halten“.

Die allgemeinen Regeldateien stehen oben im Abschnitt „Dateien“. Weitere Zielverweise:

- Projektanweisung: Entscheidungen, Struktur, Branches und Pushes, Bestätigungen, Zeichenregel und Release.
- `docs/urs/griechisch/`: Anforderungen zu Griechisch.
- `docs/urs/tests/`: Anforderungen zu Tests.
- `docs/urs/beispieltexte/`: Anforderungen zu Beispieltexten.
- `tests/ascii.test.js`: Prüfung der Zeichenregel.
