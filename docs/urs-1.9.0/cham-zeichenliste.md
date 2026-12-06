# Cham: Zeichenliste (Entwurf)

Stand: 06.12.2026. Grundlage: [Wikipedia en: Cham script](https://en.wikipedia.org/wiki/Cham_alphabet) (vollständig gelesen). Spalten „Name“ und „IPA“ stammen von dort (Namen sind die Namen von Wikipedia, nicht die Unicode-Namen; Unicode-Tafel nicht gelesen). Die Spalte „Eingabe“ ist ein Vorschlag (Annahme, C3). „-“ heißt: kein Wert in der Quelle. Alle Zeilen: Entwurf.

Eingabegrundsätze (Annahme): ASCII-Latein; längste Übereinstimmung gilt; `^` nach einem Buchstaben ergibt ein Zeichen mit â (Beispiel `ng^`, `a^`); `'` hinter `e` ergibt é; ein Trenner `+` trennt Buchstaben, die sonst zusammenfallen würden.

## A. Anlautkonsonanten

| Cham | Codepoint | Name | IPA (Wikipedia) | Eingabe | Hinweis | Beispiel |
|---|---|---|---|---|---|---|
| ꨆ | U+AA06 | ka | /k/ | k | | `ka` → ꨆ |
| ꨇ | U+AA07 | kha | /kʰ/ | kh | | `kha` → ꨇ |
| ꨈ | U+AA08 | ga | /ɡ͡ɣ/ ~ /k/ | g | | `ga` → ꨈ |
| ꨉ | U+AA09 | gha | /ɡʱ/ ~ /kʰ/ | gh | | `gha` → ꨉ |
| ꨊ | U+AA0A | ngâ | /ŋ/ | ng^ | Nasal mit inhärentem [ɨ] (F4) | `ng^` → ꨊ |
| ꨋ | U+AA0B | nga | /ŋ/ | ng | | `nga` → ꨋ |
| ꨌ | U+AA0C | ca | /c/ | c | | `ca` → ꨌ |
| ꨍ | U+AA0D | cha | /cʰ/ | ch | | `cha` → ꨍ |
| ꨎ | U+AA0E | ja | /d͡ʑ/ ~ /c/ | j | | `ja` → ꨎ |
| ꨏ | U+AA0F | jha | /d͡ʑʱ/ ~ /cʰ/ | jh | | `jha` → ꨏ |
| ꨐ | U+AA10 | nyâ | /ɲ/ | ny^ | Nasal mit inhärentem [ɨ] (F4) | `ny^` → ꨐ |
| ꨑ | U+AA11 | nya | /ɲ/ | ny | | `nya` → ꨑ |
| ꨒ | U+AA12 | nja | /j/ | nj | IPA bei Wikipedia /j/, ungewöhnlich (F6) | `nja` → ꨒ |
| ꨓ | U+AA13 | ta | /t̪/ | t | | `ta` → ꨓ |
| ꨔ | U+AA14 | tha | /t̪ʰ/ | th | | `tha` → ꨔ |
| ꨕ | U+AA15 | da | /d̪/ ~ /t̪/ | d | | `da` → ꨕ |
| ꨖ | U+AA16 | dha | /d̪ʱ/ ~ /t̪ʰ/ | dh | | `dha` → ꨖ |
| ꨗ | U+AA17 | nâ | /n/ | n^ | Nasal mit inhärentem [ɨ] (F4) | `n^` → ꨗ |
| ꨘ | U+AA18 | na | /n/ | n | | `na` → ꨘ |
| ꨙ | U+AA19 | nda | /ɗ/ | nd | Implosiv | `nda` → ꨙ |
| ꨚ | U+AA1A | pa | /p/ | p | | `pa` → ꨚ |
| ꨛ | U+AA1B | ppa | /p/ | pp | | `ppa` → ꨛ |
| ꨜ | U+AA1C | pha | /pʰ/ | ph | | `pha` → ꨜ |
| ꨝ | U+AA1D | ba | /b/ ~ /p/ | b | | `ba` → ꨝ |
| ꨞ | U+AA1E | bha | /bʱ/ ~ /pʰ/ | bh | | `bha` → ꨞ |
| ꨟ | U+AA1F | mâ | /m/ | m^ | Nasal mit inhärentem [ɨ] (F4) | `m^` → ꨟ |
| ꨠ | U+AA20 | ma | /m/ | m | | `ma` → ꨠ |
| ꨡ | U+AA21 | mba | /ɓ/ | mb | Implosiv | `mba` → ꨡ |
| ꨢ | U+AA22 | ya | /j/ | y | | `ya` → ꨢ |
| ꨣ | U+AA23 | ra | /ɾ/ | r | | `ra` → ꨣ |
| ꨤ | U+AA24 | la | /l/ | l | | `la` → ꨤ |
| ꨥ | U+AA25 | wa | /w/ | w | Wikipedia nennt das Zeichen auch als Auslaut -w | `wa` → ꨥ |
| ꨦ | U+AA26 | ṣa | /s/ | ss | | `ssa` → ꨦ |
| ꨧ | U+AA27 | sa | /s/ | s | | `sa` → ꨧ |
| ꨨ | U+AA28 | ha | /h/ | h | | `ha` → ꨨ |

## B. Selbstständige Vokale

| Cham | Codepoint | Name | IPA | Eingabe | Hinweis | Beispiel |
|---|---|---|---|---|---|---|
| ꨀ | U+AA00 | a | - | a (Wortanfang) | Träger für die übrigen Anfangsvokale (Wikipedia) | `a` → ꨀ |
| ꨁ | U+AA01 | i | - | i (Wortanfang) | | `i` → ꨁ |
| ꨂ | U+AA02 | u | - | u (Wortanfang) | | `u` → ꨂ |
| ꨃ | U+AA03 | é | - | e' (Wortanfang) | | `e'` → ꨃ |
| ꨄ | U+AA04 | ai | - | ai (Wortanfang) | | `ai` → ꨄ |
| ꨅ | U+AA05 | o | - | o (Wortanfang) | | `o` → ꨅ |

## C. Abhängige Vokalzeichen (hier mit ka)

IPA nennt Wikipedia nicht („Werte offen“, F7). Die Einträge in der Spalte „Zeichen“ sind die Folgen aus der Wikipedia-Tabelle.

| Zeichen | Codepoints | Wikipedia | Eingabe | Beispiel |
|---|---|---|---|---|
| ꨩ | U+AA29 | -ā | aa | `kaa` → ꨆꨩ |
| ꨪ | U+AA2A | -i | i | `ki` → ꨆꨪ |
| ꨫ | U+AA2B | -ī | ii | `kii` → ꨆꨫ |
| ꨬ | U+AA2C | -ei | ei | `kei` → ꨆꨬ |
| ꨭ | U+AA2D | -u | u | `ku` → ꨆꨭ |
| ꨭꨩ | U+AA2D U+AA29 | -ū | uu | `kuu` → ꨆꨭꨩ |
| ꨮ | U+AA2E | -e | e | `ke` → ꨆꨮ |
| ꨮꨩ | U+AA2E U+AA29 | -ē | ee | `kee` → ꨆꨮꨩ |
| ꨯꨮ | U+AA2F U+AA2E | -é | e' | `ke'` → ꨆꨯꨮ |
| ꨯꨮꨩ | U+AA2F U+AA2E U+AA29 | -é (lang) | e'e | `ke'e` → ꨆꨯꨮꨩ |
| ꨯ | U+AA2F | -o | o | `ko` → ꨆꨯ |
| ꨯꨩ | U+AA2F U+AA29 | -ō | oo | `koo` → ꨆꨯꨩ |
| ꨰ | U+AA30 | -ai | ai | `kai` → ꨆꨰ |
| ꨯꨱ | U+AA2F U+AA31 | -ao | ao | `kao` → ꨆꨯꨱ |
| ꨲ | U+AA32 | -â | a^ | `ka^` → ꨆꨲ |
| ꨲꨩ | U+AA32 U+AA29 | -â (lang) | a^a | `ka^a` → ꨆꨲꨩ |
| ꨮꨭ | U+AA2E U+AA2D | -au | au | `kau` → ꨆꨮꨭ |

Der inhärente Vokal ist /a/ bei den meisten Buchstaben und [ɨ] bei den vier Nasalen ꨊ ꨐ ꨗ ꨟ (Wikipedia); der Unterschied zwischen Wikipedia en (â) und de (eu) steht in F4.

## D. Konsonantenzeichen (Medialen)

| Zeichen | Codepoint | Wikipedia | Eingabe | Beispiel |
|---|---|---|---|---|
| ◌ꨳ | U+AA33 | -ia | y vor Vokal | `kya` → ꨆꨳ |
| ◌ꨴ | U+AA34 | -ra | r vor Vokal | `kra` → ꨆꨴ |
| ◌ꨵ | U+AA35 | -la | l vor Vokal | `kla` → ꨆꨵ |
| ◌ꨶ | U+AA36 | -ua | w vor Vokal | `kwa` → ꨆꨶ |

Wikipedia schreibt `kia`, `kra`, `kla`, `kua`; die Eingabe mit `y` und `w` ist ein Vorschlag (F9).

## E. Auslautkonsonanten

Cham hat kein Virama; Auslaute sind eigene Zeichen, ein Kombizeichen oder ꨥ (Wikipedia). IPA: abgeleitet aus der Anlautzeile (Annahme).

| Zeichen | Codepoint | Wikipedia | IPA | Eingabe | Beispiel |
|---|---|---|---|---|---|
| ꩀ | U+AA40 | -k | /k/ | k am Silbenende | `kak` → ꨆꩀ |
| ꩂ | U+AA42 | -ng | /ŋ/ | ng am Silbenende | `kang` → ꨆꩂ |
| ꩄ | U+AA44 | -c | /c/ | c am Silbenende | `kac` → ꨆꩄ |
| ꩅ | U+AA45 | -t | /t/ | t am Silbenende | `kat` → ꨆꩅ |
| ꩆ | U+AA46 | -n | /n/ | n am Silbenende | `kan` → ꨆꩆ |
| ꩇ | U+AA47 | -p | /p/ | p am Silbenende | `kap` → ꨆꩇ |
| ꩈ | U+AA48 | -y | /j/ | y am Silbenende | `kay` → ꨆꩈ |
| ꩉ | U+AA49 | -r | /r/ | r am Silbenende | `kar` → ꨆꩉ |
| ꩊ | U+AA4A | -l | /l/ | l am Silbenende | `kal` → ꨆꩊ |
| ꨥ | U+AA25 | -w | /w/ | w am Silbenende | `kaw` → ꨆꨥ |
| ꩋ | U+AA4B | -ṣ | /s/ | ss am Silbenende | `kass` → ꨆꩋ |
| ꩌ | U+AA4C | -m (nicht in der Tabelle; im Beispieltext, Zahlnamen `nam`, `hadôm`) | /m/ | m am Silbenende | `kam` → ꨆꩌ |
| ꩍ | U+AA4D | -h (nicht in der Tabelle; Zahlname `thaoh`) | /h/ | h am Silbenende | `kah` → ꨆꩍ |

U+AA41 (ꩁ) und U+AA43 (ꩃ) stehen im Block, aber nicht in der Wikipedia-Tabelle: Rolle offen (F8). Welche Folge ein Silbenende ist, entscheidet die Engine nach einer noch offenen Regel (F5).

## F. Ziffern

| Ziffer | Codepoint | Zahlname (Wikipedia) | Eingabe |
|---|---|---|---|
| ꩐ | U+AA50 | thaoh (0) | 0 |
| ꩑ | U+AA51 | sa (1) | 1 |
| ꩒ | U+AA52 | dua (2) | 2 |
| ꩓ | U+AA53 | klau (3) | 3 |
| ꩔ | U+AA54 | pak (4) | 4 |
| ꩕ | U+AA55 | limâ (5) | 5 |
| ꩖ | U+AA56 | nam (6) | 6 |
| ꩗ | U+AA57 | tajuh (7) | 7 |
| ꩘ | U+AA58 | dalapan (8) | 8 |
| ꩙ | U+AA59 | salapan (9) | 9 |

Ziffern: Annahme (wie in anderen Schriften des Projekts, zu prüfen).

## G. Satzzeichen und Sonderzeichen

| Zeichen | Codepoint | Name (Wikipedia) | Funktion | Eingabe |
|---|---|---|---|---|
| ꩜ | U+AA5C | Spiral | Abschnittsanfang | @ (Annahme) |
| ꩝ | U+AA5D | Danda | Textbruch | `|` (Annahme) |
| ꩞ | U+AA5E | Doppel-Danda | Textbruch | `||` (Annahme) |
| ꩟ | U+AA5F | Dreifach-Danda | Textbruch | `|||` (Annahme) |

Homkar (Om, Wikipedia: U+AA00 U+AA2F U+AA31 U+AA4C): keine Eingabe vorgeschlagen (F10).
