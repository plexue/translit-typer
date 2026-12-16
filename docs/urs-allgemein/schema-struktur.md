# Struktur von src/, Entscheidungen

Stand: 2026-12-16. Gilt für den Aufbau der Schema-Dateien unter `src/`. Es gilt die Projektanweisung; wo sie schweigt, gilt diese Datei. Kennungen: siehe `README.md`.

Anlass: Vorschlag von Perplexity (2026-12-16) nach Durchsicht von `src/` (Stand `4f58d520`): Die Dateien sind nach Art statt nach Schrift sortiert, die Reihenfolge steckt in Nummernpräfixen (`35z-` kommt fünfmal vor), und eine Schrift liegt auf mehrere Dateien verteilt (Beispiel Thai-Paiboon: `35z-thai-paiboon.js`, `35z-thai-paiboon-dict.js`, `39x-thai-paiboon-texts.js`, `47s-thai-paiboon-register.js`). Auftrag des Nutzers (2026-12-16): Vorschläge 1 bis 4 "Ja", Umsetzung gewünscht (Termin siehe SS-S5).

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| SS-S1 | Wie ist `src/` gegliedert? | Ein Modul je Schrift. Es enthält Daten, Beispiele, Texte und Hinweise sowie die Registrierung. | bestätigt (Nutzer) | 2026-12-16 |
| SS-S2 | Wohin kommen die Engines? | Getrennt von den Schriftmodulen, zum Beispiel `src/engines/`. | bestätigt (Nutzer) | 2026-12-16 |
| SS-S3 | Wie wird die Ladereihenfolge festgelegt? | Über ein Manifest statt über Nummernpräfixe im Dateinamen. | bestätigt (Nutzer) | 2026-12-16 |
| SS-S4 | Wo stehen `REGIONS` und `SCRIPTGROUPS`? | Im Modul der Schrift, nicht in eigenen Sammeldateien. | bestätigt (Nutzer) | 2026-12-16 |
| SS-S5 | Bis wann? | Zielwert 31.12.2026; das Datum ist sekundär (Nutzer, 2026-12-16). Meilenstein 1.8.6. | Annahme | 2026-12-16 |

## Hinweise

- Zusammenhang mit `hilfe-und-schema.md`: Das Schema wird aus der URS erzeugt (HS-W1, HS-W3). Die Modulstruktur ist das Ziel, das der Generator erzeugt; ein Handumbau ist nicht vorgesehen.
- Vor jeder Umbenennung werden Verweise gesucht und gemeldet (README.md, NOTICE.md, Code, Tests, ALTLASTEN-Pfade in `tests/ascii.test.js`). `CHANGES.md` bleibt unverändert.
- Reihenfolge: erst diese Datei, dann Code. Code ändert nur nach Einzelbestätigung.

## Offene Punkte

- Ob die Dateien beim Bau in Namensreihenfolge geladen werden, ist nicht gelesen (Build, Tests und Manifest-Format nicht geprüft).
- Ob der Generator (Issue B) bis zum Zielwert fertig sein soll, ist nicht entschieden.
- Name und Format des Manifests.
- Ob die Registrierdateien (`47a` bis `47s`) in die Schriftmodule aufgehen oder zunächst bleiben.
