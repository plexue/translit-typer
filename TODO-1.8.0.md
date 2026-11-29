# Arbeitsstand Version 1.8.0

Diese Datei sammelt Vorhaben und Anweisungen für die gerade entstehende Version. Sie wird nach jeder Runde beantworteter Fragen aktualisiert und vor dem Build mit `TODO.md` verglichen. `TODO.md` bleibt die Gesamtliste, hier steht die Detailfassung. Annahme, noch nicht bestätigt: Nach dem Release wird die Datei gelöscht, ihr Inhalt steht dann in `CHANGES.md`.

Stand: 29.11.2026 (Querschnittsfragen entschieden, Fragen je Schrift offen).

## Umfang

- 11 Schriften: Swahili Ajami, Berber (Tashelhit), Uigurisch (arabisch), Kasachisch (China), Kaschmiri, Xiao'erjing, Alttürkisch (Orkhon), Batak (Toba), Todhri, Newa, Lepcha.
- Zurückgestellt nach 1.8.1: Kabyle, Fula Ajami, Tai Viet, Blackfoot, Kirgisisch (arabisch).
- Vier Pull Requests, ein Branch pro Gruppe (Namen nicht wie ein Tag). Gruppen: 1 Grundlagen, 2 arabische Schriften, 3 Brahmi-Schriften (Newa, Lepcha, Batak), 4 sonstige Schriften (Alttürkisch, Todhri) mit Abschluss.
- `VERSION` in `sw.js` und `package.json` bleiben bis zum letzten PR bei 1.7.0. Zwischenstände mit Strg+Shift+R oder im privaten Fenster testen.
- Vor dem Merge jedes PR: `git status --short` sauber, `npm run check`, `npm test`.

## Beschlossen: Querschnitt

Kürzel, Region und Schriftgruppe (`REGIONS` in `src/34-regions.js`, `SCRIPTGROUPS` in `src/35-scriptgroups.js`; `npm test` prüft die Vollständigkeit):

| Schrift | Kürzel | Region | Schriftgruppe |
|---|---|---|---|
| Uigurisch (arabisch) | `ugar` | Zentralasien | Arabische Schrift |
| Kasachisch (China) | `kkar` | Zentralasien | Arabische Schrift |
| Kaschmiri | `ks` | Südasien | Arabische Schrift |
| Swahili Ajami | `sw` | Afrika | Arabische Schrift |
| Berber (Tashelhit) | `shi` | Afrika | Arabische Schrift |
| Xiao'erjing | `xej` | Ostasien | Arabische Schrift |
| Alttürkisch (Orkhon) | `otk` | Zentralasien | Runen und Ogham |
| Newa | `new` | Südasien | Indische Schriften (Brahmi) |
| Lepcha | `lep` | Südasien | Indische Schriften (Brahmi) |
| Batak (Toba) | `bbc` | Südostasien | Indonesische Schriften |
| Todhri | `todr` | Historisches Europa | Weitere Schriften |

Belegt und zu meiden: `ug`, `kk`, `tod`, `ota`.

Steuerzeichen:

- `\` unterdrückt eine automatische Regel (Hamza bei Uigurisch, Wortmarke bei Kasachisch). Das ist die bestehende Rolle von `\` als Trenner.
- `~` erzwingt die nicht automatische Form (weiche Wortmarke bei Kasachisch, weiche Konsonantenform bei Alttürkisch, Endkonsonant in der Wortmitte bei Lepcha). Vor dem Bauen prüfen, dass `~` in keinem Schema belegt ist. `^` wurde wegen der Tottaste der deutschen Tastatur nicht gewählt.

Hinweise (`src/39p-notes-short.js` oder neue Datei):

- Ziel höchstens 450 Zeichen; bei Xiao'erjing, Kasachisch und Alttürkisch bis zur Testgrenze von 700 (`tests/notes-short.test.js`). Die Grenze selbst bleibt.
- Inhalt in dieser Reihenfolge: Eingabebesonderheiten (Automatik, `\`, `~`, Großbuchstaben bei Emphatischen, Schalter), bekannte Einschränkungen, zuletzt „Nicht von Muttersprachlern geprüft.“
- Nicht in den Hinweis: Quellen (gehören in `CHANGES.md` und `NOTICE.md`), Geschichte der Schrift und alles, was die Zeichentabelle schon zeigt.

Varianten-Schalter:

- Auswahlliste statt Checkbox; Titel und Optionen liefert das Schema, der Schalter erscheint nur bei Schriften mit Varianten. Die Wahl wird wie beim Vokalzeichen-Schalter gespeichert, falls dieser speichert (prüfen).
- Xiao'erjing: Titel „Schreibung von q und j“, Optionen „Moschee-System (Standard)“ und „Linxia“.
- Anbindung über `opts` in `convert(text, opts)` (laut `src/47-interface.js` für Optionen reserviert).

Sonderzeichen-Tasten: gibt es in der Oberfläche nicht, kein Arbeitspunkt.

## Beschlossen: Grundlagen (Gruppe 1)

- Allgemeiner Mechanismus für Varianten-Schalter neben `vowels` (Oberfläche, Speicherung, Tests). Erster Nutzer ist Xiao'erjing (q und j).
- Beispiele: `src/50a-examples-merged.js` führt `EXAMPLES[id]` pro Schrift zu einem Eintrag mit Zeilenumbrüchen zusammen (Übergangslösung). Quelldateien bleiben unberührt, der Markdown-Modus behält sein Beispiel. Der Hinweis zu drei Beispielen in `index.html` wird angepasst.
- Schriftwechsel: Beispiel nur laden, wenn das Eingabefeld leer ist oder genau das Beispiel der vorherigen Schrift enthält. Beim Seitenstart wird nichts geladen. Der Markdown-Modus bleibt beim Wechsel unverändert.
- Tests: je neue Schrift 5 bis 10 feste Fälle (auch für Sonderregeln) und eine Prüfung, dass bestehende Einträge in `tests/golden.json` unverändert bleiben. `tests/schemes.test.js` und `tests/ui-smoke.test.js` auf die Annahme „drei Beispiele“ prüfen. `tests/vowels.test.js` mitpflegen.

## Beschlossen: arabische Schriften (Gruppe 2)

- Emphatische Konsonanten per Großbuchstaben `S T D Z H` nur bei Berber, Kaschmiri und Swahili Ajami; nicht bei Uigurisch, Kasachisch, Xiao'erjing.
- Berber: Basis ist das Persisch-Schema (Backtick für ع, `\` als Trenner) plus Berber-Zusätze; berberische Sonderzeichen werden zusätzlich akzeptiert.
- Swahili Ajami: `e` und `o` über den vorhandenen Vokalzeichen-Schalter (Standard an).
- Uigurisch: Eingabe in ULY. Hamza automatisch, mit `\` unterdrückbar.
- Kasachisch (China): Wortmarke für weiche Wörter automatisch, mit `\` unterdrückbar und mit `~` erzwingbar. ASCII mit Digraphen als Standard, offizielle Akzentzeichen zusätzlich akzeptiert.
- Kaschmiri: Vokalzeichen immer gesetzt, kein Schalter.
- Xiao'erjing: nur Moschee-System; Pinyin als Eingabe, Tonzahlen und Tonzeichen werden akzeptiert und weggelassen; arabische und persische Wörter in `[...]` (Inhalt im Arabisch-Schema) oder mit `@` vor einem einzelnen Wort; Schalter für q und j (Linxia). Das Alltags-System wartet auf eine belegte Quelle (siehe `TODO.md`).
- Schrift: nur Noto Sans Arabic; Lücken stehen als Einschränkung im Hinweis. Prüfung der Zeichenabdeckung später (siehe `TODO.md`).

## Beschlossen: Brahmi-Schriften (Gruppe 3)

- Newa: Eingabe nach der Konvention der vorhandenen indischen Schriften (vorher im Repository prüfen). Noto Sans Newa.
- Lepcha: Endkonsonanten automatisch am Wortende, in der Wortmitte mit `~`. Noto Sans Lepcha.
- Batak: Eingabe auf Basis von Toba; weitere Dialekte später. Noto Sans Batak.

## Beschlossen: sonstige Schriften (Gruppe 4)

- Alttürkisch: Konsonantenform (hart oder weich) automatisch aus den Vokalen des Wortes; Wörter ohne Vokal bekommen die harte Form, `~` erzwingt die weiche. Leerzeichen werden zum Worttrenner (U+205A). Noto Sans Old Turkic.
- Todhri: alle Zeichen des Unicode-Blocks (U+105C0 bis U+105FF) aus dem Unicode-Diagramm. Noto Serif Todhri.
- Schriftarten in `index.html` (Google-Fonts-Link), `style.css` und `NOTICE.md` eintragen: Newa, Lepcha, Batak, Old Turkic, Todhri.

## Vor dem Bauen im Code prüfen

- [ ] Kürzel gegen alle Einträge in `SCHEMES` prüfen (nicht nur `REGIONS` und `SCRIPTGROUPS`).
- [ ] `~` ist in keinem Schema und in keiner Tastenregel belegt.
- [ ] Vokalzeichen-Schalter: Beschriftung und Speicherung in `script.js` nachlesen.
- [ ] Welche Schemata/Konverter-Typen (`CONVERTERS` in `src/47-interface.js`) die neuen Schriften nutzen: bestehender Typ (`perso`, `abugida`, …) oder neuer.

## Offen: Entscheidung ausstehend (je Schrift, erst Quellen prüfen)

- [ ] Swahili Ajami: Buchstaben für p, ch, g, ng', ny, v; Vorgenasale; genaue Darstellung von e und o; ob das Persisch-Schema die Basis ist.
- [ ] Berber: Eingabe für ݣ und ڞ; Liste der akzeptierten Sonderzeichen.
- [ ] Uigurisch: genaue Hamza-Regel; Trennung von ng und n+g; e, é, ä.
- [ ] Kasachisch: Х als ح oder خ; Eingabe für й und и; Liste der Digraphen und Akzentzeichen; Regel für gemischte Wörter.
- [ ] Kaschmiri: Basis-Schema; Zeichen für die Kaschmiri-Vokale; Zeichentabelle.
- [ ] Xiao'erjing: Quelle der Pinyin-Tabelle; Linxia-Variante; Eingabe für ü; Vokalzeichen in `[...]`.
- [ ] Newa: Zeichentabelle, Ziffern, Satzzeichen, Virama-Ligaturen.
- [ ] Lepcha: Zeichentabelle, Endkonsonanten, ya und ra, Ziffern.
- [ ] Batak: Toba-Tabelle, Vokalzeichen, Pangolat, Ziffern und Satzzeichen.
- [ ] Alttürkisch: Zeichentabelle, Schreibrichtung (an Unicode prüfen), Zahlzeichen.
- [ ] Todhri: Zuordnung der 52 Zeichen; Vorgenasalte automatisch?; seltene Ligaturen mit `+`.

## Anweisungen für den Build

1. Eigenen Branch anlegen, Name nicht wie ein Tag.
2. Änderungen in `src/`, nicht in `engine.js`; danach `npm run build`.
3. Große Dateien (`script.js`, `engine.js`, `CHANGES.md`, `index.html`, `style.css`) nur mit gezielten Änderungen vom Nutzer lokal; neue Dateien in `src/` kann der Assistent komplett anlegen, vorher prüfen, ob der Name existiert.
4. Tests schreiben oder anpassen; `npm run check` und `npm test`. `tests/golden.json` nur mit `npm run golden` neu erzeugen, danach `git diff --numstat` (keine gelöschten Zeilen).
5. Oberfläche im Browser testen (Strg+Shift+R, bei Cache-Problemen Service Worker abmelden oder privates Fenster).
6. Vor jedem Commit `git status --short`, gezielt `git add` mit Dateinamen, committen, pushen.
7. Nach dem letzten PR: Version in `package.json` und `sw.js`, Eintrag ganz oben in `CHANGES.md` (Neu, Beispiel, Geändert, Testzahl, Hinweis zu `golden.json`), Texte in `README.md`, `index.html`, `src/`, Quellen und Schriftarten in `NOTICE.md`.
8. Release-Ablauf wie in den Projektanweisungen; GitHub-Releases bleiben bis 2.0.0 ausgesetzt (Tag `v1.8.0` entscheidet der Nutzer).

## Vergleich vor dem Build

- [ ] Diese Datei gegen den Abschnitt „Plan Version 1.8.0“ in `TODO.md` abgleichen; Abweichungen klären.
- [ ] Korrektur in `TODO.md`: Der Punkt „Auswahlmenü: zusätzlich nach Schriftfamilie gruppieren“ ist überholt, die Ansicht nach Schriftsystem besteht bereits (`SCRIPTGROUPS`). Punkt streichen. Ebenso den Punkt „Sonderzeichen-Tasten“, falls er dort steht.
- [ ] Alle Punkte unter „Offen“ sind entschieden oder als Annahme gekennzeichnet.
- [ ] Alle als „nicht muttersprachlich geprüft“ zu kennzeichnenden Zuordnungen sind in den Hinweisen vermerkt.
