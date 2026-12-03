# Abchasisch (ab), Kyrillisch (64 Buchstaben)

Stand: 2026-12-03. Status: Entwurf. Zielversion 1.8.4. Kein Issue zugeordnet (Stand 2026-12-03: keine Titelsuche-Treffer).

## Ist-Stand

Gelesen am 2026-12-03: `src/04-cyrillic-more.js` (Blob `7a61148b`, Stand main `be6b682`); dort steht das Schema `ab` ("Abchasisch") mit 17 Sondertasten (in der Tabelle mit * markiert). Nicht gelesen: `cyr()` (Basisabbildung), Tests, Hilfeseiten, Engine. Die Eingaben der einfachen Buchstaben sind deshalb Annahmen.

## Alphabet

Das heutige Alphabet (seit 1954) hat laut en-Wikipedia 58, inzwischen 64 Buchstaben. Die Tabelle folgt den 64. Einfaches к, п, т sind Ejektive; die Pulmonalen haben einen Haken (қ, ԥ, ҭ). Bei den Affrikaten ist es umgekehrt: ц und ч sind pulmonal, ҵ und ҷ ejektiv. ь und ә bilden Digraphen (Palatalisierung, Labialisierung), stehen aber als eigene Buchstaben im Alphabet.

Eingabevorschlag: ь = `'` nach dem Konsonanten; ә = `w` nach dem Konsonanten (bleibt wie im Code); Variantenzeichen `:` bleibt wie im Code.

## Zeichentabelle

| Nr | Buchstabe | Codepoint | IPA | Eingabe | Status |
|----|-----------|-----------|-----|---------|--------|
| 1 | А а | U+0430 | /a/ | a | Annahme |
| 2 | Б б | U+0431 | /b/ | b | Annahme |
| 3 | В в | U+0432 | /v/ | v | Annahme |
| 4 | Г г | U+0433 | /ɡ/ | g | Annahme |
| 5 | Гь гь | U+0433 U+044C | /ɡʲ/ | g' | Entwurf |
| 6 | Гә гә | U+0433 U+04D9 | /ɡʷ/ | gw | Entwurf |
| 7 | Ӷ ӷ | U+04F7 | /ʁ/ | gh* | Ist |
| 8 | Ӷь ӷь | U+04F7 U+044C | /ʁʲ/ | gh' | Entwurf |
| 9 | Ӷә ӷә | U+04F7 U+04D9 | /ʁʷ/ | ghw | Entwurf |
| 10 | Д д | U+0434 | /d/ | d | Annahme |
| 11 | Дә дә | U+0434 U+04D9 | /dʷ/ | dw | Entwurf |
| 12 | Е е | U+0435 | /e/ | e | Annahme |
| 13 | Ж ж | U+0436 | /ʐ/ | zh | Annahme |
| 14 | Жь жь | U+0436 U+044C | /ʒ/ | zh' | Entwurf |
| 15 | Жә жә | U+0436 U+04D9 | /ʒʷ/ | zhw | Entwurf |
| 16 | З з | U+0437 | /z/ | z | Annahme |
| 17 | Ӡ ӡ | U+04E1 | /d͡z/ | dz* | Ist |
| 18 | Ӡә ӡә | U+04E1 U+04D9 | /d͡ʑʷ/ | dzw | Entwurf |
| 19 | И и | U+0438 | /i/ | i | Annahme |
| 20 | К к | U+043A | /kʼ/ | k | Annahme |
| 21 | Кь кь | U+043A U+044C | /kʲʼ/ | k' | Entwurf |
| 22 | Кә кә | U+043A U+04D9 | /kʷʼ/ | kw | Entwurf |
| 23 | Қ қ | U+049B | /kʰ/ | q* | Ist |
| 24 | Қь қь | U+049B U+044C | /kʲʰ/ | q' | Entwurf |
| 25 | Қә қә | U+049B U+04D9 | /kʷʰ/ | qw | Entwurf |
| 26 | Ҟ ҟ | U+049F | /qʼ/ | k:* | Ist |
| 27 | Ҟь ҟь | U+049F U+044C | /qʲʼ/ | k:' | Entwurf |
| 28 | Ҟә ҟә | U+049F U+04D9 | /qʷʼ/ | k:w | Entwurf |
| 29 | Л л | U+043B | /l/ | l | Annahme |
| 30 | М м | U+043C | /m/ | m | Annahme |
| 31 | Н н | U+043D | /n/ | n | Annahme |
| 32 | О о | U+043E | /o/ | o | Annahme |
| 33 | П п | U+043F | /pʼ/ | p | Annahme |
| 34 | Ԥ ԥ | U+0525 | /pʰ/ | p:* | Ist |
| 35 | Р р | U+0440 | /r/ | r | Annahme |
| 36 | С с | U+0441 | /s/ | s | Annahme |
| 37 | Т т | U+0442 | /tʼ/ | t | Annahme |
| 38 | Тә тә | U+0442 U+04D9 | /tʷʼ/ | tw | Entwurf |
| 39 | Ҭ ҭ | U+04AD | /tʰ/ | t:* | Ist |
| 40 | Ҭә ҭә | U+04AD U+04D9 | /tʷʰ/ | t:w | Entwurf |
| 41 | У у | U+0443 | /u/ | u | Annahme |
| 42 | Ф ф | U+0444 | /f/ | f | Annahme |
| 43 | Х х | U+0445 | /χ/ | x* | Ist |
| 44 | Хь хь | U+0445 U+044C | /χʲ/ | x' | Entwurf |
| 45 | Хә хә | U+0445 U+04D9 | /χʷ/ | xw | Entwurf |
| 46 | Ҳ ҳ | U+04B3 | /ħ/ | h* | Ist |
| 47 | Ҳә ҳә | U+04B3 U+04D9 | /ħʷ/ | hw | Entwurf |
| 48 | Ц ц | U+0446 | /t͡sʰ/ | c* | Ist |
| 49 | Цә цә | U+0446 U+04D9 | /t͡ɕʷʰ/ | cw | Entwurf |
| 50 | Ҵ ҵ | U+04B5 | /t͡sʼ/ | ts:* | Ist |
| 51 | Ҵә ҵә | U+04B5 U+04D9 | /t͡ɕʷʼ/ | ts:w | Entwurf |
| 52 | Ч ч | U+0447 | /t͡ʃʰ/ | ch | Annahme |
| 53 | Ҷ ҷ | U+04B7 | /t͡ʃʼ/ | ch:* | Ist |
| 54 | Ҽ ҽ | U+04BD | /ʈ͡ʂʰ/ | ç* | Ist |
| 55 | Ҿ ҿ | U+04BF | /ʈ͡ʂʼ/ | ç:* | Ist |
| 56 | Ш ш | U+0448 | /ʂ/ | sh | Annahme |
| 57 | Шь шь | U+0448 U+044C | /ʃ/ | sh' | Entwurf |
| 58 | Шә шә | U+0448 U+04D9 | /ʃʷ/ | shw | Entwurf |
| 59 | Ы ы | U+044B | /ɨ/ | y* | Ist |
| 60 | Ҩ ҩ | U+04A9 | /ɥ/ | o:* | Ist |
| 61 | Џ џ | U+045F | /ɖ͡ʐ/ | j* | Ist |
| 62 | Џь џь | U+045F U+044C | /d͡ʒ/ | j' | Entwurf |
| 63 | Ь ь | U+044C | /◌ʲ/ | ' | Entwurf |
| 64 | Ә ә | U+04D9 | /◌ʷ/ | w* | Ist |

## Offene Fragen

1. Im Code stehen noch `ae` und `ä` → ә sowie `ya`, `yu`, `yo`, `ye` → ыа, ыу, ыо, ые. Bleibt `ae`/`ä`? Entfallen die vier `y`-Folgen? `ja`, `je`, `ju`, `jo` ergeben aktuell џа, џе, џу, џо (Nebeneffekt von `cyrx("џ")`).
2. Liefert `cyr()` Zeichen außerhalb des Alphabets (й, э, ё, ю, я, щ, ъ)? Nicht gelesen.
3. Tippkonflikte (z. B. `s` + `h`, `k` + `w`); Trefferpriorität der Engine nicht gelesen.
4. Zeichen `'`: hier ь; in Chinalugisch (T12) Ejektiv-Zeichen. Einheitliche Lösung gewollt?
5. Prüftext: Omniglot-Beispielsatz (UDHR Art. 1) als Test für `ab`.
6. IPA von И (Nr. 19), У (Nr. 41) und Е (Nr. 12): Die Quellen widersprechen sich. Vergleichstabelle der en-Wikipedia (Abkhaz alphabet): И /j(i), i(ː)/, У /u(ː), w(ɵ)/, Е /e/. Kapitel Schriftsystem (en-Wikipedia, Abkhaz language): И [i/jə/əj], У [u/wə/əw], Е [e̞/aj/ja]. Bis zu einer dritten Quelle bleiben /i/, /u/, /e/ stehen.

## Quellen und Lesestand

- Omniglot, Abkhaz (https://www.omniglot.com/writing/abkhaz.htm): Text vollständig; Alphabet-Tabelle nur als Grafik, nicht lesbar.
- Wikipedia de, Abchasische Sprache (https://de.wikipedia.org/wiki/Abchasische_Sprache): vollständig; nennt für Uslar 1862 37 Buchstaben.
- Wikipedia en, Abkhaz alphabet (https://en.wikipedia.org/wiki/Abkhaz_alphabet): vollständig, mit Vergleichstabelle und IPA; nennt für Uslar 1862 55 Buchstaben (Widerspruch zu de, für die Tabelle ohne Belang).
- IPA geprüft am 2026-12-03: Zeilen 23 bis 25 (қ, қь, қә) als aspirierte Laute /kʰ/, /kʲʰ/, /kʷʰ/. Die Vergleichstabelle der en-Wikipedia (Abkhaz alphabet) gibt /k/, /kʲ/, /kʷ/ an; dagegen nennen en-Wikipedia (Abkhaz language, Abkhaz phonology, Ka with descender nach Hewitt 2010, S. 18 bis 20), EURPhon (https://eurphon.info/languages/html?lang_id=63) und Phonology 2026, Bd. 43, e6 (Tabelle 1) kʰ, kʲʰ, kʷʰ. Zeilen 63 und 64: /◌ʲ/ und /◌ʷ/ nach en-Wikipedia (Abkhaz alphabet).
- Nicht gelesen: ru-Wikipedia, ab-Wikipedia, de-Wikipedia "Abchasisches Alphabet", languages.fandom.com; Hewitt 2010 und Chirikba 2003 nur als Suchausschnitt.
