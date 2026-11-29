# Arbeitsstand Version 1.8.1

Diese Datei ist die Detailfassung des Plans für Version 1.8.1. Sie wird nach jeder Runde beantworteter Fragen aktualisiert und vor dem Build mit `TODO.md` abgeglichen; `TODO.md` bleibt die Gesamtliste.

Stand: 29.11.2026. Version 1.8.0 ist gemergt (PR #20); es gibt keinen Tag `v1.8.0` und kein GitHub-Release (Entscheidung des Nutzers). Diese Datei ersetzt `TODO-1.9.0.md`; die offenen Punkte aus 1.8.0 stehen unten. Die Entscheidungen zu Imperial Aramaic und zur Kyprischen Silbenschrift sind am 29.11.2026 bestätigt (alle Vorschläge angenommen); sie stehen in `docs/entscheidungen-1.8.1/armi.md` und `cprt.md`. Die Umsetzung im Code steht aus. Danach folgen 1.8.2 (Prüfung der Bestandssysteme, `TODO-1.8.2.md`) und 1.8.5 (Varianten-Schalter, siehe `TODO.md`).

## Umfang

- Zwei neue, einfache Schriften (Auswahl des Assistenten am 29.11.2026, Nutzer hat die Wahl dem Assistenten überlassen): Imperial Aramaic und Kyprische Silbenschrift. Beide haben eine feste Zeichenliste im Unicode-Standard, eine Noto-Schriftart und eine einfache Zuordnung ohne Kontextregeln. Bereits vorhanden und deshalb nicht gewählt: Lisu (`lisu`), Ol Chiki (`olck`), Adlam (`adlm`).
- Die zurückgestellten Schriften (Kabyle, Fula Ajami, Tai Viet, Blackfoot, Kirgisisch in arabischer Schrift) bleiben in `TODO.md` zurückgestellt.
- Ein Branch (`feature/aramaeisch-zypern-1-8-1`) und ein Pull Request (Titel „Version 1.8.1: …“). Der Pull Request erhöht die Version in `package.json` und `sw.js`, schreibt den Eintrag in `CHANGES.md` und passt `README.md`, `index.html`, `NOTICE.md` und die Texte in `src/` an.

## Imperial Aramaic

Entscheidung (bestätigt): Kennung `armi`, Region Naher Osten, Schriftgruppe „Hebräisch, Syrisch und Verwandte“, von rechts nach links, Typ `cmap`. Noto Sans Imperial Aramaic.

Stand der Quellen (Unicode-Standard Kapitel 10.4, Wikipedia „Imperial Aramaic (Unicode block)“ und „Aramaic alphabet“):

- Block U+10840 bis U+1085F, 31 vergebene Zeichen (seit Unicode 5.2): 22 Konsonantenbuchstaben U+10840 bis U+10855, dazu Zahlzeichen und ein Abschnittszeichen im Bereich U+10857 bis U+1085F.
- Es gibt keine Vokalzeichen; die Schrift ist ein reiner Konsonantenbuchstabe (Abjad).

Fragen (alle am 29.11.2026 bestätigt, Details in `docs/entscheidungen-1.8.1/armi.md`):

- [x] A1 Eingabe wie Phönizisch (`' b g d h w z H T y k l m n s \` p C q r sh t`).
- [x] A2 Vokale `a e i o u` bleiben unverändert.
- [x] A3 Zahlzeichen nicht umgesetzt, Ziffern bleiben. A4 Abschnittszeichen nicht umgesetzt.
- [x] A5 Schriftgruppe „Hebräisch, Syrisch und Verwandte“.
- [x] A6 Beispiele (eigene Wörter und Ortsnamen) und Hinweis (höchstens 450 Zeichen).

## Kyprische Silbenschrift

Entscheidung (bestätigt): Kennung `cprt`, Region Historisches Europa, Schriftgruppe „Antike und frühe Alphabete“, von rechts nach links (Wikipedia: Right-to-left script), eigener Konverter nach dem Muster von `convertLinB`. Noto Sans Cypriot.

Stand der Quellen (Wikipedia „Cypriot syllabary“ und „Cypriot Syllabary (Unicode block)“, Unicode-Zeichendatenbank):

- Block U+10800 bis U+1083F, 55 vergebene Zeichen (seit Unicode 4.0): U+10800 bis U+10805, U+10808, U+1080A bis U+10835, U+10837 bis U+10838, U+1083C und U+1083F. Fehlende Einträge: U+10806, U+10807, U+10809, U+10836, U+10839 bis U+1083B, U+1083D und U+1083E.
- Offene Silbenschrift: Jedes Zeichen steht für einen Vokal oder eine Konsonant-Vokal-Silbe. Der Aufbau ähnelt Linear B.

Fragen (alle am 29.11.2026 bestätigt, Details in `docs/entscheidungen-1.8.1/cprt.md`):

- [x] C1 Eingabe silbenweise mit Bindestrich wie bei Linear B.
- [x] C2 Keine Aliase für g, b, d, kh, ph, th.
- [x] C3 Silben ohne Zeichen und Konsonantenhäufungen bleiben unverändert (lateinisch).
- [x] C4 Kein Worttrenner.
- [x] C5 Schriftgruppe „Antike und frühe Alphabete“.
- [x] C6 Beispiele und Hinweis (höchstens 450 Zeichen).

## Vor dem Bauen im Code prüfen

- [x] Kennungen `armi` und `cprt` sind frei (vom Nutzer lokal bestätigt am 29.11.2026, ebenso die Dateinamen `35w`, `35x` und `47p`).
- [x] Region und Schriftgruppe der Schwesterschriften in `src/34-regions.js` und `src/35-scriptgroups.js` gelesen.
- [x] Konverter-Typen: `armi` nutzt `cmap` (`CONVERTERS.cmap` in `src/47-interface.js`), `cprt` bekommt einen eigenen Typ `cprt` mit `CONVERTERS.cprt` in `src/47p-register-v181.js`.
- [ ] Schriftarten Noto Sans Imperial Aramaic und Noto Sans Cypriot in `index.html` (Google-Fonts-Link), `style.css` und `NOTICE.md` eintragen.
- [ ] Dateiname `src/40h-texts-v181.js` auf Existenz prüfen (in der Dateiliste des Branches nicht vorhanden).
- [ ] Tests: je Schrift 5 bis 10 feste Eingabe-Ausgabe-Fälle; `tests/golden.json` nur mit `npm run golden` neu erzeugen, danach `git diff --numstat` (keine gelöschten Zeilen); `tests/vowels.test.js` mitpflegen.

## Offene Punkte aus Version 1.8.0

### Arabische Schrift

- [ ] Swahili Ajami: Betonungsträger der vollen Konvention (vorletzte Silbe) sind nicht umgesetzt (Umfang war Variante B: Diakritika und Hamza).
- [ ] Kasachisch (China): Die Lehnwortbuchstaben ц (`ts`), ё (`iyo`) und э (`e`) sind abgeleitet und nicht belegt; der Hinweis kennzeichnet sie. Belege suchen.
- [ ] Kasachisch (China): Die Quellen sind bei Х uneinheitlich (Library of Congress und Wikipedia-Alphabettabelle ح, Wikipedia-Artikel zur Sprache خ). Umgesetzt: خ auf `x`, ح auf `H`; Е ist ە (die Library of Congress schreibt ه).
- [ ] Kaschmiri: Das Jazm über mittlerem -r und -j und die feinere Reihenfolge der Kombinationszeichen sind nicht umgesetzt.
- [ ] Xiao'erjing: Die Quelle führt `-eng` in beiden Reihenfolgen; `ceng` ist wie `cheng`, `deng` und `zeng` geschrieben. Silben ohne Eintrag (ei, eng, den, kei, nia) bleiben lateinisch, das r-Suffix (Erhua) ist nicht umgesetzt. Die Formen von `bing`, `ling`, `ming`, `ning`, `ping` gegen weitere Quellen prüfen. Das Alltags-System steht in den Ideen von `TODO.md`.

### Brahmi-Schriften

- [ ] Newa: Die Nukta-Formen (`q K G z f .D .Dh`) sind für Newar nicht belegt. Nicht umgesetzt: Ziffern U+11450 bis U+11459, OM, Avagraha, Final Anusvara, Siddhi und Zeichen für Vedisch. `M` und `H` am Wortanfang bleiben Zeichen.
- [ ] Lepcha: Die Quellen (r12a, Wikipedia) vollständig gegenlesen (das Abrufwerkzeug lieferte nur die Seitenanfänge), besonders Medialen, Endzeichen, ng-Regel und RAN. `ʒ` für ᰈ fehlt; RAN (`^`) wird überall zugelassen; Nukta U+1C37 und die Satzzeichen U+1C3B bis U+1C3F fehlen. Grenzfälle: `mangan` wird als ma-nga-n gelesen (`man\gan` trennt); `T`, `Th` und `D` am Wortanfang sind immer Retroflexe, Namen klein schreiben.
- [ ] Batak (Toba): Die Quellen (r12a, Wikipedia) vollständig gegenlesen, besonders Toba-Vokalzeichen, `nd` und `mb` (nur Karo) und den Kongress 2022. Kongressform für `ka` (ᯄ᯦) und `ha` (ᯄ) später anbieten. `x` hat keinen Eintrag; `au` und `ai` werden als zwei Silben gesetzt. Annahme: `t` ergibt ᯖ (SOUTHERN TA) nach r12a. Weitere Dialekte stehen in den Ideen von `TODO.md`.

### Sonstige Schriften

- [ ] Alttürkisch: Yenisei-Buchstaben (außer E, U+10C05) und ORKHON OP (U+10C30) nicht aufgenommen. Die Bedingungen der Ligaturen außer `oq` (hart) und `ök` (weich) und die Wahl hart oder weich bei gemischten Wörtern sind aus dem Vokal abgeleitet, nicht aus einer Quelle belegt (vom Nutzer bestätigt). Annahme: Ziffern und Satzzeichen bleiben unverändert. Die historische Schreibung ohne mittlere Vokale steht in den Ideen von `TODO.md`.
- [ ] Todhri: Betonungszeichen nicht umgesetzt (der Antrag empfiehlt U+0301, U+0304, U+035E und U+0311 über OO); die Ligatur të (von Hahn) fehlt. Die Namensliste der Endfassung von Unicode 16.0 gegen den Antrag L2/20-188R2 gegenlesen (die Gegenprobe mit dem Noto-Beispielwort „gjithë“ passt). Automatische Vorgenasale und Clusterbuchstaben können von der Schreibung der Handschriften abweichen; `\` trennt. Annahmen: Ziffern und Satzzeichen unverändert, Großbuchstaben gelten wie Kleinbuchstaben.
