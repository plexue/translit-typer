# WX-Notation (Eingabe für indische Schriften)

Issue: #97. Stand: 18.12.2026. Der Status steht je Eintrag; bestätigt sind W8 bis W29 und W31 bis W38; W28 und W30 sind Entwurf.

## Quellenstand

| Quelle | Stand |
|---|---|
| Issue #97 | vollständig |
| `src/01-indic.js`, `src/44-abugida-engine.js`, `src/43-keysof.js` | vollständig |
| Wikipedia "WX notation" | vollständig |
| Bharati, Chaitanya, Sangal 1996, Anhang B | nicht gelesen |
| ISCII-Tabelle (iscii91.pdf) | Ausschnitt (Wikipedia-Tabelle und Volltext IS 13194:1991 bei archive.org; Annex F nicht gelesen) |
| Omniglot, languages.fandom.com, eurphon.info | nicht gelesen |
| Registrierung und Beispiele für gu, pa, te (`34-regions`, `35-scriptgroups`, `47n`, `36`, `37`) | nicht gelesen |
| Registrierung und Beispiele für bn, kn, ml (`34-regions`, `35-scriptgroups`, `47n`, `36`, `37`) | nicht gelesen |
| irshadbhat/indic-wx-converter (README, Sprachliste) | Ausschnitt |
| Omniglot "Nepali", nepalilanguage.org (Alphabet), Lexilogos (Nepali-Tastatur), Eingabeseiten | Ausschnitt |
| Unicode 17 Kapitel 12, W3C Gurmukhi Layout Requirements, Keyman ITRANS Gurmukhi (zu W29 und W30) | Ausschnitt |
| ICANN Gurmukhi Referenz-LGR (2026) und Vorschlag (2019), Wikipedia "Gurmukhi" und "Gemination", A Reference Grammar of Punjabi, Punjabi-Wortlisten (zu W31 und W32) | Ausschnitt |
| Unicode 18 Telugu-Zeichentabelle, Vorschlag Telugu Sign Nukta (L2/19-401), Wikipedia "Telugu (Unicode block)" und "Telugu script" (zu W33 bis W35) | Ausschnitt |
| Wikipedia "Indian Script Code for Information Interchange" (Tabelle, Spalten Bengali, Assamese, Telugu), Unicode 4.1 (Khanda Ta), Wikipedia "Bengali (Unicode block)", IANA Bengali Root-Zone-LGR (zu W36 bis W38) | Ausschnitt |

## Ist-Stand

- Die Engine `buildIndic` verschiebt Devanagari-Tabellen per Offset in die Zielschrift (gu 0x180, pa 0x100, te 0x300).
- Die vorhandene Eingabe nutzt Großbuchstaben für Retroflexe (`T D N`). In WX ist `T` das ṭh.

## Entscheidungen

| Nr. | Entscheidung | Datum | Status |
|---|---|---|---|
| W1 | WX bekommt eigene Schemata je Schrift (zum Beispiel `guwx`, `pawx`, `tewx`) statt eines Schalters in den vorhandenen Schemata. Damit entfällt der Widerspruch bei `T D N`. | 13.12.2026 | Entwurf |
| W2 | Das Layout von Devanagari gilt als Kern. Jede Schrift mit demselben ISCII-Platz nutzt dieselben Tasten. | 13.12.2026 | Entwurf |
| W3 | Operatoren: `Y` = nächstes ISCII-Zeichen, `V` = vorheriges, `Z` = Nukta (laut Wikipedia). Es kommen keine neuen Buchstaben dazu. | 13.12.2026 | Annahme |
| W4 | `Z` allein ist der Avagraha, `Z` nach einem Konsonanten ist das Nukta. | 13.12.2026 | Annahme |
| W5 | Reihenfolge der Schriften: Gujarati, Gurmukhi, Telugu. Weitere Schriften folgen, sobald deren Zeichenlisten entworfen sind. | 13.12.2026 | Entwurf |
| W6 | Telugu ignoriert das Nukta (`Z` ergibt den Grundbuchstaben), wie die vorhandene Eingabe. | 13.12.2026 | Annahme |
| W7 | Zweite Gruppe: Bengali, Kannada, Malayalam (Schemata `bnwx`, `knwx`, `mlwx`, Offsets 0x80, 0x380, 0x400 laut `01-indic.js`). Tamil und Odia sind zurückgestellt. | 13.12.2026 | Entwurf |
| W8 | Dritte Gruppe: Devanagari-Sprachen Hindi, Marathi, Nepali, Sanskrit, Maithili, Dogri, Chhattisgarhi, Angika (Schemata `hiwx`, `mrwx`, `newx`, `sawx`, `maiwx`, `doiwx`, `hnewx`, `anpwx`, Offset 0). Der Kern gilt unverändert. Sprachspezifisches steht in der Zeichenliste. Beantwortet Frage 24 (eigene Schemata). | 13.12.2026 | bestätigt (17.12.2026) |
| W9 | `hiwx` steht neben dem vorhandenen `hi` und ersetzt es nicht. Grund: zwölf Tasten sind in WX anders belegt (`t T d D w x q z f L sh Sh` gegen `t T d D w x q z f L S R`). Beantwortet Frage 19. | 13.12.2026 | bestätigt |
| W10 | Hindi-Nukta-Formen (`kZ KZ gZ jZ dZ DZ PZ yZ`) werden zerlegt geschrieben, also Buchstabe plus U+093C, wie im vorhandenen `hi`. Beantwortet Frage 20. | 13.12.2026 | bestätigt |
| W11 | In `hiwx` bleiben `\|` und `\|\|` für Danda (।) und Doppel-Danda (॥). Gilt nur für `hiwx`. Beantwortet Frage 23 für Hindi. | 13.12.2026 | bestätigt |
| W12 | क्ष wird `kR`, ज्ञ wird `jF` (Konjunkt-Regel der Engine, keine eigene Taste). Zusätzliche Aliase `x` und `GY` sind nicht beschlossen (Frage 25). | 13.12.2026 | bestätigt |
| W13 | In `newx` bleiben `\|` und `\|\|` für Danda (।) und Doppel-Danda (॥), weil Nepali den Danda als Satzzeichen nutzt. Beantwortet Frage 23 für Nepali. | 13.12.2026 | bestätigt |
| W14 | `newx` behält den Kern unverändert (W2): ळ, ऌ, ॠ und die Nukta-Formen bleiben, auch wenn sie im Nepali-Alphabet (13 Vokale, 33 Konsonanten) fehlen. | 13.12.2026 | bestätigt |
| W15 | In `newx` werden क्ष = `kR`, ज्ञ = `jF`, त्र = `wr` und श्र = `Sr` über die Konjunkt-Regel der Engine geschrieben, ohne eigene Taste. Hinweis: त ist in WX `w`, nicht `t`. | 13.12.2026 | bestätigt |
| W16 | Ziffern 0 bis 9 bleiben in `newx` vorerst unverändert. Die Frage nach ०–९ gilt für alle Schemata und steht als Frage 26 offen. | 13.12.2026 | bestätigt; ersetzt durch W25 (18.12.2026) |
| W17 | Gurmukhi ਸ਼: Sowohl `S` als auch `sZ` ergeben ਸ਼. Beantwortet Frage 5. | 17.12.2026 | bestätigt |
| W18 | ऱ hat in ISCII die Position D0 (Hard RA, Southern Scripts) direkt nach र. `rY` ergibt ऱ (belegt), `rZ` gilt zusätzlich. Die Begründung in Frage 6 (Unicode-Reihenfolge) war falsch; maßgeblich ist die ISCII-Reihenfolge. Beantwortet Frage 6. | 18.12.2026 | bestätigt |
| W19 | `sawx`: ॡ = `IZ` (ISCII A7 mit Nukta), ॐ = `zZ` (ISCII A1 mit Nukta). Vedische Zeichen (ISCII Anhang G, Extension-Code) werden nicht umgesetzt, weil sie bei der Übertragung in andere Schriften ignoriert werden. Ersetzt die Annahme `LY`. Beantwortet Frage 21. | 18.12.2026 | bestätigt |
| W20 | `mrwx`: ॲ (U+0972) bekommt keine Taste, weil ISCII dafür keine Position hat. ऍ und ऑ bleiben `EY` und `OY`. Beantwortet Frage 22. | 18.12.2026 | bestätigt |
| W21 | In `mrwx` und `sawx` bleiben `\|` und `\|\|` für Danda (।) und Doppel-Danda (॥). Beantwortet Frage 23 für Marathi und Sanskrit; für `maiwx`, `doiwx`, `hnewx` und `anpwx` bleibt sie offen. | 18.12.2026 | bestätigt |
| W22 | `EY` und `OY` ergeben ऍ und ऑ (ISCII AE und B2, jeweils das nächste Zeichen nach ऐ und औ). `oV` ergibt ऒ (ISCII AF, das vorherige Zeichen vor ओ). Schriften ohne das Zeichen lassen die Taste weg. Beantwortet Frage 7. | 18.12.2026 | bestätigt |
| W23 | Malayalam: `lYY` ergibt ഴ (ISCII D3, ZHA, direkt nach ळ auf D2; belegt). `nZ` ergibt ഩ als Projektentscheidung, weil ISCII für ഩ keine Position hat; `nY` entfällt. Beantwortet Frage 16. | 18.12.2026 | bestätigt |
| W24 | Kannada: `PZ` ergibt ೞ (ISCII C9 mit Nukta; belegt). Für alle übrigen Konsonanten ergibt das Nukta in Kannada weiter den Grundbuchstaben. Beantwortet Frage 15. | 18.12.2026 | bestätigt |
| W25 | In allen WX-Schemata gilt ER-Z1 (`docs/urs-allgemein/eingabe-regeln.md`): Eine ASCII-Ziffer ergibt die Ziffer der Schrift, `#` unmittelbar vor einer Ziffer ergibt die westliche Ziffer, das `#` entfällt. Gilt für `hiwx`, `mrwx`, `newx`, `sawx`, `maiwx`, `doiwx`, `hnewx`, `anpwx`, `bnwx`, `knwx`, `mlwx` sowie `guwx`, `pawx` und `tewx` (Kürzel nach Frage 1). Die Ziffern je Schrift stehen in der Zeichenliste. Ersetzt W16. Beantwortet Frage 26. Offen bleiben ER-K1 (vorhandene Schemata), ER-K5 (Markdown-Modus) und ER-T2 (Trenner `+` gegen `Y`, `V`, `Z`). | 18.12.2026 | bestätigt (Nutzer, Option B) |
| W26 | `hiwx` hat für क्ष und ज्ञ nur die WX-Formen `kR` und `jF`, keine Aliase `x` und `GY`. Grund: `x` ist in WX द, und `GY` ergibt nach W3 घ plus `Y`, also ङ. Ergänzt W12. Beantwortet Frage 25. | 18.12.2026 | bestätigt (Nutzer) |
| W27 | In `maiwx`, `doiwx`, `hnewx` und `anpwx` bleiben `\|` und `\|\|` für Danda (।) und Doppel-Danda (॥), wie in `hiwx`, `newx`, `mrwx` und `sawx`. Ergänzt W21. Beantwortet Frage 23 für die übrigen vier Schemata. | 18.12.2026 | bestätigt (Nutzer, Option A) |
| W28 | Grundsatz zur Erreichbarkeit: In allen WX-Schemata ergibt dieselbe Taste das entsprechende Zeichen der jeweiligen Schrift (W2). Fehlt das Zeichen in einer Schrift, entfällt die Taste. Das übrige Verhalten (zum Beispiel Finales Virama, Nukta) folgt dem Standardverhalten der jeweiligen Sprache und Schrift. | 18.12.2026 | Entwurf (Nutzerwunsch, korrigiert am 18.12.2026; Wortlaut noch zu bestätigen) |
| W29 | Gurmukhi: In `pawx` ergibt `uZ` ੳ (U+0A73) und `iZ` ergibt ੲ (U+0A72). Beide haben keine ISCII-Position; die Form folgt W19 und W23. ਇ, ਈ, ਉ, ਊ bleiben die Einzelzeichen (Unicode-Empfehlung), ੳ plus Vokalzeichen entsteht nicht. Beantwortet Frage 2. | 18.12.2026 | bestätigt (Nutzer, Option A) |
| W30 | Gurmukhi: In `pawx` ergibt `M` Tippi (ੰ, U+0A70) oder Bindi (ਂ, U+0A02), je nach vorangehendem Zeichen. Tippi folgt auf bloßen Konsonanten, ਿ, ੁ, ੂ sowie ਅ und ਇ. Bindi folgt auf ਾ, ੀ, ੇ, ੈ, ੋ, ੌ sowie ਆ, ਈ, ਉ, ਊ, ਏ, ਐ, ਓ, ਔ. `MZ` ergibt die Gegenform. `z` bleibt Adak Bindi (ਁ), `MV` entfällt. Der Regeltyp ist HS-W11 (`docs/urs-allgemein/hilfe-und-schema.md`). Beantwortet Frage 3. | 18.12.2026 | Entwurf (Nutzer, Option C mit `MZ`; Wortlaut bestätigt, Eintrag bleibt Entwurf bis zur Prüfung im PR) |
| W31 | Gurmukhi Addak (ੱ, U+0A71): In `pawx` gilt: (1) Ein doppelt getippter Konsonant ergibt Addak plus Konsonant, wenn der Kontext davor kurz ist (bloßer Konsonant, ਿ, ੁ, ਅ, ਇ, ਉ) und der Konsonant nicht zur Ausnahmemenge gehört; Beispiel `pattA` ergibt ਪੱਤਾ. (2) Ausnahmemenge: ਙ, ਞ, ਣ, ਹ, ੜ und ਰ; erlaubt sind unter anderem ਵ, ਖ਼, ਗ਼ und ਲ਼. (3) `mm` und `nn` nach kurzem Kontext ergeben Tippi plus ਮ oder ਨ (ਕੰਮ, ਕੰਨ). (4) Sonst ergibt ein doppelter Konsonant zwei Buchstaben, auch nach langem Vokal. (5) `Z` unmittelbar nach einem Vokal und vor einem Konsonanten ergibt Addak; der Konsonant wird nur einmal getippt, die Bedingungen aus (1) und (2) entfallen (`pAZtA` ergibt ਪਾੱਤਾ). (6) Nach einem Konsonanten bleibt `Z` Nukta (W4); am Wortanfang bleiben `uZ` und `iZ` ੳ und ੲ (W29). (7) `Z` ohne Folgekonsonant bleibt als ASCII-Zeichen stehen. (8) Rückumschrift: Ein Addak, das (1) und (2) entspricht, wird zum doppelten Buchstaben, sonst entsteht `Z` plus Buchstabe; ein Tippi vor ਮ oder ਨ wird zu `M` plus Buchstabe. Der Regeltyp ist HS-W11 (Regeltyp 9). Beantwortet Frage 4. | 18.12.2026 | bestätigt (Nutzer; Optionen und Wortlaut am 18.12.2026) |
| W32 | Gurmukhi Addak vor Aspiraten: In `pawx` ergibt ein unaspirierter Konsonant plus sein Aspirat Addak plus Aspirat, unter den Bedingungen von W31 (`akK` ergibt ਅੱਖ, `pawWar` ergibt ਪੱਥਰ, `xuxX` ergibt ਦੁੱਧ). Zuordnung Aspirat zu Grundbuchstabe: `K`→`k`, `G`→`g`, `C`→`c`, `J`→`j`, `T`→`t`, `D`→`d`, `W`→`w`, `X`→`x`, `P`→`p`, `B`→`b`, auch für ਘ, ਝ, ਢ, ਧ, ਭ. `KK` ergibt zwei Buchstaben (ਖਖ). Die Folge ਕ plus ਖ nach kurzem Kontext braucht den Trenner `+` (ER-T2): `ak+Ka`. `Z` vor einem Aspirat ergibt Addak ohne die Bedingungen von W31 (`aZK` ergibt ਅੱਖ). Die Zuordnung ist ein Parameter von Regeltyp 9; die vorhandene `ASPIRATE_OF` kennt nur lateinische Schreibweisen und wird nicht genutzt. Rückumschrift: Addak vor einem Aspirat wird zu Grundbuchstabe plus Aspirat, wenn W31 zutrifft, sonst zu `Z` plus Aspirat. Beantwortet Frage 10. | 18.12.2026 | bestätigt (Nutzer, Option A; Wortlaut am 18.12.2026) |
| W33 | Telugu-Nukta: In `tewx` schreibt `Z` nach einem Konsonanten kein U+0C3C (Unicode 14), sondern ergibt wie bisher den Grundbuchstaben (W6 bleibt). Ausnahmen sind `rZ` (ఱ, W18), `cZ` und `jZ` (W35). Beantwortet Frage 9. | 18.12.2026 | bestätigt (Nutzer, Option A) |
| W34 | Telugu ఴ: `lYY` ergibt ఴ (U+0C34, archaisch). ISCII hat dafür keine Position (belegt: Die ISCII-Zeile D3 hat in der Telugu-Spalte keinen Eintrag); es ist eine Projektentscheidung nach dem Muster von W23. Rückumschrift `lYY`. Beantwortet Frage 8 (ఴ). | 18.12.2026 | bestätigt (Nutzer, Option A) |
| W35 | Telugu ౘ und ౙ: `cZ` ergibt ౘ (U+0C58), `jZ` ergibt ౙ (U+0C59). ISCII hat dafür keine Position; Projektentscheidung. Ausnahme von W6, wie `PZ` in Kannada (W24). Die Zeichen sind selten und werden meist durch చ und జ ersetzt. Beantwortet Frage 8 (ౘ ౙ). | 18.12.2026 | bestätigt (Nutzer, Option A) |
| W36 | Bengali ব: `b` und `v` ergeben beide ব. In ISCII ist das Bengali-Zeichen für BA und für VA (D4) dasselbe (U+09AC), `v` ist also ISCII-konform. Rückumschrift immer `b`. Beantwortet Frage 12. | 18.12.2026 | bestätigt (Nutzer, Option A) |
| W37 | Bengali ৎ: `wZ` ergibt ৎ (U+09CE, Khanda Ta). ISCII hat dafür keine Position (Unicode 4.1, außerhalb des ISCII-Bereichs); Projektentscheidung nach dem Muster von W23. Rückumschrift `wZ`. Beantwortet Frage 13. | 18.12.2026 | bestätigt (Nutzer, Option A) |
| W38 | Assamesisch ৰ (U+09F0, ISCII CF) und ৱ (U+09F1, ISCII D4) gehören zu einem späteren Schema `aswx` und sind in `bnwx` nicht erreichbar. `aswx` ist zurückgestellt, wie Tamil und Odia (W7). Beantwortet Frage 14. | 18.12.2026 | bestätigt (Nutzer, Option B) |

## Hinweise

- Zeichentabelle: `wx-notation-zeichenliste.md`. Offene Fragen: `wx-notation-fragen.md`.
- Beispiel: `hExarAbAx` ergibt in Telugu, Gujarati und Gurmukhi dasselbe Wort (Hyderabad). Der Wert ist noch nicht berechnet.

## Offene Punkte

Siehe `wx-notation-fragen.md`.
