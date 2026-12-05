# Hilfedateien pro Schrift (#235)

Stand: 2026-12-05. Status: siehe Tabelle.

Bezug: Issue #235 "Hilfedateien Pro Schift in docs", Meilenstein 1.8.4. Erweitert die Hilfeseiten aus #136. Der Pilot (Hausa Ajami, Mende, Lepcha) ist ueber PR #143 und #144 in `main`; #136 selbst ist offen (Meilenstein 1.9.9). Die Entscheidungen 1 bis 9 aus #136 (`docs/urs-1.8.5/hilfeseiten.md` auf `main`, Blob `07e13e6`) bleiben unveraendert gueltig; diese Datei enthaelt nur Neues.

Auftrag des Nutzers (2026-12-05), Text von #235: Pro Schrift (aber inklusive ihrer Varianten) Eingabetabelle, Erklaerungen, Hinweise, Links. Vielleicht mit LaTeX > PDF. Moeglichst kleine Dateien. Sollen auf Server bereitstehen.

Auftrag des Nutzers (2026-12-05): "Nimm alle Entwuerfe an und leg die Dateien an".

## Ist-Stand

- Gelesen (Stand `main` 24cdf51 am 2026-12-05): `tools/build-help.js` (Blob `ebd03d8`, vollstaendig), `tests/ascii.test.js` (Blob `e1f73f7`, vollstaendig), `.htaccess` (vollstaendig), `docs/help/de/afrika/mende.md` (vollstaendig), Wurzelverzeichnis und die Verzeichnisse `docs/help/`, `docs/help/de/`, `docs/help/de/afrika/`, `docs/help/de/suedasien/` (Auflistung).
- `tools/build-help.js` kennt nur drei Schemata in einer festen Zuordnung (`PILOT`), erzeugt nur Markdown und hat weder Varianten noch Erklaerungen noch Links.
- Nicht gelesen: `engine.js`, `docs/help/en/` (nur Ordner), `sw.js`, `docker/`.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|-----|-------|--------------|--------|-------|
| H1 | Quelle der Wahrheit | Markdown-Datei pro Schrift unter `docs/help/<sprache>/<region>/<schrift>.md` (Ort und Struktur nach #136, Entscheidungen 1 und 6) | bestaetigt | 2026-12-05 |
| H2 | Ausgabeformat | Statische HTML-Seite pro Schrift, aus der Markdown-Datei erzeugt. Kein LaTeX | bestaetigt | 2026-12-05 |
| H3 | PDF | Ueber den Browser-Druck mit Print-CSS. Kein PDF-Bestand im Repository | bestaetigt | 2026-12-05 |
| H4 | Erzeugung | `tools/build-help.js` wird erweitert: Liste der Schriften (bisher feste Zuordnung `PILOT`), HTML-Ausgabe, Erklaerung und Links | bestaetigt | 2026-12-05 |
| H5 | Zeichenregel | Liegt die HTML-Ausgabe ausserhalb der vom ASCII-Test ausgenommenen Ordner, schreibt der Generator Nicht-ASCII-Zeichen als `&#xXXXX;`, im CSS als `\XXXX` | bestaetigt | 2026-12-05 |
| H6 | Varianten | Varianten einer Schrift stehen in derselben Datei, je Variante eine Ueberschrift und eine Eingabetabelle, oben eine Variantenuebersicht | bestaetigt | 2026-12-05 |
| H7 | Aufbau einer Seite | Kopf (Name, Region, Schreibrichtung, Varianten, Status), Eingabetabelle, Erklaerung, Hinweise, Links | bestaetigt | 2026-12-05 |
| H8 | Quellen und Links | Wikipedia und Omniglot; dazu Links zu languages.fandom.com und eurphon.info, wenn vorhanden; IPA, falls verfuegbar | bestaetigt | 2026-12-05 |
| H9 | Dateigroesse | Ein gemeinsames CSS, keine Bilder, kein JavaScript; Ziel unter 20 KB pro Seite (nicht gemessen) | Annahme | 2026-12-05 |
| H10 | Bereitstellung auf dem Server | Der Build schreibt die HTML-Seiten nach `help/<sprache>/<region>/<schrift>.html` im Wurzelverzeichnis (der Name `help` ist dort nicht vorhanden). Der ASCII-Test prueft diesen Ordner, deshalb gilt H5. `.htaccess` setzt fuer `.html` bereits `no-cache`. Ob der Server `docs/` ausliefert, ist nicht belegt. Der Pilot aus #136 (Entscheidung 4: kein Link aus der App) bleibt unberuehrt | Annahme | 2026-12-05 |
| H11 | Pilotschriften | Mende Kikakui, Hausa Ajami, Lepcha, Arabisch, Abchasisch, Kabardinisch, Khinalug, Kaitag, Armi-Zahlzeichen, Slawisch kyrillisch (Akut/Gravis). Ob alle in `engine.js` vorhanden sind, ist nicht belegt | Annahme | 2026-12-05 |

## Offene Punkte

Siehe `hilfedateien-fragen.md`.
