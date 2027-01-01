# Beispieltexte als Textdateien nach Region

Datum: 2026-12-08. Status: siehe Tabelle.

Auftrag des Nutzers (2026-12-08): „die EXAMPLES-Datei aufsplitten nach region. Darin die Artikel-1-Texte für alle Sprachen. (Die bisherigen für zb ru, be, uk, … ) werden dorthin verschoben.“ Und: „Der Artikel 1 -Text soll als vierte Zeile da stehen.“ Die Texte sind die Eingabebeispiele je Sprache; die Oberfläche zeigt sie beim Laden und im Eingabefeld. Bezug: Issue #324 (Ablage in `EXAMPLES.<region>/<schrift>.md`), Meilenstein 1.8.5.

Gelesen am 2026-12-08 (Stand `main` b7b2c509): `src/36-examples-a.js` (Blob `249316d1`), `src/38-examples-b.js` (`4aa63df1`), `src/40c-texts-v180.js` (`62038f04`), `src/50a-examples-merged.js` (`0e82fd93`), `src/34-regions.js` (`f0369274`), `tools/build-engine.js` (`129278ee`), `tests/ascii.test.js` (`5b9de4d5`), `sw.js` (`adf05bc0`), `.htaccess` (`c9399c58`), `package.json` (`a16edd7a`), `weg-ueber-urs.md`, `urs-ordner.md`, `urs-ascii-test.md` und die Issues #324 und #268 (jeweils vollständig). Ausschnitt (Codesuche): `script.js`, `tests/variants.test.js`, die übrigen `src/39*`- und `src/40*`-Dateien, `docker/` (nur Auflistung). Nicht gelesen: `tests/golden.json`, `tools/make-golden.js`, `tests/ui-smoke.test.js`, `worker.js`, `docker/nginx.conf`, `docker/README.md`.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|-----|-------|--------------|--------|-------|
| BT1 | Was ist die Quelle der Beispieltexte? | Textdateien unter `docs/beispieltexte/<region>/<id>.txt`. Ein Bau-Schritt (`tools/build-examples.js`) erzeugt daraus `src/49a-examples-generated.js`; `build-engine.js` nimmt die Datei in `engine.js` auf. Die Datei steht nach allen anderen Beispieldateien und ersetzt deren Einträge für dieselbe ID. | Annahme | 2026-12-08 |
| BT2 | Ort, Dateityp und Format | Ordner `docs/beispieltexte/<region>/`, Dateiname ist die Schema-ID (zum Beispiel `ru.txt`), Typ `.txt`. Inhalt: Rohtext, drei Zeilen (Schriften ohne Artikel-1-Text, BT6) oder vier Zeilen (mit Artikel-1-Text, BT3), keine Auszeichnung, keine Kopfzeile, keine Leerzeilen, UTF-8 ohne BOM, Zeilenende LF. Markdown ist ungeeignet, weil die Eingabeschreibungen Zeichen wie Backslash, Unterstrich, Stern, Tilde, Zirkumflex und senkrechter Strich enthalten, die die gerenderte Ansicht verfälschen. | bestätigt (Nutzer); Zeilenzahl: bestätigt (Nutzer, Option A, 2026-12-24) | 2026-12-08 |
| BT3 | Welche vier Zeilen? | Zeile 1 bis 3 sind die bisherigen Beispielzeilen der Schrift (Text oder Satz, Satz über die Sprache, Zeichen oder Wörter). Zeile 4 ist der Text von Artikel 1 der Menschenrechtserklärung in der Eingabeschreibung der Schrift. Die bisherigen Artikel-1-Texte wandern in Zeile 4. Nach dem Inhalt der bisherigen Zeile 1 sind das `ru`, `be`, `uk`, `bg`, `sr`, `mk`, `tt`, `ba`, `mr`, `ne`, `sa`, `mai`, `doi`, `hne`, `anp` und `as`; ihre Quelle ist in den Dateien nicht angegeben. Für diese Schriften müssen die Zeilen 1 bis 3 neu gefasst werden (offen). | bestätigt (Nutzer) für Zeile 4 und das Verschieben; die Neufassung der Zeilen 1 bis 3 ist offen | 2026-12-08 |
| BT4 | Welche Regionen? | Die 14 Gruppen der Checkliste in Issue #268: Osteuropa, Wolga und Ural, Balkan und Südeuropa, Historisches Europa, Kaukasus, Naher Osten, Sibirien, Zentralasien, Ostasien, Südasien, Südostasien, Afrika, Nordamerika, Phonetik. Ordnernamen ASCII und flach: `osteuropa`, `wolga-und-ural`, `balkan-und-suedeuropa`, `historisches-europa`, `kaukasus`, `naher-osten`, `sibirien`, `zentralasien`, `ostasien`, `suedasien`, `suedostasien`, `afrika`, `nordamerika`, `phonetik`. `src/34-regions.js` kennt nur 13 Gruppen; einige IDs ergänzen andere Dateien per `ids.push`. | Annahme | 2026-12-08 |
| BT5 | Wo steht die Quelle eines Artikel-1-Textes? | Nicht in der Textdatei. Je Region gibt es `docs/beispieltexte/<region>/quellen.md` mit einer Tabelle (ID, Sprache, Quelle, Status). Ohne Beleg steht „Annahme“, nie unbelegt als Quelle (B4 in `urs-beispiele.md`). Grundlage sind die Übersetzungen des Hochkommissariats für Menschenrechte und Omniglot (Link in Issue #116). | Annahme | 2026-12-08 |
| BT6 | Schriften ohne Artikel-1-Übersetzung | Es gibt dafür ein eigenes Issue. Bis dahin bleiben ihre bisherigen drei Zeilen ohne Zeile 4. | bestätigt (Nutzer) | 2026-12-08 |
| BT7 | Zeichenregel | Die Textdateien sind Daten und fallen nicht unter den ASCII-Test (er prüft nur `.js`, `.html` und `.css` und überspringt `docs/`). Der erzeugte Code schreibt Nicht-ASCII-Zeichen als `\uXXXX` (W7 in `weg-ueber-urs.md`). | bestätigt (W7) | 2026-12-08 |
| BT8 | Reihenfolge | (1) Diese Doku. (2) Die ersten Textdateien als Pilot. (3) Bau-Werkzeug, Test und npm-Skripte in einem eigenen PR. (4) Übrige Regionen, je ein Branch und PR. Code, Tests und Konfiguration brauchen je eine Einzelbestätigung. | bestätigt (Nutzer) für die Reihenfolge der Doku und der ersten Textdateien; Annahme für (3) und (4) | 2026-12-08 |
| BT9 | Woher kommt der Beispieltext, und was geschieht mit den alten Dateien? | Die `.txt` ist die einzige Quelle des Beispieltextes (SS-F11 in `docs/urs-allgemein/schema-struktur.md`). Die bisherigen Zeilen aus `EXAMPLES` wandern in die `.txt` der Schrift; danach entfallen die Beispieldateien im Code (`36-examples-a.js`, `38-examples-b.js`, `40c-texts-v180.js` und die übrigen). Löschungen im Code nur nach Einzelbestätigung. | bestätigt (Nutzer, Option A) | 2026-12-24 |
| BT10 | Gehört „Beispielsätze erweitern“ (#116) in den Umfang, und wann? | Ja. Die Beispielsätze werden erweitert; der Link im Issue ist `https://www.omniglot.com/udhr/index.htm`. Der Umfang steht im Meilenstein 1.9.9 (gelesen am 2026-12-25 in #116). Wie die Erweiterung aussieht, ist offen. | bestätigt (Nutzer: „Alle drei meine ich“, 2026-12-02, auf die Frage, ob #116, #125 und #126 zum Umfang gehören; Meilenstein 1.9.9: „Ich nehme alle so an“, 2026-12-05) | 2026-12-02 |
| BT11 | Zeile 4 von `lisu` | Bis ein Text von Artikel 1 in Lisu vorliegt, ist Zeile 4 das Vaterunser (Matthäus 6,9-13) in Fraser-Schrift von der Seite christianchildmultilingualbibleverse.wordpress.com (2016-08-01), als Eingabe zurückgerechnet und gegen den Originaltext geprüft. Ausnahme zu BT3. | Entwurf; Wahl des Vaterunsers bestätigt (Nutzer, Option B und Option A, 2027-01-01); Quelle und Urheberrecht: Annahme | 2027-01-01 |

## Bau-Schritt (Entwurf zu BT1)

- `tools/build-examples.js` liest alle `docs/beispieltexte/<region>/<id>.txt`, prüft drei oder vier Zeilen ohne Leerzeilen sowie ID und Region und schreibt `src/49a-examples-generated.js` mit `Object.assign(EXAMPLES, { ... })`. Der Dateiname passt zum Muster `^\d+[a-z]?-.*\.js$` in `build-engine.js` und sortiert vor `50a-examples-merged.js`.
- `npm run build` ruft erst `build-examples.js`, dann `build-engine.js`; `npm run check` prüft beides (`--check`).
- Ein neuer Test prüft, dass jede Textdatei drei oder vier Zeilen hat, ihre ID in `SCHEMES` vorkommt und `EXAMPLES[id]` ebenso viele Einträge hat.
- `EXAMPLE_TEXTS` fügt die Zeilen mit Zeilenumbruch zusammen; der Platzhalter im Eingabefeld bleibt die erste Zeile, der Knopf „Beispiel“ lädt alle Zeilen.
- Die Umstellung ist schrittweise möglich: Eine Schrift wechselt mit ihrer Textdatei, danach entfallen ihre alten Einträge in `36-examples-a.js` und den übrigen Beispieldateien.

## Offene Punkte

- Zeilen 1 bis 3 der 16 Schriften aus BT3 neu fassen.
- Tests, die genau drei Zeilen erwarten (`tests/variants.test.js`, `tests/ui-smoke.test.js`): nicht gelesen.
- `tests/golden.json` und `tools/make-golden.js`: nicht gelesen. Für Schriften mit geänderter Zeile 1 sind Löschungen im Diff zu erwarten; jede ist einzeln zu begründen.
- Die ALTLASTEN-Höchstzahlen in `tests/ascii.test.js` (zum Beispiel `src/36-examples-a.js` 509, `engine.js` 22525) sinken, wenn Einträge entfallen; der Test verlangt dann die Senkung.
- Meilenstein 1.8.5 ist zum 2026-12-13 fällig; 212 Schriften sind bis dahin nicht erreichbar. Umfang je Version ist offen.
- Schriften ohne Artikel-1-Übersetzung (BT6): Issue, Ersatzregel offen. Die Schrift Rohingya hat noch keine ID.
- Issue #358 (Beispieltexte aus der Haupt-URS, verworfener Weg) ist offen und überholt.
- Verweise auf `src/36-examples-a.js` und die übrigen Beispieldateien in Kommentaren (`39s-el-texts.js`, `40-examples-extra.js`) bleiben bis zum Umzug unverändert.
