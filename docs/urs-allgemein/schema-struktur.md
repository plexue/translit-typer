# Struktur von src/, Entscheidungen

Stand: 2026-12-19 (SS-F1 neu, 2026-12-20; SS-S1, SS-S3 und SS-S4 geändert, SS-S6 neu, 2026-12-19; übrige Einträge 2026-12-16). Gilt für den Aufbau der Schema-Dateien unter `src/`. Es gilt die Projektanweisung; wo sie schweigt, gilt diese Datei. Kennungen: siehe `README.md`.

Anlass: Vorschlag von Perplexity (2026-12-16) nach Durchsicht von `src/` (Stand `4f58d520`): Die Dateien sind nach Art statt nach Schrift sortiert, die Reihenfolge steckt in Nummernpräfixen (`35z-` kommt fünfmal vor), und eine Schrift liegt auf mehrere Dateien verteilt (Beispiel Thai-Paiboon: `35z-thai-paiboon.js`, `35z-thai-paiboon-dict.js`, `39x-thai-paiboon-texts.js`, `47s-thai-paiboon-register.js`). Auftrag des Nutzers (2026-12-16): Vorschläge 1 bis 4 "Ja", Umsetzung gewünscht (Termin siehe SS-S5).

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| SS-S1 | Wie ist `src/` gegliedert? | Eine Schemadatei je Schrift (`src/schemes/<id>.json`; `docs/urs/editor/editor.md` E11 und E12). Sie enthält Zuordnungen, Regeltyp und Daten, Beispiele, Texte, Hinweise, `REGIONS` und `SCRIPTGROUPS`. Schriften mit eigenem Konverter brauchen zusätzlich Code (HS-W6). | bestätigt (Nutzer) 2026-12-16; geändert 2026-12-19 (Nutzer, `docs/urs/editor/editor-fragen.md` F1) | 2026-12-16 |
| SS-S2 | Wohin kommen die Engines? | Getrennt von den Schriftmodulen, zum Beispiel `src/engines/`. | bestätigt (Nutzer) | 2026-12-16 |
| SS-S3 | Wie wird die Ladereihenfolge festgelegt? | Für die JSON-Schemadateien gibt es keine Ladereihenfolge; sie laden unabhängig voneinander. Das Manifest `src/schemes/manifest.json` ist nur die Auswahlliste des Editors (`docs/urs/editor/editor.md` E12). Das Build-Manifest für Engines und noch bestehende Module bleibt davon getrennt. | bestätigt (Nutzer) 2026-12-16; geändert 2026-12-19 (Nutzer, `docs/urs/editor/editor-fragen.md` F1) | 2026-12-16 |
| SS-S4 | Wo stehen `REGIONS` und `SCRIPTGROUPS`? | In der Schemadatei der Schrift, nicht in eigenen Sammeldateien. Region und Schriftgruppe stehen auch im Manifest-Eintrag (`docs/urs/editor/editor.md` E12). | bestätigt (Nutzer) 2026-12-16; geändert 2026-12-19 (Nutzer, `docs/urs/editor/editor-fragen.md` F1) | 2026-12-16 |
| SS-S5 | Bis wann? | Zielwert 31.12.2026; das Datum ist sekundär (Nutzer, 2026-12-16). Meilenstein 1.8.6. | Annahme | 2026-12-16 |
| SS-S6 | Wann wird auf JSON umgestellt? | Neue Schriften ab Meilenstein 1.8.6 als JSON, Bestandsschriften schrittweise bis 1.9.9; bis dahin gibt es im Editor zwei Ladewege (JSON und `engine.js`; `docs/urs/editor/editor.md` E11). Für die Bestandsschriften geht dieser Termin SS-S5 vor. | bestätigt (Nutzer, `docs/urs/editor/editor-fragen.md` F1, Option B) | 2026-12-19 |
| SS-F1 | Wie heißen die Felder der Schemadatei und des Manifests? | Die Feldnamen sind englisch und in camelCase, wie im Code und wie `markdownReserved` (`docs/urs/editor/editor.md` E13), zum Beispiel `schemaVersion`, `scriptGroup`, `bufferUnit`. Die Werte von `bufferUnit` bleiben deutsch (`wort`, `silbe`, `wort-auswahl`, E16). Die vollständige Feldliste steht noch aus. | bestätigt (Nutzer, Option A) | 2026-12-20 |

## Hinweise

- Zusammenhang mit `hilfe-und-schema.md`: Das Schema wird aus der URS erzeugt (HS-W1, HS-W3). Die Schemadateien sind das Ziel, das der Generator erzeugt; ein Handumbau ist nicht vorgesehen.
- Vor jeder Umbenennung werden Verweise gesucht und gemeldet (README.md, NOTICE.md, Code, Tests, ALTLASTEN-Pfade in `tests/ascii.test.js`). `CHANGES.md` bleibt unverändert.
- Reihenfolge: erst diese Datei, dann Code. Code ändert nur nach Einzelbestätigung.

## Offene Punkte

- Ob die Dateien beim Bau in Namensreihenfolge geladen werden, ist nicht gelesen (Build, Tests und Manifest-Format nicht geprüft). Gilt bis zur Umstellung auf JSON.
- Ob der Generator (Issue B) bis zum Zielwert fertig sein soll, ist nicht entschieden.
- Ob die Registrierdateien (`47a` bis `47s`) in die Schriftmodule aufgehen oder zunächst bleiben. Gilt bis zur Umstellung auf JSON.
- Feldliste von Schemadatei und Manifest (Namen nach SS-F1): `lang` (E12 gegen E21), Kopf der Themendatei (HS-W14) ohne `rtl`, `vertical` und Puffereinheit, Herkunft der Schemaversion, Varianten (HS-W10 gegen `variants` im Schemaobjekt), Wert für „kein Konverter“ in `type` (E41 gegen `CONVERTERS`).
