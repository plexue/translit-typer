# Imperial Aramaic (`armi`): Zahlzeichen und Abschnittszeichen, Zuordnung zu Version 1.8.4

Stand: 2026-12-02. Status: bestätigt (Zuordnung), Annahme (Folgen).
Issue: #77. Bezug: `docs/entscheidungen-1.8.1/armi.md` (A3 und A4, unverändert).
Gelesen am 2026-12-02: Issue #77 (vorher Meilenstein 1.8.3, nachher 1.8.4, von GitHub zurückgelesen), `docs/entscheidungen-1.8.1/armi.md` (Blob 0bf40a5), `src/35w-imperial-aramaic.js` (Blob c19a59a), `docs/entscheidungen-1.8.4/umfang.md` (Blob 8a93f3c), `docs/entscheidungen-1.8.3/umfang.md` (Blob 07462b7).

## Entscheidung

| Nr. | Frage | Antwort | Status | Datum |
|-----|-------|---------|--------|-------|
| Z1 | Wann werden Zahlzeichen und Abschnittszeichen von `armi` geprüft? | Nicht in 1.8.3, sondern in 1.8.4. Das Issue #77 hat den Meilenstein 1.8.4. | bestätigt | 2026-12-02 |

Auftrag des Nutzers (2026-12-02): "Verschiebe #77 in Meilenstein 1.8.4" (Antwort auf die Frage, in welche Version das Issue verschoben werden soll, nachdem Perplexity empfohlen hatte, es in eine spätere Version zu verschieben). Ausgeführt und von GitHub zurückgelesen am 2026-12-02 (11:56 UTC).

## Folgen (Annahme, nicht bestätigt)

- A3 (Zahlen nicht umgesetzt) und A4 (Abschnittszeichen U+10857 nicht umgesetzt) bleiben bis zu einer neuen Entscheidung bestehen; `armi.md` wird nicht geändert.
- In 1.8.4 ist zuerst zu entscheiden, ob die Zahlzeichen umgesetzt werden (Eingabe mit `#`, Bildung der Zahlen, Obergrenze, Reihenfolge) und ob das Abschnittszeichen aufgenommen wird. Laut Suchausschnitt des Unicode-Vorschlags N3273R2 (nicht vollständig gelesen) werden Zahlen aus 1, 2, 3, 10, 20, 100, 1000 und 10000 gebildet; das ist vor einer Entscheidung am Standard zu prüfen.
- `docs/entscheidungen-1.8.4/umfang.md` enthält #77 noch nicht; ob und mit welchem Status der Eintrag aufgenommen wird, ist nicht entschieden.
- `docs/entscheidungen-1.8.3/umfang.md` führt #77 noch als offen; der Nachtrag für 1.8.3 ist aufgeschoben.

## Offene Punkte

- Folgen bestätigen oder anpassen.
- Eintrag von #77 in `docs/entscheidungen-1.8.4/umfang.md` (eigener PR).
- Nachtrag in `docs/entscheidungen-1.8.3/umfang.md` (aufgeschoben).
