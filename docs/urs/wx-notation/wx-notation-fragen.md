# WX-Notation: offene Fragen

Stand: 18.12.2026. Beantwortet sind 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16, 19, 20, 21, 22, 23, 24, 25 und 26; die übrigen sind offen.

1. Eigene Schemata oder Schalter (W1)? Welche Kürzel (`guwx`, `pawx`, `tewx`)?
2. Gurmukhi ੳ und ੲ: keine ISCII-Position. Als Träger auf a und i legen oder eigene Codes?
3. Gurmukhi Tippi (ੰ): Unterscheidung von Bindi (ਂ) über `MV` oder über die vorhandene Regel der Engine?
4. Gurmukhi Addak (ੱ): Verdopplung des Folgekonsonanten (nicht verlustfrei umkehrbar) oder eigenes Zeichen?
5. Gurmukhi ਸ਼: `S` als eigener Buchstabe oder `sZ` als Nukta-Form?
6. ऱ / ఱ: `rZ` (Nukta-Form) oder anderer Weg? Y kommt nicht in Frage, weil das nächste Zeichen nach र im Unicode-Block ल ist.
7. Candra-Vokale ऍ ऑ: `EY`, `OY` sind Annahme. Die ISCII-Positionen sind nicht geprüft.
8. Telugu ౘ ౙ ఴ: Zuordnung offen.
9. Soll das Nukta bei Telugu entfallen (W6) oder mit U+0C3C geschrieben werden?
10. Addak über Aspirate (`ASPIRATE_OF` kennt nur lateinische Schreibweisen): Engine-Parameter nötig?
11. Welche Schriften folgen nach gu, pa, te (Issue #97 nennt `hi bn pa gu or ta te kn ml mr ne sa mai doi hne anp as`, später Newa)?
12. Bengali ব: Steht für b und v. Welche Taste ist bei der Rückumschrift kanonisch?
13. Bengali ৎ (U+09CE): keine ISCII-Position. Eigener Code oder Schreibung mit explizitem Virama?
14. Bengali ৰ ৱ (Assamesisch): gehören sie zu einem späteren Schema `aswx`?
15. Kannada ೞ (veraltet): Zuordnung offen, im Kannada-Block gibt es keine Entsprechung zu U+0934.
16. Malayalam ഴ als `lYY` (Annahme) und ഩ als `nZ` (Annahme): Passen sie, oder gibt es eine belegte Form?
17. Malayalam Chillu-Buchstaben (ൺ ൻ ർ ൽ ൾ ൿ): keine ISCII-Position. Eigener Code oder Schreibung mit explizitem Virama (`^`)?
18. Tamil und Odia (zurückgestellt): Tamil braucht ein eigenes Konzept, weil die WX-Form von der der anderen Schriften abweicht.
19. `hiwx`: Ersetzt es das vorhandene `hi` oder steht es daneben (W1)?
20. Hindi-Nukta-Formen: zerlegt (Buchstabe plus U+093C) oder vorkomponiert (U+0958 bis U+095F)?
21. Sanskrit: ॡ als `LY` (Annahme). Offen sind vedische Akzente und ॐ.
22. Marathi ॲ (candra A): Hat es eine ISCII-Position, und welche WX-Form?
23. Danda: Tasten `|` und `||` auch in WX, oder gibt es eine WX-eigene Form?
24. Maithili, Dogri, Chhattisgarhi, Angika und Nepali: eigene Schemata oder Aliase auf `hiwx`?

## Beantwortet am 13.12.2026

- Frage 19: `hiwx` steht neben `hi` (W9, bestätigt).
- Frage 20: Nukta zerlegt (W10, bestätigt).
- Frage 23: Danda `|` und `||` bleiben, nur für `hiwx` (W11, bestätigt). Für die anderen Schriften ist die Frage offen.

## Neu

25. Hindi: Sollen zusätzlich die Aliase `x` und `GY` des vorhandenen `hi` für क्ष und ज्ञ gelten, oder genügen `kR` und `jF` (W12)?
26. Ziffern: Sollen 0 bis 9 in den Devanagari-Schemata zu ०–९ werden (Nepali nutzt eigene Ziffern), oder unverändert bleiben? Gilt für alle Schemata. Vorläufig unverändert (W16).

## Beantwortet am 13.12.2026 (Nepali)

- Frage 23 für Nepali: Danda `|` und `||` bleiben in `newx` (W13, bestätigt).
- Kern bleibt unverändert (W14), Konjunkte `kR jF wr Sr` (W15) und Ziffern vorerst unverändert (W16), alle bestätigt.

## Beantwortet am 17.12.2026

- Frage 5: `S` und `sZ` ergeben beide ਸ਼ (W17, bestätigt).
- Frage 24: Eigene Schemata für Maithili, Dogri, Chhattisgarhi, Angika und Nepali (W8, bestätigt).

## Beantwortet am 18.12.2026

- Frage 6: `rY` ergibt ऱ (ISCII D0), `rZ` gilt zusätzlich (W18, bestätigt). Der Hinweis zur Unicode-Reihenfolge im Fragetext ist überholt.
- Frage 7: `EY` und `OY` ergeben ऍ und ऑ (ISCII AE und B2), `oV` ergibt ऒ (ISCII AF) (W22, bestätigt). Der Hinweis zu den ungeprüften ISCII-Positionen im Fragetext ist überholt.
- Frage 15: `PZ` ergibt ೞ (ISCII C9 mit Nukta) (W24, bestätigt). Der Hinweis auf die fehlende Entsprechung im Fragetext ist überholt.
- Frage 16: `lYY` ergibt ഴ (ISCII D3, belegt), `nZ` ergibt ഩ (keine ISCII-Position, Projektentscheidung) (W23, bestätigt). Die Annahmen im Fragetext sind damit entschieden.
- Frage 21: ॡ = `IZ`, ॐ = `zZ`, vedische Zeichen werden nicht umgesetzt (W19, bestätigt). Die Annahme `LY` im Fragetext ist überholt.
- Frage 22: ॲ bekommt keine Taste (W20, bestätigt).
- Frage 23 für Marathi und Sanskrit: Danda `|` und `||` bleiben (W21, bestätigt). Für Maithili, Dogri, Chhattisgarhi und Angika bleibt sie offen.
- Frage 23 für Maithili, Dogri, Chhattisgarhi und Angika: Danda `|` und `||` bleiben auch in `maiwx`, `doiwx`, `hnewx` und `anpwx` (W27, bestätigt). Der Hinweis "bleibt offen" im vorigen Eintrag ist damit überholt.
- Frage 25: In `hiwx` gibt es nur `kR` und `jF`, keine Aliase `x` und `GY` (W26, bestätigt). Grund: `x` ist in WX द, `GY` ergibt घ plus `Y`.
- Frage 26: In allen WX-Schemata ergibt eine ASCII-Ziffer die Ziffer der Schrift, `#` davor die westliche Ziffer (ER-Z1; W25, bestätigt). Der Vorbehalt "vorläufig unverändert (W16)" im Fragetext ist überholt.
- Frage 2: `uZ` ergibt ੳ, `iZ` ergibt ੲ (W29, bestätigt). Die Frage nach Trägern auf a und i ist damit entschieden.
- Frage 3: `M` ergibt Tippi oder Bindi nach dem vorangehenden Zeichen, `MZ` die Gegenform (W30, Entwurf; Regeltyp 9 in HS-W11). `MV` entfällt.
- Frage 4: Addak entsteht automatisch aus doppeltem Konsonanten nach kurzem Kontext und ist mit `Z` erzwingbar; Ausnahmen ਙ ਞ ਣ ਹ ੜ ਰ; `mm` und `nn` ergeben Tippi (W31, bestätigt). Der Hinweis zur Umkehrbarkeit im Fragetext ist überholt (Rückumschrift: doppelter Buchstabe oder `Z`).
- Frage 10: Ja, ein Parameter ist nötig: Tabelle Aspirat zu Grundbuchstabe in Regeltyp 9; `kK` ergibt ੱਖ (W32, bestätigt).
- Frage 9: `Z` nach einem Konsonanten ergibt in Telugu weiter den Grundbuchstaben, kein U+0C3C (W33, bestätigt). Die Frage nach der Schreibung mit U+0C3C ist damit entschieden.
- Frage 8: `lYY` ergibt ఴ (W34), `cZ` ergibt ౘ und `jZ` ergibt ౙ (W35), beide bestätigt; keine ISCII-Position, Projektentscheidungen. Die offene Zuordnung im Fragetext ist damit entschieden.
- Frage 12: `b` und `v` ergeben beide ব, Rückumschrift `b` (W36, bestätigt). Die Frage nach der kanonischen Taste ist damit entschieden.
- Frage 13: `wZ` ergibt ৎ (keine ISCII-Position, Projektentscheidung) (W37, bestätigt). Die Frage nach dem expliziten Virama ist damit entschieden.
- Frage 14: ৰ und ৱ gehören zu einem späteren Schema `aswx` und sind in `bnwx` nicht erreichbar (W38, bestätigt).
