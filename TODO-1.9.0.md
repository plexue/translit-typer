# Arbeitsstand Version 1.9.0

Diese Datei sammelt die offenen Punkte, die aus Version 1.8.0 übernommen wurden. Sie ist die Detailfassung des Plans für die nächste Version und wird mit `TODO.md` abgeglichen; `TODO.md` bleibt die Gesamtliste. Der Verweis auf die muttersprachliche Prüfung steht nur in `TODO.md`, nicht hier.

Stand: 29.11.2026. `TODO-1.8.0.md` und `docs/entscheidungen-1.8.0/` sind entfernt (Entscheidung des Nutzers vom 29.11.2026). Beide liegen im Git-Verlauf, zuletzt unverändert im Commit `1661292` auf `feature/sonstige-1-8-0`. Die Zeichentabellen und Regeln der elf Schriften stehen im Code (`src/`) und in den Tests (`tests/`).

## Arabische Schrift

### Swahili Ajami (`sw`)

- [ ] Standardwert „an“ des Vokalzeichen-Schalters je Schema prüfen: `script.js` kannte bisher nur einen globalen Wert (`translit.vowels`, Standard aus). Falls nicht gebaut, nachholen.
- [ ] Betonungsträger der vollen Konvention (vorletzte Silbe) sind nicht umgesetzt (Umfang war Variante B: Diakritika und Hamza).

### Kasachisch, China (`kkar`)

- [ ] Die Lehnwortbuchstaben ц (`ts`), ё (`iyo`) und э (`e`) sind abgeleitet und nicht belegt; der Hinweis kennzeichnet sie. Belege suchen.
- [ ] Die Quellen sind bei Х uneinheitlich: Library of Congress und die Wikipedia-Alphabettabelle schreiben ح, der Wikipedia-Artikel zur Sprache خ. Umgesetzt: خ auf `x`, ح auf `H`.
- [ ] Е ist ە (die Library of Congress schreibt ه); gewählt, weil die Weichwort-Regel an ە hängt.

### Kaschmiri (`ks`)

- [ ] Das Jazm über mittlerem -r und -j (zum Beispiel کرْٕم) ist nicht umgesetzt.
- [ ] Die feinere Reihenfolge der Kombinationszeichen ist nicht umgesetzt.

### Xiao'erjing (`xej`)

- [ ] Die Quelle (Wikipedia nach Sobieroj 2019) führt `-eng` in beiden Reihenfolgen (Sukun vor Kasratan und umgekehrt). `ceng` ist wie `cheng`, `deng` und `zeng` geschrieben (Kasratan, dann Sukun, ohne ZWNJ).
- [ ] Silben ohne Eintrag bleiben lateinisch: ei, eng, den, kei, nia und ähnliche seltene Silben. Das r-Suffix (Erhua) ist nicht umgesetzt.
- [ ] Die Formen von `bing`, `ling`, `ming`, `ning`, `ping` (mit ٔ) gegen weitere Quellen prüfen.
- [ ] Alltags-System: beschlossen, aber ohne belegte Zeichentabelle; warten, bis eine Quelle vorliegt.

## Brahmi-Schriften

### Newa (`new`)

- [ ] Die Nukta-Formen (`q K G z f .D .Dh`) sind für Newar nicht belegt.
- [ ] Nicht umgesetzt: Ziffern U+11450 bis U+11459, OM, Avagraha, Final Anusvara, Siddhi, Zeichen für Vedisch.
- [ ] `M` und `H` am Wortanfang bleiben Zeichen (kein म- oder ह-Ersatz wie bei Hindi).

### Lepcha (`lep`)

- [ ] Die Quellen (r12a, Wikipedia) vollständig gegenlesen: Das Abrufwerkzeug lieferte nur die Seitenanfänge. Besonders Medialen, Endzeichen, ng-Regel und RAN prüfen.
- [ ] `ʒ` für ᰈ (r12a) ist nicht umgesetzt.
- [ ] RAN (`^`) wird überall zugelassen, auch wo r12a es nicht vorsieht (zum Beispiel nach `u`).
- [ ] Nicht umgesetzt: Nukta U+1C37 (nur Nukta, das RAN-Zeichen U+1C36 ist umgesetzt) und die Satzzeichen U+1C3B bis U+1C3F.
- [ ] Grenzfälle der Endkonsonanten-Regel: `mangan` wird als ma-nga-n gelesen, `man\gan` trennt.
- [ ] `T`, `Th` und `D` am Wortanfang sind immer die Retroflexe; Namen müssen klein geschrieben werden.

### Batak, Toba (`bbc`)

- [ ] Die Quellen (r12a, Wikipedia) vollständig gegenlesen: Das Abrufwerkzeug lieferte nur die Seitenanfänge. Besonders Toba-Vokalzeichen, `nd` und `mb` (nur Karo) und den Kongress 2022 prüfen.
- [ ] Kongressform von 2022 für `ka` (ᯄ᯦) und `ha` (ᯄ) später anbieten.
- [ ] Weitere Dialekte (Karo, Pakpak, Simalungun, Mandailing) mit Vokalzeichen, Pangolat ᯳ und Karo-Buchstaben, wenn belegte Tabellen vorliegen.
- [ ] `x` hat keinen Eintrag; `au` und `ai` werden als zwei Silben gesetzt.
- [ ] Annahme: `t` ergibt ᯖ (SOUTHERN TA) nach r12a, nicht beantwortet.

## Sonstige Schriften

### Alttürkisch, Orkhon (`otk`)

- [ ] Nicht aufgenommen: Yenisei-Buchstaben (außer E, U+10C05) und ORKHON OP (U+10C30).
- [ ] Die Bedingungen der Ligaturen außer `oq` (hart) und `ök` (weich) und die Wahl hart oder weich bei gemischten Wörtern sind aus dem Vokal abgeleitet, nicht aus einer Quelle belegt (vom Nutzer bestätigt).
- [ ] Historische Schreibung mit ausgelassenen mittleren Vokalen als Schalter oder Automatik prüfen (steht auch in den Ideen von `TODO.md`).
- [ ] Annahme: Ziffern und Satzzeichen bleiben unverändert.

### Todhri (`todr`)

- [ ] Betonungszeichen nicht umgesetzt (der Antrag empfiehlt U+0301, U+0304, U+035E und U+0311 über OO); Eingaben mit Akzent bleiben unverändert.
- [ ] Die Ligatur të (von Hahn) ist nicht umgesetzt.
- [ ] Die Namensliste der Endfassung von Unicode 16.0 gegen den Antrag L2/20-188R2 gegenlesen (die Gegenprobe mit dem Noto-Beispielwort „gjithë“ passt).
- [ ] Automatische Vorgenasale und Clusterbuchstaben können von der Schreibung der Handschriften abweichen; `\` trennt.
- [ ] Annahmen: Ziffern und Satzzeichen unverändert, Großbuchstaben gelten wie Kleinbuchstaben.
