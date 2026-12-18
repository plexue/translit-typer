# Wiesenmari, Zeichenliste

Issue: #412. Hauptdatei: wiesenmari.md. Stand: 2026-12-18. Status: Entwurf.

## Zeichentabelle (Entwurf)

Schrift: Kyrillisch (36 Buchstaben). Format: ZL-Z10 (neun Spalten), IPA nach ZL-Z11. Quellen: Z = Zorina, Krylova, Jakimova, Mari Language, A Comprehensive Introduction, Kapitel Introduction (Alphabet; Ausschnitt); O = Omniglot, Beispieltext Wiesenmari (Ausschnitt); W = Wikipedia (en), Meadow Mari language (Ausschnitt). Die Quellen der Beispiele stehen hier (ZL-B11): Z, O, die Wiktionary-Wortlisten Eastern Mari adjectives und Eastern Mari nouns, das Wörterbuch Marij muter (https://pirogovlab.ru/marij-muter/slovar/, die 1500 häufigsten Wörter) und die Wortliste LangMap (https://langmaps.com/ru/wordmap/mhr). IPA: die Quelle Z gibt Vokale in IPA und Konsonanten in finno-ugrischer Transkription; die IPA-Werte der Konsonanten sind von Hand umgesetzt (Annahme, ZL-Z4). Für Ӧ nennt Z [ø], W /œ/ und der Spoken Corpus of Meadow Mari [ɵ]; die Liste folgt Z. Für Щ nennt Z /š́/, der Spoken Corpus [t͡ɕ] (Ausschnitt); die Liste behält [ɕ] (F5 entschieden, 2026-12-13). "heute" beschreibt den Code nach Lesen von `src/00-cyrillic-basis.js`, `src/04-cyrillic-more.js` und `src/41-context.js`, nicht nach Berechnung; `CTX.mhr` hat `e: eStart` (э nur am Wortanfang). Die Eingaben mit `_` (Ё) sind neu und im Code nicht vorhanden. Beispiele, die in den Quellen nur als Transkription stehen (Ф, Х, Ц, Щ und bei З das Wort `izi`), haben eine kyrillische Schreibung, die nicht in der Quelle steht; sie sind Annahme (ZL-B11). Zeilen 1 bis 36 sind in den Blöcken A bis C durchgesprochen (2026-12-13). Die Eingabe `yo` und `jo` ergibt й+о (Hinweis in wiesenmari.md, nicht in einer Zeile). Am 2026-12-15 wurde die Jotierung ergänzt (MHR11): `je`, `ja`, `ju` ergeben е, я, ю wie `ye`, `ya`, `yu`; `y` ergibt й neben einem Vokalbuchstaben, sonst ы (Zeilen 6, 11, 32, 35, 36). Am 2026-12-18 kam die ъ-Regel hinzu (MHR12, Zeilen 6, 7, 31, 35, 36): Vor е, я, ю, ё nach einem Konsonanten entsteht ъ, außer я, ю und ё nach н und л; ein Trenner (`\` oder `+`) unterdrückt das ъ. Die Sonderformen У', А.. und И.. nennt nur W (ohne Erläuterung); sie stehen nicht in Z und nicht in Wikipedia (ru) und sind in dieser Liste nicht geführt (F2 entschieden, 2026-12-13).

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|-----|---------|-----|--------|---------|-------|------------|----------|--------|
| 1 | А а | [a] | a | `a` | - | Z; heute: `a` | `ava` → ава; `ladyra` → ладыра | bestätigt (2026-12-13) |
| 2 | Б б | [b] | b | `b` | - | Z (nur in Lehnwörtern); heute: `b` | `bukva` → буква; `balet` → балет; `biblioteka` → библиотека | Entwurf (2026-12-13) |
| 3 | В в | [β], [v] | v | `v` | - | Z; heute: `v` | `ava` → ава; `pravazhe` → праваже | bestätigt (2026-12-13) |
| 4 | Г г | [ɡ], [ɣ] | g | `g` | - | Z; heute: `g` | `kugu` → кугу; `shoga` → шога | bestätigt (2026-12-13) |
| 5 | Д д | [d], [ð] | d | `d` | - | Z; heute: `d` | `da` → да; `dene` → дене; `tudo` → тудо | bestätigt (2026-12-13) |
| 6 | Е е | [e], [je], [ʲe] | e | `e`, `ye`, `je` | Kontext e (MHR5; Regeltyp offen, F4); Kontext ъ (MHR12; Regeltyp offen, F4) | Z; MHR5, MHR11, MHR12; heute: `e` (am Wortanfang э, `CTX.mhr`), `ye` | `yesh` → еш; `dene` → дене | bestätigt (2026-12-13); `je`: bestätigt (2026-12-15); ъ davor: bestätigt (2026-12-18) |
| 7 | Ё ё | [o], [jo] | yo | `jo_`, `yo_` | Kontext ъ (MHR12; Ausnahme nach н und л; Regeltyp offen, F4) | Z (nur in Lehnwörtern); MHR9, MHR12; heute: `yo`, `jo` (`jo` ergibt й+о) | `jo_rshik` → ёршик; `samolyo_t` → самолёт | bestätigt (2026-12-13); ъ davor: bestätigt (2026-12-18) |
| 8 | Ж ж | [ʒ] | zh | `zh` | - | Z; heute: `zh` | `lümnerzhe` → лӱмнерже; `pravazhe` → праваже | bestätigt (2026-12-13) |
| 9 | З з | [z] | z | `z` | - | Z; heute: `z`; heute: Beispiel Annahme (`izi`) | `izi` → изи; `kagaz` → кагаз | Annahme (2026-12-13) |
| 10 | И и | [i] | i | `i` | - | Z; heute: `i` | `ik` → ик; `iktör` → иктӧр | bestätigt (2026-12-13) |
| 11 | Й й | [j] | j | `j`, `y` | y-Kontext (MHR11; Regeltyp offen, F7) | Z; MHR11; heute: `j` | `joshkar` → йошкар; `jyr''yuzh` → йыръюж | bestätigt (2026-12-13); `y`: bestätigt (2026-12-15) |
| 12 | К к | [k] | k | `k` | - | Z; heute: `k` | `kugu` → кугу; `kushkesh` → кушкеш | bestätigt (2026-12-13) |
| 13 | Л л | [l], [lʲ] | l | `l` | - | Z; heute: `l` | `ladyra` → ладыра; `ulo` → уло | bestätigt (2026-12-13) |
| 14 | М м | [m] | m | `m` | - | Z; heute: `m` | `memnan` → мемнан; `namysysht` → намысышт | bestätigt (2026-12-13) |
| 15 | Н н | [n], [ɲ] | n | `n` | - | Z; heute: `n` | `nuno` → нуно; `dene` → дене | bestätigt (2026-12-13) |
| 16 | Ҥ ҥ | [ŋ] | ñ | `ng`, `ñ` | - | Z; heute vorhanden | `yeng` → еҥ; `pusheñge` → пушеҥге | bestätigt (2026-12-13) |
| 17 | О о | [o] | o | `o` | - | Z; heute: `o` | `oto` → ото; `tudo` → тудо | bestätigt (2026-12-13) |
| 18 | Ӧ ӧ | [ø] | ö | `oe`, `ö` | - | Z; heute vorhanden | `iktör` → иктӧр; `pör''yeng` → пӧръеҥ | bestätigt (2026-12-13) |
| 19 | П п | [p] | p | `p` | - | Z; heute: `p` | `pravazhe` → праваже; `pusheñge` → пушеҥге | bestätigt (2026-12-13) |
| 20 | Р р | [r] | r | `r` | - | Z; heute: `r` | `eryk` → эрык; `ladyra` → ладыра; `seryshte` → серыште | bestätigt (2026-12-13) |
| 21 | С с | [s] | s | `s` | - | Z; heute: `s` | `seryshte` → серыште; `sehr` → сэр | bestätigt (2026-12-13) |
| 22 | Т т | [t] | t | `t` | - | Z; heute: `t` | `tudo` → тудо; `tushto` → тушто | bestätigt (2026-12-13) |
| 23 | У у | [u] | u | `u` | - | Z; heute: `u` | `ulo` → уло; `nuno` → нуно | bestätigt (2026-12-13) |
| 24 | Ӱ ӱ | [y] | ü | `ue`, `ü` | - | Z; heute vorhanden | `lümnerzhe` → лӱмнерже; `shülysh` → шӱлыш; `küren` → кӱрен | bestätigt (2026-12-13) |
| 25 | Ф ф | [f] | f | `f` | - | Z (nur in Lehnwörtern); heute: `f` | `fakt` → факт; `shef` → шеф | Annahme (2026-12-13) |
| 26 | Х х | [χ] | x | `x`, `h`, `kh` | - | Z (nur in Lehnwörtern); heute: `x`, `h`, `kh` | `xor` → хор; `kolkhoz` → колхоз | Annahme (2026-12-13) |
| 27 | Ц ц | [t͡s] | c | `c` | - | Z (nur in Lehnwörtern); MHR6; heute: `ts` | `cex` → цех; `akcent` → акцент | Annahme (2026-12-13) |
| 28 | Ч ч | [t͡ɕ] | ch | `ch` | - | Z; heute: `ch` | `chyla` → чыла; `shochesh` → шочеш | bestätigt (2026-12-13) |
| 29 | Ш ш | [ʃ] | sh | `sh` | - | Z; heute: `sh` | `shke` → шке; `shochesh` → шочеш | bestätigt (2026-12-13) |
| 30 | Щ щ | [ɕ] | shch | `shch` | - | Z (nur in Lehnwörtern); MHR7; heute: `shch`, `sch`; heute: Beispiele Annahme (kein Mari-Beleg gefunden) | `borshch` → борщ; `obshchestvo` → общество | Annahme (2026-12-13) |
| 31 | Ъ ъ | - | `''` | `''`, ``` `` ``` | Kontext ъ (MHR12; Regeltyp offen, F4) | Z (Hartzeichen); MHR8, MHR12; heute: `"` | `pör''yeng` → пӧръеҥ; `jyr''yuzh` → йыръюж; `pöryeng` → пӧръеҥ | bestätigt (2026-12-13); automatisch vor е, я, ю, ё: bestätigt (2026-12-18) |
| 32 | Ы ы | [ɤ̘] | y | `y` | y-Kontext (MHR11; Regeltyp offen, F7) | Z; MHR11; heute: `y` | `chyla` → чыла; `yshtyshash` → ыштышаш; `ulyt` → улыт | bestätigt (2026-12-13); Regel: bestätigt (2026-12-15) |
| 33 | Ь ь | - | `'` | `'`, `` ` `` | - | Z (Weichzeichen); MHR8; heute: `'` | `lager'` → лагерь; `kol'mo` → кольмо | bestätigt (2026-12-13) |
| 34 | Э э | [e] | eh | `eh`, `e` | Kontext e (MHR5; Regeltyp offen, F4) | Z; MHR5; heute: `eh`, `e` (am Wortanfang, `CTX.mhr`) | `elyshte` → элыште; `poet` → поэт; `sehr` → сэр | bestätigt (2026-12-13) |
| 35 | Ю ю | [u], [ju], [ʲu] | yu | `yu`, `ju` | Kontext ъ (MHR12; Ausnahme nach н und л; Regeltyp offen, F4) | Z; MHR11, MHR12; heute: `yu` | `yuzh` → юж; `lyuvyra` → лювыра | bestätigt (2026-12-13); `ju`: bestätigt (2026-12-15); ъ davor: bestätigt (2026-12-18) |
| 36 | Я я | [a], [ja], [ʲa] | ya | `ya`, `ja` | Kontext ъ (MHR12; Ausnahme nach н und л; Regeltyp offen, F4) | Z; MHR11, MHR12; heute: `ya` | `yal` → ял; `arnya` → арня | bestätigt (2026-12-13); `ja`: bestätigt (2026-12-15); ъ davor: bestätigt (2026-12-18) |
