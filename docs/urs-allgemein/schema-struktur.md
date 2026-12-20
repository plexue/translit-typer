# Struktur von src/, Entscheidungen

Stand: 2026-12-19 (SS-F1 bis SS-F11 neu, 2026-12-20; SS-S1, SS-S3 und SS-S4 geändert, SS-S6 neu, 2026-12-19; übrige Einträge 2026-12-16). Gilt für den Aufbau der Schema-Dateien unter `src/`. Es gilt die Projektanweisung; wo sie schweigt, gilt diese Datei. Kennungen: siehe `README.md`.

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
| SS-F2 | Was geschieht mit dem Feld `lang`? | Das Feld `lang` entfällt in Manifest und Schemadatei. Die Schema-Tabelle nimmt wie heute die Schemakennung `id` für `data-lang` (`docs/urs/editor/editor.md` E32). | bestätigt (Nutzer, Option A) | 2026-12-20 |
| SS-F3 | Woher kommen Richtung und Puffereinheit? | Aus dem Kopf der Themendatei (HS-W14): Die Zeile "Richtung" (links-nach-rechts, rechts-nach-links, vertikal) ist Pflicht, der Generator schreibt daraus `rtl` und `vertical`. Die Zeile "Puffereinheit" (`wort`, `silbe`, `wort-auswahl`) ist optional; ohne Zeile gilt `wort` (E16). | bestätigt (Nutzer, Option A, Option A) | 2026-12-20 |
| SS-F4 | Woher kommt `schemaVersion`? | Der Generator setzt `schemaVersion` auf die Formatversion, die er erzeugt. Sie steht in keiner Themendatei. | bestätigt (Nutzer, Option A) | 2026-12-20 |
| SS-F5 | Wo stehen die Varianten? | Die Schemadatei behält `variants`. Der Generator erzeugt das Feld aus den Zeichenlistenabschnitten und den "Schema-Id"-Zeilen im Kopf; die Hilfeseite liest es nicht daraus (HS-W10). | bestätigt (Nutzer, Option A) | 2026-12-20 |
| SS-F6 | Wie wird "kein Konverter" in `type` ausgedrückt? | Bei nur direkter Zuordnung fehlt das Feld `type`. Ein vorhandener Wert ist ein Regeltyp aus HS-W6. | bestätigt (Nutzer, Option A) | 2026-12-20 |
| SS-F7 | Wie heißen die Datenfelder der Schemadatei? | Die Datenfelder behalten die Namen aus dem Code (`src/49-generic.js`, `src/47-interface.js`): `map`, `upper`, `upperMid`, `noCase`, `finalSigma`, `type`, `rtl`, `vertical`. Fehlende Wahrheitswerte (`rtl`, `vertical`, `noCase`, `finalSigma`, `upperMid`) gelten als `false`. | bestätigt (Nutzer, Option A) | 2026-12-20 |
| SS-F8 | Wie heißen Region, Schriftgruppe und Anzeigename? | Die Region heißt `region` (im Code `group`, gesetzt aus `REGIONS` in `src/34-regions.js`), die Schriftgruppe `scriptGroup` (im Code `SCRIPT_OF` aus `SCRIPTGROUPS` in `src/35-scriptgroups.js`), der Anzeigename `label`. Das Feld `group` entfällt. Gilt für Schemadatei und Manifest (`docs/urs/editor/editor.md` E12). | bestätigt (Nutzer, Option A) | 2026-12-20 |
| SS-F9 | Wie heißen die Felder für Varianten, Vokalzeichen, Beispiele und Hinweise? | `variantTitle`, `variants` (Liste von `{ key, label }`, der erste Eintrag ist der Standard), `vocalize` und `latinOut` behalten die Namen aus dem Code (`src/47l-variants.js`, `src/50-helpers.js`). Die Tabellen `EXAMPLES` und `NOTES` werden je Schrift zu `examples` (Liste von Zeichenketten) und `notes` (Zeichenkette). Zu `EXAMPLE_TEXTS` und `CTX` siehe SS-F10 und SS-F11. | bestätigt (Nutzer, Option A) | 2026-12-20 |
| SS-F10 | Wie heißen die Kontextregeln? | Das Feld heißt `rules`. Sein Inhalt sind die Parameter des Regeltyps in `type` (HS-W6, Regeltyp 10 für `mhr` und `mrj`); `CTX` (`src/41-context.js`) besteht aus Funktionen und ist in JSON nicht darstellbar. Für die übrigen 29 Kennungen mit `CTX` gibt es noch keine Entscheidung; sie bleiben bis dahin im Code. | bestätigt (Nutzer, Option A) | 2026-12-20 |
| SS-F11 | Wie heißt der Beispieltext? | Das Feld heißt `exampleText` (Zeichenkette) und ist ein eigenes Feld je Schrift; der Generator schreibt es. Im Code ist `EXAMPLE_TEXTS` heute aus `EXAMPLES` abgeleitet (`src/50a-examples-merged.js`). Der Editor-Knopf "Beispiel" (E34) liest künftig `exampleText`. | bestätigt (Nutzer, Option B) | 2026-12-20 |

## Hinweise

- Zusammenhang mit `hilfe-und-schema.md`: Das Schema wird aus der URS erzeugt (HS-W1, HS-W3). Die Schemadateien sind das Ziel, das der Generator erzeugt; ein Handumbau ist nicht vorgesehen.
- Vor jeder Umbenennung werden Verweise gesucht und gemeldet (README.md, NOTICE.md, Code, Tests, ALTLASTEN-Pfade in `tests/ascii.test.js`). `CHANGES.md` bleibt unverändert.
- Reihenfolge: erst diese Datei, dann Code. Code ändert nur nach Einzelbestätigung.

## Offene Punkte

- Ob die Dateien beim Bau in Namensreihenfolge geladen werden, ist nicht gelesen (Build, Tests und Manifest-Format nicht geprüft). Gilt bis zur Umstellung auf JSON.
- Ob der Generator (Issue B) bis zum Zielwert fertig sein soll, ist nicht entschieden.
- Ob die Registrierdateien (`47a` bis `47s`) in die Schriftmodule aufgehen oder zunächst bleiben. Gilt bis zur Umstellung auf JSON.
- Woher der Generator `exampleText` nimmt (Themendatei oder Ableitung aus `examples`), ist nicht entschieden.
- Kontextregeln der 29 Kennungen außerhalb von `mhr` und `mrj` (SS-F10): nicht entschieden.
- Die Feldliste steht noch nicht in einer eigenen Datei.
