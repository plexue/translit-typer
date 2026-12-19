# Gotisch

Stand: 2026-12-19. Status: Entwurf. Issue: #666. Meilenstein: keiner.

Schema-Id: `got` (Datei `src/30-historic-europe.js`, Blob `499a4026`).
Verwandte Themen: `docs/urs/griechisch/`. Dieselbe Datei enthält `run`, `run2`, `fuh`, `ogam`, `ital`, `glag`, `linb`, `phags`, `olck` und `dsrt`.

## Ist-Stand

Gelesen am 2026-12-19: `src/30-historic-europe.js` (vollständig), `src/35-scriptgroups.js` (vollständig). Nicht gelesen: Hilfetexte, Beispiele, Tests.

- `got` ist eine einfache Zeichenzuordnung ohne Groß- und Kleinschreibung (`noCase`).
- Die Tabelle kennt `th` und `þ` für 𐌸, `hw` und `ƕ` für 𐍈, `q` für 𐌵 und `j` für 𐌾.
- Zahlzeichen und Satzzeichen kommen in der Tabelle nicht vor.

Abgleich mit den Quellen (2026-12-19, Quellen nur als Ausschnitt gelesen, Zeichenliste: `gotisch-zeichenliste.md`):

- Die Tabelle deckt 25 der 27 Buchstaben des Blocks ab. Es fehlen 𐍁 (90) und 𐍊 (900); beide haben keinen Lautwert.
- Es fehlen das Trema auf 𐌹 (Umschrift ï), Zahlzeichen sowie Interpunkt und Doppelpunkt.
- Die Digraphe `th` und `hw` können nach Wiktionary mit den Folgen 𐍄𐌷 und 𐌷𐍅 kollidieren (GO-F1).
- Die Wiktionary-Seiten schreiben die Längen unterschiedlich: "Gothic transliteration" nennt ā, ē, ū und ō, der Appendix nennt a, e, u und o (GO-F7).

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| GO-E1 | Wird die URS für das Bestandssystem angelegt? | Ja. | Annahme (Vorschlag von Perplexity, Auftrag des Nutzers) | 2026-12-19 |
| GO-E2 | Welche Eingabeumschrift gilt für 𐌸 und 𐍈 (GO-F1)? | Option A: `þ` und `ƕ` sowie die Digraphe `th` und `hw` (Code heute). Die Folgen 𐍄𐌷 und 𐌷𐍅 entstehen mit Trenner (`t+h`, `t\h`, `h+w`, `h\w`; ER-T1, ER-T2). | bestätigt (Nutzer, Option A, 2026-12-19); Trenner in `got`: Annahme (Gotisch steht nicht unter den Ausnahmen in ER-T10; nicht im Browser geprüft) | 2026-12-19 |
| GO-E3 | Wie werden Zahlzeichen behandelt (GO-F2)? | Option A: Ziffern bleiben unverändert (ER-Z4, Code heute). Das Schema erzeugt keine Zahlzeichen; die Zahlenwerte der Buchstaben stehen nur in der Zeichenliste. | bestätigt (Nutzer, Option A, 2026-12-19) | 2026-12-19 |
| GO-E4 | Wie werden Satzzeichen und Worttrenner behandelt (GO-F3)? | Option A: Satzzeichen bleiben unverändert (Code heute). Der Mittelpunkt · und der Doppelpunkt : kommen so durch, wie sie eingegeben werden; das Schema erzeugt keine eigenen Satzzeichen. | bestätigt (Nutzer, Option A, 2026-12-19) | 2026-12-19 |
| GO-E5 | Was geschieht mit 𐍁 (90) und 𐍊 (900) (GO-F5)? | Option A: Das Schema erzeugt beide Zeichen nicht (Code heute). In der Zeichenliste steht Eingabe "-" (ZL-Z9). Wer sie braucht, fügt sie direkt ein. | bestätigt (Nutzer, Option A, 2026-12-19); Weitergabe direkt eingefügter Zeichen: Annahme (nicht geprüft) | 2026-12-19 |
| GO-E6 | Wie wird das Trema auf 𐌹 eingegeben (GO-F6)? | Option A: `ï` ergibt 𐌹 mit kombinierendem Trema (U+0308). Ohne `ï` bleibt 𐌹 ohne Trema. Der Code kennt `ï` heute nicht; das ist eine Abweichung (URS gilt). | bestätigt (Nutzer, Option A, 2026-12-19); Beispielwort: Annahme | 2026-12-19 |
| GO-E7 | Wie werden Längenzeichen und Akzente der Umschrift behandelt (GO-F7)? | Option A: Makron (`ā`, `ē`, `ū`, `ō`) und Akut (`á`, `í`, `ú`, etwa in `aí`, `aú`, `ái`, `áu`) werden wie der Grundbuchstabe behandelt; Längen und Akzente gehen verloren. Der Code kennt diese Eingaben heute nicht; das ist eine Abweichung (URS gilt). Weitere Zeichen mit Makron oder Akut (`ī`, `é`, `ó`) sind nicht festgelegt. | bestätigt (Nutzer, Option A, 2026-12-19) | 2026-12-19 |
| GO-E8 | Welche Schriftart gilt für Gotisch (GO-F4)? | Option A: Noto Sans Gothic bleibt, die Einbindung bleibt wie heute (Google Fonts in `index.html`, Familienliste `--serif` in `style.css`). Das Trema wird im Browser geprüft, sobald `ï` im Code umgesetzt ist; bei Fehlern wird ein Issue mit dem Label `darstellung` angelegt. | bestätigt (Nutzer, Option A, 2026-12-19) | 2026-12-19 |

## Hinweise

- Der Unicode-Block ist U+10330 bis U+1034F in der Supplementary Multilingual Plane, 27 Zeichen zugewiesen (Wikipedia "Gothic (Unicode block)", Ausschnitt). Das betrifft die Zeichenregel für Code-Dateien. `src/30-historic-europe.js` enthält die Zeichen direkt; ob die Datei unter ALTLASTEN fällt, ist nicht gelesen.
- Schriftart: Noto Sans Gothic (OFL-1.1, 40 Glyphen) bleibt (GO-E8). Sie ist in `index.html` (Google Fonts) und in `style.css` (`--serif`) eingebunden. Ob sie das kombinierende Trema (U+0308) enthält, ist nicht belegt; in den gelesenen Quellen stehen von den kombinierenden Zeichen nur U+0302, U+0306 und U+0307 (7 von 112 Zeichen des Blocks). Fehlt U+0308, könnte der Browser das Trema aus einer anderen Schrift der Liste nehmen (Annahme).
- Die Zeichenliste `gotisch-zeichenliste.md` besteht als Entwurf mit 30 Zeilen.
- `th` und `hw` bilden immer den Digraph. Wer 𐍄𐌷 oder 𐌷𐍅 braucht, setzt einen Trenner (GO-E2).
- Ziffern bleiben unverändert (GO-E3). Belegt ist die Schreibung von Zahlen als Buchstaben zwischen Mittelpunkten oder mit Überstrich, ohne Trennung bis 999; sie ist nicht Teil des Schemas.
- Satzzeichen bleiben unverändert (GO-E4). Nach dem Unicode-Standard (Kapitel 8.9, Ausschnitt) hat Gotisch keine eigenen Satzzeichen; die Handschriften trennen Phrasen mit Leerzeichen, Mittelpunkt U+00B7 oder Doppelpunkt U+003A.
- 𐍁 und 𐍊 haben keinen Lautwert und kommen nur in Zahlen vor; das Schema erzeugt sie nicht (GO-E5).
- Das Trema auf 𐌹 (ï) steht am Wortanfang oder Silbenanfang (Wikipedia, Ausschnitt). Das Schema setzt es nur bei der Eingabe `ï` (GO-E6); eine automatische Setzung ist nicht vorgesehen.
- 𐌴 und 𐍉 stehen immer für lange Vokale; 𐌰 und 𐌿 stehen für kurze oder lange (Wikipedia, Ausschnitt). Das Schema unterscheidet Längen und Akzente der Umschrift nicht (GO-E7).
- Das Schema besteht bereits; die URS wird nach dem Bestand angelegt. Weicht der Code später von der URS ab, gilt die URS.

## Offene Punkte

- Quellen nach ZL-B12: Wikipedia, Wiktionary und Google Fonts nur als Ausschnitt gelesen; Omniglot nur als Ausschnitt; Erstquelle (Codex Argenteus) nicht gelesen.
- Fragen: `gotisch-fragen.md`.
- Abweichungen zwischen Code und URS werden bestimmt, sobald die Fragen entschieden sind. Bekannt ist: `ï` (GO-E6) und die Eingaben mit Makron und Akut (GO-E7) fehlen im Code.
- Beispiele in der Zeichenliste: Zeilen mit "offen" brauchen ein belegtes Wort (ZL-B11).
- Issue #666 nennt Gotisch "Neue Schrift" (Labels `enhancement`, `perplexity`); die URS behandelt es als Bestandssystem. Anpassung von Label und Text steht aus.
- GO-E2: Wirkung der Trenner `+` und `\` in `got` im Browser nicht geprüft.
- GO-E5: Ob direkt eingefügte Zeichen 𐍁 und 𐍊 unverändert durchkommen, ist nicht geprüft.
- GO-E6: Ein belegtes Wort mit Trema ist nicht gefunden; das Beispiel `ïddja` ist Annahme.
- GO-E7: Ob die Eingaben mit zusammengesetztem oder getrenntem Makron (NFC) gleich behandelt werden, ist nicht geprüft.
- GO-E8: Browsertest des Tremas (Prüfwort `ïddja`) nach Umsetzung von `ï`; bei Fehlern Issue mit dem Label `darstellung`. Das Selbst-Hosten der Google-Schriften steht als eigener Vorschlag in `TODO.md` und ist nicht Teil dieser Entscheidung.
