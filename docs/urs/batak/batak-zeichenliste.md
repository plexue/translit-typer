# Batak: Zeichenliste

Datum: 2026-12-21. Issue: #716. Status: Gerüst, Zeilen folgen im Tabellenentwurf. Spalten nach `docs/urs-allgemein/zeichenlisten.md` (ZL-Z10); Varianten nach ZL-B9 (bei gleicher Schrift nur abweichende Zeilen). Quellen der Beispiele: noch nicht festgelegt.

## Toba (Standard, `bbc`)

Quellen: de.wikipedia.org (Batak (Schrift)); Unicode 18.0 Nameslist; Code `src/22a-batak.js`. IPA nach en.wikipedia.org (Ausschnitt), phonemisch, als Annahme.

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | ᯀ | /a/ | a | `a` | - | U+1BC0; heute: ind a | - | Entwurf (2026-12-21) |
| 2 | ᯄ | /ha/ | ha | `ha` | - | U+1BC4; Kongress 2022: ha als ᯄ (r12a, F1b); heute: h ergibt ᯂ | - | bestätigt (2026-12-21) |
| 3 | ᯄ᯦ | /ka/ | ka | `ka`, `qa` | - | U+1BC4 + U+1BE6; Kongress 2022: ka als ᯄ᯦ (r12a, F1b); nur am Silbenanfang (F1k, E12); heute: k, q ergeben ᯂ | - | bestätigt (2026-12-21) |
| 4 | ᯂ | /ha/, /ka/ | ha | `k` (am Silbenende) | Regeltyp 14 | U+1BC2, Unicode: "Toba letter ha or ka"; r12a: in Toba nur am Silbenende (F1k, E12); am Silbenanfang erzeugt das Schema es nicht (ZL-Z9, F1b) | batak: ᯅᯖᯂ᯲ | bestätigt (Nutzer, Option A, 2026-12-22) |
| 5 | ᯅ | /ba/ | ba | `ba` | - | U+1BC5 | - | Entwurf (2026-12-21) |
| 6 | ᯇ | /pa/ | pa | `pa`, `fa`, `va` | - | U+1BC7; heute: f, v ergeben ᯇ | - | Entwurf (2026-12-21) |
| 7 | ᯉ | /na/ | na | `na` | - | U+1BC9 | - | Entwurf (2026-12-21) |
| 8 | ᯋ | /wa/ | wa | `wa` | - | U+1BCB | - | Entwurf (2026-12-21) |
| 9 | ᯍ | /wa/ | wa | - | - | U+1BCD (Pakpak-WA); de.wikipedia nennt ᯍ auch für Toba, heute: Schema erzeugt es nicht | - | Entwurf (2026-12-21) |
| 10 | ᯎ | /ɡa/ | ga | `ga` | - | U+1BCE | - | Entwurf (2026-12-21) |
| 11 | ᯐ | /d͡ʒa/ | ja | `ja`, `za` | - | U+1BD0; heute: z ergibt ᯐ | - | Entwurf (2026-12-21) |
| 12 | ᯑ | /da/ | da | `da` | - | U+1BD1 | - | Entwurf (2026-12-21) |
| 13 | ᯒ | /ra/ | ra | `ra` | - | U+1BD2 | - | Entwurf (2026-12-21) |
| 14 | ᯔ | /ma/ | ma | `ma` | - | U+1BD4 | - | Entwurf (2026-12-21) |
| 15 | ᯖ | /ta/ | ta | `ta` | - | U+1BD6 (SOUTHERN TA); Unicode: ᯖ oder ᯗ; heute: ᯖ nach r12a | - | Entwurf (2026-12-21) |
| 16 | ᯗ | /ta/ | ta | - | - | U+1BD7 (NORTHERN TA); gleichwertige Form (F1a), Schema erzeugt es nicht | - | Entwurf (2026-12-21) |
| 17 | ᯘ | /sa/ | sa | `sa` | - | U+1BD8 | - | Entwurf (2026-12-21) |
| 18 | ᯛ | /ja/ | ya | `ya` | - | U+1BDB | - | Entwurf (2026-12-21) |
| 19 | ᯝ | /ŋa/ | nga | `nga` | - | U+1BDD | - | Entwurf (2026-12-21) |
| 20 | ᯞ | /la/ | la | `la` | - | U+1BDE | - | Entwurf (2026-12-21) |
| 21 | ᯠ | /ɲa/ | nya | `nya` | - | U+1BE0 | - | Entwurf (2026-12-21) |
| 22 | ᯚ᯦ | /t͡ʃa/ | ca | `ca` | - | U+1BDA + U+1BE6; Kongress 2022 übernimmt ca aus Angkola-Mandailing (r12a); de.wikipedia führt für Toba kein ca (F1e); heute: c ergibt ᯚ᯦ | - | bestätigt (2026-12-21) |
| 23 | ᯤ | /i/ | i | `i` | - | U+1BE4; heute: ind i | - | Entwurf (2026-12-21) |
| 24 | ᯥ | /u/ | u | `u` | - | U+1BE5; heute: ind u | - | Entwurf (2026-12-21) |
| 25 | ᯩ | /e/ | e | `e`, `é`, `è`, `ê` | - | U+1BE9 (VOWEL SIGN EE); heute: Notiztext, nicht geprüft | - | Entwurf (2026-12-21) |
| 26 | ᯪ | /i/ | i | `i` | - | U+1BEA, Zeichen hinter Konsonant | - | Entwurf (2026-12-21) |
| 27 | ᯬ | /o/ | o | `o` | - | U+1BEC | boru: ᯅᯬᯒᯮ | Annahme (2026-12-21) |
| 28 | ᯮ | /u/ | u | `u` | - | U+1BEE | boru: ᯅᯬᯒᯮ | Annahme (2026-12-21) |
| 29 | ᯰ | /ŋ/ | ng | `ng` | Regeltyp 14 | U+1BF0, nur am Silbenende | - | Entwurf (2026-12-21) |
| 30 | ᯱ | /h/ | h | - | - | U+1BF1; r12a: Endungs-h kommt in Toba nicht vor (F1m, E14); Schema erzeugt es nicht (ZL-Z9) | - | bestätigt (Nutzer, Option A, 2026-12-22) |
| 31 | ᯲ | - | - | - | Regeltyp 14 | U+1BF2 Pangolat; entsteht nach Konsonant ohne Vokal | - | Annahme (2026-12-21) |
| 32 | ᯼ | - | - | - | - | U+1BFC; Schema erzeugt es nicht (ZL-Z9) | - | Entwurf (2026-12-21) |
| 33 | ᯽ | - | - | - | - | U+1BFD; wie 32 | - | Entwurf (2026-12-21) |
| 34 | ᯾ | - | - | - | - | U+1BFE; wie 32 | - | Entwurf (2026-12-21) |
| 35 | ᯿ | - | - | - | - | U+1BFF; wie 32 | - | Entwurf (2026-12-21) |

## Karo

Quellen: de.wikipedia.org (Batak (Schrift)); Unicode 18.0 Nameslist; r12a (Ausschnitt); id.wikipedia.org (Surat Batak, Ausschnitt); Unicode N3320r (Ausschnitt). Übrige Zeilen wie Toba. Entfallen gegenüber Toba: ᯖ, ᯠ (nya), ᯚ᯦, ᯮ, ᯲ (ersetzt durch ᯳). sa wie Toba (ᯘ, F1j). Eingabe: Vorschlag, bis F2 entschieden ist.

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | ᯀ | /a/, /ha/ | ha | `a`, `ha` | - | U+1BC0; Unicode: a oder ha für Karo und Pakpak; kein eigenes ᯄ in Karo (E20) | hu: ᯀᯬ | bestätigt (Nutzer, Option A, 2026-12-22) |
| 2 | ᯂ | /ka/ | ka | `ka` | - | U+1BC2; Unicode: ka für Karo und Pakpak; `qa` nicht belegt (E21) | ku: ᯂᯬ | bestätigt (Nutzer, Option A, 2026-12-22) |
| 3 | ᯆ | /ba/ | ba | `ba` | - | U+1BC6; kein Tompi (N3320r, id.wikipedia, F1g) | batak: ᯆᯗᯂ᯳ | bestätigt (Nutzer, Option A, 2026-12-21) |
| 4 | ᯗ | /ta/ | ta | `ta` | - | U+1BD7; de.wikipedia; ᯖ entfällt in Karo (E22) | tu: ᯗᯬ | bestätigt (Nutzer, Option A, 2026-12-22) |
| 5 | ᯠ | /t͡ʃa/ | ca | `ca` | - | U+1BE0; Unicode: Karo ca als ᯠ oder ᯡ; in Karo kein nya (E23) | cu: ᯠᯬ | bestätigt (Nutzer, Option A, 2026-12-22) |
| 6 | ᯡ | /t͡ʃa/ | ca | - | - | U+1BE1; gleichwertig mit Nr. 5; Schema erzeugt es nicht (ZL-Z9, E23) | - | bestätigt (Nutzer, Option A, 2026-12-22) |
| 7 | ᯢ | /nda/ | nda | `nda` | - | U+1BE2; nur Karo; `\` trennt n, d, a (E24, Annahme) | ndu: ᯢᯬ | bestätigt (Nutzer, Option A, 2026-12-22) |
| 8 | ᯣ | /mba/ | mba | `mba` | - | U+1BE3; nur Karo; `\` trennt m, b, a (E25, Annahme) | mbu: ᯣᯬ | bestätigt (Nutzer, Option A, 2026-12-22) |
| 9 | ᯧ | /ə/ | ĕ | `ĕ` | - | U+1BE7; de.wikipedia, r12a; ᯨ ist in Karo Alternative für o (E19, E26) | kĕ: ᯂᯧ | bestätigt (Nutzer, Option A, 2026-12-23) |
| 10 | ᯫ | /i/ | i | - | - | U+1BEB (Karo I); r12a: Alternative zu ᯪ in Karo; gleichwertig, Schema erzeugt es nicht (ZL-Z9, E18) | - | bestätigt (Nutzer, Option A, 2026-12-22) |
| 11 | ᯨ | /o/ | o | - | - | U+1BE8 (Unicode: Pakpak E); r12a: in Karo Alternative für o; gleichwertig, Schema erzeugt es nicht (ZL-Z9, E19) | - | bestätigt (Nutzer, Option A, 2026-12-22) |
| 12 | ᯭ | /o/ | o | `o` | - | U+1BED; Karo o; nach Konsonant (E27); Anlautvokale siehe Nr. 15 und 16 | ko: ᯂᯭ; to: ᯗᯭ | bestätigt (Nutzer, Option A, 2026-12-23) |
| 13 | ᯬ | /u/ | u | `u` | - | U+1BEC; Karo u (de.wikipedia, r12a); nach Konsonant (E28); ᯮ entfällt in Karo; Anlautvokale siehe Nr. 15 und 16 | bu: ᯆᯬ | bestätigt (Nutzer, Option A, 2026-12-23) |
| 14 | ᯳ | - | - | - | Regeltyp 14 | U+1BF3 Panongonan; Karo und Simalungun; nur hinter Konsonant ohne Vokal, keine eigene Eingabe (E29) | bak: ᯆᯂ᯳ (Annahme) | bestätigt (Nutzer, Option A, 2026-12-23) |
| 15 | ᯀᯭ | /o/ | o | `o` (am Wortanfang) | - | U+1BC0 + U+1BED; Träger plus Vokalzeichen; Beleg: Kozok-Kurs Lektion 13 (Anlaut-o als ᯀ plus Vokalzeichen), Lektion 12 (ᯭ als Karo-o); kein Karo-Beispiel mit Anlaut-o (E48) | - | bestätigt (Nutzer, Option A; Quelle Kozok-Kurs L12, L13, 2026-12-25) |
| 16 | ᯥ | /u/ | u | `u` (am Wortanfang) | - | U+1BE5; Buchstabe U wie in Toba; Beleg: Unicode N3320r 7.1, Karo-Alphabet (E48) | - | bestätigt (Nutzer, Option A; Quelle N3320r 7.1, 2026-12-25) |
| 17 | ᯰ | /ŋ/ | ng | `ng` (am Silbenende) | Regeltyp 14 | U+1BF0; Beleg: r12a (auslautendes -ŋ in allen Sprachen), Hamburger Studie (E51) | - | bestätigt (Nutzer, Option A; Quelle r12a, 2026-12-25) |
| 18 | ᯱ | /h/ | h | `h` (am Silbenende) | Regeltyp 14 | U+1BF1; Beleg: r12a, Hamburger Studie (E52) | rah: ᯒᯱ (Annahme) | bestätigt (Nutzer, Option A; Quelle r12a, 2026-12-25) |
| 19 | ᯤ | /i/ | i | `i` (am Wortanfang) | - | U+1BE4; Buchstabe I wie in Toba; Beleg: Unicode N3320r 7.1, Karo-Alphabet (E56) | - | bestätigt (Nutzer, Option A; Quelle N3320r 7.1, 2026-12-26) |

## Simalungun

Quellen wie Karo; aksara-batak.com (Lektion 8, Ausschnitt). Übrige Zeilen wie Toba. Ersetzt gegenüber Toba: ᯀ, ᯂ, ᯇ, ᯋ, ᯎ, ᯒ, ᯔ, ᯘ, ᯛ, ᯞ, ᯪ, ᯲ (durch ᯳). Entfällt: ᯚ᯦. ba wie Toba (ᯅ, F1g); Beispiel batak: ᯅᯖᯃ᯳ (id.wikipedia).

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | ᯁ | /a/ | a | `a` | - | U+1BC1; r12a: Träger der Vokalzeichen; nur für `a`, ha bleibt ᯃ (E30) | - | bestätigt (Nutzer, Option A, 2026-12-23) |
| 2 | ᯃ | /ha/, /ka/ | ha | `ha`, `ka` | - | U+1BC3; Unicode: auch Simalungun ka (E31) | - | bestätigt (Nutzer, Option A, 2026-12-23) |
| 3 | ᯈ | /pa/ | pa | `pa`, `fa`, `va` | - | U+1BC8; f und v wie Toba; Beleg: r12a, Kongress 2022 Nr. 4 und 11 (indirekt) (E32) | - | bestätigt (Nutzer, Option B, 2026-12-25) |
| 4 | ᯌ | /wa/ | wa | `wa` | - | U+1BCC (E33) | - | bestätigt (Nutzer, Option A, 2026-12-23) |
| 5 | ᯏ | /ɡa/ | ga | `ga` | - | U+1BCF (Simalungun GA); Unicode, lontar.eu; F1l: ᯎ im Wort tiga (aksara-batak.com, Lektion 8) ist eine Abweichung der Quelle | - | bestätigt (Nutzer, Option A, 2026-12-22) |
| 6 | ᯓ | /ra/ | ra | `ra` | - | U+1BD3 (E34) | - | bestätigt (Nutzer, Option A, 2026-12-23) |
| 7 | ᯕ | /ma/ | ma | `ma` | - | U+1BD5 (E35) | - | bestätigt (Nutzer, Option A, 2026-12-23) |
| 8 | ᯙ | /sa/ | sa | `sa` | - | U+1BD9 (E36) | - | bestätigt (Nutzer, Option A, 2026-12-23) |
| 9 | ᯜ | /ja/ | ya | `ya` | - | U+1BDC (E37) | - | bestätigt (Nutzer, Option A, 2026-12-23) |
| 10 | ᯟ | /la/ | la | `la` | - | U+1BDF (E38) | - | bestätigt (Nutzer, Option A, 2026-12-23) |
| 11 | ᯫ | /i/ | i | `i` | - | U+1BEB (Karo I); r12a: Simalungun-i; Unicode-Anmerkung "haluan"; de.wikipedia nennt ᯪ (verworfen, F1i) | sirang: ᯙᯫᯓᯰ | bestätigt (Nutzer, Option A, 2026-12-22) |
| 12 | ᯙᯯ | /su/ | su | `su` | - | U+1BD9 + U+1BEF; Vokalzeichen nur bei Simalungun sa; allgemeines u siehe Nr. 16 (E39) | - | bestätigt (Nutzer, Option A, 2026-12-23) |
| 13 | ᯭ | /ou/ | ou | `ou` | - | U+1BED; Beleg: Unicode N3320r Abschnitt 3, VOWEL SIGN KARO O für ou bei den Simalungun (E40) | - | bestätigt (Nutzer, Option A; Quelle N3320r Abschnitt 3, 2026-12-23) |
| 14 | ᯳ | - | - | - | Regeltyp 14 | U+1BF3 Panongonan; nur hinter Konsonant ohne Vokal, keine eigene Eingabe (E41) | batak: ᯅᯖᯃ᯳ | bestätigt (Nutzer, Option A, 2026-12-23) |
| 15 | ᯤ | /i/ | i | `i` (am Wortanfang) | - | U+1BE4; Buchstabe I wie in Toba; Beleg: Unicode N3320r 7.3, Simalungun-Alphabet (E49) | - | bestätigt (Nutzer, Option A; Quelle N3320r 7.3, 2026-12-23) |
| 16 | ᯮ | /u/ | u | `u` (hinter Konsonant außer sa) | - | U+1BEE; wie Toba; Beleg: Kozok-Kurs Lektion 10, boru (E50) | boru: ᯅᯬᯓᯮ | bestätigt (Nutzer, Option A; Quelle Kozok-Kurs L10, 2026-12-25) |
| 17 | ᯰ | /ŋ/ | ng | `ng` (am Silbenende) | Regeltyp 14 | U+1BF0; belegt durch sirang (E51) | sirang: ᯙᯫᯓᯰ | bestätigt (Nutzer, Option A, 2026-12-23) |
| 18 | ᯥ | /u/ | u | `u` (am Wortanfang) | - | U+1BE5; Buchstabe U wie in Toba; Beleg: Unicode N3320r 7.3, Simalungun-Alphabet (E53) | - | bestätigt (Nutzer, Option A; Quelle N3320r 7.3, 2026-12-23) |
| 19 | ᯬ | /o/ | o | `o` (hinter Konsonant) | - | U+1BEC; wie Toba; Beleg: Kozok-Kurs Lektion 10 (E54) | boru: ᯅᯬᯓᯮ | bestätigt (Nutzer, Option A; Quelle Kozok-Kurs L10, 2026-12-25) |
| 20 | ᯱ | /h/ | h | `h` (am Silbenende) | Regeltyp 14 | U+1BF1; Beleg: r12a, Hamburger Studie (E52) | rah: ᯓᯱ (Annahme) | bestätigt (Nutzer, Option A; Quelle r12a, 2026-12-25) |
| 21 | ᯀᯬ | /o/ | o | `o` (am Wortanfang) | - | U+1BC0 + U+1BEC; Träger plus Vokalzeichen; Beleg: Kozok-Kurs Lektion 13 (Anlaut-o als ᯀ plus Vokalzeichen), für Simalungun nicht belegt; Träger und Vokalzeichen Annahme (E55) | - | bestätigt (Nutzer, Option B, 2026-12-26) |

## Angkola-Mandailing

Quellen wie Karo. Übrige Zeilen wie Toba. Ersetzt: ᯉ, ᯘ. Entfällt: ᯂ (E58).

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | ᯊ | /na/ | na | `na` | - | U+1BCA (E42) | - | bestätigt (Nutzer, Option A, 2026-12-23) |
| 2 | ᯚ | /sa/ | sa | `sa` | - | U+1BDA (E43) | - | bestätigt (Nutzer, Option A, 2026-12-23) |
| 3 | ᯚ᯦ | /t͡ʃa/ | ca | `ca` | - | U+1BDA + U+1BE6; wie Toba (E4, E43); Unicode N3320r: sa zu ca | - | bestätigt (Nutzer, Option A, 2026-12-23) |
| 4 | ᯰ | /ŋ/ | ng | `ng` (am Silbenende) | Regeltyp 14 | U+1BF0; Beleg: r12a (auslautendes -ŋ in allen Sprachen), Hamburger Studie (E51) | - | bestätigt (Nutzer, Option A; Quelle r12a, 2026-12-25) |
| 5 | ᯄ᯦ | /ka/ | ka | `ka` (am Silbenanfang) | - | U+1BC4 + U+1BE6; wie Toba (E5); Beleg: r12a, Mandailing (E58) | - | bestätigt (Nutzer, Option A; Quelle r12a, 2026-12-26) |
| 6 | ᯄ | /k/ | k | `k` (am Silbenende) | Regeltyp 14 | U+1BC4 mit Pangolat; Beleg: r12a, Mandailing: ᯄ für k nur am Silbenende (E58); gleiche Ausgabe wie h am Silbenende (E52), Rückumschrift nicht eindeutig | - | bestätigt (Nutzer, Option A; Quelle r12a, 2026-12-26) |

## Pakpak-Dairi

Quellen wie Karo. Übrige Zeilen wie Toba. Entfallen: ᯋ, ᯖ, ᯠ (nya), ᯚ᯦. ba wie Toba (ᯅ, F1g); Beispiel batak: ᯅᯗᯂ᯲ (id.wikipedia).

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | ᯀ | /a/, /ha/ | ha | `a`, `ha` | - | U+1BC0; Unicode: a oder ha für Karo und Pakpak; kein eigenes ᯄ in Pakpak-Dairi (E44) | - | bestätigt (Nutzer, Option A, 2026-12-23) |
| 2 | ᯂ | /ka/ | ka | `ka` | - | U+1BC2; Unicode: ka für Karo und Pakpak; `qa` nicht belegt (E45) | - | bestätigt (Nutzer, Option A, 2026-12-23) |
| 3 | ᯍ | /wa/ | wa | `wa` | - | U+1BCD (Pakpak-WA) (E46) | - | bestätigt (Nutzer, Option A, 2026-12-23) |
| 4 | ᯗ | /ta/ | ta | `ta` | - | U+1BD7; ᯖ entfällt in Pakpak-Dairi (E47) | batak: ᯅᯗᯂ᯲ | bestätigt (Nutzer, Option A, 2026-12-23) |
| 5 | ᯘ | /t͡ʃa/ | ca | `ca` | - | U+1BD8; Unicode: Pakpak sa oder ca; F1j: ᯙ in der r12a-Liste verworfen | - | bestätigt (Nutzer, Option A, 2026-12-22) |
| 6 | ᯨ | /ə/ | ĕ | `ĕ` | - | U+1BE8 (Pakpak E); r12a; N3320r nennt es als gelegentliche Form (F1h) | kĕ: ᯂᯨ | bestätigt (Nutzer, 2026-12-22) |
| 7 | ᯧ | /ə/ | ĕ | `ĕĕ` | - | U+1BE7; gleichwertig mit Nr. 6 (N3320r, F1h) | kĕĕ: ᯂᯧ | bestätigt (Nutzer, 2026-12-22) |
| 8 | ᯰ | /ŋ/ | ng | `ng` (am Silbenende) | Regeltyp 14 | U+1BF0; Beleg: r12a (auslautendes -ŋ in allen Sprachen), Hamburger Studie (E51) | - | bestätigt (Nutzer, Option A; Quelle r12a, 2026-12-25) |
| 9 | ᯱ | /h/ | h | `h` (am Silbenende) | Regeltyp 14 | U+1BF1; Beleg: Kozok-Kurs Lektion 7 (ᯱ nur in Simalungun, Pakpak und Karo; Beispiel podah in Pakpak: ᯇᯨᯑᯱ); r12a nennt ᯱ für Pakpak nicht (E52, E57) | podah: ᯇᯨᯑᯱ | bestätigt (Nutzer, Option A; Quelle Kozok-Kurs L7, 2026-12-26) |
