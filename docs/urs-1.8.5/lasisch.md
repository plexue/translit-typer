# Lasisch (lzz), Georgisch/Mchedruli (35 Buchstaben)

Stand: 2026-12-03. Status: Entwurf. Zielversion 1.8.5. Issue #186.

## Ist-Stand

Es gibt kein Schema `lzz`. Gelesen am 2026-12-03: `src/00b-kartvelian-armenian.js` (Blob `461a9480`, Stand main `be6b682`) mit `ka`; Suchauszug aus `src/32a-kartvelian.js` mit `xmf` und `sva`. Nicht gelesen: Tests, Hilfeseiten, Engine. Alle Eingaben sind deshalb Annahmen (Übernahme aus `ka`, `xmf`, `sva`).

## Alphabet

35 Buchstaben: die 33 heutigen georgischen plus ჲ (y, im Georgischen veraltet) und ჶ (f, aus dem Griechischen). Die Mingrelisch-Zeichen ჷ und ჸ gehören nicht dazu. Mchedruli hat keine Groß-/Kleinschreibung (`noCase`). Die Spalte "Latein" gibt die türkische Lazisch-Schreibung von 1984 (Lazoglu/Feurstein) wieder.

## Zeichentabelle

| Nr | Buchstabe | Codepoint | IPA | Latein (1984) | Eingabe | Status |
|----|-----------|-----------|-----|---------------|---------|--------|
| 1 | ა | U+10D0 | /ɑ/ | a | a | Annahme |
| 2 | ბ | U+10D1 | /b/ | b | b | Annahme |
| 3 | გ | U+10D2 | /ɡ/ | g | g | Annahme |
| 4 | დ | U+10D3 | /d/ | d | d | Annahme |
| 5 | ე | U+10D4 | /ɛ/ | e | e | Annahme |
| 6 | ვ | U+10D5 | /v/ | v | v | Annahme |
| 7 | ზ | U+10D6 | /z/ | z | z | Annahme |
| 8 | თ | U+10D7 | /t/ | t | t | Annahme |
| 9 | ი | U+10D8 | /i/ | i | i | Annahme |
| 10 | კ | U+10D9 | /kʼ/ | ǩ | k' | Annahme |
| 11 | ლ | U+10DA | /l/ | l | l | Annahme |
| 12 | მ | U+10DB | /m/ | m | m | Annahme |
| 13 | ნ | U+10DC | /n/ | n | n | Annahme |
| 14 | ო | U+10DD | /ɔ/ | o | o | Annahme |
| 15 | პ | U+10DE | /pʼ/ | p̌ | p' | Annahme |
| 16 | ჟ | U+10DF | /ʒ/ | j | zh | Annahme |
| 17 | რ | U+10E0 | /r/ | r | r | Annahme |
| 18 | ს | U+10E1 | /s/ | s | s | Annahme |
| 19 | ტ | U+10E2 | /tʼ/ | ť | t' | Annahme |
| 20 | უ | U+10E3 | /u/ | u | u | Annahme |
| 21 | ფ | U+10E4 | /p/ | p | p | Annahme |
| 22 | ქ | U+10E5 | /k/ | k | k | Annahme |
| 23 | ღ | U+10E6 | /ɣ/ | ğ | gh | Annahme |
| 24 | ყ | U+10E7 | /qʼ/ | q | q | Annahme |
| 25 | შ | U+10E8 | /ʃ/ | ş | sh | Annahme |
| 26 | ჩ | U+10E9 | /t͡ʃ/ | ç | ch | Annahme |
| 27 | ც | U+10EA | /t͡s/ | ʒ | ts | Annahme |
| 28 | ძ | U+10EB | /d͡z/ | ž | dz | Annahme |
| 29 | წ | U+10EC | /t͡sʼ/ | ǯ | ts' | Annahme |
| 30 | ჭ | U+10ED | /t͡ʃʼ/ | ç̌ | ch' | Annahme |
| 31 | ხ | U+10EE | /x/ | x | x, kh | Annahme |
| 32 | ჯ | U+10EF | /d͡ʒ/ | c | j | Annahme |
| 33 | ჰ | U+10F0 | /h/ | h | h | Annahme |
| 34 | ჲ | U+10F2 | /j/ | y | y | Annahme |
| 35 | ჶ | U+10F6 | /f/ | f | f | Annahme |

## Offene Fragen

1. Eingabe nach `ka` (zh, j, ch, ts) oder nach der lateinischen Lazisch-Schreibung (j → ჟ, c → ჯ, ç → ჩ, ʒ → ც)? Beide Systeme belegen dieselben Tasten verschieden (j, c).
2. Omniglot setzt im Beispieltext ფ̌ (ფ + U+030C) statt პ für /pʼ/. Soll das als Eingabevariante gelten?
3. Gehören ჷ und ჸ (aus `xmf`) zu `lzz`? Nach Wikipedia nein.
4. Eigenes Schema `lzz` oder Variante von `ka`/`xmf` (Varianten-Schalter 1.8.5)? Verhältnis zu Issue #96 (Tastenbelegung Mingrelisch)?
5. Dialekte (Ardeșen, Pazar, Hopa, Fındıklı, Vitze-Arkabi) kennen unterschiedliche Phoneme. Soll die Tabelle sie erwähnen? Nicht gelesen.
6. Prüftext: Omniglot-Gedicht "ანდღანი ფანდა ვარ ბზირათ" (Bahadır Keleş) als Beispiel für `lzz`.

## Quellen und Lesestand

- Omniglot, Laz (https://www.omniglot.com/writing/laz.htm): Text vollständig; Alphabet-Chart nur als Excel verlinkt, nicht gelesen.
- Wikipedia en, Laz language (https://en.wikipedia.org/wiki/Laz_language): vollständig, mit Tabelle Latein/Mchedruli/IPA.
- Wikipedia en, Georgian scripts (https://en.wikipedia.org/wiki/Georgian_scripts): nur Suchauszug; nennt 35 Buchstaben.
- Wikipedia en, Laz grammar (https://en.wikipedia.org/wiki/Laz_grammar): nur Suchauszug.
- Nicht gelesen: Wikipedia de, languages.fandom.com.
