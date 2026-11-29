# Lepcha (Róng), Entscheidungen Version 1.8.0

Stand: 2026-11-29. Teil 3 von 4 (Brahmi-Schriften).
Schema-ID (Vorschlag): `lep` (ISO 639-3 für Lepcha). Gruppe: Südasien, Schriftsystem: Indische Schriften (Brahmi).
Umsetzung (geplant): `src/35t-lepcha.js`, `src/40e-texts-lepcha.js`, `src/47n-register-brahmi.js`, `tests/lepcha.test.js`.
Quellen: r12a (Lepcha orthography notes), Wikipedia (Lepcha script), Unicode-Zeichendatenbank (Block U+1C00 bis U+1C4F, Unicode 15.0).

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|-----|-------|--------------|--------|-------|
| 1 | Vokale | `a` inhärent, `aa` ᰦ, `i` ᰧ, `o` ᰨ, `oo` ᰩ, `u` ᰪ, `uu` ᰫ, `e` ᰬ; Akzentformen `á ó ú` zusätzlich | bestätigt | 2026-11-29 |
| 2 | Medialen -y- und -r- | `y` oder `r` unmittelbar nach einem Konsonanten und vor einem Vokal wird zum Zeichen unter dem Buchstaben (`kra`, `kya`, `krya`); `\` erzwingt den vollen Buchstaben | bestätigt | 2026-11-29 |
| 3 | Verbindungen mit -l- | `kl gl pl fl bl ml hl` vor einem Vokal ergeben die sieben festen Buchstaben; andere Konsonanten + `l` ergeben zwei Buchstaben nacheinander | bestätigt | 2026-11-29 |
| 4 | Endkonsonanten | Konsonant ohne folgenden Vokal und mit vorhergehender Silbe ist ein Endzeichen, wenn er `k m l n p r t ng` ist; jeder andere Konsonant ohne Vokal bleibt der volle Buchstabe | bestätigt | 2026-11-29 |
| 5 | Endlaut ng | nach inhärentem a das Zeichen NYIN-DO, nach einem Vokalzeichen KANG, automatisch | bestätigt | 2026-11-29 |
| 6 | RAN-Zeichen | `^` ergibt SIGN RAN, als Letztes der Silbe einzugeben | bestätigt | 2026-11-29 |
| 7 | Retroflexe | `T Th D` ergeben TTA TTHA DDA; das Nukta-Zeichen U+1C37 entfällt (veraltete Schreibung) | bestätigt | 2026-11-29 |
| 8 | Vokal am Anfang | Vokal ohne Konsonant bekommt den Träger ᰣ (`a` ergibt ᰣ, `i` ergibt ᰣᰧ); `'` ist ebenfalls der Träger | bestätigt | 2026-11-29 |
| 9 | Ziffern und Satzzeichen | Ziffern werden nur mit `#` davor umgewandelt (`#2026`), sonst bleiben sie; Lepcha-Satzzeichen U+1C3B bis U+1C3F nicht umgesetzt | bestätigt (Auslegung von `#` siehe Annahme A1) | 2026-11-29 |
| 10 | Tabellen 1 bis 4 | wie unten | Entwurf | 2026-11-29 |
| 11 | Beispiele und Hinweis | wie unten, eigene Wörter und Ortsnamen | Entwurf | 2026-11-29 |

## Quellenlage

Gelesen: die r12a-Orthography-Notes (Stand 28. April 2026) und der Wikipedia-Artikel „Lepcha script“.

- Beide Quellen stimmen bei Buchstaben, Medialen, Endzeichen und Ziffern überein. r12a nennt 39 Grundbuchstaben als Anlaut: 35 Buchstaben (U+1C00 bis U+1C22, darunter 7 feste Verbindungen mit -l-), den Träger ᰣ und die drei neuen Retroflexen ᱍ ᱎ ᱏ.
- Endlaut ng: Nach inhärentem a steht ᰴ, sonst ᰵ (beide Quellen; Wikipedia nennt als Beispiele lang und lúng).
- Zeichenfolge in einer Silbe (r12a): Buchstabe, Nukta, Medial RA, Medial YA, Vokalzeichen, Endkonsonant, RAN.
- Abweichung bei U+1C36: Wikipedia führt es als Vokalzeichen „â“, mit ᰧ als „í“. r12a nennt es SIGN RAN, dessen Funktion umstritten ist. Es steht nur über einem Konsonanten mit inhärentem Vokal (auch dem Träger) oder mit ᰧ und wird nach allen Endkonsonanten eingegeben. Gewählt: RAN, wie in r12a; `ka^` ergibt also „â“, `ki^` „í“.
- Alltag: Lepcha-Schreiber benutzen heute meist Satzzeichen wie im Lateinischen; die Zeichen U+1C3B bis U+1C3F kommen nur in alten Texten vor (r12a). Das stützt Entscheidung 9.
- Nukta: Er gehört zur veralteten Schreibung der Retroflexen (r12a), deshalb entfällt er (Entscheidung 7).

## Regeln

1. Eine Silbe besteht aus Konsonant und Vokal (`a` für den inhärenten Vokal ist immer einzugeben, wie bei Hindi): `ka` ergibt ᰀ, `ki` ergibt ᰀᰧ.
2. Medialen: Folgt auf den Konsonanten ein `r` und/oder `y` (in dieser Reihenfolge) und dann ein Vokal, werden sie zu Zeichen. Folgt kein Vokal, bleiben sie eigene Konsonanten.
3. Verbindungen mit -l- werden nur dann zum festen Buchstaben, wenn ein Vokal folgt. Sonst wird die Verbindung getrennt: `kl` ohne Vokal ergibt Buchstabe `k` plus Endzeichen `l`.
4. Ein Konsonant ohne Vokal ist ein Endzeichen, wenn eine Silbe vorausgeht, noch kein Endzeichen in der Silbe steht und der Konsonant in der Liste steht. Sonst steht der volle Buchstabe.
5. `ng` vor einem Vokal ist der Buchstabe NGA; sonst ist es das Endzeichen. `n\g` trennt (Endzeichen `n`, dann `g`).
6. `\` verhindert jede Verbindung (Digraph, Medial, Verbindung mit l) und lässt Endzeichen zu.
7. Alle Buchstaben außer `T Th D` gelten klein und groß gleich. `T`, `Th` und `D` sind immer die Retroflexen; Namen klein schreiben (zum Beispiel `tashi`, nicht `Tashi`).
8. Alles andere (Satzzeichen, nicht erkannte Buchstaben) bleibt unverändert.

## Annahmen

- A1: `#` unmittelbar vor einer Ziffer wandelt die ganze Ziffernfolge in Lepcha-Ziffern um; das `#` entfällt. `#` ohne Ziffer bleibt stehen. Nicht von dir bestätigt, so aus der Aussage „wenn mit # markiert“ abgeleitet (wie bei Altüngarisch).
- A2: Das Programm bekommt einen eigenen Konverter (Typ `lepcha`), weil die Abugida-Engine keine Endzeichen, Medialen und Verbindungen kennt (Vorbild: Meetei Mayek).
- A3: Die Eingabetabelle (`map`) zeigt Buchstaben, Vokalzeichen, `^`, `'` und die Retroflexen. Endzeichen und Medialen stehen in den Hinweisen und Regeln.
- A4: `z` hat in dieser Fassung kein Zeichen. r12a nennt ᰙ auch für den Laut z (und ᰈ für ʒ). Die Frage ist offen; Eingaben ohne Eintrag bleiben unverändert.
- A5: Der Träger `'` kann wie ein Konsonant Medialen tragen (r12a: ᰊᰣᰤᰪ). `'ya` ergibt dann ᰣᰤ. Aus dem Beispiel von r12a abgeleitet, nicht von dir bestätigt.

## Tabelle 1: Buchstaben (Anlaut, mit inhärentem a)

| Eingabe | Zeichen | Unicode-Name |
|---------|---------|--------------|
| k | ᰀ | KA |
| kl | ᰁ | KLA |
| kh | ᰂ | KHA |
| g | ᰃ | GA |
| gl | ᰄ | GLA |
| ng | ᰅ | NGA |
| c | ᰆ | CA |
| ch | ᰇ | CHA |
| j | ᰈ | JA |
| ny | ᰉ | NYA |
| t | ᰊ | TA |
| th | ᰋ | THA |
| d | ᰌ | DA |
| n | ᰍ | NA |
| p | ᰎ | PA |
| pl | ᰏ | PLA |
| ph | ᰐ | PHA |
| f | ᰑ | FA |
| fl | ᰒ | FLA |
| b | ᰓ | BA |
| bl | ᰔ | BLA |
| m | ᰕ | MA |
| ml | ᰖ | MLA |
| ts | ᰗ | TSA |
| tsh | ᰘ | TSHA |
| dz | ᰙ | DZA |
| y | ᰚ | YA |
| r | ᰛ | RA |
| l | ᰜ | LA |
| h | ᰝ | HA |
| hl | ᰞ | HLA |
| v | ᰟ | VA |
| s | ᰠ | SA |
| sh | ᰡ | SHA |
| w | ᰢ | WA |
| T | ᱍ | TTA |
| Th | ᱎ | TTHA |
| D | ᱏ | DDA |
| ' | ᰣ | A (Träger) |

## Tabelle 2: Vokale

| Eingabe | Zeichen | Unicode-Name | ohne Konsonant |
|---------|---------|--------------|----------------|
| a | (kein Zeichen) | inhärentes a | ᰣ |
| aa, á | ᰦ | VOWEL SIGN AA | ᰣᰦ |
| i | ᰧ | VOWEL SIGN I | ᰣᰧ |
| o | ᰨ | VOWEL SIGN O | ᰣᰨ |
| oo, ó | ᰩ | VOWEL SIGN OO | ᰣᰩ |
| u | ᰪ | VOWEL SIGN U | ᰣᰪ |
| uu, ú | ᰫ | VOWEL SIGN UU | ᰣᰫ |
| e | ᰬ | VOWEL SIGN E | ᰣᰬ |

## Tabelle 3: Endzeichen

| Eingabe | Zeichen | Unicode-Name |
|---------|---------|--------------|
| k | ᰭ | CONSONANT SIGN K |
| m | ᰮ | CONSONANT SIGN M |
| l | ᰯ | CONSONANT SIGN L |
| n | ᰰ | CONSONANT SIGN N |
| p | ᰱ | CONSONANT SIGN P |
| r | ᰲ | CONSONANT SIGN R |
| t | ᰳ | CONSONANT SIGN T |
| ng nach inhärentem a | ᰴ | CONSONANT SIGN NYIN-DO |
| ng nach Vokalzeichen | ᰵ | CONSONANT SIGN KANG |

## Tabelle 4: Medialen, RAN, Ziffern

| Eingabe | Zeichen | Unicode-Name |
|---------|---------|--------------|
| y nach Konsonant, vor Vokal | ᰤ | SUBJOINED LETTER YA |
| r nach Konsonant, vor Vokal | ᰥ | SUBJOINED LETTER RA |
| ry | ᰥᰤ | RA + YA, in dieser Reihenfolge |
| ^ | ᰶ | SIGN RAN |
| #0 bis #9 | ᱀᱁᱂᱃᱄᱅᱆᱇᱈᱉ | DIGIT ZERO bis NINE |

Nicht enthalten: Nukta U+1C37, Satzzeichen U+1C3B bis U+1C3F.

## Beispiele (eigene Wörter, Ortsnamen; Ausgabe aus einem Prototyp der Regeln, nach dem Build prüfen)

| Nr. | Eingabe | Erwartete Ausgabe |
|-----|---------|-------------------|
| 1 | roong ring, mayel lyang, kalimpong, sikkim | ᰛᰩᰵ ᰛᰧᰵ, ᰕᰚᰬᰯ ᰜᰤᰴ, ᰀᰜᰧᰮᰎᰨᰵ, ᰠᰧᰭᰀᰧᰮ |
| 2 | gangtok, namchi, pelling, tashiding, yuksom | ᰃᰴᰊᰨᰭ, ᰍᰮᰇᰧ, ᰎᰬᰯᰜᰧᰵ, ᰊᰡᰧᰌᰧᰵ, ᰚᰪᰭᰠᰨᰮ |
| 3 | Sondertasten (siehe `src/40e-texts-lepcha.js`) | alle Tasten der Tabellen 1 bis 4 |

## Hinweistext (Entwurf, unter 450 Zeichen)

Lepcha (Róng) mit Latein-Eingabe nach r12a und Wikipedia. Ein Konsonant plus Vokal (a = inhärent) ist eine Silbe. Konsonant ohne Vokal nach einer Silbe: Endzeichen (k m l n p r t ng); y und r vor dem Vokal: Zeichen unter dem Buchstaben; kl gl pl fl bl ml hl: eigene Buchstaben; ^ = RAN, ' = Träger ᰣ. T Th D: ṭ ṭh ḍ. #12 ergibt Lepcha-Ziffern. \ trennt. Nicht von Muttersprachlern geprüft.

## Quellen

- r12a: Lepcha orthography notes (r12a.github.io/scripts/lepc/lep.html).
- Wikipedia: Lepcha script.
- Unicode-Block Lepcha, U+1C00 bis U+1C4F.
- Google Fonts: Noto Sans Lepcha (SIL OFL).

## Offene Punkte (auch in TODO.md eintragen)

- Auslegung von `#` (A1), Träger mit Medialen (A5), `z` als Alias für dza (A4).
- RAN wird überall zugelassen, auch wo r12a es nicht vorsieht (zum Beispiel nach `u`).
- Nukta, Satzzeichen U+1C3B bis U+1C3F nicht umgesetzt.
- Grenzfälle der Endkonsonanten-Regel (zum Beispiel `mangan` wird als ma-nga-n gelesen, `man\gan` trennt).
- Browsertest und `npm test` ausstehen.
