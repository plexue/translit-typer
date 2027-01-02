# Lasisch (lzz), Georgisch/Mchedruli (35 Buchstaben)

Stand: 2027-01-02 (Zielversion und Meilenstein, 2027-01-02; zuvor 2026-12-03). Status: Tabelle bestätigt (2026-12-03), Fragen 4 bis 6 offen. Zielversion 1.8.6. Issue #186 (Meilenstein 1.8.6; bestätigt, Nutzer, Option B, 2027-01-02). Verschoben am 2026-12-05 von `docs/urs-1.8.5/`.

## Ist-Stand

Es gibt kein Schema `lzz`. Gelesen am 2026-12-03: `src/00b-kartvelian-armenian.js` (Blob `461a9480`, Stand main `be6b682`) mit `ka`; Suchauszug aus `src/32a-kartvelian.js` mit `xmf` und `sva`. Nicht gelesen: Tests, Hilfeseiten, Engine. Die Eingaben sind aus `ka`, `xmf`, `sva` übernommen und am 2026-12-03 vom Nutzer bestätigt.

## Alphabet

35 Buchstaben: die 33 heutigen georgischen plus ჲ (y, im Georgischen veraltet) und ჶ (f, aus dem Griechischen). Die Mingrelisch-Zeichen ჷ und ჸ gehören nicht dazu. Mchedruli hat keine Groß-/Kleinschreibung (`noCase`). Die Spalte "Latein" gibt die türkische Lazisch-Schreibung von 1984 (Lazoglu/Feurstein) wieder.

## Zeichentabelle

| Nr | Buchstabe | Codepoint | IPA | Latein (1984) | Eingabe | Status |
|----|-----------|-----------|-----|---------------|---------|--------|
| 1 | ა | U+10D0 | /ɑ/ | a | a | bestätigt 2026-12-03 |
| 2 | ბ | U+10D1 | /b/ | b | b | bestätigt 2026-12-03 |
| 3 | გ | U+10D2 | /ɡ/ | g | g | bestätigt 2026-12-03 |
| 4 | დ | U+10D3 | /d/ | d | d | bestätigt 2026-12-03 |
| 5 | ე | U+10D4 | /ɛ/ | e | e | bestätigt 2026-12-03 |
| 6 | ვ | U+10D5 | /v/ | v | v | bestätigt 2026-12-03 |
| 7 | ზ | U+10D6 | /z/ | z | z | bestätigt 2026-12-03 |
| 8 | თ | U+10D7 | /t/ | t | t | bestätigt 2026-12-03 |
| 9 | ი | U+10D8 | /i/ | i | i | bestätigt 2026-12-03 |
| 10 | კ | U+10D9 | /kʼ/ | ǩ | k' | bestätigt 2026-12-03 |
| 11 | ლ | U+10DA | /l/ | l | l | bestätigt 2026-12-03 |
| 12 | მ | U+10DB | /m/ | m | m | bestätigt 2026-12-03 |
| 13 | ნ | U+10DC | /n/ | n | n | bestätigt 2026-12-03 |
| 14 | ო | U+10DD | /ɔ/ | o | o | bestätigt 2026-12-03 |
| 15 | პ | U+10DE | /pʼ/ | p̌ | p' | bestätigt 2026-12-03 |
| 16 | ჟ | U+10DF | /ʒ/ | j | zh | bestätigt 2026-12-03 |
| 17 | რ | U+10E0 | /r/ | r | r | bestätigt 2026-12-03 |
| 18 | ს | U+10E1 | /s/ | s | s | bestätigt 2026-12-03 |
| 19 | ტ | U+10E2 | /tʼ/ | ť | t' | bestätigt 2026-12-03 |
| 20 | უ | U+10E3 | /u/ | u | u | bestätigt 2026-12-03 |
| 21 | ფ | U+10E4 | /p/ | p | p | bestätigt 2026-12-03 |
| 22 | ქ | U+10E5 | /k/ | k | k | bestätigt 2026-12-03 |
| 23 | ღ | U+10E6 | /ɣ/ | ğ | gh | bestätigt 2026-12-03 |
| 24 | ყ | U+10E7 | /qʼ/ | q | q | bestätigt 2026-12-03 |
| 25 | შ | U+10E8 | /ʃ/ | ş | sh | bestätigt 2026-12-03 |
| 26 | ჩ | U+10E9 | /t͡ʃ/ | ç | ch | bestätigt 2026-12-03 |
| 27 | ც | U+10EA | /t͡s/ | ʒ | ts | bestätigt 2026-12-03 |
| 28 | ძ | U+10EB | /d͡z/ | ž | dz | bestätigt 2026-12-03 |
| 29 | წ | U+10EC | /t͡sʼ/ | ǯ | ts' | bestätigt 2026-12-03 |
| 30 | ჭ | U+10ED | /t͡ʃʼ/ | ç̌ | ch' | bestätigt 2026-12-03 |
| 31 | ხ | U+10EE | /x/ | x | x, kh | bestätigt 2026-12-03 |
| 32 | ჯ | U+10EF | /d͡ʒ/ | c | j | bestätigt 2026-12-03 |
| 33 | ჰ | U+10F0 | /h/ | h | h | bestätigt 2026-12-03 |
| 34 | ჲ | U+10F2 | /j/ | y | y | bestätigt 2026-12-03 |
| 35 | ჶ | U+10F6 | /f/ | f | f | bestätigt 2026-12-03 |

## Entschieden

1. Eingabe nach `ka` (ჟ = zh, ჯ = j). Die lateinische Lazisch-Schreibung (1984) bleibt Referenzspalte. Status: bestätigt, 2026-12-03.
2. პ bleibt `p'`; keine Eingabevariante mit ფ̌ (ფ + U+030C, so im Omniglot-Beispieltext). Status: bestätigt, 2026-12-03.
3. ჷ und ჸ (aus `xmf`) gehören nicht zu `lzz`. Status: bestätigt, 2026-12-03.

## Offene Fragen

4. Eigenes Schema `lzz` oder Variante von `ka`/`xmf` (Varianten-Schalter 1.8.5)? Verhältnis zu Issue #96 (Tastenbelegung Mingrelisch)?
5. Dialekte (Ardeșen, Pazar, Hopa, Fındıklı, Vitze-Arkabi) kennen unterschiedliche Phoneme. Soll die Tabelle sie erwähnen? Nicht gelesen.
6. Prüftext: Omniglot-Gedicht "ანდღანი ფანდა ვარ ბზირათ" (Bahadır Keleş) als Beispiel für `lzz`.

## Quellen und Lesestand

- Omniglot, Laz (https://www.omniglot.com/writing/laz.htm): Text vollständig; Alphabet-Chart nur als Excel verlinkt, nicht gelesen.
- Wikipedia en, Laz language (https://en.wikipedia.org/wiki/Laz_language): vollständig, mit Tabelle Latein/Mchedruli/IPA.
- Wikipedia en, Georgian scripts (https://en.wikipedia.org/wiki/Georgian_scripts): nur Suchauszug; nennt 35 Buchstaben.
- Wikipedia en, Laz grammar (https://en.wikipedia.org/wiki/Laz_grammar): nur Suchauszug.
- Nicht gelesen: Wikipedia de, languages.fandom.com.
