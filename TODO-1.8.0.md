# Arbeitsstand Version 1.8.0

Diese Datei sammelt Vorhaben und Anweisungen für die gerade entstehende Version. Sie wird nach jeder Runde beantworteter Fragen aktualisiert und vor dem Build mit `TODO.md` verglichen. `TODO.md` bleibt die Gesamtliste, hier steht die Detailfassung. Annahme, noch nicht bestätigt: Nach dem Release wird die Datei gelöscht, ihr Inhalt steht dann in `CHANGES.md`.

Stand: 29.11.2026 (Querschnitt sowie Kasachisch, Uigurisch, Xiao'erjing, Swahili Ajami und Berber entschieden; Kaschmiri und Gruppen 3 und 4 offen).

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

- `\` unterdrückt eine automatische Regel (Hamza bei Uigurisch, Wortmarke bei Kasachisch) und trennt Buchstaben, die sonst zusammengezogen würden. Das ist die bestehende Rolle von `\` als Trenner.
- `~` erzwingt die nicht automatische Form (weiche Wortmarke bei Kasachisch, weiche Konsonantenform bei Alttürkisch, Endkonsonant in der Wortmitte bei Lepcha, alveolares ٹ ڈ bei Swahili). Vor dem Bauen prüfen, dass `~` in keinem Schema belegt ist. `^` wurde wegen der Tottaste der deutschen Tastatur nicht gewählt.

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

Allgemein: Schrift nur Noto Sans Arabic; Lücken stehen als Einschränkung im Hinweis, die Prüfung der Zeichenabdeckung steht in `TODO.md`. Emphatische Großbuchstaben `S T D Z H` (ص ط ض ظ ح) gelten nur bei Berber, Kaschmiri und Swahili Ajami; bei Kasachisch gilt nur `H`.

### Kasachisch, China (`kkar`)

Quellen: Library of Congress (Kazakh in Arabic Script, 2012), Wikipedia (Kazakh alphabets), fsymbols. Nicht von Muttersprachlern geprüft.

Eingabe (ASCII; Akzentzeichen siehe unten):

| Eingabe | Buchstabe | Eingabe | Buchstabe |
|---|---|---|---|
| `a` | ا | `r` | ر |
| `ae` | ا mit Marke | `s` | س |
| `b` | ب | `t` | ت |
| `v` | ۆ | `w` | ۋ |
| `g` | گ | `u` | ۇ |
| `gh` | ع | `ue` | ۇ mit Marke |
| `d` | د | `f` | ف |
| `e` | ە | `x` | خ |
| `zh` | ج | `h` | ھ |
| `z` | ز | `H` | ح |
| `iy` | ي | `ch` | چ |
| `k` | ك | `sh` | ش |
| `q` | ق | `y` | ى |
| `l` | ل | `i` | ى mit Marke |
| `m` | م | `iyw` | يۋ (ю) |
| `n` | ن | `iya` | يا (я) |
| `ng` | ڭ | `o` | و |
| `p` | پ | `oe` | و mit Marke |

- Х = خ auf `x`, Һ = ھ auf `h`, ح auf `H`. Quellenlage: Die LoC und die Wikipedia-Tabelle zum Alphabet schreiben Х mit ح, der Wikipedia-Artikel zur Sprache mit خ; im Hinweis als abweichende Quelle nennen.
- е = ە (die LoC schreibt ه; ە gewählt, weil die Weichwort-Regel daran hängt).
- Wortmarke ٴ (U+0674) steht getrennt vor dem ersten Buchstaben (nie die zusammengesetzten Formen ٵ ٶ ٷ ٸ). Automatik: Marke, wenn das Wort mindestens einen vorderen Vokal (`ae`, `oe`, `ue`, `i`) und keinen hinteren (`a`, `o`, `u`, `y`) und keinen hinteren Konsonanten (`q`, `gh`) enthält; neutral sind `e`, `iy`, `w`. Enthält das Wort schon ە, ك oder گ, bekommt es keine Marke. `\` unterdrückt, `~` erzwingt.
- Lehnwörter: щ = `shsh` (شش, belegt); ц = `ts`, ё = `iyo`, э = `e` sind abgeleitet und nicht belegt (im Hinweis so kennzeichnen). `'` steht für ъ und ь und wird weggelassen.
- Akzentzeichen (Vorschlag, nicht ausdrücklich bestätigt): ä = `ae`, ö = `oe`, ü = `ue`, ğ = `gh`, ñ = `ng`, ş = `sh`, ç = `ch`. ı wird nicht akzeptiert (in Wikipedia-Tabellen für і und nicht für ы), es bleibt unverändert.
- Wo ein Digraph aus zwei Einzelbuchstaben bestehen soll, trennt `\` (zum Beispiel `n\g`).

### Uigurisch (`ugar`)

Quellen: r12a (Uighur orthography notes), Wikipedia (Uyghur Latin alphabet), kenjisoft, elipbe.com. Nicht von Muttersprachlern geprüft.

- Eingabe in ULY: `ch gh ng sh zh`, `q` ق, `x` خ, `j` ج, `y` ي, `h` ھ, `w` ۋ; acht Vokalbuchstaben ا ە ې ى و ۇ ۆ ۈ, jeder ausgeschrieben.
- Hamza ئ automatisch am Wortanfang und nach einem Vokal; `\` unterdrückt sie.
- `'` ist (wie in ULY) Trenner (`n'g`) und wird sonst weggelassen; `\` trennt ebenfalls.
- é und ë ergeben ې; ASCII wie bei Kasachisch: `ee` für é, `oe` für ö, `ue` für ü. ä gibt es in ULY nicht und wird nicht aufgenommen.

### Xiao'erjing (`xej`)

Quelle: Wikipedia (Xiao'erjing, vollständige Pinyin-Silbentabelle nach Sobieroj 2019), sinoarabica. Nicht von Muttersprachlern geprüft.

- Grundlage ist die Silbentabelle (Moschee-System). Linxia-Variante über den Schalter: j mit د statt ڭ (ݣ), q mit ٿ statt ک.
- Das Programm zerlegt ein Pinyin-Wort selbst in Silben (längste Übereinstimmung zuerst); `'` oder `-` trennt von Hand (xi'an). Zwischen den Silben eines Wortes steht ZWNJ (U+200C).
- Silben, die nicht in der Tabelle stehen (zum Beispiel ei, eng), bleiben als lateinischer Text stehen; der Hinweis nennt das.
- `v` und `ü` gelten beide für ü; Tonzahlen (ma3) und Tonzeichen (mǎ) werden angenommen und weggelassen.
- Arabische und persische Wörter in `[...]` (Inhalt im Arabisch-Schema) oder mit `@` vor einem einzelnen Wort. Alltags-System wartet auf eine belegte Quelle (siehe `TODO.md`).

### Swahili Ajami (`sw`)

Quelle: Wikipedia (Swahili Ajami, Rechtschreibung von Yahya Ali Omar, Mombasa 1997). Es gibt keine einheitliche Norm; nicht von Muttersprachlern geprüft.

- Umfang Variante B: nur Diakritika (e und o mit ◌ٖ U+0656 und ◌ٗ U+0657, über den Vokalzeichen-Schalter, Standard an) und Hamza am Wortanfang und nach Vokalen; keine Betonungsträger.
- Konsonanten: p پ, v ڤ, ch چ, g ڠ, gh غ, sh ش, th ث, dh ذ, kh خ, ng' ن۝, ny نْي.
- t und d sind dental ت د; `t~` und `d~` ergeben alveolar ٹ ڈ. `T` und `D` bleiben emphatisch ط ض.
- Vorgenasale: mb, nd, ng, nj → نْ plus Konsonant (Klasse 9); silbisches m der Klasse 1 als `m\b` → مْب.
- Aspirierte Konsonanten über `'` danach (`p'`, `t'`, `k'`, `ch'`).

### Berber, Tashelhit (`shi`)

Quellen: Wikipedia (Berber Arabic alphabet), Saadouni 2019. Nicht von Muttersprachlern geprüft.

- Basis ist das Persisch-Schema (`src/29-perso-arabic.js`), aber mit arabischem ك und ي statt ک und ی.
- `g` → ݣ; `Z` und `ẓ` → ڞ; normales ظ (U+0638) über `Z~` (Vorschlag, nicht ausdrücklich bestätigt, aber ظ muss erreichbar sein).
- Sonderzeichen werden akzeptiert: ɣ und γ → غ, ɛ und ε → ع, c und š → ش, ž → ژ, ṛ → ر. Das Backtick für ع bleibt. Die Punktzeichen ṣ ṭ ḍ ḥ und die Großbuchstaben `S T D H` ergeben ص ط ض ح.
- Vokale: `a` → ا am Anfang und Ende, in der Mitte nichts; `i` → اي, ي, ي (Anfang, Mitte, Ende); `u` → او, و, و; `aa` → ا überall. Kein Vokalzeichen-Schalter.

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
- [ ] Welche Konverter-Typen (`CONVERTERS` in `src/47-interface.js`) die neuen Schriften nutzen: bestehender Typ (`perso`, `abugida`, …) oder neuer. Berber kann `perso` mit eigener Tabelle nutzen; im Persisch-Schema ist `'` das Hamza (ء), das kollidiert mit `'` als Aspirations- und Trennzeichen bei Swahili, Uigurisch und Kasachisch.

## Offen: Entscheidung ausstehend

- [ ] Swahili Ajami: Basis Persisch-Schema oder eigene Tabelle (wegen `'`); Zuordnung der übrigen Buchstaben (Tabelle aus der Quelle gegen Wikipedia prüfen); Hamza-Regeln im Detail.
- [ ] Kasachisch: Akzentzeichen bestätigen (siehe oben).
- [ ] Berber: `Z~` für ظ bestätigen.
- [ ] Xiao'erjing: Linxia-Abweichungen außerhalb von j und q (nur falls Quelle vorliegt); Anzahl der Silben und Vollständigkeit der Tabelle bei der Umsetzung prüfen.
- [ ] Kaschmiri: Basis-Schema; Zeichen für die Kaschmiri-Vokale; Zeichentabelle.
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
- [ ] Neuer Punkt in `TODO.md` (bis 2.5.0): Lehnwörter, allgemein (fremdschriftige Wörter im Text für alle Schriften) und speziell Arabisch, Persisch und Russisch bei Kasachisch und Xiao'erjing.
- [ ] Alle Punkte unter „Offen“ sind entschieden oder als Annahme gekennzeichnet.
- [ ] Alle als „nicht muttersprachlich geprüft“ zu kennzeichnenden Zuordnungen sind in den Hinweisen vermerkt.
