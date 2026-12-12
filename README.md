# translit-typer

[Deutsch](#deutsch) · [English](#english)

---

## Deutsch

**translit-typer** wandelt lateinische Umschrift live in über 200 Schriften und Schreibweisen um, von Kyrillisch und Griechisch über Arabisch, Devanagari und Hangul bis zu Runen, Hieroglyphen und IPA. Das Programm läuft komplett im Browser, ohne Server und ohne Build-Schritt für die Nutzung.

### Funktionen

- Live-Umwandlung: Du tippst in Latein, rechts erscheint die Zielschrift.
- Über 200 Zielschriften, geordnet nach Region und nach Schriftsystem; Suche, zuletzt benutzte Schriften.
- Pro Schrift ein Eingabeschema, drei Beispiele und Hinweise.
- Markdown-Modus mit gerenderter Vorschau; nur der Text wird umgewandelt, nie die Syntax.
- Hinweis auf nicht umgewandelte Wörter, Hell- und Dunkelmodus, einstellbare Schriftgröße.
- Als App installierbar und offline nutzbar (Service Worker).
- IPA mit Eingabe in X-SAMPA.

Alle Zuordnungen sind pragmatische Umschriften. Viele Schriften sind **nicht von Muttersprachlern geprüft**; die Hinweise im Programm nennen die jeweiligen Annahmen.

### Schnellstart

Die Seite muss über `https` oder `localhost` geöffnet werden (Service Worker und App-Installation funktionieren nicht über `file://`). Lokal zum Beispiel:

```
python -m http.server 8000
```

Dann `http://localhost:8000/` öffnen.

### Bauen und Testen

Voraussetzung: Node.js (Version mit eingebautem Test-Runner, `node --test`).

```
node tools/build-engine.js          # engine.js aus src/ bauen
node tools/build-engine.js --check  # prüft, dass engine.js zu src/ passt
npm test                            # alle Tests
npm run golden                      # tests/golden.json neu erzeugen
node tools/build-thai-dict.js --raw=<rohdaten.jsonl.gz> --freq=<wordfreq.csv> --dump=<JJJJ-MM-TT>   # Thai-Wörterbuch erzeugen
```

Die Wörterbuchdatei `thai-paiboon-dict.json` wird nur neu erzeugt, wenn sich die Rohdaten (kaikki.org) oder die Regeln ändern; das Skript braucht ein aktuelles `engine.js` und die Häufigkeitsdatei von Phupha. Die Engine wird nur in `src/` bearbeitet; `engine.js` ist die daraus erzeugte Datei.

### Hilfeseiten (Pilot)

Für drei Schriften gibt es Hilfeseiten mit Umwandlungstabelle und Hinweisen. Sie werden aus dem Quellcode erzeugt (`node tools/build-help.js`, Prüfung mit `--check`). Die Hinweise liegen nur auf Deutsch vor.

| Schrift | Deutsch | English |
|---|---|---|
| Hausa Ajami | [Seite](docs/help/de/afrika/hausa-ajami.md) | [page](docs/help/en/afrika/hausa-ajami.md) |
| Mende Kikakui | [Seite](docs/help/de/afrika/mende.md) | [page](docs/help/en/afrika/mende.md) |
| Lepcha | [Seite](docs/help/de/suedasien/lepcha.md) | [page](docs/help/en/suedasien/lepcha.md) |

### Projektstruktur

```
index.html, style.css, script.js, core.js, worker.js, engine.js
manifest.webmanifest, sw.js, .htaccess, icons/
thai-paiboon-dict.json, LICENSE-thai-paiboon-dict.md   Thai-Wörterbuch (Paiboon), eigene Lizenz (CC BY-SA 4.0)
src/        Quelldateien der Engine, nach Schriftsystem nummeriert
tests/      Tests und tests/golden.json (Ausgabe aller Schriften)
tools/      Build- und Hilfsskripte
previous-versions/   Archiv der Stände bis v70 (wird nicht weiter gepflegt)
```

### Neue Schrift hinzufügen

1. Neue Datei in `src/` anlegen (Nummer bestimmt die Reihenfolge) mit `SCHEMES.<id> = { ... }`.
2. Die Id in Region (`src/34-regions.js` oder per `REGIONS.find(...).ids.push`) und Schriftgruppe eintragen.
3. Beispiele (`EXAMPLES`, genau drei) und Hinweise (`NOTES`) ergänzen.
4. Test in `tests/` schreiben.
5. `node tools/build-engine.js`, `npm run golden`, `npm test`.
6. Im Browser prüfen; vorher den Service Worker abmelden und Websitedaten löschen.

### Versionen und Releases

Versionen folgen dem Muster MAJOR.MINOR.PATCH (zum Beispiel `1.0.0`) und stehen als Git-Tag (`v1.0.0`) und als GitHub-Release im Repository. Die Dateinamen enthalten keine Versionsnummer. Die Änderungen stehen in `CHANGES.md`.

Prüfliste vor jedem Release:

1. `version` in `package.json` erhöhen.
2. `VERSION` in `sw.js` auf dieselbe Nummer setzen (erzwingt, dass Browser die Dateien neu laden).
3. Eintrag in `CHANGES.md` ergänzen.
4. `node tools/build-engine.js --check` und `npm test`.
5. Pull Request, Merge, dann Tag und Release.

### Rechte und Lizenz

Der Code steht unter der [MIT-Lizenz](LICENSE). Das Thai-Wörterbuch (`thai-paiboon-dict.json`) steht als eigene Datei unter [CC BY-SA 4.0](LICENSE-thai-paiboon-dict.md). Hinweise zu Schriftarten (Noto, SIL Open Font License), zu Beispieltexten und zum Wörterbuch stehen in [NOTICE.md](NOTICE.md). Offene Punkte: [TODO.md](TODO.md).

---

## English

**translit-typer** converts Latin transliteration live into more than 200 scripts and orthographies, from Cyrillic and Greek through Arabic, Devanagari and Hangul to runes, hieroglyphs and IPA. It runs entirely in the browser, with no server and no build step for use.

### Features

- Live conversion: you type in Latin, the target script appears on the right.
- More than 200 target scripts, grouped by region and by writing system; search and recently used scripts.
- Each script has an input scheme with special-character keys, three examples and notes.
- Markdown mode with a rendered preview; only the text is converted, never the syntax.
- Notice for words that were not converted, light and dark mode, adjustable font size.
- Installable as an app and usable offline (service worker).
- IPA with input in X-SAMPA.

All mappings are pragmatic transliterations. Many scripts have **not been reviewed by native speakers**; the notes in the program state the assumptions made.

### Quick start

Open the page over `https` or `localhost` (the service worker and app installation do not work over `file://`). Locally, for example:

```
python -m http.server 8000
```

Then open `http://localhost:8000/`.

### Build and test

Requires Node.js (a version with the built-in test runner, `node --test`).

```
node tools/build-engine.js          # build engine.js from src/
node tools/build-engine.js --check  # verify engine.js matches src/
npm test                            # run all tests
npm run golden                      # regenerate tests/golden.json
node tools/build-thai-dict.js --raw=<raw-data.jsonl.gz> --freq=<wordfreq.csv> --dump=<YYYY-MM-DD>   # build the Thai dictionary
```

The dictionary file `thai-paiboon-dict.json` is regenerated only when the raw data (kaikki.org) or the rules change; the script needs an up-to-date `engine.js` and the frequency file from Phupha. Edit the engine only in `src/`; `engine.js` is the generated file.

### Help pages (pilot)

Three scripts have help pages with a conversion table and notes. They are generated from the source code (`node tools/build-help.js`, verify with `--check`). The notes are available in German only.

| Script | Deutsch | English |
|---|---|---|
| Hausa Ajami | [Seite](docs/help/de/afrika/hausa-ajami.md) | [page](docs/help/en/afrika/hausa-ajami.md) |
| Mende Kikakui | [Seite](docs/help/de/afrika/mende.md) | [page](docs/help/en/afrika/mende.md) |
| Lepcha | [Seite](docs/help/de/suedasien/lepcha.md) | [page](docs/help/en/suedasien/lepcha.md) |

### Project structure

```
index.html, style.css, script.js, core.js, worker.js, engine.js
manifest.webmanifest, sw.js, .htaccess, icons/
thai-paiboon-dict.json, LICENSE-thai-paiboon-dict.md   Thai dictionary (Paiboon), separate licence (CC BY-SA 4.0)
src/        engine source files, numbered by writing system
tests/      tests and tests/golden.json (output of all scripts)
tools/      build and helper scripts
previous-versions/   archive of the states up to v70 (no longer maintained)
```

### Adding a script

1. Create a new file in `src/` (the number sets the order) with `SCHEMES.<id> = { ... }`.
2. Register the id in a region (`src/34-regions.js` or via `REGIONS.find(...).ids.push`) and in a script group.
3. Add examples (`EXAMPLES`, exactly three) and notes (`NOTES`).
4. Write a test in `tests/`.
5. Run `node tools/build-engine.js`, `npm run golden`, `npm test`.
6. Check in the browser; unregister the service worker and clear site data first.

### Versions and releases

Versions follow MAJOR.MINOR.PATCH (for example `1.0.0`) and appear as a Git tag (`v1.0.0`) and a GitHub release. File names do not contain a version number. Changes are listed in `CHANGES.md`.

Checklist before each release:

1. Raise `version` in `package.json`.
2. Set `VERSION` in `sw.js` to the same number (forces browsers to reload the files).
3. Add an entry to `CHANGES.md`.
4. Run `node tools/build-engine.js --check` and `npm test`.
5. Pull request, merge, then tag and release.

### Rights and licence

The code is released under the [MIT License](LICENSE). The Thai dictionary (`thai-paiboon-dict.json`) is a separate file under [CC BY-SA 4.0](LICENSE-thai-paiboon-dict.md). Notes on fonts (Noto, SIL Open Font License), example texts and the dictionary are in [NOTICE.md](NOTICE.md). Open items: [TODO.md](TODO.md).
