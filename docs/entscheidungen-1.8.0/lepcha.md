# Lepcha (Róng), Entscheidungen Version 1.8.0

Stand: 2026-11-29. Teil 3 von 4 (Brahmi-Schriften).
Schema-ID: `lep` (ISO 639-3 für Lepcha). Gruppe: Südasien, Schriftsystem: Indische Schriften (Brahmi).
Umsetzung: `src/35t-lepcha.js`, `src/40e-texts-lepcha.js`, `src/47n-register-brahmi.js`, `tests/lepcha.test.js`.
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
| 9 | Ziffern und Satzzeichen | Ziffern werden nur mit `#` davor umgewandelt (`#2026`), sonst bleiben sie; Lepcha-Satzzeichen U+1C3B bis U+1C3F nicht umgesetzt | bestätigt (Auslegung A1 bestätigt) | 2026-11-29 |
| 10 | `z` | Alias für `dz` (ᰙ), nach r12a | bestätigt | 2026-11-29 |
| 11 | Tabellen 1 bis 4 | wie unten | bestätigt (Freigabe zur Umsetzung) | 2026-11-29 |
| 12 | Träger mit Medialen (A5) | `'` trägt Medialen und Vokal wie ein Konsonant: `'ya` ergibt ᰣᰤ, `'rya` ergibt ᰣᰥᰤ (nach r12a: ᰊᰣᰤᰪ) | bestätigt | 2026-11-29 |
| 13 | Beispiele und Hinweis | wie unten, eigene Wörter und Ortsnamen | bestätigt (220/220 Tests, Browsertest ok) | 2026-11-29 |

## Quellenlage

Hinweis zur Quellenlage (korrigiert 2026-11-29): Das Abrufwerkzeug lieferte von der r12a-Seite (Stand 28. April 2026) und vom Wikipedia-Artikel „Lepcha script“ nur den Anfang. Die Aussagen unten stammen aus Suchauszügen, den Unicode-Namen und dem Wissen des Assistenten und sind nicht vollständig gegen die Seiten geprüft. Bitte die Seiten vollständig gegenlesen.

- r12a nennt 39 Grundbuchstaben als Anlaut: 35 Buchstaben (U+1C00 bis U+1C22, darunter 7 feste Verbindungen mit -l-), den Träger ᰣ und die drei neuen Retroflexen ᱍ ᱎ ᱏ.
- Endlaut ng: Nach inhärentem a steht ᰴ, sonst ᰵ (Wikipedia nennt als Beispiele lang und lúng).
- Zeichenfolge in einer Silbe (r12a): Buchstabe, Nukta, Medial RA, Medial YA, Vokalzeichen, Endkonsonant, RAN.
- Abweichung bei U+1C36: Wikipedia führt es als Vokalzeichen „â“, mit ᰧ als „í“. r12a nennt es SIGN RAN, dessen Funktion umstritten ist. Es steht nur über einem Konsonanten mit inhärentem Vokal (auch dem Träger) oder mit ᰧ und wird nach allen Endkonsonanten eingegeben. Gewählt: RAN, wie in r12a; `ka^` ergibt also „â“, `ki^` „í“.
- Alltag: Lepcha-Schreiber benutzen heute meist Satzzeichen wie im Lateinischen; die Zeichen U+1C3B bis U+1C3F kommen nur in alten Texten vor (r12a). Das stützt Entscheidung 9.
- Nukta: Er gehört zur veralteten Schreibung der Retroflexen (r12a), deshalb entfällt er (Entscheidung 7).

## Regeln

1. Eine Silbe besteht aus Konsonant und Vokal (`a` für den inhärenten Vokal ist immer einzugeben, wie bei Hindi): `ka` ergibt ᰀ, `ki` ergibt ᰀᰧ.
2. Medialen: Folgt auf den Konsonanten ein `r` und/oder `y` (in dieser Reihenfolge) und dann ein Vokal, werden sie zu Zeichen. Folgt kein Vokal, bleiben sie eigene Konsonanten. Das gilt auch für den Träger `'` (`'ya` ergibt ᰣᰤ; `'y` ohne Vokal ergibt ᰣᰚ).
3. Verbindungen mit -l- werden nur dann zum festen Buchstaben, wenn ein Vokal folgt. Sonst wird die Verbindung getrennt: `kl` ohne Vokal ergibt Buchstabe `k` plus Endzeichen `l`.
4. Ein Konsonant ohne Vokal ist ein Endzeichen, wenn eine Silbe vorausgeht, noch kein Endzeichen in der Silbe steht und der Konsonant in der Liste steht. Sonst steht der volle Buchstabe.
5. `ng` vor einem Vokal ist der Buchstabe NGA; sonst ist es das Endzeichen. `n\g` trennt (Endzeichen `n`, dann `g`).
6. `\` verhindert jede Verbindung (Digraph, Medial, Verbindung mit l) und lässt Endzeichen zu.
7. Alle Buchstaben außer `T Th D` gelten klein und groß gleich. `T`, `Th` und `D` sind immer die Retroflexen; Namen klein schreiben (zum Beispiel `tashi`, nicht `Tashi`).
8. Alles andere (Satzzeichen, nicht erkannte Buchstaben) bleibt unverändert.

## Annahmen

- A1 (bestätigt am 2026-11-29): `#` unmittelbar vor einer Ziffer wandelt die ganze Ziffernfolge in Lepcha-Ziffern um; das `#` entfällt. `#` ohne Ziffer bleibt stehen. Abgeleitet aus der Aussage „wenn mit # markiert“ (wie bei Altungarisch).
- A2: Das Programm bekommt einen eigenen Konverter (Typ `lepcha`), weil die Abugida-Engine keine Endzeichen, Medialen und Verbindungen kennt (Vorbild: Meetei Mayek).
- A3: Die Eingabetabelle (`map`, 52 Einträge) zeigt Buchstaben (mit `z`), die Vokale als Träger plus Zeichen, `^` und `'`. Endzeichen und Medialen stehen in den Hinweisen und Regeln.
- A4 (entschieden am 2026-11-29): `z` ist Alias für `dz` (ᰙ), weil r12a ᰙ auch für den Laut z nennt. r12a nennt ᰈ auch für ʒ; das ist nicht umgesetzt. Eingaben ohne Eintrag bleiben unverändert.
- A5 (bestätigt am 2026-11-29): Der Träger `'` trägt wie ein Konsonant Medialen (r12a: ᰊᰣᰤᰪ). `'ya` ergibt ᰣᰤ, `'rya` ergibt ᰣᰥᰤ. Ohne folgenden Vokal bleibt `'` allein, und `y` oder `r` sind eigene Konsonanten (`'y` ergibt ᰣᰚ).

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
| dz, z | ᰙ | DZA |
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

## Beispiele (eigene Wörter, Ortsnamen)

| Nr. | Eingabe | Ausgabe |
|-----|---------|---------|
| 1 | roong ring, mayel lyang, kalimpong, sikkim | ᰛᰩᰵ ᰛᰧᰵ, ᰕᰚᰬᰯ ᰜᰤᰴ, ᰀᰜᰧᰮᰎᰨᰵ, ᰠᰧᰭᰀᰧᰮ |
| 2 | gangtok, namchi, pelling, tashiding, yuksom | ᰃᰴᰊᰨᰭ, ᰍᰮᰇᰧ, ᰎᰬᰯᰜᰧᰵ, ᰊᰡᰧᰌᰧᰵ, ᰚᰪᰭᰠᰨᰮ |
| 3 | Sondertasten (siehe `src/40e-texts-lepcha.js`) | alle Tasten der Tabellen 1 bis 4, dazu `za`, `ki^`, `'a`, `'i`, `'ya` |

## Hinweistext (unter 450 Zeichen)

Lepcha (Róng) mit Latein-Eingabe nach r12a und Wikipedia. Konsonant plus Vokal (a = inhärent) ist eine Silbe. Konsonant ohne Vokal nach einer Silbe: Endzeichen (k m l n p r t ng); y und r vor dem Vokal: Zeichen unter dem Buchstaben; kl gl pl fl bl ml hl: eigene Buchstaben; z = dz; ^ = RAN, ' = Träger ᰣ (auch mit y/r: 'ya). T Th D: ṭ ṭh ḍ (nur groß). #12 ergibt Lepcha-Ziffern. \ trennt. Nicht von Muttersprachlern geprüft.

## Technik

- Eigener Konverter `convertLepcha` (Typ `lepcha`), angemeldet in `src/47n-register-brahmi.js`. Die Abugida-Engine bleibt unverändert.
- Aufbau: Die Eingabe wird in Zeichen (Konsonant, Vokal, Träger, RAN, Trenner, Ziffernblock) zerlegt, dann werden je Silbe Buchstabe, Medialen, Vokal und Endzeichen gesetzt. Alle Zeichen liegen im Basisbereich (U+1C00 bis U+1C4F).
- 52 Einträge in der Eingabetabelle (39 Buchstaben inklusive `z`, 11 Vokale, `^` und `'`).
- Schrift: Noto Sans Lepcha (Google Fonts, SIL OFL). Link in `index.html`, Eintrag in `style.css`; Vermerk in `NOTICE.md` kommt im letzten PR.
- Test: `npm test` meldete 220 von 220 Tests bestanden, der Browsertest ist bestanden (Meldung 2026-11-29, Commits `6926af4`, `b9d3540`, `fe0dd16`).

## Quellen

- r12a: Lepcha orthography notes (r12a.github.io/scripts/lepc/lep.html).
- Wikipedia: Lepcha script.
- Unicode-Block Lepcha, U+1C00 bis U+1C4F.
- Google Fonts: Noto Sans Lepcha (SIL OFL).

## Offene Punkte (auch in TODO.md eintragen)

- Quellen vollständig gegenlesen (r12a, Wikipedia), besonders Medialen, Endzeichen, ng-Regel und RAN.
- `ʒ` für ᰈ (r12a) nicht umgesetzt.
- RAN wird überall zugelassen, auch wo r12a es nicht vorsieht (zum Beispiel nach `u`).
- Nukta, Satzzeichen U+1C3B bis U+1C3F nicht umgesetzt.
- Grenzfälle der Endkonsonanten-Regel (zum Beispiel `mangan` wird als ma-nga-n gelesen, `man\gan` trennt).
- Namen mit Großbuchstaben `T` oder `D` am Wortanfang werden retroflex (klein schreiben).
