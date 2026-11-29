# Arbeitsstand Version 1.8.0

Diese Datei sammelt Vorhaben und Anweisungen für die gerade entstehende Version. Sie wird nach jeder Runde beantworteter Fragen aktualisiert und vor dem Build mit `TODO.md` verglichen. `TODO.md` bleibt die Gesamtliste, hier steht die Detailfassung. Annahme, noch nicht bestätigt: Nach dem Release wird die Datei gelöscht, ihr Inhalt steht dann in `CHANGES.md`.

Stand: 29.11.2026 (alle elf Schriften entschieden; Gruppe 1 gebaut und getestet, Pull Request offen; Tabellen und Beispiele liegen unter `docs/entscheidungen-1.8.0/`; offen sind nur die Prüfungen unter „Vor dem Bauen im Code prüfen“).

## Umfang

- 11 Schriften: Swahili Ajami, Berber (Tashelhit), Uigurisch (arabisch), Kasachisch (China), Kaschmiri, Xiao'erjing, Alttürkisch (Orkhon), Batak (Toba), Todhri, Newa, Lepcha.
- Zurückgestellt nach 1.8.1: Kabyle, Fula Ajami, Tai Viet, Blackfoot, Kirgisisch (arabisch).
- Vier Pull Requests, ein Branch pro Gruppe: `feature/grundlagen-1-8-0`, `feature/arabisch-1-8-0`, `feature/brahmi-1-8-0`, `feature/sonstige-1-8-0` (keiner heißt wie ein Tag). Gruppen: 1 Grundlagen, 2 arabische Schriften, 3 Brahmi-Schriften (Newa, Lepcha, Batak), 4 sonstige Schriften (Alttürkisch, Todhri) mit Abschluss. Reihenfolge 1 bis 4, jeweils erst nach bestandenem Test und Merge der vorigen Gruppe.
- `VERSION` in `sw.js` und `package.json` bleiben bis zum letzten PR bei 1.7.0. Zwischenstände mit Strg+Shift+R oder im privaten Fenster testen.
- Vor dem Merge jedes PR: `git status --short` sauber, `npm run check`, `npm test`.
- Entscheidungsdateien: `docs/entscheidungen-1.8.0/` (`kaschmiri.md`, `xiaoerjing.md`, `beispiele.md`; weitere je Schrift beim Bauen). Regel: Jede Tabelle, die zur Entscheidung vorgelegt wird, steht vorher in der Datei der jeweiligen Schrift; diese Datei verweist nur darauf.
- Arbeitsteilung (29.11.2026 bestätigt): Der Assistent schreibt neue Dateien in `src/` und neue Testdateien auf den jeweiligen Branch (je nach Bestätigung). Er kann Code und Tests nicht ausführen. Der Nutzer holt den Branch, führt `npm run build`, `npm run check` und `npm test` aus und meldet Fehlermeldungen. Änderungen an `script.js`, `index.html`, `style.css` und `CHANGES.md` gibt es als gezielte Anweisungen (Suchtext, Einfügestelle) zum lokalen Einfügen. Lokale Befehle stehen immer in Codeblöcken.
- Zeichentabellen für Newa, Lepcha und Batak werden aus den Unicode-Namen und den r12a-Notes gebaut, unter `docs/entscheidungen-1.8.0/` abgelegt und beim Testen in der Schema-Übersicht geprüft; die Todhri-Vokale kommen aus dem Unicode-Antrag.
- Hinweistexte entwirft der Assistent ohne eigene Bestätigungsrunde in einer neuen Datei unter `src/`; Prüfung in der Oberfläche.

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

Belegt und zu meiden: `ug`, `kk`, `tod`, `ota`. Alle elf Kürzel der Tabelle sind frei (29.11.2026 gegen die gebaute `engine.js` geprüft: kein Eintrag in `SCHEMES`).

Steuerzeichen:

- `\` unterdrückt eine automatische Regel (Hamza bei Uigurisch, Wortmarke bei Kasachisch) und trennt Buchstaben, die sonst zusammengezogen würden. Das ist die bestehende Rolle von `\` als Trenner.
- `~` erzwingt die nicht automatische Form (weiche Wortmarke bei Kasachisch, weiche Konsonantenform bei Alttürkisch, Endkonsonant vor y und r bei Lepcha, alveolares ٹ ڈ bei Swahili, ظ bei Berber, ç und ë bei Todhri, Nasalierung bei Kaschmiri). Vor dem Bauen prüfen, dass `~` in keinem Schema belegt ist und sich die Bedeutungen nicht überschneiden. `^` wurde wegen der Tottaste der deutschen Tastatur nicht gewählt.

Hinweise (`src/39p-notes-short.js` oder neue Datei):

- Ziel höchstens 450 Zeichen; bei Xiao'erjing, Kasachisch und Alttürkisch bis zur Testgrenze von 700 (`tests/notes-short.test.js`). Die Grenze selbst bleibt.
- Inhalt in dieser Reihenfolge: Eingabebesonderheiten (Automatik, `\`, `~`, Großbuchstaben bei Emphatischen, Schalter), bekannte Einschränkungen, zuletzt „Nicht von Muttersprachlern geprüft.“
- Nicht in den Hinweis: Quellen (gehören in `CHANGES.md` und `NOTICE.md`), Geschichte der Schrift und alles, was die Zeichentabelle schon zeigt.

Varianten-Schalter (in Gruppe 1 gebaut, siehe dort):

- Auswahlliste statt Checkbox; Titel und Optionen liefert das Schema, der Schalter erscheint nur bei Schriften mit Varianten.
- Xiao'erjing: Titel „Schreibung von q und j“, Optionen „Moschee-System (Standard)“ und „Linxia“.
- Anbindung über `opts` in `convert(text, opts)`: Der Konverter liest `opts.variant`; fehlt der Schlüssel, gilt die Standardvariante.

Sonderzeichen-Tasten: gibt es in der Oberfläche nicht, kein Arbeitspunkt.

## Gruppe 1: Grundlagen (gebaut und getestet, Branch `feature/grundlagen-1-8-0`)

Stand 29.11.2026: Browsertest bestanden, 166 Tests grün, `tests/golden.json` unverändert. Commits: `e0f432f` (Assistent: Logik und Tests), `9f2017a` (Nutzer: Oberfläche).

- Varianten-Schalter: Ein Schema trägt `variantTitle` und `variants: [{ key, label }]`, der erste Eintrag ist der Standard. `pickVariant` und `convOptions` stehen in `src/47l-variants.js`. `convOptions` setzt `opts.variant` nur bei einer Nicht-Standard-Variante und `opts.vowels` nur bei `vocalize`. Die Wahl steht je Schrift unter `translit.variant.<id>` (der Vokalzeichen-Schalter speichert dagegen global unter `translit.vowels`). Oberfläche: `#variantOpt` mit `#variantSelect` unter dem Vokalzeichen-Block, `buildVariantOpt()` in `script.js`. Der Worker reicht `opts` unverändert durch. Erster Nutzer folgt mit Xiao'erjing in Gruppe 2; bis dahin zeigt keine Schrift den Schalter.
- Beispiele: `src/50a-examples-merged.js` legt `EXAMPLE_TEXTS[id]` an (die Beispiele einer Schrift, mit Zeilenumbruch verbunden). `EXAMPLES` bleibt unverändert und ist die Quelle für `golden.json`, `mdSample` (Markdown-Beispiel) und die Menü-Vorschau. Beispiele sind Zeichenketten; die Entwürfe für die elf neuen Schriften (`docs/entscheidungen-1.8.0/beispiele.md`) kommen als `EXAMPLES`-Einträge, `EXAMPLE_TEXTS` entsteht automatisch. Der Hinweistext zu drei Beispielen in `index.html` ist angepasst.
- Schriftwechsel: Das Sprachmenü (`choose` in `script.js`) lädt das Beispiel nur, wenn das Eingabefeld leer ist oder genau das Beispiel der vorherigen Schrift enthält. Sprach-Chip und der Knopf „Beispiel“ laden immer das Beispiel der Schrift. Beim Seitenstart wird nichts geladen. Der Markdown-Modus bleibt unverändert.
- Tests: `tests/variants.test.js` (fünf Tests: Auswahl, Optionen, Schriften ohne Varianten, `EXAMPLE_TEXTS`, Zeilenumbruch-Gleichheit über alle Schriften) und ein Test in `tests/ui-smoke.test.js` für den Schalter. `tests/schemes.test.js` und `tests/ui-smoke.test.js` hatten keine Annahme „drei Beispiele“. `tests/vowels.test.js` bleibt bis Gruppe 2 unverändert; dort muss die feste Liste der vokalisierbaren Schriften um `sw` erweitert werden, falls Swahili Ajami `vocalize` nutzt.
- Für den Changelog des letzten PR: `EXAMPLE_TEXTS` statt Zusammenführen von `EXAMPLES` (Begründung: `golden.json` prüft `EXAMPLES` index-weise); Beispiel ist nun ein mehrzeiliger Text je Schrift.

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
- Akzentzeichen (bestätigt): ä = `ae`, ö = `oe`, ü = `ue`, ğ = `gh`, ñ = `ng`, ş = `sh`, ç = `ch`. ı wird nicht akzeptiert (in Wikipedia-Tabellen für і und nicht für ы), es bleibt unverändert.
- Wo ein Digraph aus zwei Einzelbuchstaben bestehen soll, trennt `\` (zum Beispiel `n\g`).

### Uigurisch (`ugar`)

Quellen: r12a (Uighur orthography notes), Wikipedia (Uyghur Latin alphabet), kenjisoft, elipbe.com. Nicht von Muttersprachlern geprüft.

- Eingabe in ULY: `ch gh ng sh zh`, `q` ق, `x` خ, `j` ج, `y` ي, `h` ھ, `w` ۋ; acht Vokalbuchstaben ا ە ې ى و ۇ ۆ ۈ, jeder ausgeschrieben.
- Hamza ئ automatisch am Wortanfang und nach einem Vokal; `\` unterdrückt sie.
- `'` ist (wie in ULY) Trenner (`n'g`) und wird sonst weggelassen; `\` trennt ebenfalls.
- é und ë ergeben ې; ASCII wie bei Kasachisch: `ee` für é, `oe` für ö, `ue` für ü. ä gibt es in ULY nicht und wird nicht aufgenommen.

### Xiao'erjing (`xej`)

Quelle: Wikipedia (Xiao'erjing, vollständige Pinyin-Silbentabelle nach Sobieroj 2019), sinoarabica. Nicht von Muttersprachlern geprüft. Silbentabelle, Linxia-Regeln und Auffälligkeiten der Quelle: `docs/entscheidungen-1.8.0/xiaoerjing.md`.

- Grundlage ist die Silbentabelle (Moschee-System). Linxia-Variante über den Schalter: j mit د statt ڭ (ݣ), q mit ٿ statt ک.
- Das Programm zerlegt ein Pinyin-Wort selbst in Silben (längste Übereinstimmung zuerst); `'` oder `-` trennt von Hand (xi'an). Zwischen den Silben eines Wortes steht ZWNJ (U+200C).
- Silben, die nicht in der Tabelle stehen (zum Beispiel ei, eng), bleiben als lateinischer Text stehen; der Hinweis nennt das.
- `ceng` wird ڞ + Kasratan + Sukun (ڞٍْ, ohne ZWNJ), wie `cheng` und `deng` (Entscheidung 29.11.2026; die Quelle schreibt Sukun, ZWNJ, Kasratan).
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
- `g` → ڭ; `Z` und `ẓ` → ڞ; normales ظ (U+0638) über `Z~` (bestätigt).
- Sonderzeichen werden akzeptiert: ɣ und γ → غ, ɛ und ε → ع, c und š → ش, ž → ژ, ṛ → ر. Das Backtick für ع bleibt. Die Punktzeichen ṣ ṭ ḍ ḥ und die Großbuchstaben `S T D H` ergeben ص ط ض ح.
- Vokale: `a` → ا am Anfang und Ende, in der Mitte nichts; `i` → اي, ي, ي (Anfang, Mitte, Ende); `u` → او, و, و; `aa` → ا überall. Kein Vokalzeichen-Schalter.

### Kaschmiri (`ks`)

- Vokal- und Konsonantentabelle, Regeln und die Regel für `y` (vor Vokal Halbvokal ی, sonst Vokal ɨ) stehen bestätigt in `docs/entscheidungen-1.8.0/kaschmiri.md`.
- Vokalzeichen stehen immer, auch am Wortanfang; Palatalisierung mit `'`, Nasalierung mit `~`.
- Einschränkungen bei Jazm und Reihenfolge der Zeichen kommen in den Hinweis. Nicht von Muttersprachlern geprüft.

## Beschlossen: Brahmi-Schriften (Gruppe 3)

- Newa (Antwort „Passt“ auf Entscheidung 14, Annahme): Eingabe nach der Hindi-Konvention der vorhandenen indischen Schriften. Murmelkonsonanten `~Nh`, `~nh`, `nh`, `mh`, `rh`, `lh`. Nur der Prachalit-Block, keine Ranjana. Ziffern und Satzzeichen wie bei den bestehenden indischen Schemata. Noto Sans Newa.
- Lepcha: Konsonanten nach den Unicode-Namen (`k kl kh g gl ng c ch j ny t th d n p pl ph f b bl m ml ts tsh dz y r l h hl v s sh w`), Träger `a`, Vokale `aa i o oo u uu e`. Endkonsonanten setzt die Engine automatisch am Wortende und vor jedem Konsonanten außer y und r. Vor y und r entsteht standardmäßig die Basis mit Medial (`kya`, `kra`), `~` direkt nach dem Konsonanten macht ihn zum Endkonsonanten (`k~ra`). ng ergibt ᰴ ohne und ᰵ mit Vokal. Nicht enthalten: Ran-Zeichen und Nukta. Ziffern und Satzzeichen wie bei Newa. Noto Sans Lepcha.
- Batak (Toba): Neue Tabelle für den bestehenden `nusa`-Konverter (`src/22-nusantara.js`). `h` und `k` ergeben beide ᯂ. Vorgenasale `nd` und `mb` sind eigene Buchstaben. `ng` und `h` ohne folgenden Vokal werden zu ᯰ und ᯱ, alle anderen Konsonanten ohne Vokal bekommen Pangolat. Wie in der Region ist `e` das Pepet und `é` das e (`è` gilt als `é`, `ê` als `e`). Die Zuordnung der Vokalzeichen (e, Pakpak-e, ee) wird vor dem Bauen an Unicode und r12a geprüft. Weitere Dialekte später. Noto Sans Batak.

## Beschlossen: sonstige Schriften (Gruppe 4)

- Alttürkisch (Orkhon): Richtung rechts nach links, nur Orkhon-Zeichen (Ausnahme 𐠅 für e). Vokale `a o u i e`, `ae oe ue` für ä ö ü (ä ö ü selbst werden ebenfalls akzeptiert), `ı` oder `ii` für ı; `y` und `j` sind der Halbvokal. Konsonanten `ch sh ng ny z m p`, `k` und `q` sowie `g` und `gh` bilden je eine Reihe. Hart oder weich wählt das Programm aus den Vokalen des Wortes, ohne Vokal hart, `~` erzwingt weich. Alle eingetippten Vokale werden geschrieben. Ligaturen (ič/či, ıq/qı, nč, ny, lt, nt, aš, ot/ut, baš, oq, ök) werden automatisch gesetzt, die längste Folge gewinnt, `\` unterdrückt. Leerzeichen werden zum Worttrenner U+205A. Noto Sans Old Turkic.
- Todhri: Eingabe nach dem modernen albanischen Alphabet mit `dh gj ll nj rr sh th xh zh`, `c~` und `e~` (auch `ç` und `ë`). Vorgenasalierte Buchstaben (`mb nd ng ngj nx nxh`) und Clusterbuchstaben (`sht st sk ps`) setzt die Engine automatisch, die längste Folge gewinnt, `\` unterdrückt. Griechische Buchstaben γ ϛ ξ χ ψ ω werden als Eingabe angenommen. Die Vokaltabelle kommt aus dem Unicode-Antrag und wird vor dem Bauen vorgelegt. Die Ausgabe wird nicht normalisiert (EI und U zerlegen sich bei NFD). Noto Serif Todhri.
- Schriftarten in `index.html`, `style.css` und `NOTICE.md` eintragen: Newa, Lepcha, Batak, Old Turkic, Todhri.

## Vor dem Bauen im Code prüfen

- [x] Kürzel gegen alle Einträge in `SCHEMES` prüfen: erledigt 29.11.2026, alle elf frei (Abfrage gegen die gebaute `engine.js`).
- [ ] `~` ist in keinem Schema und in keiner Tastenregel belegt. Stand: In den Hinweistexten von `index.html` kommt `~` bei Mongolisch/Mandschu/Sibe/Todo (`~0` bis `~4`), Swanisch (`a~ o~ u~`) und Khmer vor; das betrifft keine der elf neuen Schriften. Die Konverter selbst sind noch nicht durchsucht.
- [x] Vokalzeichen-Schalter: Beschriftung und Speicherung in `script.js` nachgelesen. Er speichert global (`translit.vowels`, „0“ oder „1“), Standard aus; `convOpts()` setzt `vowels` nur bei `vocalize`. Bei Swahili Ajami ist „Standard an“ festgelegt: Das braucht einen eigenen Standardwert je Schema (Gruppe 2 klären, `vowelsOn` kennt bisher nur einen globalen Wert).
- [ ] Welche Konverter-Typen (`CONVERTERS` in `src/47-interface.js`) die neuen Schriften nutzen: bestehender Typ (`perso`, `abugida`, …) oder neuer. Berber kann `perso` mit eigener Tabelle nutzen; im Persisch-Schema ist `'` das Hamza (ء), das kollidiert mit `'` als Aspirations- und Trennzeichen bei Swahili, Uigurisch und Kasachisch.
- [ ] Zeichen außerhalb der Basisebene (Newa U+114xx, Alttürkisch U+10C00, Todhri U+105C0): `charCodeAt` und `String.fromCharCode` in den Konvertern durch `codePointAt` und `fromCodePoint` ersetzen oder prüfen.
- [ ] Batak über den `nusa`-Typ: `fin`, `vir` und `dropCoda` für Pangolat prüfen; `vtoks` und `NU_ALL` kennen `e` und `é` bereits.
- [ ] Ligaturen bei Alttürkisch und Todhri: gemeinsame Hilfsfunktion für längste Folge plus `\`.

## Offen: Entscheidung ausstehend

Keine Entscheidung offen. Beim Bauen und Testen zu prüfen: Zeichentabellen für Newa, Lepcha und Batak (aus Unicode-Namen und r12a, abgelegt in `docs/entscheidungen-1.8.0/`, geprüft in der Schema-Übersicht), Todhri-Vokale (Unicode-Antrag), Reihenfolge der Kombinationszeichen bei Kaschmiri und `bing`/`ling`-Formen bei Xiao'erjing. Neu aus Gruppe 1: Standardwert des Vokalzeichen-Schalters je Schema (Swahili Ajami, siehe oben).

## Anweisungen für den Build

1. Eigenen Branch anlegen (Namen siehe Umfang), Name nicht wie ein Tag.
2. Änderungen in `src/`, nicht in `engine.js`; danach `npm run build`. Neue Dateinamen müssen `^\d+[a-z]?-.*\.js$` entsprechen (ein Buchstabe nach der Zahl) und sortieren nach diesem Namen.
3. Große Dateien (`script.js`, `engine.js`, `CHANGES.md`, `index.html`, `style.css`) nur mit gezielten Änderungen vom Nutzer lokal; neue Dateien in `src/` kann der Assistent komplett anlegen, vorher prüfen, ob der Name existiert. Der Assistent führt weder Code noch Tests aus; der Nutzer meldet Fehler.
4. Tests schreiben oder anpassen; `npm run check` und `npm test`. Neue Schriften brauchen Einträge in `tests/golden.json`: Der Test meldet sonst Abweichungen für jede ID ohne Eintrag. `tests/golden.json` nur mit `npm run golden` neu erzeugen, danach `git diff --numstat` (keine gelöschten Zeilen). In Gruppe 1 blieb die Datei unverändert.
5. Oberfläche im Browser testen (Strg+Shift+R, bei Cache-Problemen Service Worker abmelden oder privates Fenster).
6. Vor jedem Commit `git status --short`, gezielt `git add` mit Dateinamen, committen, pushen.
7. Nach dem letzten PR: Version in `package.json` und `sw.js`, Eintrag ganz oben in `CHANGES.md` (Neu, Beispiel, Geändert, Testzahl, Hinweis zu `golden.json`), Texte in `README.md`, `index.html`, `src/`, Quellen und Schriftarten in `NOTICE.md`.
8. Release-Ablauf wie in den Projektanweisungen; GitHub-Releases bleiben bis 2.0.0 ausgesetzt (Tag `v1.8.0` entscheidet der Nutzer).

## Vergleich vor dem Build

- [ ] Diese Datei gegen den Abschnitt „Plan Version 1.8.0“ in `TODO.md` abgleichen; Abweichungen klären.
- [x] Korrektur in `TODO.md`: Der Punkt „Auswahlmenü: zusätzlich nach Schriftfamilie gruppieren“ ist gestrichen (Commit `d97a2dc`); „Sonderzeichen-Tasten“ stand dort nicht.
- [x] Neuer Punkt in `TODO.md` (bis 2.5.0): Lehnwörter, allgemein und speziell Arabisch, Persisch und Russisch bei Kasachisch und Xiao'erjing (Commit `d97a2dc`).
- [x] Alle Punkte unter „Offen“ sind entschieden oder als Annahme gekennzeichnet (Newa als Annahme).
- [ ] Alle als „nicht muttersprachlich geprüft“ zu kennzeichnenden Zuordnungen sind in den Hinweisen vermerkt.
