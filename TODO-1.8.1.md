# Arbeitsstand Version 1.8.1

Diese Datei ist die Detailfassung des Plans für Version 1.8.1. Sie wird nach jeder Runde beantworteter Fragen aktualisiert und vor dem Build mit `TODO.md` abgeglichen; `TODO.md` bleibt die Gesamtliste.

Stand: 29.11.2026. Version 1.8.0 ist gemergt (PR #20); es gibt keinen Tag `v1.8.0` und kein GitHub-Release (Entscheidung des Nutzers). Diese Datei ersetzt `TODO-1.9.0.md`; die offenen Punkte aus 1.8.0 stehen unten.

## Umfang

- Zwei neue, einfache Schriften (Auswahl des Assistenten am 29.11.2026, Nutzer hat die Wahl dem Assistenten überlassen): Imperial Aramaic und Kyprische Silbenschrift. Beide haben eine feste Zeichenliste im Unicode-Standard, eine Noto-Schriftart und, soweit bisher bekannt, eine einfache Zuordnung ohne Kontextregeln. Bereits vorhanden und deshalb nicht gewählt: Lisu (`lisu`), Ol Chiki (`olck`), Adlam (`adlm`).
- Die zurückgestellten Schriften (Kabyle, Fula Ajami, Tai Viet, Blackfoot, Kirgisisch in arabischer Schrift) bleiben in `TODO.md` zurückgestellt.
- Ein Branch und ein Pull Request (Titel „Version 1.8.1: …“), Branch-Name nicht wie ein Tag. Der Pull Request erhöht die Version in `package.json` und `sw.js`, schreibt den Eintrag in `CHANGES.md` und passt `README.md`, `index.html`, `NOTICE.md` und die Texte in `src/` an.

## Imperial Aramaic

Vorschlag: Kennung `armi` (ISO 15924), Region Naher Osten, Schriftgruppe wie die Schwesterschriften (Phönizisch, Samaritanisch), von rechts nach links. Noto Sans Imperial Aramaic.

Stand der Quellen (Unicode-Standard Kapitel 10.4, Wikipedia „Imperial Aramaic (Unicode block)“ und „Aramaic alphabet“):

- Block U+10840 bis U+1085F, 31 vergebene Zeichen (seit Unicode 5.2): 22 Konsonantenbuchstaben U+10840 bis U+10855, dazu Zahlzeichen und ein Abschnittszeichen im Bereich U+10857 bis U+1085F. Namen und Zuordnung der Zahlzeichen sind noch zu lesen.
- Es gibt keine Vokalzeichen; die Schrift ist ein reiner Konsonantenbuchstabe (Abjad).

Fragen für die Entscheidungsdatei (vor dem Bauen vorlegen):

- [ ] Eingabe: lateinische Umschrift der Konsonanten (a/ʾ, b, g, d, h, w, z, ḥ, ṭ, y, k, l, m, n, s, ʿ, p, ṣ, q, r, š, t) mit ASCII-Ersatz (zum Beispiel `H T S` für ḥ ṭ ṣ, Backtick für ʿ, `sh` für š).
- [ ] Vokale: ob `a e i o u` ausgelassen werden (Normalfall der Schrift) oder als Mater lectionis (`w`, `y`, `h`, `a`) geschrieben werden.
- [ ] Zahlen: ob Ziffern in Aramaic-Zahlzeichen umgewandelt werden (Zahlzeichen im Block vorhanden) oder unverändert bleiben.
- [ ] Endformen gibt es nicht; Leerzeichen als Worttrenner.
- [ ] Beispiele (eigene Wörter oder Ortsnamen), Hinweis höchstens 450 Zeichen.

## Kyprische Silbenschrift

Vorschlag: Kennung `cprt` (ISO 15924), Region Historisches Europa, Schriftgruppe wie Linear B (`linb`). Noto Sans Cypriot.

Stand der Quellen (Wikipedia „Cypriot syllabary“ und „Cypriot Syllabary (Unicode block)“, Wiktionary Appendix:Unicode/Cypriot Syllabary):

- Block U+10800 bis U+1083F, 55 vergebene Zeichen (seit Unicode 4.0): U+10800 bis U+10805, U+10808, U+1080A bis U+10835, U+10837 bis U+10838, U+1083C und U+1083F.
- Offene Silbenschrift: Jedes Zeichen steht für einen Vokal oder eine Konsonant-Vokal-Silbe (ka ke ki ko ku und so weiter). Der Aufbau ähnelt Linear B.
- Die Schreibrichtung (Unicode behandelt die Schrift als rechts nach links) ist vor dem Bauen zu prüfen.

Fragen für die Entscheidungsdatei (vor dem Bauen vorlegen):

- [ ] Eingabe: lateinische Silben (`a e i o u`, `ka ke ki ko ku`, …) wie bei Linear B; ob der Konverter von `linb` wiederverwendet werden kann (Annahme, noch nicht gelesen).
- [ ] Silben ohne Zeichen und Konsonantenhäufungen: wie bei Linear B, geschlossene Silben und Häufungen mit stummem Vokal (zum Beispiel am Wortende) oder unverändert lassen.
- [ ] Welche Silbenzeichen im Block fehlen (zum Beispiel Zeichen zwischen U+10805 und U+10808, U+10809, U+10836, U+10839 bis U+1083B) und wie die Eingabe sie behandelt.
- [ ] Beispiele (eigene Wörter oder Ortsnamen, zum Beispiel aus dem Zypern-Namensbestand), Hinweis höchstens 450 Zeichen.

## Vor dem Bauen im Code prüfen

- [ ] Kennungen `armi` und `cprt` gegen alle Einträge in `SCHEMES` prüfen.
- [ ] Region und Schriftgruppe der Schwesterschriften in `src/34-regions.js` und `src/35-scriptgroups.js` nachlesen.
- [ ] Schriftarten Noto Sans Imperial Aramaic und Noto Sans Cypriot in `index.html` (Google-Fonts-Link), `style.css` und `NOTICE.md` eintragen.
- [ ] Konverter-Typen: ob ein bestehender Typ (`linb`, `phn`) passt.
- [ ] Tests: je Schrift 5 bis 10 feste Eingabe-Ausgabe-Fälle; `tests/golden.json` nur mit `npm run golden` neu erzeugen, danach `git diff --numstat` (keine gelöschten Zeilen).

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
