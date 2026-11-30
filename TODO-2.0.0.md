# Arbeitsstand Version 2.0.0 (Entwurf)

Diese Datei ist die Detailfassung des Plans für Version 2.0.0 und die Versionen bis 2.3.0. `TODO.md` verweist nur auf sie.

Stand: 29.11.2026. Status: Entwurf, nichts entschieden. Angelegt bei der Aufteilung von `TODO.md` (Entscheidung T2, T4 und T5 in `docs/entscheidungen-allgemein/todo-struktur.md`; T5 am 29.11.2026 bestätigt, der Inhalt der Punkte ist offen).

## Ziel

- Ende der Release-Pause: GitHub-Releases sind bis 2.0.0 ausgesetzt. Bisher als Stichwort in `TODO.md` (Meilensteine): „2.0.0 (Ende der Release-Pause, Altlasten aufräumen)“. Inhalt und Umfang sind nicht festgelegt.

## Ausblick Versionen 2.0.0 bis 2.3.0

- [ ] Themefarben: Ab Version 2.0.0 besprechen, bis Version 2.3.0 umsetzen. Nutzer wählen die Themefarben über ein Schaltelement, ähnlich wie beim Dunkelmodus (die Auswahl wird im Browser gespeichert und wirkt zusammen mit hell und dunkel). Offen: Zahl und Art der Paletten, Kontrast und Lesbarkeit prüfen, Auswirkungen auf `style.css` und die Vorschau.
- [ ] Schriftart-Auswahl: Sans-Serif wählbar machen (ab 2.0.0 besprechen, bis 2.3.0 umsetzen). Offen: Gilt die Auswahl für die Oberfläche, die Ausgabe oder beides, wird auch Serif angeboten, und was passiert bei Schriften ohne passende Familie? Hängt mit dem Font-Picker (siehe Ideen in `TODO.md`) und den Schriftarten der Zielschriften zusammen.

## Griechisch: Varianten-Schalter

- [ ] Griechisch: In Version 2.0.0 soll zwischen modernem Griechisch (Neugriechisch, Schema `el`) und antikem/polytonischem Griechisch umgeschaltet werden können. Entscheidung (bestätigt, 30.11.2026): `docs/entscheidungen-2.0.0/griechisch-varianten.md`. Bis dahin wird nur das moderne Griechisch bearbeitet (siehe `TODO-1.8.2.md`). Offen: Schema-ID der antiken Variante, Eingabe der polytonischen Zeichen (Spiritus, Akzente, Iota subscriptum, Trema), Schriftart, Schlusssigma, Tests, Anbindung an den Varianten-Mechanismus (seit 1.8.0; nicht gelesen).

## Kombinationszeichen in allen Schriften

Auftrag des Nutzers am 29.11.2026, Entscheidung D1 in `docs/entscheidungen-2.0.0/kombinationszeichen-allgemein.md` (Entwurf).

- [ ] Allein stehende Kombinationszeichen: In allen Schriften, in denen die Umwandlung Kombinationszeichen (combining diacritical marks) ausgibt und die Regel zutrifft, bekommt ein Zeichen ohne Grundzeichen davor (Textanfang, nach einem Leerzeichen oder nach einem Zeilenumbruch) den gestrichelten Kreis U+25CC davor, wie bei `cu` (E31 in `docs/entscheidungen-1.8.2/akzente-cu.md`). Das Zeichen bekommt eine feste Basis und erscheint in jeder Schrift gleich; der Text wird um ein Zeichen länger. Offen und nicht geprüft: Liste der betroffenen Schriften (nicht erhoben), Schriften, in denen allein stehende Zeichen gewollt sind (zum Beispiel als Ausgabe der Eingabe von Kombinationszeichen), Verhalten bei mehreren Zeichen hintereinander und bei `\` vor dem Zeichen, Darstellung von U+25CC in den Schriftarten der Zielschriften, Auswirkung auf bestehende Zeilen in `tests/golden.json`.

## Korrekturrunde nach Version 2.0.0

Auftrag des Nutzers am 30.11.2026: „spätere korrekturrunde nach version 2.0.0“ (L17 in `docs/entscheidungen-1.8.2/makron-evn-eve.md`, Z5 in `docs/entscheidungen-1.8.2/zuschnitt-1-8-2.md`). Zeitpunkt und Umfang der Runde sind offen. Die Zuordnung des Griechisch-Punktes zu dieser Runde ist eine Annahme (der Nutzer sagte dort nur „zurückstellen“).

- [ ] Evenki und Ewenisch: Die Alphabet-Grafiken von Omniglot (Evenki, Even) gegen die Tabellen von `evn` und `eve` abgleichen. Die Grafiken sind als Text nicht lesbar; der Nutzer liefert die Buchstaben oder die Excel-Tabelle von Omniglot. Die Lautwerte von `ц` bis `я` bei Evenki aus Wikipedia nachlesen.
- [ ] Griechisch: Die alten `el`-Einträge in `src/36-examples-a.js` und `src/37-notes-a.js` aufräumen (überschrieben durch `src/39s-el-texts.js`).

## Verwaltung (Tags und Releases)

Diese Punkte stammen aus den früheren Abschnitten „Offen aus Version …“ in `TODO.md` und sind hierher verschoben (Entscheidung T4).

- [ ] Tag `v1.7.0`: offen, ob er gesetzt wird. GitHub-Releases sind bis 2.0.0 ausgesetzt.
- [ ] Tag `v1.6.0`: offen, ob er gesetzt wird. GitHub-Releases sind bis 2.0.0 ausgesetzt (Tag und Release v1.5.2 bestehen).
- [ ] GitHub-Release v1.3.0: Der Titel enthält einen Tippfehler („Vokalezeichen-Schalter“); in „Vokalzeichen-Schalter“ ändern.
- [ ] GitHub-Release v1.2.0: Titel und Beschreibung sind noch leer; nachtragen (Text aus `CHANGES.md`).
- [ ] Tag und Release für 1.8.1: soweit bekannt nicht gesetzt (Stand 29.11.2026); entscheiden, ob sie gesetzt werden. Für 1.8.0 gilt die Entscheidung des Nutzers: kein Tag, kein GitHub-Release (siehe `TODO-1.8.1.md`).

## Offene Punkte

- Umfang von 2.0.0 festlegen („Altlasten aufräumen“ ist nur ein Stichwort).
