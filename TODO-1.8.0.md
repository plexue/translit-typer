# Arbeitsstand Version 1.8.0

Diese Datei sammelt Vorhaben und Anweisungen für die gerade entstehende Version. Sie wird nach jeder Runde beantworteter Fragen aktualisiert und vor dem Build mit `TODO.md` verglichen. `TODO.md` bleibt die Gesamtliste, hier steht die Detailfassung. Annahme, noch nicht bestätigt: Nach dem Release wird die Datei gelöscht, ihr Inhalt steht dann in `CHANGES.md`.

Stand: 29.11.2026.

## Umfang

- 11 Schriften: Swahili Ajami, Berber (Tashelhit), Uigurisch (arabisch), Kasachisch (China), Kaschmiri, Xiao'erjing, Alttürkisch (Orkhon), Batak (Toba), Todhri, Newa, Lepcha.
- Zurückgestellt nach 1.8.1: Kabyle, Fula Ajami, Tai Viet, Blackfoot, Kirgisisch (arabisch).
- Vier Pull Requests, ein Branch pro Gruppe (Namen nicht wie ein Tag). Gruppen: 1 Grundlagen, 2 arabische Schriften, 3 Brahmi-Schriften (Newa, Lepcha, Batak), 4 sonstige Schriften (Alttürkisch, Todhri) mit Abschluss.
- `VERSION` in `sw.js` und `package.json` bleiben bis zum letzten PR bei 1.7.0. Zwischenstände mit Strg+Shift+R oder im privaten Fenster testen.
- Vor dem Merge jedes PR: `git status --short` sauber, `npm run check`, `npm test`.

## Beschlossen: Grundlagen (Gruppe 1)

- Allgemeiner Mechanismus für Varianten-Schalter neben `vowels` (Oberfläche, Speicherung, Tests). Erster Nutzer ist Xiao'erjing (q und j).
- Beispiele: `src/50a-examples-merged.js` führt `EXAMPLES[id]` pro Schrift zu einem Eintrag mit Zeilenumbrüchen zusammen (Übergangslösung). Quelldateien bleiben unberührt, der Markdown-Modus behält sein Beispiel. Der Hinweis zu drei Beispielen in `index.html` wird angepasst.
- Schriftwechsel: Beispiel nur laden, wenn das Eingabefeld leer ist oder genau das Beispiel der vorherigen Schrift enthält. Beim Seitenstart wird nichts geladen. Der Markdown-Modus bleibt beim Wechsel unverändert.
- Tests: je neue Schrift 5 bis 10 feste Fälle (auch für Sonderregeln) und eine Prüfung, dass bestehende Einträge in `tests/golden.json` unverändert bleiben. `tests/schemes.test.js` und `tests/ui-smoke.test.js` auf die Annahme „drei Beispiele“ prüfen. `tests/vowels.test.js` mitpflegen.
- Neue Schriften erscheinen in beiden Listen: `REGIONS` (`src/34-regions.js`) und `SCRIPTGROUPS` (`src/35-scriptgroups.js`). Jede bekommt eine bestehende Region und Gruppe.

## Beschlossen: arabische Schriften (Gruppe 2)

- Emphatische Konsonanten per Großbuchstaben `S T D Z H` nur bei Berber, Kaschmiri und Swahili Ajami; nicht bei Uigurisch, Kasachisch, Xiao'erjing.
- Berber: Basis ist das Persisch-Schema (Backtick für ع, `\` als Trenner) plus Berber-Zusätze; berberische Sonderzeichen werden zusätzlich akzeptiert.
- Swahili Ajami: `e` und `o` über den vorhandenen Vokalzeichen-Schalter (Standard an).
- Uigurisch: Eingabe in ULY. Hamza automatisch, unterdrückbar.
- Kasachisch (China): Wortmarke für weiche Wörter automatisch, unterdrückbar und von Hand erzwingbar. ASCII mit Digraphen als Standard, offizielle Akzentzeichen zusätzlich akzeptiert.
- Kaschmiri: Vokalzeichen immer gesetzt, kein Schalter.
- Xiao'erjing: nur Moschee-System; Pinyin als Eingabe, Tonzahlen und Tonzeichen werden akzeptiert und weggelassen; arabische und persische Wörter in `[...]` (Inhalt im Arabisch-Schema) oder mit `@` vor einem einzelnen Wort; Schalter für q und j (Linxia). Das Alltags-System wartet auf eine belegte Quelle (siehe `TODO.md`).
- Schrift: nur Noto Sans Arabic; Lücken stehen als Einschränkung im Hinweis. Prüfung der Zeichenabdeckung später (siehe `TODO.md`).

## Beschlossen: Brahmi-Schriften (Gruppe 3)

- Newa: Eingabe nach der Konvention der vorhandenen indischen Schriften (vorher im Repository prüfen). Noto Sans Newa.
- Lepcha: Endkonsonanten automatisch am Wortende, in der Wortmitte mit einem Zeichen. Noto Sans Lepcha.
- Batak: Eingabe auf Basis von Toba; weitere Dialekte später. Noto Sans Batak.

## Beschlossen: sonstige Schriften (Gruppe 4)

- Alttürkisch: Konsonantenform (hart oder weich) automatisch aus den Vokalen des Wortes; Wörter ohne Vokal bekommen die harte Form, ein Zeichen erzwingt die weiche. Leerzeichen werden zum Worttrenner (U+205A). Noto Sans Old Turkic.
- Todhri: alle Zeichen des Unicode-Blocks (U+105C0 bis U+105FF) aus dem Unicode-Diagramm. Noto Serif Todhri.
- Schriftarten in `index.html` (Google-Fonts-Link), `style.css` und `NOTICE.md` eintragen: Newa, Lepcha, Batak, Old Turkic, Todhri.

## Offen: Entscheidung ausstehend

Querschnitt

- [ ] Kürzel der 11 Schriften. Vorschlag: `ugar`, `kkar`, `ks`, `sw`, `shi`, `xej`, `otk`, `new`, `lep`, `bbc`, `todr`. Belegt und zu meiden: `ug`, `kk`, `tod`, `ota`. Kollisionen vor dem Bauen in `SCHEMES` prüfen.
- [ ] Region und Schriftgruppe je Schrift (`REGIONS` und `SCRIPTGROUPS`).
- [ ] Zeichen zum Unterdrücken und Erzwingen (Hamza, Wortmarke, weiche Form, Endkonsonant in der Wortmitte); ein einheitliches Muster wählen.
- [ ] Länge der Hinweise (Obergrenze 700 Zeichen in `tests/notes-short.test.js`) und was in die Schemaübersicht kommt.
- [ ] Beschriftung des Varianten-Schalters in der Oberfläche.
- [ ] Sonderzeichen-Tasten über der Eingabe je Schrift.

Je Schrift (erst Quellen prüfen, dann entscheiden)

- [ ] Swahili Ajami: Buchstaben für p, ch, g, ng', ny, v; Vorgenasale; genaue Darstellung von e und o; ob das Persisch-Schema die Basis ist.
- [ ] Berber: Eingabe für ݣ und ڞ; Liste der akzeptierten Sonderzeichen.
- [ ] Uigurisch: genaue Hamza-Regel; Trennung von ng und n+g; e, é, ä.
- [ ] Kasachisch: Х als ح oder خ; Eingabe für й und и; Liste der Digraphen und Akzentzeichen; Regel für gemischte Wörter.
- [ ] Kaschmiri: Basis-Schema; Zeichen für die Kaschmiri-Vokale; Zeichentabelle.
- [ ] Xiao'erjing: Quelle der Pinyin-Tabelle; Linxia-Variante; Eingabe für ü; Vokalzeichen in `[...]`.
- [ ] Newa: Zeichentabelle, Ziffern, Satzzeichen, Virama-Ligaturen.
- [ ] Lepcha: Zeichentabelle, Endkonsonanten, ya und ra, Ziffern, Zeichen für Endkonsonant in der Wortmitte.
- [ ] Batak: Toba-Tabelle, Vokalzeichen, Pangolat, Ziffern und Satzzeichen.
- [ ] Alttürkisch: Zeichentabelle, Schreibrichtung (an Unicode prüfen), Zahlzeichen, Zeichen für die weiche Form.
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
- [ ] Korrektur in `TODO.md`: Der Punkt „Auswahlmenü: zusätzlich nach Schriftfamilie gruppieren“ ist überholt, die Ansicht nach Schriftsystem besteht bereits (`SCRIPTGROUPS`). Punkt streichen.
- [ ] Alle Punkte unter „Offen“ sind entschieden oder als Annahme gekennzeichnet.
- [ ] Alle als „nicht muttersprachlich geprüft“ zu kennzeichnenden Zuordnungen sind in den Hinweisen vermerkt.
